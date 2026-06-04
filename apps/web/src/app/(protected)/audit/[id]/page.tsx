"use client";

import React, { useState, useRef, useEffect } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Image as ImageIcon, Bot, User, Sparkles, ChevronDown } from "lucide-react";
import { AuditResultCard } from "@/components/audit/AuditResultCard";

// Mock conversation
type Message = {
  id: string;
  role: "user" | "ai";
  content: string | React.ReactNode;
  timestamp: string;
};

export default function AuditSessionPage() {
  const params = useParams();
  const id = params.id as string;
  
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  // Initialize with the audit result
  useEffect(() => {
    // Simulated API response delay
    const timer = setTimeout(() => {
      setMessages([
        {
          id: "msg-1",
          role: "ai",
          content: (
            <div className="space-y-4 w-full">
              <p>I've finished analyzing your design. Here is the comprehensive UX Audit report:</p>
              <AuditResultCard 
                scores={{
                  overall: 78,
                  visual: 82,
                  accessibility: 65,
                  usability: 75,
                  conversion: 88
                }} 
              />
              <p className="mt-4">You can ask me follow-up questions, like "How can I improve the accessibility score?" or "Suggest a better color palette."</p>
            </div>
          ),
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }, 500);
    
    return () => clearTimeout(timer);
  }, []);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = () => {
    if (!input.trim()) return;

    const newUserMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInput("");
    setIsTyping(true);

    // Mock AI response
    setTimeout(() => {
      let aiContent = "";
      const lowerInput = input.toLowerCase();
      
      if (lowerInput.includes("accessibility")) {
        aiContent = "To improve accessibility from 65 to 90+, you should:\n\n1. **Increase Contrast:** The primary button (#a78bfa on #ffffff) has a contrast ratio of 2.8:1. It needs to be at least 4.5:1. Try using a darker violet like #6C47FF.\n2. **Add ARIA Labels:** Several icon-only buttons are missing `aria-label` attributes.\n3. **Focus States:** The keyboard focus rings are currently disabled (`outline: none`). Restore them using Tailwind's `focus-visible:ring-2` utility.";
      } else if (lowerInput.includes("cta") || lowerInput.includes("conversion")) {
        aiContent = "Your conversion score is already quite strong (88). However, to push it further, consider moving the 'Sign Up Free' CTA above the fold on mobile devices. Currently, users have to scroll past the feature grid to find it.";
      } else {
        aiContent = "That's a great point. Based on UX best practices, you should also ensure that your interactive elements have clear hover and active states. Would you like me to generate a specific CSS code snippet to fix that?";
      }

      const newAiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "ai",
        content: aiContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages((prev) => [...prev, newAiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full relative">
      
      {/* Top Header */}
      <div className="absolute top-0 w-full h-14 bg-background/80 backdrop-blur-md border-b border-border z-10 flex items-center justify-between px-4">
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 text-sm font-medium text-foreground hover:bg-secondary px-2 py-1.5 rounded-md transition-colors">
            Audit Session <span className="text-muted-foreground">#{id.substring(0, 6)}</span> <ChevronDown size={14} />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <button className="px-3 py-1.5 text-xs font-medium bg-secondary text-foreground rounded-md hover:bg-secondary/80 transition-colors">
            Share
          </button>
          <button className="px-3 py-1.5 text-xs font-medium bg-foreground text-background rounded-md hover:bg-foreground/90 transition-colors">
            Export
          </button>
        </div>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 overflow-y-auto pt-20 pb-32 px-4 md:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          
          {messages.length === 0 && (
            <div className="flex items-center justify-center h-full min-h-[400px]">
              <div className="flex flex-col items-center gap-4 text-muted-foreground">
                <div className="p-3 bg-violet-500/10 rounded-full animate-pulse">
                  <Sparkles size={24} className="text-violet-500" />
                </div>
                <p>Generating your comprehensive UX Audit...</p>
              </div>
            </div>
          )}

          {messages.map((msg) => (
            <motion.div 
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                msg.role === 'ai' ? 'bg-violet-600 text-white' : 'bg-secondary text-muted-foreground'
              }`}>
                {msg.role === 'ai' ? <Bot size={18} /> : <User size={18} />}
              </div>
              
              <div className={`flex flex-col gap-1 max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mb-1">
                  <span>{msg.role === 'ai' ? 'UXAudit AI' : 'You'}</span>
                  <span>•</span>
                  <span>{msg.timestamp}</span>
                </div>
                
                <div className={`prose prose-sm dark:prose-invert max-w-none ${
                  msg.role === 'user' 
                    ? 'bg-secondary text-foreground px-4 py-3 rounded-2xl rounded-tr-sm'
                    : ''
                }`}>
                  {typeof msg.content === 'string' ? (
                    <div className="whitespace-pre-wrap leading-relaxed">{msg.content}</div>
                  ) : (
                    msg.content
                  )}
                </div>
              </div>
            </motion.div>
          ))}

          {isTyping && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-4"
            >
              <div className="w-8 h-8 rounded-full bg-violet-600 text-white flex items-center justify-center shrink-0">
                <Bot size={18} />
              </div>
              <div className="flex flex-col gap-1 items-start">
                <div className="text-xs text-muted-foreground mb-1">UXAudit AI</div>
                <div className="flex items-center gap-1.5 h-8">
                  <div className="w-2 h-2 rounded-full bg-violet-500 animate-bounce" style={{ animationDelay: "0ms" }}></div>
                  <div className="w-2 h-2 rounded-full bg-violet-500 animate-bounce" style={{ animationDelay: "150ms" }}></div>
                  <div className="w-2 h-2 rounded-full bg-violet-500 animate-bounce" style={{ animationDelay: "300ms" }}></div>
                </div>
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Chat Input Area */}
      <div className="absolute bottom-0 w-full bg-gradient-to-t from-background via-background to-transparent pt-10 pb-6 px-4 md:px-8">
        <div className="max-w-4xl mx-auto relative">
          <div className="flex items-end gap-2 bg-card border border-border shadow-card rounded-2xl p-2 focus-within:ring-2 focus-within:ring-violet-500/20 focus-within:border-violet-500 transition-all">
            <button className="p-3 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-xl transition-colors shrink-0">
              <ImageIcon size={20} />
            </button>
            <textarea 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask a follow-up question or suggest redesigns..."
              className="flex-1 max-h-32 min-h-[44px] bg-transparent border-0 focus:ring-0 resize-none py-3 px-2 text-sm placeholder:text-muted-foreground/70"
              rows={1}
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className={`p-3 rounded-xl transition-all shrink-0 ${
                input.trim() && !isTyping
                  ? "bg-violet-600 text-white hover:bg-violet-700 shadow-glow" 
                  : "bg-secondary text-muted-foreground"
              }`}
            >
              <Send size={18} className={input.trim() && !isTyping ? "translate-x-0.5 -translate-y-0.5 transition-transform" : ""} />
            </button>
          </div>
          <div className="text-center mt-3">
            <p className="text-[11px] text-muted-foreground/70">
              UXAudit AI can make mistakes. Consider verifying critical accessibility guidelines (WCAG).
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
