function randomSuffix() {
  return Math.random().toString(36).slice(2, 10);
}

function generateUserData(overrides = {}) {
  const suffix = randomSuffix();
  return Object.assign(
    {
      fullName: `Auto User ${suffix}`,
      email: `automation.user.${suffix}@example.com`,
      password: `Passw0rd!${suffix}`,
      role: "customer",
      locale: "en-US"
    },
    overrides
  );
}

function generateOrderPayload(userId, overrides = {}) {
  return Object.assign(
    {
      userId,
      products: [
        {
          id: 1,
          quantity: 1
        }
      ]
    },
    overrides
  );
}

module.exports = {
  generateUserData,
  generateOrderPayload
};
