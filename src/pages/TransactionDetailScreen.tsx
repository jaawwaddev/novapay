import React, { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Search, BarChart2, Mic, ThumbsUp, ThumbsDown } from 'lucide-react';
import { TRANSACTIONS } from '../utils/data';
import { getFinancialInsight } from '../services/Service';
import { ChatMessage } from '../types/types';

export const TransactionDetailScreen: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const transaction = TRANSACTIONS.find(t => t.id === id);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial Insight Message
    if (transaction && messages.length === 0) {
      setMessages([
        {
          id: 'init',
          role: 'model',
          text: `Your balance decreased because of a $${transaction.amount.toFixed(2)} payment to ${transaction.name} on ${transaction.date}. Would you like me to show you the transaction details?`
        }
      ]);
    }
  }, [transaction, messages.length]);

  useEffect(() => {
      if(scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    const responseText = await getFinancialInsight(input);
    
    setIsLoading(false);
    setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'model', text: responseText || 'I apologize, I couldn\'t generate a response.' }]);
  };

  if (!transaction) return <div>Transaction not found</div>;

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-indigo-50/50 to-white">
      {/* Header */}
      <div className="px-6 pt-6 mb-6 flex items-center gap-4">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-slate-100 transition-colors">
          <ArrowLeft className="text-slate-800" size={24} />
        </button>
        <div className="flex-1" />
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto px-6 space-y-6 pb-4" ref={scrollRef}>
        
        {/* Initial Assistant Message */}
        <AnimatePresence>
          {messages.map((msg) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
            >
              <div className={`p-4 rounded-2xl max-w-[85%] text-sm leading-relaxed ${
                msg.role === 'user' 
                  ? 'bg-slate-900 text-white rounded-br-sm' 
                  : 'bg-white shadow-sm border border-slate-100 text-slate-700 rounded-bl-sm'
              }`}>
                {msg.text}
              </div>
              
              {/* Context Actions for Initial Message */}
              {msg.id === 'init' && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-4 w-full"
                >
                   <p className="text-xs text-slate-500 font-medium mb-3 ml-1">Suggested Actions</p>
                   <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
                     <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-100 text-xs font-semibold text-indigo-600 whitespace-nowrap">
                       <Search size={14} /> View Transaction History
                     </button>
                     <button className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm border border-slate-100 text-xs font-semibold text-rose-500 whitespace-nowrap">
                       <BarChart2 size={14} /> Analyze Money
                     </button>
                   </div>
                   
                   {/* Feedback Buttons */}
                   <div className="flex gap-4 mt-3 ml-1 text-slate-400">
                      <ThumbsUp size={16} className="cursor-pointer hover:text-indigo-500" />
                      <ThumbsDown size={16} className="cursor-pointer hover:text-rose-500" />
                   </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
            <motion.div initial={{opacity: 0}} animate={{opacity: 1}} className="flex items-center gap-2 text-slate-400 text-xs ml-4">
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-75" />
                <div className="w-2 h-2 bg-slate-400 rounded-full animate-bounce delay-150" />
            </motion.div>
        )}

        {/* Transaction Summary Card (Static context) */}
        <div className="mt-8 mb-4">
            <p className="text-sm font-medium text-slate-800 mb-3">Here's the transaction summary:</p>
            <div className="bg-white p-5 rounded-3xl shadow-sm border border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <img src={transaction.avatar} alt={transaction.name} className="w-12 h-12 rounded-full" />
                    <div>
                        <p className="font-bold text-slate-900">{transaction.name}</p>
                        <p className="text-xs text-slate-500">{transaction.date}</p>
                    </div>
                </div>
                <div className="text-right">
                    <p className="font-bold text-slate-900">${transaction.amount.toFixed(2)}</p>
                    <p className="text-xs text-slate-500">Transfer</p>
                </div>
            </div>
            
            <div className="bg-slate-100 p-4 rounded-xl mt-4">
                <p className="text-xs text-slate-600 font-medium mb-1">Would you like to dispute this payment or add a note to it?</p>
                 <div className="flex gap-4 mt-2 text-slate-400">
                      <ThumbsUp size={16} className="cursor-pointer hover:text-indigo-500" />
                      <ThumbsDown size={16} className="cursor-pointer hover:text-rose-500" />
                   </div>
            </div>
        </div>

        {/* Spacer for bottom input */}
        <div className="h-20" />
      </div>

      {/* Input Area */}
      <div className="px-6 py-4 bg-transparent">
        <div className="bg-white p-2 rounded-[2rem] shadow-lg shadow-indigo-100 border border-slate-100 flex items-center gap-2">
            <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Ask anything..."
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm px-4 text-slate-700 placeholder:text-slate-400"
            />
            <button className="p-2 text-slate-400 hover:text-slate-600">
                <Mic size={20} />
            </button>
            <button 
                onClick={handleSendMessage}
                className="px-8 py-3 bg-white text-slate-900 rounded-full border border-slate-200 hover:bg-slate-50 transition-colors shadow-md font-semibold text-sm"
            >
                Send
            </button>
        </div>
      </div>
    </div>
  );
};
