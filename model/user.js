import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: String,
    lastName: String,
    university: String,
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
