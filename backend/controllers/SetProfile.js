const User = require("../models/user");

async function SetUserInfo(req, res) {
  try {
    const { email } = req.user;
    console.log(email);
    const { age, phoneNo, firstName, lastName, pronouns } = req.body; // Get the data from the body of the request
    console.log(age + " " + phoneNo + " " + firstName + " " + lastName);

    const updatedUser = await User.findOneAndUpdate(
      { email: email }, // Find the user by email
      { age: age, phoneNo: phoneNo, firstName: firstName, lastName: lastName , pronouns:pronouns, setProfile:true}, // Update the user's age, phoneNo, firstName, lastName
      { new: true } // Return the updated user
    );

    if (!updatedUser) {
      return res.status(404).send({ error: "User not found" });
    }

    return res.status(200).send({ message: "Profile Set Successfully" });
  } catch (err) {
    console.error("Error updating user:", err);
    return res.status(500).send({ error: "Internal server error" });
  }
}

module.exports = { SetUserInfo };
