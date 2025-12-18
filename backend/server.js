const express= require('express');
const dotenv = require('dotenv').config();
const cors = require('cors');
const mongoose = require('mongoose');


const { connectDB } = require('./connectDB');



const app = express();

// variables
const port = process.env.PORT || 5000;
const mongoUri= process.env.MONGO_URI || 'mongodb://localhost:27017/BuySell'; // setting up the mongo uri


connectDB(mongoUri); // connecting to the database

app.use(cors());
app.use(express.json());

app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
   });


// Routes
app.use('/api/login', require('./routes/loginRoutes'));
app.use('/api/search', require('./routes/searchRoutes'));
app.use('/api/setprofile', require('./routes/profileRoutes'));
app.use('/api/verifytoken', require('./routes/verifyRoutes'));
app.use('/api/orders', require('./routes/orderRoutes'));
app.use('/api/cart', require('./routes/cartRoutes'));
app.use('/api/items', require('./routes/itemRoutes')); // adding or deleting an item (seller view) 
app.use('/api/seller', require('./routes/sellerRoutes')); // getting all the items sold by the seller