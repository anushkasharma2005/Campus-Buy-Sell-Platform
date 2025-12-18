const mongoose = require('mongoose');

// defining item schema
const orderDetailsSchema = new mongoose.Schema({
   name:{
      type: String,
      required: true,
   },
   buyerId:{
      type: String,
      required: true,
   },
   sellerId:{
      type: String,
      required: true,
   },
   amount:{
      type: Number,
      required: true,
   },
   itemId:{
      type: String,
      unique: true,
      required: true,
   },
   otp:{
      type: String,
      required: true,
   },
   status:{
      type: String,
      default: 'pending',
   },
});

module.exports = mongoose.model('Order', orderDetailsSchema); // exporting the model