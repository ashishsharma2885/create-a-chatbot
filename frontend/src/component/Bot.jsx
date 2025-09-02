import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import { FaUserCircle } from "react-icons/fa";

function Bot() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async () => {
    setLoading(true);
    if (!input.trim()) return;
    try {
      const res = await axios.post("http://localhost:4000/bot/v1/message", {
        text: input,
      });
      if (res.status === 200) {
        setMessages([
          ...messages,
          { text: res.data.userMessage, sender: "user" },
          { text: res.data.botMessage, sender: "bot" },
        ]);
      }
      console.log(res.data);
    } catch (error) {
      console.log("Error sending message:", error);
    }
    setInput("");
    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") handleSendMessage();
  };
  return (
   <div className="flex flex-col min-h-screen bg-gradient-to-b from-[#0d0d0d] to-[#1a1a1a] text-white">
  {/* Navbar & Header */}
  <header className="fixed top-0 left-0 w-full border-b border-gray-800 bg-[#0d0d0d]/90 backdrop-blur-md z-10 shadow-md">
    <div className="container mx-auto flex justify-between items-center px-6 py-4">
      <h1 className="text-xl font-extrabold text-green-500 tracking-wide">
        Ashish<span className="text-white">ChatBot</span>
      </h1>
      <div className="relative">
        <FaUserCircle size={34} className="cursor-pointer text-gray-300" />
        <span className="absolute bottom-1 right-0 w-3 h-3 bg-green-500 rounded-full border border-[#0d0d0d]"></span>
      </div>
    </div>
  </header>

  {/* Chat area */}
  <main className="flex-1 overflow-y-auto pt-20 pb-24 flex items-center justify-center">
    <div className="w-full max-w-4xl mx-auto px-4 flex flex-col space-y-3">
      {messages.length === 0 ? (
        // Centered welcome message
        <div className="text-center text-gray-400 text-lg animate-pulse">
          👋 Welcome to{" "}
          <span className="text-green-500 font-semibold">AshishChatBot</span>
        </div>
      ) : (
        <>
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`px-4 py-2 rounded-2xl max-w-[75%] transition-all duration-300 ${
                msg.sender === "user"
                  ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white self-end shadow-md"
                  : "bg-gray-800/80 text-gray-100 self-start shadow"
              }`}
            >
              {msg.text}
            </div>
          ))}

          {loading && (
            <div className="bg-gray-700/80 text-gray-300 px-4 py-2 rounded-xl max-w-[60%] self-start animate-pulse">
              Bot is typing...
            </div>
          )}
          <div ref={messagesEndRef} />
        </>
      )}
    </div>
  </main>

  {/* Input & Footer */}
  <footer className="fixed bottom-0 left-0 w-full border-t border-gray-800 bg-[#0d0d0d]/90 backdrop-blur-md z-10">
    <div className="max-w-4xl mx-auto flex justify-center px-4 py-3">
      <div className="w-full flex bg-gray-900/70 rounded-full px-4 py-2 shadow-lg backdrop-blur-md">
        <input
          type="text"
          className="flex-1 bg-transparent outline-none text-white placeholder-gray-400 px-2"
          placeholder="Ask AshishChatBot..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyPress}
        />
        <button
          onClick={handleSendMessage}
          className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-full text-white font-semibold shadow-md transition-all"
        >
          Send
        </button>
      </div>
    </div>
  </footer>
</div>

  );
}

export default Bot;
