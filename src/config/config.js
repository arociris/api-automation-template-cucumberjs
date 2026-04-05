const path = require("path");
require("dotenv").config({ path: path.resolve(process.cwd(), ".env") });
const environments = require("./environments");

const defaultEnv = (process.env.TARGET_ENV || process.env.NODE_ENV || "test").toLowerCase();

function getEnvironmentConfig(requestedEnv) {
  const envName = (requestedEnv || defaultEnv).toLowerCase();
  const config = environments[envName];
  if (!config) {
    throw new Error(`Unknown environment name '${envName}'. Use dev, test, stage, or prod.`);
  }
  return config;
}

function getEnvironmentName() {
  return defaultEnv;
}

function isProdEnvironment(requestedEnv) {
  return (requestedEnv || defaultEnv).toLowerCase() === "prod";
}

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
