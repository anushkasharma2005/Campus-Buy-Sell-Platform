const Order = require("../models/order");
const Item = require("../models/item");
const bcrypt = require("bcrypt");

saltRounds = 7;

// All the functions here are user speecific just related to add a nwe order and get all orders for a user


async function GetOrder(req, res) { // Get all orders for the logged in user
  try {
    const user = req.user;
    console.log("this is user", user);
    let orders = await Order.find({ buyerId: user.email });
    // console.log(orders);
    return res.status(200).send({ orders: orders });
  } catch (err) {
    console.log(err);
    return res.status(500).send({ message: "something went wrong " });
  }
}

async function AddNewOrder(req, res) { // Places a new order for thr logged in user
  try {
    console.log(req.body);
    let user = req.user;
    let itemId = req.body.itemId;

    console.log("got request to add order", itemId);
    const item = await Item.findOne({ _id: itemId });

    if (!item) {
      return res.status(404).send({ message: "Item not found" });
    }

    item.buyerId = user.email;
    await item.save();

    let sellerId = item.sellerId;
    let amount = item.price;
    let otp = String(Math.floor(100000 + Math.random() * 900000));
    let hashedotp = await HashOtp(otp); // Wait for the otp to be hashed
    
    let order = new Order({
      name: item.name,
      sellerId: sellerId,
      itemId: itemId,
      amount: amount,
      buyerId: user.email,
      otp: hashedotp,
    });
    await order.save();

    return res.status(200).send({ message: "Order added successfully" });
  } catch (err) {
    console.log(err);
    return res.status(500).send({ message: "something went wrong " , err: err});
  }
}

async function GetSuccessfulOrder(req, res) { // Get all orders for the logged in user that are successfully bought
  const user = req.user;
  let orders = await Order.find({ buyerId: user.email, status: "success" });
  console.log(orders);
  return res.status(200).send({ orders: orders });
}

async function GetPendingOrder(req, res) { // Get all orders for the logged in user that are pending
  const user = req.user;
  let orders = await Order.find({ buyerId: user.email, status: "pending" });
  console.log(orders);
  return res.status(200).send({ orders: orders });
}


async function GetSoldItems(req, res) { // Get all orders for the logged in user that he sold
  const user = req.user;
  let orders = await Order.find({ sellerId: user.email , status: "success" });
  console.log(orders);
  return res.status(200).send({ orders: orders });
}

async function RegenerateOtp(req, res) { // Regenerate the otp for the order
  try {
    const user = req.user;
    let orderId = req.body.orderId;
    let itemId = req.body.itemId;

    let order = await Order.find({ _id: orderId });

    if (order[0].buyerId !== user.email && itemId !== order[0].itemId) {
      return res.status(401).send({ message: "You are not authorized to regenerate otp for this order" });
    }

    let otp = String(Math.floor(100000 + Math.random() * 900000));
    let hashedotp = await HashOtp(otp); // Wait for the otp to be hashed


    console.log(user, ":",hashedotp);
    order[0].otp = hashedotp;
    await order[0].save();
    return res.status(200).send({ message: "Otp regenerated successfully", otp: otp });
  } catch (err) {
    console.log(err);
    return res.status(500).send({ message: "something went wrong " });
  }
}

async function HashOtp(otp) {
  return bcrypt.hash(otp, saltRounds); // Hash the password using the secret key
}


module.exports = {
  GetOrder,
  AddNewOrder,
  GetSoldItems,
  GetSuccessfulOrder,
  GetPendingOrder,
  RegenerateOtp
};
