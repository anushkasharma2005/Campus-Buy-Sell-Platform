const express = require('express');
const bodyParser = require('body-parser');
const {authenticateToken}= require("../controllers/jwt")

const {GetMyCart, RemoveFromCart, AddToCart, BuyAll, BuyItem}= require("../controllers/cart");


const router = express.Router(); // making a router for ocart operations (get and post)

console.log('cart routes connected');

router.use(bodyParser.json()); // for getting the data from the body of the request

router.route('/getMycart').get(authenticateToken, GetMyCart); // Get all orders for the logged in user
router.route('/removeFromCart').post(authenticateToken, RemoveFromCart); // Remove an item from the cart
router.route('/addToCart').post(authenticateToken, AddToCart); // Add an item to the cart
router.route('/buyAll').post(authenticateToken, BuyAll); // Buy all items in the cart
router.route('/buyItem').get(authenticateToken, BuyItem); // Get all items in the cart

module.exports = router;