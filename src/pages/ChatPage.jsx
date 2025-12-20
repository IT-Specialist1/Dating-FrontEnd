import React from "react";
import ChatWindow from "../components/ChatWindow.jsx";
import "../styles/chatPage.css";

function ChatPage() {
  return (
    <div className="chat-page">
      <h2>Chat</h2>
      <ChatWindow />
    </div>
  );
}

export default ChatPage;
