import { useEffect,useState } from "react";

import socket from "./socket";

function Chat({ username }) {

const [message,setMessage]=useState("");

const [messages,setMessages]=useState([]);

const sendMessage = () => {

    if(message==="") return;

    socket.emit("send_message",{

        user:username,
        text:message

    });

    setMessage("");

}

useEffect(()=>{
console.log("Chat Loaded");
socket.on("receive_message",(data)=>{

setMessages((prev)=>[...prev,data]);

});

},[]);

return (
  <div>

    <h2>💬 Chat Room</h2>

    <div className="chat-box">

      {
messages.map((msg,index)=>(

<div className="message" key={index}>

<b>{msg.user}</b>

<br/>

{msg.text}

</div>

))
}

    </div>

    <div className="input-box">

      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Type message..."
        onKeyDown={(e) => {
          if (e.key === "Enter") sendMessage();
        }}
      />

      <button onClick={sendMessage}>
        Send
      </button>

    </div>

  </div>
);

}

export default Chat;