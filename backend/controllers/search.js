const User = require("../models/user");
const Item = require("../models/item");
const Order = require("../models/order");


async function Getuser(req, res) {
  try {
    const userID = req.body.id;
    console.log(userID);
    userInfo = await User.findOne({ email: userID });
    // console.log(userInfo);
    return res.send(userInfo);
  } catch (error) {
    return res.status(500).send({ error: "Internal server error" });
  }
}

async function GetAllItems(req, res) {
  try {
    const items = await Item.find({});
    const availableItems = items.filter(item => !item.buyerId && item.sellerId !== req.user.email);
    const itemsList = availableItems.map(item => item.toObject());
    return res.send({items: itemsList});
  } catch (error) {
    return res.status(500).send({ error: "Internal server error" });
  }
}

async function GetFilteredItems(req, res){
  const filters= req.body.filters;
  console.log(filters);
  res.send("ok");
}

module.exports = { Getuser, GetAllItems };
