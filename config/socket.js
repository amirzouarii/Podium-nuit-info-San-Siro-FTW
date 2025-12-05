import Team from "../model/team.js";

const SCORE_UPDATE_INTERVAL = 5000; // 5 seconds
let io;

export const setIO = (ioInstance) => {
  io = ioInstance;
};

export const getIO = () => {
  return io;
};

export const initializeScoreSimulation = (io) => {
  setInterval(async () => {
    try {
      const teams = await Team.find();

      if (teams.length === 0) return;

      // Select a random team
      const randomTeam = teams[Math.floor(Math.random() * teams.length)];

      // Increment score by random amount (1-5 points)
      const pointsToAdd = Math.floor(Math.random() * 5) + 1;
      randomTeam.points += pointsToAdd;
      if (Math.random() < 0.8) {
        randomTeam.victories = (randomTeam.victories || 0) + 1;
      }

      await randomTeam.save();

      // Broadcast the updated team to all connected clients
      io.emit("teamScoreUpdated", {
        teamId: randomTeam._id,
        title: randomTeam.title,
        points: randomTeam.points,
        pointsAdded: pointsToAdd,
        victories: randomTeam.victories,
        timestamp: new Date(),
      });

      console.log(
        `Team "${randomTeam.title}" score updated: +${pointsToAdd} points (Total: ${randomTeam.points})`
      );
    } catch (error) {
      console.error("Error updating team score:", error);
    }
  }, SCORE_UPDATE_INTERVAL);
};

export const initializeSocketIO = (io) => {
  io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });
};
