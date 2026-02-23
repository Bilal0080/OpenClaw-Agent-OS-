import React, { useState, useRef, useEffect } from 'react';
import { Message, Tier } from '../types';
import { TIERS } from '../constants';
import { generateResponse } from '../services/aiService';
import { Send, User, Bot, Loader2, Image as ImageIcon, Trash2, Search } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ChatInterfaceProps {
  selectedTier: Tier;
}

export const ChatInterface: React.FC<ChatInterfaceProps> = ({ selectedTier }) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const isLoaded = useRef(false);

  // Load history when tier changes
  useEffect(() => {
    isLoaded.current = false;
    const saved = localStorage.getItem(`chat_history_${selectedTier}`);
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved messages", e);
        setMessages([]);
      }
    } else {
      const tierConfig = TIERS.find(t => t.id === selectedTier);
      const welcomeMessage: Message = {
        id: 'welcome-' + Date.now(),
        role: 'model',
        content: `Hello! I am your **${tierConfig?.title}** at the **${selectedTier}** tier. How can I help you today?`,
        timestamp: Date.now(),
      };
      setMessages([welcomeMessage]);
    }
    isLoaded.current = true;
  }, [selectedTier]);

  // Save history whenever messages change
  useEffect(() => {
    if (isLoaded.current) {
      localStorage.setItem(`chat_history_${selectedTier}`, JSON.stringify(messages));
    }
  }, [messages, selectedTier]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleTierSearch = () => {
    const tierConfig = TIERS.find(t => t.id === selectedTier);
    if (tierConfig) {
      const searchPrompt = `Search for real-time information and latest updates about the ${tierConfig.name} (${tierConfig.title}) AI workforce tier.`;
      handleSend(searchPrompt);
    }
  };

  const handleSend = async (overrideInput?: string) => {
    const messageContent = overrideInput || input;
    if (!messageContent.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: messageContent,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await generateResponse(selectedTier, messageContent, messages);
      
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: response.text,
        timestamp: Date.now(),
        type: response.imageUrl ? 'image' : 'text',
        imageUrl: response.imageUrl,
        groundingLinks: response.groundingLinks,
      };

      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: "I encountered an error while processing your request. Please try again.",
        timestamp: Date.now(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearHistory = () => {
    if (window.confirm('Are you sure you want to clear the chat history for this tier?')) {
      const tierConfig = TIERS.find(t => t.id === selectedTier);
      const welcomeMessage: Message = {
        id: 'welcome-' + Date.now(),
        role: 'model',
        content: `Hello! I am your **${tierConfig?.title}** at the **${selectedTier}** tier. How can I help you today?`,
        timestamp: Date.now(),
      };
      setMessages([welcomeMessage]);
      localStorage.removeItem(`chat_history_${selectedTier}`);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl border border-black/5 overflow-hidden shadow-sm">
      {/* Chat Header */}
      <div className="px-6 py-4 border-bottom border-black/5 bg-black/5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center text-white">
            <Bot size={18} />
          </div>
          <div>
            <div className="text-sm font-bold tracking-tight">AI Employee</div>
            <div className="text-[10px] font-bold uppercase tracking-widest text-black/40">
              {selectedTier} Tier Active
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={handleTierSearch}
            className="p-2 text-black/20 hover:text-black transition-colors"
            title="Search Tier Info"
          >
            <Search size={16} />
          </button>
          <button 
            onClick={handleClearHistory}
            className="p-2 text-black/20 hover:text-red-500 transition-colors"
            title="Clear History"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 space-y-6 scroll-smooth"
      >
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-40">
            <Bot size={48} />
            <div>
              <p className="text-sm font-medium">Your AI Employee is ready.</p>
              <p className="text-xs">Ask anything to get started.</p>
            </div>
          </div>
        )}
        {messages.map((message) => (
          <div
            key={message.id}
            className={cn(
              "flex gap-4 max-w-[85%]",
              message.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
            )}
          >
            <div className={cn(
              "w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center",
              message.role === 'user' ? "bg-black text-white" : "bg-black/5 text-black"
            )}>
              {message.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>
            <div className={cn(
              "space-y-2",
              message.role === 'user' ? "items-end text-right" : "items-start"
            )}>
              <div className={cn(
                "p-4 rounded-2xl text-sm leading-relaxed",
                message.role === 'user' 
                  ? "bg-black text-white rounded-tr-none" 
                  : "bg-black/5 text-black rounded-tl-none"
              )}>
                <div className="markdown-body prose prose-sm max-w-none">
                  <ReactMarkdown>{message.content}</ReactMarkdown>
                </div>
                {message.imageUrl && (
                  <div className="mt-4 rounded-lg overflow-hidden border border-black/10">
                    <img 
                      src={message.imageUrl} 
                      alt="AI Generated" 
                      className="w-full h-auto"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                )}
                {message.groundingLinks && message.groundingLinks.length > 0 && (
                  <div className="mt-4 pt-4 border-t border-black/10 space-y-2">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-black/40">Sources</div>
                    <div className="flex flex-wrap gap-2">
                      {message.groundingLinks.map((link, i) => (
                        <a 
                          key={i}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[10px] font-medium bg-black/5 hover:bg-black/10 px-2 py-1 rounded-md transition-colors truncate max-w-[200px]"
                          title={link.title}
                        >
                          {link.title}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="text-[10px] font-medium text-black/30 uppercase tracking-widest">
                {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4 mr-auto">
            <div className="w-8 h-8 rounded-full bg-black/5 flex items-center justify-center text-black animate-pulse">
              <Bot size={16} />
            </div>
            <div className="p-4 rounded-2xl bg-black/5 flex items-center gap-2">
              <Loader2 size={16} className="animate-spin text-black/40" />
              <span className="text-xs font-medium text-black/40 uppercase tracking-widest">Thinking...</span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-6 border-t border-black/5 bg-white">
        <div className="relative flex items-center">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={(selectedTier === Tier.GOLD || selectedTier === Tier.PLATINUM) ? "Ask for analysis or generate an image..." : "Type your task here..."}
            className="w-full pl-4 pr-12 py-4 bg-black/5 border-none rounded-xl text-sm font-medium focus:ring-2 focus:ring-black/5 transition-all outline-none"
          />
          <button
            onClick={() => handleSend()}
            disabled={!input.trim() || isLoading}
            className="absolute right-2 p-2 bg-black text-white rounded-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
          >
            <Send size={18} />
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between px-1">
          <div className="flex gap-2">
            {(selectedTier === Tier.GOLD || selectedTier === Tier.PLATINUM) && (
              <>
                <button
                  onClick={() => setInput("Generate an image of: ")}
                  className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-black/5 hover:bg-black/10 text-[10px] font-bold uppercase tracking-widest text-black/60 transition-colors"
                >
                  <ImageIcon size={12} />
                  Generate Image
                </button>
                <div className="w-px h-3 bg-black/10 self-center mx-1" />
              </>
            )}
            <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-black/40 px-1">
              {(selectedTier === Tier.GOLD || selectedTier === Tier.PLATINUM) ? "Premium Features Active" : "Standard Chat"}
            </div>
          </div>
          <div className="text-[10px] font-bold uppercase tracking-widest text-black/20">
            Press Enter to send
          </div>
        </div>
      </div>
    </div>
  );
};
