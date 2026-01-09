const mongoose = require('mongoose');

const connectToDatabase = async () => {
  try {
    // HARDCODED URI
    const mongoURI = "mongodb://mongo:27017/hmsdb";
    console.log("Connecting to MongoDB:", mongoURI);
    
    await mongoose.connect(mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    
    console.log("MongoDB connected successfully!");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error.message);
    throw error;
  }
};

module.exports = connectToDatabase;
