const mongoose = require('mongoose');

// defining item schema
const itemSchema = new mongoose.Schema({
   name:{
      type: String,
      required: true,
   },
   price:{
      type: Number,
      required: true,
   },
   description:{
      type: String,
      required: true,
   },
   category:{
      type: String,
      required: true,
   },
   quantity:{
      type: Number,
      required: true,
   },
   sellerId:{
      type: String,
      required: true,
   },
   buyerId:{
      type: String,
      default: null,
   },
});


module.exports = mongoose.model('Item', itemSchema);