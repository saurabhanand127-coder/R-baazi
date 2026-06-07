const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/rbaazi');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database Connection Error: ${error.message}`);
    console.warn('Warning: Server will continue running, but database operations will fail if MongoDB is not running locally. Please ensure MongoDB is started.');
  }
};

module.exports = connectDB;
