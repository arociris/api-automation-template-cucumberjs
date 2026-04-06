const axios = require("axios");
const { getEnvironmentConfig } = require("../config/config");
const { retry } = require("../utils/retryHelper");
const { buildRequestConfig, normalizeAxiosError } = require("../utils/http");
const { validateSchema } = require("../utils/schemaValidation");
const { loginResponseSchema } = require("../utils/schemas/authSchemas");

const envConfig = getEnvironmentConfig();
// In-memory token cache scoped to the current Node process.
const tokenCache = {};

/**
 * Extracts JWT expiry (`exp`) and returns epoch milliseconds.
 */
function parseJwtExpiry(token) {
  if (!token) return 0;
  try {
    const parts = token.split(".");
    if (!parts[1]) return 0;
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    if (typeof payload.exp !== "number") return 0;
    return payload.exp * 1000;
  } catch (_error) {
    return 0;
  }
}

/**
 * Treat token as invalid if it is close to expiry (30s buffer).
 */
function isCachedTokenValid(cacheEntry) {
  if (!cacheEntry || !cacheEntry.token) return false;
  const bufferMs = 30 * 1000;
  return cacheEntry.expiresAt > Date.now() + bufferMs;
}

/**
 * Maps user type names to configured credential blocks.
 */
function resolveUserType(userType) {
  if (!userType) return "default";
  const normalized = String(userType).toLowerCase();
  if (normalized === "workflow") return "default";
  return normalized;
}

/**
 * Supports both:
 * 1) login({ username, password })
 * 2) login({ userType, credentials: { username, password } })
 */
function readLoginInput(input = {}) {
  if (input.username || input.password) {
    return { userType: "default", credentials: input, forceNewToken: false };
  }
  return {
    userType: resolveUserType(input.userType),
    credentials: input.credentials || {},
    forceNewToken: input.forceNewToken === true
  };
}

function resolveCredentials(userType, providedCredentials = {}) {
  const users = envConfig.users || {};
  let baseCredentials;

  switch (resolveUserType(userType)) {
    case "admin":
      baseCredentials = users.admin || users.default || envConfig.credentials;
      break;
    default:
      baseCredentials = users.default || envConfig.credentials;
      break;
  }

  return {
    username: providedCredentials.username || baseCredentials.username,
    password: providedCredentials.password || baseCredentials.password
  };
}

/**
 * Performs login and returns a normalized auth response.
 */
async function login(input = {}) {
  const loginInput = readLoginInput(input);
  const credentials = resolveCredentials(loginInput.userType, loginInput.credentials);

  const payload = {
    username: credentials.username,
    password: credentials.password
  };

  try {
    const response = await retry(
      () => axios.post(`${envConfig.baseUrl}/auth/login`, payload, buildRequestConfig(envConfig)),
      {
        retries: 2,
        delay: 500,
        retryOnStatus: [429, 502, 503, 504]
      }
    );

    return {
      status: response.status,
      data: response.data,
      token: response.data?.accessToken || null,
      refreshToken: response.data?.refreshToken || null
    };
  } catch (error) {
    throw normalizeAxiosError(error);
  }
}

/**
 * Returns a token from cache when possible, otherwise logs in and refreshes cache.
 */
async function getToken(options = {}) {
  const tokenInput = readLoginInput(options);
  const userType = resolveUserType(tokenInput.userType);
  const cacheKey = `${envConfig.name}:${userType}`;
  const cached = tokenCache[cacheKey];

  if (!tokenInput.forceNewToken && isCachedTokenValid(cached)) {
    return cached.token;
  }

  const authResult = await login(tokenInput);
  const expiresAt = parseJwtExpiry(authResult.token);

  tokenCache[cacheKey] = {
    token: authResult.token,
    expiresAt: expiresAt || Date.now() + 50 * 60 * 1000
  };

  return authResult.token;
}

/**
 * Fetches current user profile for a provided bearer token.
 */
async function getProfile(token) {
  try {
    const response = await retry(
      () => axios.get(`${envConfig.baseUrl}/auth/me`, buildRequestConfig(envConfig, token)),
      {
        retries: 1,
        delay: 300
      }
    );

    return {
      status: response.status,
      data: response.data
    };
  } catch (error) {
    throw normalizeAxiosError(error);
  }
}

/**
 * High-level auth flow for step definitions and other consumers:
 * returns token + profile in one normalized response.
 */
async function authenticate(options = {}) {
  const authInput = readLoginInput(options);
  const token = await getToken(authInput);
  const profileResult = await getProfile(token);

  const authResult = {
    status: profileResult.status,
    token,
    refreshToken: null,
    data: profileResult.data,
    userType: resolveUserType(authInput.userType)
  };

  validateSchema(loginResponseSchema, authResult, `Login/profile response (${authResult.userType})`);

  if (!authResult.token) {
    throw new Error("Auth token must be available.");
  }
  if (!authResult.data || !authResult.data.id) {
    throw new Error("Authenticated user id must be available.");
  }

  return authResult;
}

module.exports = {
  login,
  getToken,
  getProfile,
  authenticate
};
