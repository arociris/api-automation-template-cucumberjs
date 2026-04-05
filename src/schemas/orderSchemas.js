const Joi = require("joi");

const cartProductSchema = Joi.object({
  id: Joi.number().integer().required(),
  quantity: Joi.number().integer().required()
});

const createOrderResponseSchema = Joi.object({
  status: Joi.number().required(),
  data: Joi.object({
    id: Joi.number().integer().required(),
    userId: Joi.number().integer().required(),
    products: Joi.array().items(Joi.object()).min(1).required(),
    total: Joi.number().required()
  }).required()
});

const getOrderResponseSchema = Joi.object({
  status: Joi.number().required(),
  data: Joi.object({
    id: Joi.number().integer().required(),
    userId: Joi.number().integer().required(),
    products: Joi.array().items(Joi.object()).required()
  }).required()
});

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
