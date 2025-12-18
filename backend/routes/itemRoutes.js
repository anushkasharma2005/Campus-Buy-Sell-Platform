const express = require('express');
const bodyParser = require('body-parser');
const {authenticateToken}= require("../controllers/jwt")

const {AddNewItem,DeleteItem}= require("../controllers/items");
const router = express.Router(); // making a router for items operations (get and post)

console.log('item routes connected');

router.use(bodyParser.json()); // for getting the data from the body of the request

router.route('/addItem').post(authenticateToken, AddNewItem); // Add an item
router.route('/deleteItem').post(authenticateToken, DeleteItem); // Delete an item

module.exports = router;