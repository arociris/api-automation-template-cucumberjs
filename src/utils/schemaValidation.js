/**
 * Builds a compact schema failure message from Joi details.
 */
function buildSchemaErrorMessage(validationError, label) {
  const details = validationError.details.map((item) => item.message).join("; ");
  return `${label} schema validation failed: ${details}`;
}

/**
 * Validates payload against Joi schema and throws readable error on failure.
 */
function validateSchema(schema, payload, label = "Payload") {
  const { error, value } = schema.validate(payload, {
    abortEarly: false,
    allowUnknown: true
  });

  if (error) {
    throw new Error(buildSchemaErrorMessage(error, label));
  }

  return value;
}

module.exports = {
  validateSchema
};
