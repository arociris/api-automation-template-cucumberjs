const { createLogger } = require("./logger");
const logger = createLogger("retry");

/**
 * Generic retry wrapper for transient API failures.
 */
async function retry(fn, options = {}) {
  const {
    retries = 2,
    delay = 500,
    retryOnStatus = [429, 502, 503, 504],
    onRetry
  } = options;

  let attempt = 0;

  while (attempt <= retries) {
    try {
      return await fn();
    } catch (error) {
      attempt += 1;
      const status = error.status || (error.response && error.response.status);
      const shouldRetry = status ? retryOnStatus.includes(status) : true;

      if (attempt > retries || !shouldRetry) {
        throw error;
      }

      logger.warn(`Retry attempt ${attempt} after failure`, status || error.message);
      if (typeof onRetry === "function") {
        onRetry(attempt, error);
      }
      await new Promise((resolve) => setTimeout(resolve, delay * attempt));
    }
  }
}

module.exports = {
  retry
};
