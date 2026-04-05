const axios = require("axios");
const { getEnvironmentConfig } = require("../config/config");
const { retry } = require("../utils/retryHelper");
const { buildRequestConfig, normalizeAxiosError } = require("../utils/http");

const envConfig = getEnvironmentConfig();

/**
 * Creates a cart/order for a user.
 */
async function createOrder(orderPayload, { token } = {}) {
  try {
    const response = await retry(
      () => axios.post(`${envConfig.baseUrl}/carts/add`, orderPayload, buildRequestConfig(envConfig, token)),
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
 * Retrieves a single cart/order by id.
 */
async function getOrder(orderId, { token } = {}) {
  try {
    const response = await retry(
      () => axios.get(`${envConfig.baseUrl}/carts/${orderId}`, buildRequestConfig(envConfig, token)),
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
 * Retrieves carts for a specific user.
 */
async function getOrdersForUser(userId, { token } = {}) {
  try {
    const response = await retry(
      () => axios.get(`${envConfig.baseUrl}/carts/user/${userId}`, buildRequestConfig(envConfig, token)),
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
  createOrder,
  getOrder,
  getOrdersForUser
};
