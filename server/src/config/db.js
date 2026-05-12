import mongoose from 'mongoose';

export async function connectDB() {
  if (!process.env.MONGO_URI) {
    return null;
  }

  mongoose.set('strictQuery', true);
  await mongoose.connect(process.env.MONGO_URI);
  return mongoose.connection;
}
