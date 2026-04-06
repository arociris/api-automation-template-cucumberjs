const { Then } = require("@cucumber/cucumber");
const { expectDefined } = require("../utils/assertions");

// Confidence step proving World context is shared across different step files.
Then("the authentication context should be available across step definition files", function () {
  expectDefined(this.get("authToken"), "Auth token should be available in a different step definition file.");
  expectDefined(this.get("authUserId"), "Auth user id should be available in a different step definition file.");
  expectDefined(this.get("authUserType"), "Auth user type should be available in a different step definition file.");
});
