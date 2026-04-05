const { Then } = require("@cucumber/cucumber");
const { expectDefined } = require("../assertions/assertions");

// Confidence step proving World context is shared across different step files.
Then("the authentication context should be available across step definition files", function () {
  const token = this.get("authToken");
  const userId = this.get("authUserId");
  const userType = this.get("authUserType");

  expectDefined(token, "Auth token should be available in a different step definition file.");
  expectDefined(userId, "Auth user id should be available in a different step definition file.");
  expectDefined(userType, "Auth user type should be available in a different step definition file.");
});
