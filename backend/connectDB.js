const mongoose = require('mongoose');
const dotenv = require('dotenv').config();


const mongoUri= process.env.MONGO_URI || 'mongodb://localhost:27017/BuySell'; // setting up the mongo uri

async function connectDB(url) {
   try {
      await mongoose.connect(url, {
      });
      console.log('MongoDB connected');
   } catch (err) {
      console.error('MongoDB connection error:', err);
   }
}

module.exports = {connectDB,};