// Central environment matrix for base URLs, default credentials, and user personas.
// User personas support auth flows like `default` and `admin`.
const environments = {
  dev: {
    name: "dev",
    baseUrl: process.env.DEV_BASE_URL || "https://api.dev.example.com",
    credentials: {
      username: process.env.DEV_API_USERNAME || "dev_user",
      password: process.env.DEV_API_PASSWORD || "DevPassword123!"
    },
    users: {
      default: {
        username: process.env.DEV_API_USERNAME || "dev_user",
        password: process.env.DEV_API_PASSWORD || "DevPassword123!"
      },
      admin: {
        username: process.env.DEV_ADMIN_USERNAME || process.env.DEV_API_USERNAME || "dev_user",
        password: process.env.DEV_ADMIN_PASSWORD || process.env.DEV_API_PASSWORD || "DevPassword123!"
      }
    },
    defaultHeaders: {
      "X-Test-Environment": "dev"
    }
  },
  test: {
    name: "test",
    baseUrl: process.env.TEST_BASE_URL || "https://dummyjson.com",
    credentials: {
      username: process.env.TEST_API_USERNAME || "emilys",
      password: process.env.TEST_API_PASSWORD || "emilyspass"
    },
    users: {
      default: {
        username: process.env.TEST_API_USERNAME || "emilys",
        password: process.env.TEST_API_PASSWORD || "emilyspass"
      },
      admin: {
        username: process.env.TEST_ADMIN_USERNAME || process.env.TEST_API_USERNAME || "emilys",
        password: process.env.TEST_ADMIN_PASSWORD || process.env.TEST_API_PASSWORD || "emilyspass"
      }
    },
    defaultHeaders: {
      "X-Test-Environment": "test"
    }
  },
  stage: {
    name: "stage",
    baseUrl: process.env.STAGE_BASE_URL || "https://dummyjson.com",
    credentials: {
      username: process.env.STAGE_API_USERNAME || "emilys",
      password: process.env.STAGE_API_PASSWORD || "emilyspass"
    },
    users: {
      default: {
        username: process.env.STAGE_API_USERNAME || "emilys",
        password: process.env.STAGE_API_PASSWORD || "emilyspass"
      },
      admin: {
        username: process.env.STAGE_ADMIN_USERNAME || process.env.STAGE_API_USERNAME || "emilys",
        password: process.env.STAGE_ADMIN_PASSWORD || process.env.STAGE_API_PASSWORD || "emilyspass"
      }
    },
    defaultHeaders: {
      "X-Test-Environment": "stage"
    }
  },
  prod: {
    name: "prod",
    baseUrl: process.env.PROD_BASE_URL || "https://dummyjson.com",
    credentials: {
      username: process.env.PROD_API_USERNAME || "emilys",
      password: process.env.PROD_API_PASSWORD || "emilyspass"
    },
    users: {
      default: {
        username: process.env.PROD_API_USERNAME || "emilys",
        password: process.env.PROD_API_PASSWORD || "emilyspass"
      },
      admin: {
        username: process.env.PROD_ADMIN_USERNAME || process.env.PROD_API_USERNAME || "emilys",
        password: process.env.PROD_ADMIN_PASSWORD || process.env.PROD_API_PASSWORD || "emilyspass"
      }
    },
    defaultHeaders: {
      "X-Test-Environment": "prod"
    }
  }
};

module.exports = environments;
