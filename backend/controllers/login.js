const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { GetJwtToken } = require("./jwt");

saltRounds = 7;

async function loginUser(req, res) {
  const { email, password } = req.body;
  console.log(email + " " + password);

  if (!checkDomain(email)) {
    return res.json({ message: "Please use IIIT email id" }); // If email domain is not allowed, return
  }

  const user = await User.findOne({ email }); // Check if user exists

  if (user) {
    if (await comparePassword(password, user.password)) { // If user exists, check if password is correct
      const token = GetJwtToken(email); // if password is correct, generate token
      // console.log(token);
      return res.json({
        message: "User password is correct",
        token: { token },
      }); // return msg and token if user exists and password is correct
    } else {
      return res.json({ message: "User password is incorrect" }); // If user exists but password is incorrect, return
    }
  }

  createUser(email, password);
  const token = GetJwtToken(email);
  console.log(token);
  return res
    .status(201)
    .json({ message: "User registered successfully", token: { token } }); // Return success message
}

function checkDomain(email) {
  // Check if email domain is allowed (only IIIT domains are allowed)
  const allowedDomains = [
    "@iiit.ac.in",
    "@students.iiit.ac.in",
    "@research.iiit.ac.in",
  ];
  const emailDomain = email.substring(email.lastIndexOf("@"));
  return allowedDomains.includes(emailDomain);
}

function HashPassword(password) {
  return bcrypt.hash(password, saltRounds); // Hash the password using the secret key
}

async function createUser(email, password) {
const bcrypt = require("bcrypt");
  const hashedPassword = await HashPassword(password); // Wait for the password to be hashed
  const newUser = new User({ email, password: hashedPassword }); // Create new user with hashed password
  await newUser.save(); // Save the user to the database
}

function checkIfUserExists(email) {
  return User.findOne({ email }); // check if user has already logged in before
}

function comparePassword(password, hashedPassword) {
  console.log(
    "password " + password + "\n" + "Hashed password: " + hashedPassword
  );
  return bcrypt.compare(password, hashedPassword); // Compare the password with the hashed password
}

module.exports = { loginUser };
