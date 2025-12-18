const express = require('express');
const bodyParser = require('body-parser');
const {authenticateToken}= require("../controllers/jwt")
const {GetOrder, AddNewOrder, GetSuccessfulOrder, GetPendingOrder,GetSoldItems, RegenerateOtp}= require("../controllers/orders");


const router = express.Router(); // making a router for orders operations (get and post)

console.log('order routes connected');

router.use(bodyParser.json()); // for getting the data from the body of the request

router.route('/getorders').get(authenticateToken, GetOrder);
router.route('/getSuccessfulorders').get(authenticateToken, GetSuccessfulOrder); // Get all orders for the logged in user that are successfully bought
router.route('/getPendingorders').get(authenticateToken, GetPendingOrder);// Get all orders for the logged in user that are pending 
router.route('/getSoldItems').get(authenticateToken, GetSoldItems);// Get all orders for the logged in user that he sold 
router.route('/addOrder').post(authenticateToken, AddNewOrder);// Add a new order
router.route('/regenerateOtp').post(authenticateToken, RegenerateOtp);// Regenerate the otp for the order

module.exports = router;