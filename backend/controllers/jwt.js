const jwt = require('jsonwebtoken'); 
const dotenv=require('dotenv').config(); 
const User = require('../models/user');

const secretKey = process.env.SECRET_KEY || "BuySell@iiithyd"; // setting up the secret key


async function authenticateToken(req, res, next) { // thi sis the middleware function which will be called before the actual function is called to verify the token
  // console.log(req.headers)
  // console.log("This is the authenticate function (middleware)");

  const authHeader = req.headers['authorization']; // Get the 'Authorization' header
  // console.log('header ' + authHeader);
  const token = authHeader && authHeader.split(' ')[1]; // Extract the token from 'Bearer <token>'

  // console.log('token ',token);
  if (!token) {
        return res.status(401).json({ message: "Token missing" });
  }
  try {
      const user = await jwt.verify(token, secretKey); // Verify the token
      // console.log(user)
      req.user = user; // Attach the decoded token payload to the request
      console.log("user", user);
      next(); // Pass control to the next middleware or route handler
  } catch (err) {
      return res.status(403).json({ message: 'Invalid or expired token' }); // Token invalid or expired
  }
}

function GetJwtToken(email) {  // this is called by some backend function hence req and res are not passed
   return jwt.sign({ email }, secretKey); // Generate JWT token
}


async function VerificationForFrontend(req, res) { // this is directly dealing with frontend hence req and res 
  // console.log('token ',req.body.token);
  try{
  const response = jwt.verify(req.body.token, secretKey); // Verify the token

  const user = await User.findOne({ email: response.email });
    if (user) {
      // User exists, token is valid
      return res.status(200).json({ response:response , user:user, isValid: true });
    } else {
      // User does not exist, token is invalid
      return res.status(200).json({ response:response ,isValid: false });
    }
  }
  catch(err){
    return res.status(200).json({ isValid: false });
  }
  return response;
}

module.exports = { GetJwtToken , authenticateToken, VerificationForFrontend};