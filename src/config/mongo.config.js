import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const uri = process.env.MONGO_URL;
    if (!uri) {
      throw new Error('MONGO_URL is undefined. Check your .env file.');
    }
    console.log('Connecting to:', uri);
    await mongoose.connect(uri); // Remove deprecated options
    console.log('Connected to MongoDB');
  } catch (err) {
    console.error('MongoDB connection error:', err);
    throw err;
  }
};

export default connectDB;