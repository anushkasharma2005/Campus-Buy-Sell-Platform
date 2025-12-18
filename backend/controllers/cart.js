const User = require("../models/user");
const Item = require("../models/item");
const Order = require("../models/order");
const bcrypt = require("bcrypt");


// All the functions here are user specific just related to cart operations
saltRounds = 7;



async function GetMyCart(req, res) { // Get all items in the cart for the logged in user
  const user = req.user;
  let userDetails = await User.find({ email: user.email });
  let items = userDetails[0].itemsInCart;
  let cartItems = [];
  for (let i = 0; i < items.length; i++) {
    let item = await Item.find({ _id: items[i] });
    for(let j=0;j<item.length;j++){
      if(!item[j].buyerId){ 
         cartItems.push(item[0]);
      }
   }

  }
  userDetails[0].itemsInCart= cartItems;
  // console.log(cartItems);
   await userDetails[0].save();
  return res.status(200).send({ cart: cartItems });
}

async function RemoveFromCart(req, res) { 
  try {
    const user = req.user;
    let itemId = req.body.itemId; // The item ID from frontend
    console.log("Item to remove:", itemId);

    let userDetails = await User.findOne({ email: user.email }); // Find the user
    let items = userDetails.itemsInCart;
    console.log("Before Removal:", items);
    let updatedItems = items.filter(item => item._id.toString() !== itemId);
    userDetails.itemsInCart = updatedItems;

    console.log("After Removal:", userDetails.itemsInCart);

    await userDetails.save(); // Save updated cart

    return res.status(200).send({ message: "Item removed from cart" });
  } catch (err) {
    console.log("Error:", err);
    return res.status(500).send({ message: "Something went wrong" });
  }
}

async function AddToCart(req, res) {
  try {
    const user = req.user;
    let itemId = req.body.itemId;
    let userDetails = await User.find({ email: user.email });
    
    let items = userDetails[0].itemsInCart;
    // console.log(items);
    // console.log("here");

    // Check if an item with the same _id already exists
    if (!items.some(item => item._id.toString() === itemId)) {
      console.log("item not present");
      items.push(itemId);
    }

    userDetails[0].itemsInCart = items;
    await userDetails[0].save();

    return res.status(200).send({ message: "Item added to cart" });
  } catch (err) {
    console.log(err);
    return res.status(500).send({ message: "Something went wrong" });
  }
}

async function BuyAll(req, res) { // Buy all items in the cart
  try {
    const user = req.user;
    let userDetails = await User.find({ email: user.email });
    let cartItems = userDetails[0].itemsInCart;

    console.log("Cart Items:", cartItems);
    // let cartItems = [];
    for (let i = 0; i < cartItems.length; i++) {
      let item = await Item.find({ _id: cartItems[i]._id });
      item[0].buyerId = user.email;
      await item[0].save();
    }
    let otp = String(Math.floor(100000 + Math.random() * 900000));
    let hashedotp = await HashOtp(otp); // Wait for the otp to be hashed
    for (let i = 0; i < cartItems.length; i++) {

      let order = new Order({
        sellerId: cartItems[i].sellerId,
        name: cartItems[i].name,
        itemId: cartItems[i]._id,
        amount: cartItems[i].price,
        buyerId: user.email,
        otp: hashedotp,
      });
      await order.save();
    }
    userDetails[0].itemsInCart = [];
    await userDetails[0].save();
    return res
      .status(200)
      .send({ message: "All items bought successfully", otp: otp });
  } catch (err) {
    console.log(err);
    return res.status(500).send({ message: "something went wrong " });
  }
}

async function BuyItem(req, res) {  // Buy an item in the cart
  try {
    const user = req.user;
    let itemId = req.body.itemId;
    let item = await Item.find({ _id: itemId });
    let sellerId = item[0].sellerId;
    let amount = item[0].price;
    let otp = Math.floor(100000 + Math.random() * 900000);
    let hashedotp = await HashOtp(otp); // Wait for the otp to be hashed

    let order = new Order({
      sellerId: sellerId,
      itemId: itemId,
      amount: amount,
      buyerId: user.email,
      otp: hashedotp,
    });
    await order.save();
    return res
      .status(200)
      .send({ message: "Item bought successfully", otp: otp });
  } catch (err) {
    console.log(err);
    return res.status(500).send({ message: "something went wrong " });
  }
}


function HashOtp(otp) {
  return bcrypt.hash(otp, saltRounds); // Hash the password using the secret key
}


module.exports = { GetMyCart, RemoveFromCart, AddToCart, BuyAll, BuyItem };
