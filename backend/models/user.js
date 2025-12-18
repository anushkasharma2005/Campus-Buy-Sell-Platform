const mongoose = require('mongoose');

//defining user schema

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
  },
  password: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
  },
  phoneNo: {
    type: Number,
  },
  firstName: {
    type: String,
  },
  lastName: {
    type: String,
  },
  itemsInCart: {
    type: Array,
    default: [],
  },
  sellerReviews: {
    type: Array,
    default: [],
  },
  pronouns: {
    type: String,
  },
  setProfile: {
    type: Boolean,
    default: false,
  },
});

module.exports = mongoose.model('User', userSchema);