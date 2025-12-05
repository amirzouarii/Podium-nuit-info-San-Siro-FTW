import mongoose from "mongoose";

const teamSchema = new mongoose.Schema(
  {
    title: String, // String is shorthand for {type: String}
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    leader: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    points: { type: Number, default: 0 },
    victories: { type: Number, default: 0 },
  },
  { timestamps: true }
);

export default mongoose.model("Team", teamSchema);
