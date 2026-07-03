const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
    res.send("Server Running...");
});

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

let onlineUsers = 0;

io.on("connection", (socket) => {

    onlineUsers++;

    console.log("Online Users:", onlineUsers);

    io.emit("online_users", onlineUsers);

    console.log("✅ User Connected:", socket.id);

    socket.on("send_message", (data) => {
        io.emit("receive_message", data);
    });

    socket.on("draw", (data) => {
        socket.broadcast.emit("draw", data);
    });

    socket.on("clear_board", () => {
        io.emit("clear_board");
    });

    socket.on("disconnect", () => {

        onlineUsers--;

        console.log("Online Users:", onlineUsers);

        io.emit("online_users", onlineUsers);

        console.log("❌ User Disconnected");

    });

});

server.listen(8000, () => {
    console.log("🚀 Server Running on Port 8000");
});