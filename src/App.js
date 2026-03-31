import React from "react";
import { Routes, Route, useNavigate } from "react-router-dom";
import "./App.css";
import ChatbotDashboard from "./ChatbotDashboard";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="page">
      <h1 className="title">Select an AI Solution</h1>
      <p className="subtitle">Choose one of the AI applications below</p>

      <div className="container">
        <button className="btn" onClick={() => navigate("/chatbot")}>
          Onup AI
        </button>
        <button className="btn" onClick={() => navigate("/chatbot")}>
          Cancer care AI
        </button>
        <button className="btn" onClick={() => navigate("/chatbot")}>
          Turbo pro AI
        </button>
      </div>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/chatbot" element={<ChatbotDashboard />} />
    </Routes>
  );
}

export default App;
