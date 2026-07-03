import React, { useState, useRef, useEffect } from 'react';
import { MessageOutlined, CloseOutlined, SendOutlined, RobotOutlined, UserOutlined } from '@ant-design/icons';
import { Spin } from 'antd';

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'ai', text: 'Hi! I am your NEET Support AI. How can I help you with your counselling today?' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('http://localhost:5000/api/v1/ai/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: userMessage })
      });

      const data = await response.json();

      if (data.success) {
        setMessages(prev => [...prev, { role: 'ai', text: data.answer }]);
      } else {
        // FIXED: Now it will show the ACTUAL error from the backend
        setMessages(prev => [...prev, { role: 'error', text: data.answer || data.message || 'Server error.' }]);
      }
    } catch (error) {
      setMessages(prev => [...prev, { role: 'error', text: 'Network error. Backend might be offline.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {isOpen && (
        <div className="bg-white w-80 sm:w-96 h-[500px] rounded-2xl shadow-2xl border border-gray-200 flex flex-col mb-4 overflow-hidden animate-fade-in">
        
          <div className="bg-brand-green text-white p-4 flex justify-between items-center shadow-md z-10">
            <div className="flex items-center gap-2">
              <RobotOutlined className="text-xl" />
              <span className="font-bold text-lg text-black">AI Counsellor</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)}
              className="hover:bg-emerald-700 bg-red-500 p-1.5 !rounded-full transition-colors"
            >
              <CloseOutlined />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 bg-gray-50 space-y-4">
            {messages.map((msg, index) => (
              <div 
                key={index} 
                className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role !== 'user' && (
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-brand-green flex-shrink-0">
                    <RobotOutlined />
                  </div>
                )}
                
                <div className={`p-3 rounded-2xl max-w-[80%] text-sm ${
                  msg.role === 'user' 
                    ? 'bg-brand-orange text-white rounded-tr-none' 
                    : msg.role === 'error'
                      ? 'bg-red-100 text-red-700'
                      : 'bg-white border border-gray-200 text-gray-700 rounded-tl-none shadow-sm'
                }`}>
                  {msg.text}
                </div>

                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center text-white flex-shrink-0">
                    <UserOutlined />
                  </div>
                )}
              </div>
            ))}
            
            {isLoading && (
              <div className="flex gap-3 justify-start">
                 <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-brand-green">
                    <RobotOutlined />
                  </div>
                  <div className="p-3 bg-white border border-gray-200 rounded-2xl rounded-tl-none flex items-center shadow-sm">
                    <Spin size="small" />
                    <span className="ml-2 text-xs text-gray-500 font-medium">Thinking...</span>
                  </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 bg-white border-t border-gray-100 flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about cut-offs, fees..."
              className="flex-1 bg-gray-100 border-none outline-none px-4 py-2.5 rounded-full text-sm focus:ring-2 focus:ring-brand-green/20 transition-all"
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-green-500 hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white w-10 h-10 rounded-full flex items-center justify-center transition-colors shadow-md"
            >
              <SendOutlined />
            </button>
          </div>
        </div>
      )}
      
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-orange-400 hover:bg-orange-600 text-white w-14 h-14 rounded-full shadow-lg shadow-orange-500/30 flex items-center justify-center text-2xl transition-transform hover:scale-105"
        >
          <MessageOutlined />
        </button>
      )}
    </div>
  );
}