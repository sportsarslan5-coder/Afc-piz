
import React, { useState, useEffect, useRef } from 'react';
import { X, Send, Bot, Loader2, Sparkles } from 'lucide-react';
import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { motion as MotionOriginal, AnimatePresence } from 'framer-motion';
import { MENU_ITEMS, DEALS, PHONE_NUMBERS, ADDRESS, OPENING_HOURS } from '../constants';

// Fix missing types for framer-motion to match other components
const motion = MotionOriginal as any;

// Construct system context
const CONTEXT = `
You are 'BiteBot', the friendly and helpful AI assistant for "Community Bites - AFC Pizza", a fast food restaurant in Bajwat.
Your goal is to assist customers with their orders, answer questions about the menu, and provide restaurant information.

RESTAURANT DETAILS:
- Address: ${ADDRESS}
- Opening Hours: ${OPENING_HOURS} (7 Days a Week)
- Contact Numbers: ${PHONE_NUMBERS.join(', ')}

MENU ITEMS:
${MENU_ITEMS.map(i => `- ${i.name} (${i.category}): Rs. ${i.price || 'Varies'}${i.variants ? ' (Sizes available)' : ''} ${i.description ? '- ' + i.description : ''}`).join('\n')}

DEALS:
${DEALS.map(d => `- ${d.name}: ${d.description} (Rs. ${d.price})`).join('\n')}

GUIDELINES:
1. Be polite, enthusiastic, and concise (keep answers under 40 words unless asked for a list).
2. Use emojis 🍕🍔🥗 occasionally to be friendly.
3. If a user wants to place an order, guide them to use the "Add to Cart" buttons or the WhatsApp button on the site. You CANNOT place orders directly.
4. Suggest deals if they seem undecided.
5. If asked about delivery, confirm we deliver and mention the phone numbers.
`;

const AIChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model', text: string }[]>([
    { role: 'model', text: 'Hi! 👋 I\'m BiteBot. Hungry? Ask me about our menu, deals, or opening hours!' }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSendMessage = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
          systemInstruction: CONTEXT,
        },
        history: messages.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        }))
      });

      // Correct API usage: sendMessageStream takes an object with message property
      const result = await chat.sendMessageStream({ message: userMessage });
      
      let fullResponse = "";
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of result) {
        const text = (chunk as GenerateContentResponse).text;
        if (text) {
          fullResponse += text;
          setMessages(prev => {
            const newMessages = [...prev];
            newMessages[newMessages.length - 1].text = fullResponse;
            return newMessages;
          });
        }
      }
    } catch (error) {
      console.error("Chat Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Oops! I'm having trouble connecting to the kitchen. Please try again later. 😓" }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-6 w-80 sm:w-96 h-[500px] max-h-[70vh] bg-brand-darker border border-brand-orange/30 rounded-2xl shadow-2xl flex flex-col z-[45] overflow-hidden"
          >
            {/* Header */}
            <div className="bg-brand-orange/10 p-4 border-b border-white/10 flex justify-between items-center backdrop-blur-md">
              <div className="flex items-center gap-3">
                <div className="bg-brand-orange p-2 rounded-full">
                  <Bot size={20} className="text-black" />
                </div>
                <div>
                  <h3 className="font-bold text-white font-heading">BiteBot AI</h3>
                  <p className="text-xs text-brand-orange flex items-center gap-1">
                    <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Online
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4 bg-brand-darker/50">
              {messages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div 
                    className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                      msg.role === 'user' 
                        ? 'bg-brand-orange text-black rounded-tr-none font-medium' 
                        : 'bg-white/10 text-gray-200 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none flex items-center gap-2">
                    <Loader2 size={16} className="animate-spin text-brand-orange" />
                    <span className="text-xs text-gray-400">Typing...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-white/10 bg-brand-darker">
              <div className="relative flex items-center gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about pizzas, deals..."
                  className="w-full bg-black/40 border border-white/10 rounded-full py-3 pl-4 pr-12 text-white focus:outline-none focus:border-brand-orange/50 text-sm"
                />
                <button 
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="absolute right-1 bg-brand-orange p-2 rounded-full text-black hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={16} />
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      {!isOpen && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.1 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-24 right-6 bg-brand-darker border border-brand-orange text-brand-orange p-3 rounded-full shadow-lg z-40 group"
        >
          <Sparkles size={24} />
          <span className="absolute right-full mr-2 top-1/2 -translate-y-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Ask AI Assistant
          </span>
        </motion.button>
      )}
    </>
  );
};

export default AIChatBot;
