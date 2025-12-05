import mongoose from "mongoose";
import dotenv from "dotenv";
import User from "./model/user.js";
import Team from "./model/team.js";

dotenv.config();

const seedDatabase = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || "mongodb://localhost:27017/podium");
    console.log("Connected to MongoDB");

    // Clear existing data (optional - comment out if auth issues)
    try {
      await User.deleteMany({});
      await Team.deleteMany({});
      console.log("Cleared existing data");
    } catch (deleteError) {
      console.log("Note: Could not clear existing data (auth issue), proceeding...");
    }

    // Create mock users
    const mockUsers = [
      {
        name: "John",
        lastName: "Smith",
        university: "MIT",
      },
      {
        name: "Alice",
        lastName: "Johnson",
        university: "Harvard",
      },
      {
        name: "Bob",
        lastName: "Williams",
        university: "Stanford",
      },
      {
        name: "Emma",
        lastName: "Brown",
        university: "Oxford",
      },
      {
        name: "Charlie",
        lastName: "Davis",
        university: "Cambridge",
      },
      {
        name: "Sophia",
        lastName: "Miller",
        university: "Yale",
      },
      {
        name: "Michael",
        lastName: "Wilson",
        university: "Princeton",
      },
      {
        name: "Olivia",
        lastName: "Moore",
        university: "Caltech",
      },
    ];

    const createdUsers = await User.insertMany(mockUsers);
    console.log(`Created ${createdUsers.length} mock users`);

    // Create mock teams
    const mockTeams = [
      {
        title: "Tech Titans",
        members: [createdUsers[0]._id, createdUsers[1]._id, createdUsers[2]._id],
        leader: createdUsers[0]._id,
        points: 0,
      },
      {
        title: "Code Warriors",
        members: [createdUsers[3]._id, createdUsers[4]._id, createdUsers[5]._id],
        leader: createdUsers[3]._id,
        points: 0,
      },
      {
        title: "Innovation Squad",
        members: [createdUsers[6]._id, createdUsers[7]._id, createdUsers[0]._id],
        leader: createdUsers[6]._id,
        points: 0,
      },
      {
        title: "Digital Legends",
        members: [createdUsers[1]._id, createdUsers[4]._id, createdUsers[7]._id],
        leader: createdUsers[1]._id,
        points: 0,
      },
      {
        title: "Algorithm Masters",
        members: [createdUsers[2]._id, createdUsers[5]._id],
        leader: createdUsers[2]._id,
        points: 0,
      },
    ];

    const createdTeams = await Team.insertMany(mockTeams);
    console.log(`Created ${createdTeams.length} mock teams`);

    console.log("\n=== MOCK DATA CREATED SUCCESSFULLY ===\n");
    console.log("Users:");
    createdUsers.forEach((user) => {
      console.log(`  - ${user.name} ${user.lastName} (${user.university})`);
    });

    console.log("\nTeams:");
    createdTeams.forEach((team) => {
      console.log(`  - ${team.title} (${team.members.length} members, Leader: ${team.leader})`);
    });

    await mongoose.connection.close();
    console.log("\nDatabase connection closed");
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
