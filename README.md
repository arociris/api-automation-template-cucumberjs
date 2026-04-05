# API Automation Framework

Production-ready API automation framework built in vanilla Node.js JavaScript for multi-step business workflow testing and reusable API consumption from UI automation. The code is intentionally kept simple and readable for JS-only teams.

## Architecture Summary

- `src/apis`: domain APIs (`auth`, `users`, `orders`) exposed as a reusable module, using direct `axios.get/post/...` calls.
- `src/config`: environment-aware config (`dev`, `test`, `stage`, `prod`) with prod guardrails.
- `src/context`: custom Cucumber World for scenario context/state sharing.
- `src/hooks`: setup/teardown, prod safety checks, and response attachments.
- `src/steps`: thin workflow step definitions that call reusable API modules.
- `src/features`: business-readable Gherkin workflows.
- `src/utils`: retry helper, logger, chai-based validation/assertions, data generation.
- `src/schemas`: Joi-based response schemas for API contract validation.
- `src/examples`: sample API reuse from UI automation tests.

## Folder Structure

- `src/config`
- `src/apis`
- `src/utils`
- `src/assertions`
- `src/context`
- `src/hooks`
- `src/features`
- `src/steps`
- `src/data`
- `src/schemas`
- `src/examples`
- `scripts`
- `allure-results`
- `README.md`
- `package.json`
- `cucumber.js`
- `.env.example`

## Getting Started

1. Copy `.env.example` to `.env` and update credentials/secrets.
2. Install dependencies:

```sh
npm install
```

3. Run tests against test environment:

```sh
npm test
```

## Run by Environment

- `npm run test:dev`
- `npm run test:test`
- `npm run test:stage`
- `npm run test:prod-safe`

Framework reads `TARGET_ENV` and loads env-specific base URL/credentials.

## Tags

- `@prod-safe`
- `@smoke`
- `@regression`
- `@workflow`

## Production Safety Guardrails

When `TARGET_ENV=prod`, a scenario runs only if:

1. Scenario is tagged `@prod-safe`.
2. `ALLOW_PROD_TESTS=true` is set.

This prevents accidental destructive runs in production.

## Allure Reporting

Generate results by running tests, then:

```sh
npm run allure:generate
npm run allure:open
```

## Add a New API Module

1. Create new API file under `src/apis` (example: `paymentsApi.js`).
2. Add methods using direct Axios calls and `src/utils/http.js`.
3. Export the new module from `src/apis/index.js`.

## Add a New Workflow

1. Add feature file under `src/features`.
2. Add thin steps under `src/steps` that call `this.api.<domain>`.
3. Use `this.set()` and `this.get()` for state sharing.
4. Tag by suite purpose (`@workflow`, `@smoke`, `@regression`, etc.).

## Joi Schema Validation

- Schema files live in `src/schemas`.
- Step definitions call `validateSchema(schema, payload, label)` from `src/utils/schemaValidation.js`.
- Add schema checks for any new endpoint response to keep contracts explicit and readable.

## Reuse API Layer in UI Tests

From this package root:

```js
const { authApi, userApi, orderApi } = require("api-automation-framework");

async function setupForUi() {
  const auth = await authApi.login();
  const user = await userApi.createUser({
    fullName: "UI Setup User",
    email: `ui.setup.${Date.now()}@example.com`,
    password: "UiSetup123!",
    role: "customer",
    locale: "en-US"
  }, { token: auth.token });

  const order = await orderApi.createOrder({
    userId: user.data.id,
    products: [{ id: 1, quantity: 1 }]
  }, { token: auth.token });

  return { token: auth.token, user: user.data, order: order.data };
}
```

Concrete sample: `src/examples/uiApiReuseExample.js`.

## Best Practices

- Keep business intent in feature files, implementation in API modules.
- Keep step definitions thin.
- Store cross-step data in custom World.
- Reuse domain APIs from non-Cucumber suites (including UI tests).
- Use tags and guardrails to control environment risk.
