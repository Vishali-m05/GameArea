
import React, { useState, useRef, useEffect } from "react";
import PageWrapper from "../components/PageWrapper";
import "./TalkToMe.css";

const API_URL =
  import.meta.env.VITE_CHAT_API_URL ||
  "https://gamearea-1.onrender.com/api/chat";

const TalkToMe = () => {
  const [messages, setMessages] = useState([
    { text: "Hey… you finally came 😌", sender: "bot" }
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const sendMessage = async () => {
    const userText = input.trim();

    if (!userText || isTyping) return;

    const updatedMessages = [
      ...messages,
      { text: userText, sender: "user" }
    ];

    setMessages(updatedMessages);
    setInput("");
    setIsTyping(true);

    // Convert chat history into AI conversation format.
    const conversationHistory = updatedMessages
      .slice(-21)
      .map((msg) => ({
        role: msg.sender === "user" ? "user" : "assistant",
        content: msg.text
      }));

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: userText,
          messages: conversationHistory
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Chat server request failed");
      }

      if (!data.reply) {
        throw new Error("The AI returned an empty response");
      }

      setMessages((prev) => [
        ...prev,
        {
          text: data.reply,
          sender: "bot"
        }
      ]);

    } catch (error) {
      console.error("Chatbot error:", error);

      setMessages((prev) => [
        ...prev,
        {
          text: "I'm having trouble connecting right now. Please try again! 💗",
          sender: "bot"
        }
      ]);

    } finally {
      setIsTyping(false);
    }
  };

  return (
    <PageWrapper>
      <div className="page-center">
        <div className="chat-container">

          <div className="chat-messages">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`message ${msg.sender}`}
              >
                <div className="bubble">{msg.text}</div>
              </div>
            ))}

            {isTyping && (
              <div className="message bot">
                <div className="typing">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          <div className="chat-input">
            <input
              type="text"
              placeholder="Say something sweet… 😏"
              value={input}
              disabled={isTyping}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  sendMessage();
                }
              }}
            />

            <button
              onClick={sendMessage}
              disabled={isTyping || !input.trim()}
            >
              {isTyping ? "Typing..." : "Send 💌"}
            </button>
          </div>

        </div>
      </div>
    </PageWrapper>
  );
};

export default TalkToMe;
