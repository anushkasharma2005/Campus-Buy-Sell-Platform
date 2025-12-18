const Order = require("../models/order");
const Item = require("../models/item");
const bcrypt = require("bcrypt");

saltRounds = 7;

async function GetAllItems(req, res) {
  try {
    const user = req.user;
    // console.log("this is user", user);
    let items = await Order.find({ sellerId: req.user.email , status: "pending" });
    // console.log(items);
    return res.status(200).send({ items: items });
  } catch (err) {
    console.log(err);
    return res.status(500).send({ message: "Something went wrong" });
  }
}

async function CloseTransaction(req, res) {
  try {
    const user = req.user;
    const { itemId, otp } = req.body;
    const item = await Order.findOne({ itemId: itemId });


    console.log(bcrypt.compare(otp, item.otp));
    if (await bcrypt.compare(otp, item.otp)) {
      item.status = "success";
      await item.save();
      return res.status(200).send({ message: "Transaction successful" });
    }
    return res.status(400).send({ message: "Invalid OTP" });
  } catch (err) {
    console.log(err);
    return res.status(500).send({ message: "Something went wrong" });
  }
}


module.exports = { GetAllItems, CloseTransaction };
