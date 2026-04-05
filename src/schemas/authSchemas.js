const Joi = require("joi");

const loginResponseSchema = Joi.object({
  status: Joi.number().required(),
  token: Joi.string().min(10).required(),
  refreshToken: Joi.string().min(10).allow(null),
  data: Joi.object({
    id: Joi.number().integer().required(),
    username: Joi.string().required(),
    email: Joi.string().email().required()
  }).required()
});

module.exports = {
  loginResponseSchema
};
