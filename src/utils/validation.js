const { expect } = require("chai");

function assertStatus(response, expected) {
  expect(response, "Expected a response object.").to.exist;
  expect(response.status, `Expected status ${expected} but received ${response.status}`).to.equal(expected);
}

function assertProperty(object, path, expected) {
  const actual = path.split(".").reduce((current, key) => current && current[key], object);
  expect(actual, `Expected property '${path}' to exist.`).to.not.equal(undefined);
  if (expected !== undefined) {
    expect(actual, `Expected property '${path}' to be '${expected}' but got '${actual}'.`).to.equal(expected);
  }
  return actual;
}

module.exports = {
  assertStatus,
  assertProperty
};
