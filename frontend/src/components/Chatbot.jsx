import { useState, useEffect } from "react";
import "./Chatbot.css";
import axiosClient from "../api/axiosClient";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hi! How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  // FAQ data
  const faqs = {
    "check in time": "Check-in starts at 2 PM.",
    "check out time": "Check-out is until 11 AM.",
    "wifi": "Yes, we have free high-speed WiFi.",
    "parking": "We have free private parking for guests.",
    "location": "We are located at Poblacion, City Center.",
  };

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { sender: "user", text: input };
    setMessages(prev => [...prev, userMsg]);

    const lower = input.toLowerCase();

    // 1. FAQ ANSWERS
    for (const key in faqs) {
      if (lower.includes(key)) {
        botReply(faqs[key]);
        setInput("");
        return;
      }
    }

    // 2. RESERVATION ASSISTANT — CHECK AVAILABILITY
    if (lower.includes("available") || lower.includes("room")) {
      const res = await axiosClient.get("/chatbot/checkAvailability");
      botReply(`We currently have ${res.data.available_rooms} rooms available.`);
      setInput("");
      return;
    }

    // 3. RESERVATION ASSISTANT — PRICES
    if (lower.includes("price") || lower.includes("rates")) {
      const res = await axiosClient.get("/chatbot/roomRates");
      botReply(`Room Rates:\nStandard: ₱${res.data.standard}\nDeluxe: ₱${res.data.deluxe}`);
      setInput("");
      return;
    }

    // 4. FALLBACK
    botReply("I didn't understand that, but I can help with room availability, prices, WiFi, check-in time, etc.");

    setInput("");
  };

  const botReply = (text) => {
    setMessages(prev => [...prev, { sender: "bot", text }]);
  };

  return (
    <>
      {/* Floating Button */}
      <button className="chatbot-btn" onClick={() => setOpen(!open)}>
        💬
      </button>

      {/* Chat Window */}
      {open && (
        <div className="chatbot-window">
          <div className="chat-header">Hotel Assistant Bot</div>

          <div className="chat-body">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-msg ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
          </div>

          <div className="chat-footer">
            <input
              type="text"
              value={input}
              placeholder="Type a message..."
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            />
            <button onClick={sendMessage}>Send</button>
          </div>
        </div>
      )}
    </>
  );
}
