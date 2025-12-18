const express = require('express');
const router = express.Router(); // making a router for search operations 

const {authenticateToken}= require("../controllers/jwt")

const { GetAllItems,CloseTransaction }= require('../controllers/seller') ;
router.route('/getAllItems').get(authenticateToken, GetAllItems);
router.route('/closeTransaction').post(authenticateToken, CloseTransaction);
module.exports = router;
