import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config(); // Load environment variables

//connect to mongodb
const connectDB = async () => {
  try{
    const uri = process.env.URI || 'mongodb://localhost:27017/auth';
    await mongoose.connect(uri);
    console.log('MongoDB connected');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    throw error;
  }
};

// this exporting the function for use in other code
export default connectDB;
