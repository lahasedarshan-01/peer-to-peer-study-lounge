import { useState, useEffect } from "react";
import Chat from "./Chat";
import Whiteboard from "./components/Whiteboard";
import socket from "./socket";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  const [joined, setJoined] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState(0);

  useEffect(() => {

    socket.on("connect", () => {
        console.log("Socket Connected:", socket.id);
    });

    socket.on("online_users", (count) => {
        console.log("Online Users:", count);
        setOnlineUsers(count);
    });

    return () => {
        socket.off("connect");
        socket.off("online_users");
    };

}, []);

  return (
    <div className="container">

      {!joined ? (

        <div className="join-box">

          <h1>🎓 Peer-to-Peer Study Lounge</h1>

          <p>Real-Time Chat & Whiteboard</p>

          <input
            type="text"
            placeholder="Enter Your Name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <button
            onClick={() => {
              if (username.trim() !== "") setJoined(true);
            }}
          >
            Join Study Lounge
          </button>

        </div>

      ) : (

        <>
          <header className="header">
  <h1>🎓 Peer-to-Peer Study Lounge</h1>

  <p>Welcome, <b>{username}</b></p>

  <h3>🟢 Online Users: {onlineUsers}</h3>
</header>

          <div className="main">

            <div className="card">
              <Chat username={username} />
            </div>

            <div className="card">
              <Whiteboard />
            </div>

          </div>
        </>

      )}

    </div>
  );
}

export default App;