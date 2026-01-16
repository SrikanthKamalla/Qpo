import express from "express";
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";
import router from "./src/routes/index.js";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).send("app running");
});
app.use("/api", router);

//web-socket
const server = http.createServer(app);
const io = new Server(server);

io.on("connection", (socket) => {
  socket.on("join-ride", ({ rideId }) => {
    socket.join(rideId);
    //here we store ride related data in DB
  });

  socket.on("updated-drivers-location", ({ rideId, lat, lng }) => {
    //here we cache drivers location in cache memory and after successful completion of the ride we delete all ride data from the cache memory and store in DB for the future
    socket.to(rideId).emit("drivers-location", { rideId, lat, lng });
  });
});

server.listen(4000, () => console.log("app running on port 4000"));
