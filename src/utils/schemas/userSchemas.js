const Joi = require("joi");

// Schema for user creation response contract.
const createUserResponseSchema = Joi.object({
  status: Joi.number().required(),
  data: Joi.object({
    id: Joi.number().integer().required(),
    email: Joi.string().email().required(),
    role: Joi.string().required()
  }).required()
});

module.exports = {
  createUserResponseSchema
};
