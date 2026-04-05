const authApi = require("./authApi");
const usersApi = require("./usersApi");
const ordersApi = require("./ordersApi");

// Convenience grouped export for Cucumber World usage (`this.api.auth/users/orders`).
const api = {
  auth: authApi,
  users: usersApi,
  orders: ordersApi
};

module.exports = {
  api,
  authApi,
  userApi: usersApi,
  usersApi,
  orderApi: ordersApi,
  ordersApi
};
