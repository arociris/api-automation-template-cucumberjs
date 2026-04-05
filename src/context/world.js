const { api } = require("../apis");
const { getEnvironmentName } = require("../config/config");

class CustomWorld {
  constructor({ attach }) {
    this.env = getEnvironmentName();
    // Shared API module consumed by all step definition files.
    this.api = api;
    this.attach = attach;
    // Scenario-scoped state bag.
    this.context = {};
    // Captured for debugging/report attachments in hooks.
    this.lastResponse = null;
  }

  set(key, value) {
    this.context[key] = value;
  }

  get(key) {
    return this.context[key];
  }

  attachLastResponse(response) {
    this.lastResponse = response;
  }
}

module.exports = {
  CustomWorld
};
