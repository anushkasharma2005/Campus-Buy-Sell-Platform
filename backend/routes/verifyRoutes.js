const express = require('express');
const bodyParser = require('body-parser');

//module imports 
const User = require('../models/user');
const {VerificationForFrontend} = require('../controllers/jwt');

const router = express.Router(); // making a router for 

console.log('auth routes connected');

router.use(bodyParser.json()); // for getting the data from the body of the request

router.route('/').post(VerificationForFrontend); // post request for login

module.exports = router;
