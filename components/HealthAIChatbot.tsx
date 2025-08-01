'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MessageCircle, Bot, User, Sparkles, Loader2, X } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

export default function HealthAIChatbot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your mental health AI assistant. I'm here to help you with mental health questions, provide guidance, and offer support. How can I help you today?",
      sender: 'ai',
      timestamp: new Date()
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [connectionError, setConnectionError] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = async (userMessage: string): Promise<string> => {
    try {
      setConnectionError(false);
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message: userMessage }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.error('Chat API error:', data);
        setConnectionError(true);
        return data.response || "I'm sorry, I'm having trouble responding right now. Please try again in a moment.";
      }

      // Check if this is a fallback response (no OpenAI API key or quota exceeded)
      if (data.fallback) {
        console.log('Using enhanced fallback response with MyHealthfinder integration');
        if (data.source === 'enhanced-fallback') {
          console.log('Enhanced fallback with official health recommendations');
        }
      }

      return data.response || "I'm sorry, I couldn't generate a response right now. Please try again.";
    } catch (error) {
      console.error('Error calling chat API:', error);
      setConnectionError(true);
      return "I'm experiencing some technical difficulties right now. Please try again in a moment, or consider reaching out to a mental health professional if you need immediate support.";
    }
  };

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsLoading(true);

    try {
      const aiResponse = await generateAIResponse(inputText);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date()
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error generating AI response:', error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I'm sorry, I'm having trouble responding right now. Please try again in a moment.",
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const suggestedQuestions = [
    "How can I manage stress?",
    "What are good coping strategies?",
    "How do I improve my mood?",
    "When should I seek professional help?",
    "How can I support a friend?"
  ];

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-purple-600 via-purple-700 to-purple-800 hover:from-purple-700 hover:via-purple-800 hover:to-purple-900 text-white rounded-3xl shadow-2xl flex items-center justify-center transition-all duration-300 z-50 touch-target"
        whileHover={{ scale: 1.1, rotate: 5 }}
        whileTap={{ scale: 0.9 }}
      >
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" />
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-end justify-center z-40 md:items-center p-2 sm:p-4"
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              className="w-full max-w-sm sm:max-w-md h-[90vh] sm:h-[600px] md:h-[600px] bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl flex flex-col border border-white/20"
            >
              {/* Modern Header */}
              <div className="flex items-center justify-between p-4 sm:p-6 bg-gradient-to-r from-purple-600 via-purple-700 to-purple-800 text-white rounded-t-3xl">
                <div className="flex items-center space-x-3">
                  <motion.div 
                    className="w-8 h-8 sm:w-10 sm:h-10 bg-white/20 rounded-2xl flex items-center justify-center"
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="font-bold text-base sm:text-lg">Health AI Assistant</h3>
                    <p className="text-xs sm:text-sm text-purple-100">Always here to help</p>
                  </div>
                </div>
                <motion.button
                  onClick={() => setIsOpen(false)}
                  className="text-white/80 hover:text-white transition-colors p-2 touch-target-small rounded-xl hover:bg-white/10"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X className="w-5 h-5 sm:w-6 sm:h-6" />
                </motion.button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-gradient-to-br from-slate-50 to-white">
                <AnimatePresence>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] sm:max-w-[80%] px-4 sm:px-5 py-3 sm:py-4 rounded-3xl ${
                          message.sender === 'user'
                            ? 'bg-gradient-to-r from-purple-600 to-purple-700 text-white shadow-lg'
                            : 'bg-white text-slate-800 shadow-lg border border-white/50'
                        }`}
                      >
                        <p className="text-sm sm:text-base leading-relaxed">{message.text}</p>
                        <p className={`text-xs mt-2 ${message.sender === 'user' ? 'text-purple-100' : 'text-slate-500'}`}>
                          {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Loading Indicator */}
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex justify-start"
                  >
                    <div className="bg-white text-slate-800 max-w-[85%] sm:max-w-[80%] px-4 sm:px-5 py-3 sm:py-4 rounded-3xl shadow-lg border border-white/50">
                      <div className="flex items-center space-x-3">
                        <div className="w-5 h-5 border-2 border-purple-500/30 border-t-purple-600 rounded-full animate-spin"></div>
                        <span className="text-sm sm:text-base">AI is thinking...</span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Connection Error Indicator */}
                {connectionError && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-center"
                  >
                    <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 rounded-2xl px-4 py-3 shadow-lg">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                        <p className="text-xs text-amber-800 font-medium">
                          Connection issues detected. Responses may be limited.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Suggested Questions */}
                {messages.length === 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-3"
                  >
                    <p className="text-xs text-slate-500 text-center font-medium">Suggested questions:</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {suggestedQuestions.map((question, index) => (
                        <motion.button
                          key={index}
                          onClick={() => setInputText(question)}
                          className="text-xs bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 px-3 py-2 rounded-full hover:from-purple-200 hover:to-pink-200 transition-all duration-200 border border-purple-200 touch-target-small font-medium"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: index * 0.1 }}
                        >
                          {question}
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Modern Input */}
              <div className="p-4 sm:p-6 border-t border-white/20 bg-white/80 backdrop-blur-sm">
                <div className="flex space-x-3">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="flex-1 px-4 py-3 bg-white/80 backdrop-blur-sm border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-purple-500/30 focus:border-purple-500 shadow-sm text-sm sm:text-base transition-all duration-200"
                    disabled={isLoading}
                  />
                  <motion.button
                    onClick={handleSendMessage}
                    disabled={!inputText.trim() || isLoading}
                    className="px-4 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-2xl hover:from-purple-700 hover:to-purple-800 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center touch-target shadow-lg"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Send className="w-5 h-5 sm:w-6 sm:h-6" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
} 