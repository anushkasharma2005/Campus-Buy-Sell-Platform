const express = require('express');
const router = express.Router(); // making a router for search operations 

const {authenticateToken}= require("../controllers/jwt")

const { Getuser, GetAllItems, GetFilteredItems }= require('../controllers/search') ;

router.route('/getUser').get(authenticateToken ,Getuser);
router.route('/getAllItems').get(authenticateToken, GetAllItems);
// router.route('/getItemsFilter').get(authenticateToken, GetFilteredItems);
module.exports = router;

