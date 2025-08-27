
  // const sendMessage = async () => {
  //   if (!input.trim()) return;

  //   const userMessage = { sender: "user", text: input };
  //   setMessages((prev) => [...prev, userMessage]);

  //   try {
  //     const res = await fetch("http://localhost:5000/api/chat", {
  //       method: "POST",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify({ message: input }), // ✅ matches backend
  //     });

  //     const data = await res.json();
  //     const botMessage = { sender: "bot", text: data.reply || "⚠️ No reply from server." };
  //     setMessages((prev) => [...prev, botMessage]);
  //   } catch (error) {
  //     setMessages((prev) => [
  //       ...prev,
  //       { sender: "bot", text: "⚠️ Error connecting to server." },
  //     ]);
  //   }

  //   setInput("");
  // };

import React, { useState } from "react";
import "./AiChatbot.css";
export default function AiChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi 👋! I’m your AI Buddy. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false); // ✅ new state for typing indicator

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true); // ✅ show "AI is typing..."

    try {
      const res = await fetch("http://localhost:5000/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input }),
      });

      if (!res.ok) {
        throw new Error(`Server error: ${res.status}`);
      }

      const data = await res.json();
      const reply = data.data || data.msg || "⚠️ No reply from server.";

      const botMessage = { sender: "bot", text: reply };
      setMessages((prev) => [...prev, botMessage]);
    } catch (error) {
      console.error("❌ Chat API error:", error);
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Error connecting to server." },
      ]);
    } finally {
      setIsTyping(false); // ✅ hide typing after reply/error
    }
  };

  return (
    <div>
      {/* Floating Button */}
      <button onClick={() => setIsOpen(!isOpen)} className="chat-toggle-btn">
        💬 Chat
      </button>

      {/* Chatbox */}
      {isOpen && (
        <div className="chatbox">
          <div className="chatbox-header">AI Buddy</div>
          <div className="chatbox-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-message ${msg.sender}`}>
                <span className="chat-bubble">{msg.text}</span>
              </div>
            ))}
            {isTyping && (
              <div className="chat-message bot">
                <span className="chat-bubble">💡 AI is typing...</span>
              </div>
            )}
          </div>
          <div className="chatbox-input">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}



