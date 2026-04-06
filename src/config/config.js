const path = require("path");
// Load environment variables from project root `.env`.
require("dotenv").config({ path: path.resolve(process.cwd(), ".env") });
const environments = require("./environments");

// Active runtime environment used by the framework.
const defaultEnv = (process.env.TARGET_ENV || process.env.NODE_ENV || "test").toLowerCase();

/**
 * Returns environment-specific configuration object.
 */
function getEnvironmentConfig(requestedEnv) {
  const envName = (requestedEnv || defaultEnv).toLowerCase();
  const config = environments[envName];
  if (!config) {
    throw new Error(`Unknown environment name '${envName}'. Use dev, test, stage, or prod.`);
  }
  return config;
}

/**
 * Returns resolved environment name for current test run.
 */
function getEnvironmentName() {
  return defaultEnv;
}

/**
 * Checks whether the requested/current environment is production.
 */
function isProdEnvironment(requestedEnv) {
  return (requestedEnv || defaultEnv).toLowerCase() === "prod";
}

/**
 * Production guardrail:
 * 1) scenario must be tagged `@prod-safe`
 * 2) ALLOW_PROD_TESTS=true must be set
 */
function assertProdSafe(tags = []) {
  const hasProdSafe = tags.some((tag) => {
    const name = typeof tag === "string" ? tag : tag.name;
    return String(name).toLowerCase() === "@prod-safe";
  });

  if (!isProdEnvironment()) {
    return;
  }

  if (!hasProdSafe) {
    throw new Error(
      "Production environment detected. Only scenarios tagged @prod-safe may run in prod."
    );
  }

  if (process.env.ALLOW_PROD_TESTS !== "true") {
    throw new Error(
      "Production tests are disabled. Set ALLOW_PROD_TESTS=true to run scenarios tagged @prod-safe."
    );
  }
}

module.exports = {
  getEnvironmentConfig,
  getEnvironmentName,
  isProdEnvironment,
  assertProdSafe
};
