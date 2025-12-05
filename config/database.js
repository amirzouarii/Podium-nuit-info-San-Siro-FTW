import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const uri =
      process.env.MONGODB_URI ||
      "mongodb://admin:admin@localhost:27017/podium?authSource=admin";
    await mongoose.connect(uri);
    console.log("Connected to MongoDB");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    process.exit(1);
  }
};
