const mongoose = require('mongoose');

let dbConnection = null;

const connectDb = async () => {
  if (dbConnection) {
    return dbConnection;
  }

  try {
    dbConnection = await mongoose.connect('mongodb://localhost:27017/testingproject', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');
    return dbConnection;
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    throw error;
  }
};

module.exports = connectDb;
