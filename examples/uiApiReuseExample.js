const { authApi, usersApi, ordersApi } = require("../src/apis");

/**
 * Example helper that a UI suite can call for test setup.
 * It authenticates, creates a user, then creates an order/cart.
 */
async function runUiAutomationSetup() {
  const authResponse = await authApi.login();
  const token = authResponse.token;

  const userResponse = await usersApi.createUser(
    {
      fullName: "UI Helper User",
      email: `ui.helper.${Date.now()}@example.com`,
      password: "UiHelper123!",
      role: "customer",
      locale: "en-US"
    },
    { token }
  );

  const orderResponse = await ordersApi.createOrder(
    {
      userId: userResponse.data.id,
      products: [{ id: 1, quantity: 1 }]
    },
    { token }
  );

  return {
    token,
    user: userResponse.data,
    order: orderResponse.data
  };
}

module.exports = {
  runUiAutomationSetup
};
