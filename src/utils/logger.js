function createLogger(component) {
  return {
    info: (...args) => console.log(`[${component}]`, ...args),
    warn: (...args) => console.warn(`[${component}]`, ...args),
    error: (...args) => console.error(`[${component}]`, ...args),
    debug: (...args) => {
      if (process.env.DEBUG) {
        console.debug(`[${component}]`, ...args);
      }
    }
  };
}

module.exports = {
  createLogger
};
