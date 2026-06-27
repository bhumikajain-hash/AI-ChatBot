import React, { useState, useEffect } from 'react';
import { socket } from '../socket';
import TypingBoard from './TypingBoard';
import { useRef } from 'react';

const Screen = () => {
  // This state persists all messages for the current session
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState(null);

  const messagesEndRef = useRef(null);
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // Every time the 'messages' array changes, run the scroll
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

 useEffect(() => {
    console.log("Socket ID currently in Screen.jsx:", socket.id);
    // 1. Listen for ALL history when the app starts
    socket.on("initial-history", (history) => {
      setMessages(history); // This fills your screen with the array from the server
    });

    socket.on("error", (data) => {
        // This assumes your backend emits an "error" event when the API fails
        setError("Aura-B is currently taking a short break. Please try again later!");
    });

    // 2. Listen for NEW messages added during this session
    socket.on("ai-message-response", (data) => {
        console.log("Received from server:", data.response);
      setMessages((prev) => [...prev, { role: 'model', text: data.response }]);
    });

    return () => {
      socket.off("initial-history");
      socket.off("ai-message-response");
      socket.off("error");
    };
  }, []);

  const sendMessage = (text) => {
    setError(null);
    setMessages((prev) => [...prev, { role: 'user', text }]);
    socket.emit("ai-message", text);
  };

  return (
    <div className="flex-1 flex flex-col h-full relative bg-[#0a0a0a]">
        <div className="absolute bottom-0 left-0 w-full h-[50vh] bg-[radial-gradient(ellipse_at_bottom,_#083344_0%,_transparent_70%)] pointer-events-none"></div>
      {/* This container enables the scrollbar */}
      <div className="flex-1 overflow-y-auto slim-scrollbar p-6 relative space-y-4 ">
       {messages.map((msg, index) => (
  <div 
    key={index} 
    className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'} mb-4 px-4`}
  >
    <div 
      className={`max-w-[70%] p-3 rounded-2xl shadow-lg backdrop-blur-sm text-sm ${
       msg.role === 'user' 
   ? 'bg-[#0891b2] text-white rounded-br-none shadow-[0_0_15px_rgba(8,145,178,0.3)]' 
                : 'bg-[#0f172a]/80 border border-[#1e293b] text-gray-100 rounded-bl-none'
            }`}
    >
   
      <p>{msg.text}</p>
    </div>
    <span className="text-[10px] text-gray-500 mt-1.5 px-2">
      {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
    </span>
  </div>
))}
<div ref={messagesEndRef} />
      </div>
      
      {error && (
  <div className="mx-6 mb-4 p-3 bg-red-900/20 border border-red-800 text-red-200 rounded-xl text-center text-sm">
    {error}
  </div>
)}
      {/* Input area fixed at the bottom */}
      <TypingBoard onSend={sendMessage} />
    </div>
  );
};

export default Screen;