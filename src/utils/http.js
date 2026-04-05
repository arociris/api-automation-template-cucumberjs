/**
 * Builds a shared Axios config object used by all API modules.
 * Keeps headers/timeouts consistent in one place.
 */
function buildRequestConfig(envConfig, token) {
  const headers = Object.assign(
    {
      Accept: "application/json",
      "Content-Type": "application/json"
    },
    envConfig.defaultHeaders || {}
  );

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return {
    timeout: 10000,
    headers
  };
}

/**
 * Normalizes Axios errors so calling code can assert status/data reliably.
 */
function normalizeAxiosError(error) {
  return {
    status: error.response?.status || null,
    data: error.response?.data || null,
    message: error.message || "Unknown Axios error"
  };
}

module.exports = {
  buildRequestConfig,
  normalizeAxiosError
};
