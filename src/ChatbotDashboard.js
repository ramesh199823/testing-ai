import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ChatbotDashboard.css";

const INITIAL_HISTORY = [
  { id: 1, title: "Chat about React" },
  { id: 2, title: "Help with CSS" },
  { id: 3, title: "AI concepts" },
];

const INITIAL_MESSAGES = [
  { id: 1, sender: "bot", text: "Hello! How can I help you today?" },
];

function ChatbotDashboard() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [activeChat, setActiveChat] = useState(1);

  function handleSend() {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsg = { id: Date.now(), sender: "user", text: trimmed };
    const botMsg = {
      id: Date.now() + 1,
      sender: "bot",
      text: `You said: "${trimmed}". I'm a demo bot — real responses coming soon!`,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  }

  function handleKeyDown(e) {
    if (e.key === "Enter") handleSend();
  }

  return (
    <div className="dashboard">
      {/* Sidebar */}
      <aside className="sidebar">
        <h2 className="sidebar-title">Chat History</h2>
        <ul className="history-list">
          {INITIAL_HISTORY.map((chat) => (
            <li
              key={chat.id}
              className={`history-item ${activeChat === chat.id ? "active" : ""}`}
              onClick={() => setActiveChat(chat.id)}
            >
              {chat.title}
            </li>
          ))}
        </ul>
      </aside>

      {/* Main area */}
      <div className="main">
        {/* Header */}
        <header className="chat-header">
          <button className="back-btn" onClick={() => navigate(-1)}>
            &#8592; Back
          </button>
          <h1 className="chat-title">AI Chatbot</h1>
        </header>

        {/* Messages */}
        <div className="messages">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`message ${msg.sender === "user" ? "message-user" : "message-bot"}`}
            >
              <span className="bubble">{msg.text}</span>
            </div>
          ))}
        </div>

        {/* Input area */}
        <div className="input-area">
          <input
            className="text-input"
            type="text"
            placeholder="Type a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="send-btn" onClick={handleSend}>
            Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChatbotDashboard;
