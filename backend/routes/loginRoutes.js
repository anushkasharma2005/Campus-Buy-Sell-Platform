const express = require('express');
// const cas = require('connect-cas');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const bodyParser = require('body-parser');


//module imports 
const User = require('../models/user');
const {loginUser} = require('../controllers/login');

const router = express.Router(); // making a router for login operations (get, post and redirect)

console.log('Login routes connected');

router.use(bodyParser.json()); // for getting the data from the body of the request

router.route('/').post(loginUser); // post request for login

module.exports = router;


















// app.get('/login', casClient.bounce, (req, res) => {
//    res.redirect('/');
// });



// app.get('/check-login', casClient.bounce, async (req, res) => {
//    const username = req.session[casClient.session_name];
//    let user = await User.findOne({ username });

//    if (user) {
//       res.json({ message: 'User already logged in', user });
//    } else {
//       user = new User({ username, loggedIn: true });
//       await user.save();
//       res.json({ message: 'First time login', user });
//    }
// });
// app.get('/api/cas/validate', casClient.bounce, (req, res) => {
//    res.json({ user: req.session[casClient.session_name] });
// });



// Configure CAS
// cas.configure({
//    casHost: 'login.iiit.ac.in',
//    servicePrefix: 'http://localhost:5000',
// });


// router.use(cas.middleware()); // Apply middleware to handle CAS // Use CAS middleware for routes

// // app.use(casClient.core());