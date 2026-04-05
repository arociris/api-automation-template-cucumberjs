const {
  Before,
  After,
  setDefaultTimeout,
  setWorldConstructor
} = require("@cucumber/cucumber");
const { CustomWorld } = require("../context/world");
const { assertProdSafe, getEnvironmentName } = require("../config/config");
const { createLogger } = require("../utils/logger");

const logger = createLogger("hooks");
setDefaultTimeout(60 * 1000);
setWorldConstructor(CustomWorld);

Before(function (scenario) {
  const env = getEnvironmentName();
  logger.info(`Starting scenario: ${scenario.pickle.name} [env=${env}]`);
  this.attach(`Environment: ${env}`);

  if (env === "prod") {
    assertProdSafe(scenario.pickle.tags);
  }
});

After(function (scenario) {
  const status = scenario.result?.status || "UNKNOWN";
  const scenarioName = scenario.pickle?.name || "unknown scenario";
  logger.info(`Finished scenario: ${scenarioName} [status=${status}]`);
  this.attach(`Scenario status: ${status}`);

  if (this.lastResponse) {
    try {
      this.attach(JSON.stringify(this.lastResponse, null, 2), "application/json");
    } catch (error) {
      logger.error("Failed to attach response", error.message);
    }
  }
});
