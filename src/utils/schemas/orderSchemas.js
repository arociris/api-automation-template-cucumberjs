const Joi = require("joi");

// Shared product shape inside cart responses.
const cartProductSchema = Joi.object({
  id: Joi.number().integer().required(),
  quantity: Joi.number().integer().required()
});

// Response schema for cart creation endpoint.
const createOrderResponseSchema = Joi.object({
  status: Joi.number().required(),
  data: Joi.object({
    id: Joi.number().integer().required(),
    userId: Joi.number().integer().required(),
    products: Joi.array().items(Joi.object()).min(1).required(),
    total: Joi.number().required()
  }).required()
});

// Response schema for single cart lookup.
const getOrderResponseSchema = Joi.object({
  status: Joi.number().required(),
  data: Joi.object({
    id: Joi.number().integer().required(),
    userId: Joi.number().integer().required(),
    products: Joi.array().items(Joi.object()).required()
  }).required()
});

// Response schema for carts-by-user endpoint.
const userCartListResponseSchema = Joi.object({
  status: Joi.number().required(),
  data: Joi.object({
    carts: Joi.array().items(
      Joi.object({
        id: Joi.number().integer().required(),
        userId: Joi.number().integer().required(),
        products: Joi.array().items(cartProductSchema).required()
      })
    ).required(),
    total: Joi.number().required(),
    skip: Joi.number().required(),
    limit: Joi.number().required()
  }).required()
});

module.exports = {
  createOrderResponseSchema,
  getOrderResponseSchema,
  userCartListResponseSchema
};
