const User = require("../models/user");
const Item = require("../models/item");
const Order = require("../models/order");

// All the functions here are realated to adding and deleting of an Item (sellers view)

async function AddNewItem(req, res) { // Add a new item to the database
   try {
      let user = req.user;
      let name = req.body.name;
      let price = req.body.price;
      let description = req.body.description;
      let category = req.body.category;
      let quantity = req.body.quantity;
      let item = new Item({
         name: name,
         price: price,
         category: category,
         description: description,
         quantity: quantity,
         sellerId: user.email,
      });
      await item.save();
      return res.status(200).send({ message: "Item added successfully" });
   } catch (err) {
      console.log(err);
      return res.status(500).send({ message: "something went wrong " });
   }
   }

async function DeleteItem(req, res) { // Delete an item from the database
   try {
      let user = req.user;
      let itemId = req.body.itemId;
      await Item.deleteOne({ _id: itemId });
      return res.status(200).send({ message: "Item deleted successfully" });
   } catch (err) {
      console.log(err);
      return res.status(500).send({ message: "something went wrong " });
   }
}

module.exports = { AddNewItem, DeleteItem };