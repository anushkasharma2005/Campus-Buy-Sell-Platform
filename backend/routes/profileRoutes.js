const express = require('express');
const bodyParser = require('body-parser');
const {authenticateToken}= require("../controllers/jwt")


const router = express.Router(); // making a router for profile operations (get and patch)


//module imports 
const User = require('../models/user');
const {SetUserInfo} = require('../controllers/SetProfile');


console.log('setprofile routes connected');

router.use(bodyParser.json()); // for getting the data from the body of the request

router.route('/').post(authenticateToken, SetUserInfo); // post request for setting the profile of the user

module.exports = router;


// router.route('/').get((req, res) => {
//    console.log(req.body)    
//    res.status(200).json({ message: 'profile route' });  // this we can use for displaying on the html page
// });

// router.route('/:id').post((req, res) => {
//    res.status(200).json({ message: `Update profile profile for ${req.params.id}` }); // This is for editing the profile of the user 
// });


// module.exports = router;