import React, { useState } from "react";
import "../styles/chatWindow.css";
import { messages } from "../data/data";

function ChatWindow() {
  const [chatMessages, setChatMessages] = useState(messages);
  const [newMessage, setNewMessage] = useState("");

  const handleSend = (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const newMsg = {
      senderId: 1,
      receiverId: 2,
      content: newMessage,
      timestamp: new Date().toLocaleString(),
    };

    setChatMessages([...chatMessages, newMsg]);
    setNewMessage("");
  };

  return (
    <div className="chat-window">
      <div className="messages">
        {chatMessages.map((msg, index) => (
          <div
            key={index}
            className={`chat-message ${
              msg.senderId === 1 ? "sent" : "received"
            }`}
          >
            <p>{msg.content}</p>
            <span className="timestamp">{msg.timestamp}</span>
          </div>
        ))}
      </div>
      <form onSubmit={handleSend} className="chat-form">
        <input
          type="text"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default ChatWindow;
