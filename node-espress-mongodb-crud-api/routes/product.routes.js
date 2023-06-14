const express = require('express');
const productRoute = express.Router();
const products = require('../controllers/product.controller.js');
const config = require('../config/config.js');

productRoute.post(config.apiProductURL+'/create/', products.create);

productRoute.get(config.apiProductURL, products.findAll);

productRoute.get(config.apiProductURL+'/id/:_id', products.findOne);

productRoute.put(config.apiProductURL+'/put/:_id', products.update);

productRoute.delete(config.apiProductURL+'/delete/:_id', products.delete);

module.exports = productRoute;