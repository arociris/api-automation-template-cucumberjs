#!/usr/bin/env sh
ENV=${1:-test}
TAGS=${2:-}

echo "Running Cucumber API tests against '${ENV}' environment"
TARGET_ENV=$ENV npx cucumber-js --format progress --format allure-cucumberjs/reporter ${TAGS}
