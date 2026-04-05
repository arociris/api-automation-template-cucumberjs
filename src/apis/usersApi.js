const axios = require("axios");
const { getEnvironmentConfig } = require("../config/config");
const { retry } = require("../utils/retryHelper");
const { buildRequestConfig, normalizeAxiosError } = require("../utils/http");

const envConfig = getEnvironmentConfig();

/**
 * Creates a user profile.
 */
async function createUser(userPayload, { token } = {}) {
  try {
    const response = await retry(
      () => axios.post(`${envConfig.baseUrl}/users/add`, userPayload, buildRequestConfig(envConfig, token)),
      {
        retries: 2,
        delay: 500,
        retryOnStatus: [429, 502, 503, 504]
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
 * Retrieves a user by id.
 */
async function getUser(userId, { token } = {}) {
  try {
    const response = await retry(
      () => axios.get(`${envConfig.baseUrl}/users/${userId}`, buildRequestConfig(envConfig, token)),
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
  createUser,
  getUser
};
