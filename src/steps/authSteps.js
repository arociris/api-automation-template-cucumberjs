const { Given } = require("@cucumber/cucumber");
const { expectDefined } = require("../assertions/assertions");
const { validateSchema } = require("../utils/schemaValidation");
const { loginResponseSchema } = require("../schemas/authSchemas");

// Shared step helper used by multiple auth Given steps.
async function authenticateUser(world, userType) {
  const token = await world.api.auth.getToken({ userType });
  const authResult = await world.api.auth.getProfile(token);

  const normalizedAuthResult = {
    status: authResult.status,
    token,
    refreshToken: null,
    data: authResult.data
  };

  validateSchema(loginResponseSchema, normalizedAuthResult, `Login/profile response (${userType})`);
  expectDefined(token, "Auth token must be available.");
  expectDefined(authResult.data?.id, "Authenticated user id must be available.");

  world.set("authToken", token);
  world.set("authUserId", authResult.data.id);
  world.set("authUserType", userType);
  world.attachLastResponse(normalizedAuthResult);
  world.attach(`Authenticated as '${userType}' user in ${world.env} environment`);
}

Given("I am authenticated as a workflow user", async function () {
  await authenticateUser(this, "workflow");
});

Given("I am authenticated as a {string} user", async function (userType) {
  await authenticateUser(this, userType);
});
