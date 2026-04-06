const { expect } = require("chai");

/**
 * Common Chai wrappers to keep assertions readable in steps/tests.
 */
function expectEqual(actual, expected, message) {
  expect(actual, message).to.equal(expected);
}

function expectDefined(value, message) {
  expect(value, message || "Expected value to be defined.").to.not.equal(undefined);
  expect(value, message || "Expected value to be defined.").to.not.equal(null);
}

function expectTrue(value, message) {
  expect(value, message || "Expected value to be true.").to.equal(true);
}

function expectApiError(error, expectedStatus) {
  expect(error, "Expected an API error object.").to.exist;
  expect(error.status, `Expected error status ${expectedStatus} but got ${error.status}`).to.equal(expectedStatus);
}

module.exports = {
  expectEqual,
  expectDefined,
  expectTrue,
  expectApiError
};
