const axios = require("axios");
const { getEnvironmentConfig } = require("../config/config");
const { retry } = require("../utils/retryHelper");
const { buildRequestConfig, normalizeAxiosError } = require("../utils/http");

const envConfig = getEnvironmentConfig();
// In-memory token cache scoped to the current Node process.
const tokenCache = {};

/**
 * Extracts JWT expiry (`exp`) and returns epoch milliseconds.
 */
function parseJwtExpiry(token) {
  if (!token) {
    return 0;
  }

  try {
    const payloadBase64 = token.split(".")[1];
    if (!payloadBase64) {
      return 0;
    }

    const payload = JSON.parse(Buffer.from(payloadBase64, "base64url").toString("utf8"));
    return typeof payload.exp === "number" ? payload.exp * 1000 : 0;
  } catch (_error) {
    return 0;
  }
}

/**
 * Treat token as invalid if it is close to expiry (30s buffer).
 */
function isCachedTokenValid(cacheEntry) {
  if (!cacheEntry || !cacheEntry.token) {
    return false;
  }

  const bufferMs = 30 * 1000;
  return cacheEntry.expiresAt > Date.now() + bufferMs;
}

/**
 * Resolves credentials based on logical user type.
 * `workflow` maps to `default` by design.
 */
function getCredentialsForUserType(userType = "default") {
  const normalizedType = String(userType || "default").toLowerCase();
  const users = envConfig.users || {};
  const mappedType = normalizedType === "workflow" ? "default" : normalizedType;
  return users[mappedType] || users.default || envConfig.credentials;
}

/**
 * Supports legacy login input (`{ username, password }`) and
 * preferred input (`{ userType, credentials, forceNewToken }`).
 */
function normalizeLoginInput(input = {}) {
  if (input.username || input.password) {
    return {
      userType: "default",
      forceNewToken: false,
      credentials: {
        username: input.username,
        password: input.password
      }
    };
  }

  return {
    userType: input.userType || "default",
    forceNewToken: input.forceNewToken === true,
    credentials: input.credentials || {}
  };
}

/**
 * Performs login and returns a normalized auth response.
 */
async function login(input = {}) {
  const normalizedInput = normalizeLoginInput(input);
  const userType = normalizedInput.userType;
  const selectedCredentials = getCredentialsForUserType(userType);

  const payload = {
    username: normalizedInput.credentials.username || selectedCredentials.username,
    password: normalizedInput.credentials.password || selectedCredentials.password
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
  const normalizedInput = normalizeLoginInput(options);
  const userType = normalizedInput.userType;
  const cacheKey = `${envConfig.name}:${String(userType).toLowerCase()}`;
  const cached = tokenCache[cacheKey];

  if (!normalizedInput.forceNewToken && isCachedTokenValid(cached)) {
    return cached.token;
  }

  const authResult = await login(normalizedInput);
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

module.exports = {
  login,
  getToken,
  getProfile
};
