
import React, { useState, useRef, useEffect } from 'react';
import { streamChatWithAI } from '../services/geminiService';
import { ChatMessage } from '../types';

interface AIChatbotProps {
  isOpen: boolean;
  onClose: () => void;
}

const AIChatbot: React.FC<AIChatbotProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isTyping) return;

    const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    const modelMessage: ChatMessage = { role: 'model', parts: [{ text: '' }] };
    setMessages(prev => [...prev, modelMessage]);

    let fullResponse = '';
    const responseStream = streamChatWithAI(messages, input);

    for await (const chunk of responseStream) {
      fullResponse += chunk;
      setMessages(prev => {
        const last = prev[prev.length - 1];
        const updated = { ...last, parts: [{ text: fullResponse }] };
        return [...prev.slice(0, -1), updated];
      });
    }

    setIsTyping(false);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 w-96 h-[550px] glass shadow-2xl rounded-3xl z-[100] flex flex-col border border-indigo-500/20 overflow-hidden animate-in slide-in-from-bottom-10 duration-300">
      <div className="bg-gradient-to-r from-indigo-600 to-violet-700 p-5 flex items-center justify-between text-white">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-md">
            <i className="fa-solid fa-robot text-lg"></i>
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-tight">SkillBridge AI</h3>
            <div className="flex items-center text-[10px] opacity-80">
              <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mr-1.5 animate-pulse"></span>
              Online & Ready
            </div>
          </div>
        </div>
        <button onClick={onClose} className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-lg transition-colors">
          <i className="fa-solid fa-xmark"></i>
        </button>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 bg-slate-50/50 dark:bg-slate-900/50 no-scrollbar">
        {messages.length === 0 && (
          <div className="text-center py-10">
            <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="fa-solid fa-comments text-2xl"></i>
            </div>
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">Hello! I'm your SkillBridge assistant. How can I help you today?</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {['How to start Upwork?', 'Review my roadmap', 'Career advice'].map(q => (
                <button 
                  key={q} 
                  onClick={() => { setInput(q); }}
                  className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full hover:border-indigo-500 transition-colors dark:text-slate-300"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] p-4 rounded-2xl text-sm font-medium leading-relaxed shadow-sm ${
              m.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-white dark:bg-slate-800 dark:text-slate-200 border border-slate-100 dark:border-slate-700 rounded-tl-none'
            }`}>
              {m.parts[0].text}
            </div>
          </div>
        ))}
        {isTyping && messages[messages.length-1]?.parts[0].text === '' && (
          <div className="flex justify-start">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-2xl rounded-tl-none border border-slate-100 dark:border-slate-700 flex space-x-1">
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></div>
              <div className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSend} className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex items-center space-x-3">
        <input 
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 bg-slate-100 dark:bg-slate-800 border-none rounded-xl px-4 py-2.5 text-sm dark:text-white outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-medium"
        />
        <button 
          type="submit"
          disabled={!input.trim() || isTyping}
          className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center hover:bg-indigo-700 transition-colors disabled:opacity-50"
        >
          <i className="fa-solid fa-paper-plane"></i>
        </button>
      </form>
    </div>
  );
};

export default AIChatbot;
