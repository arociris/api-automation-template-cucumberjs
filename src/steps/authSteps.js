const { Given } = require("@cucumber/cucumber");

Given("I am authenticated as a workflow user", async function () {
  const authResult = await this.api.auth.authenticate({ userType: "workflow" });
  this.saveAuthenticatedSession(authResult);
});

Given("I am authenticated as a {string} user", async function (userType) {
  const authResult = await this.api.auth.authenticate({ userType });
  this.saveAuthenticatedSession(authResult);
});
