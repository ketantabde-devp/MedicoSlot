// backend/config/db.js
// This file connects our backend to MongoDB Atlas using Mongoose.

const mongoose = require('mongoose');

// Read the database connection string from the .env file.
// We never write the actual address here — it stays secret in .env.
const MONGO_URI = process.env.MONGO_URI;

// A function that connects to the database.
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(MONGO_URI);
    console.log('MongoDB connected: ' + conn.connection.host);
  } catch (error) {
    console.error('MongoDB connection error:', error.message);
    // Exit the process with a failure code so we notice the problem.
    process.exit(1);
  }
};

// Export the function so server.js can use it.
module.exports = connectDB;
