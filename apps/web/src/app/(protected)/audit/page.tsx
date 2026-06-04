"use client";

import React, { useState, useRef, useCallback } from "react";
import { useRouter } from "next/navigation";
import { UploadCloud, ImageIcon, Loader2, Sparkles, Wand2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function NewAuditPage() {
  const router = useRouter();
  const [isDragging, setIsDragging] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const processFile = (selectedFile: File) => {
    if (!selectedFile.type.startsWith("image/")) return;
    setFile(selectedFile);
    // Simulate API call and redirect
    setIsAnalyzing(true);
    setTimeout(() => {
      // We would normally upload the image and get an Audit ID here
      const mockId = Math.random().toString(36).substring(7);
      router.push(`/audit/${mockId}`);
    }, 2500);
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0]);
    }
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0]);
    }
  };

  // Handle paste events
  React.useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      if (e.clipboardData?.files?.length) {
        processFile(e.clipboardData.files[0]);
      }
    };
    window.addEventListener("paste", handlePaste);
    return () => window.removeEventListener("paste", handlePaste);
  }, []);

  const suggestions = [
    "SaaS Landing Page",
    "Mobile Checkout Flow",
    "Onboarding Screen",
    "Pricing Page Layout"
  ];

  return (
    <div className="flex-1 flex flex-col items-center justify-center p-8 h-full">
      
      <div className="w-full max-w-3xl flex flex-col items-center space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center justify-center p-3 bg-violet-500/10 rounded-2xl mb-2"
          >
            <Sparkles className="w-8 h-8 text-violet-600 dark:text-violet-400" />
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-display font-bold tracking-tight"
          >
            What should we analyze today?
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground max-w-xl mx-auto"
          >
            Upload a UI screenshot or paste an image to get an instant AI-powered UX audit.
          </motion.p>
        </div>

        {/* Upload Zone */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="w-full"
        >
          <div 
            onClick={() => !isAnalyzing && fileInputRef.current?.click()}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`
              relative overflow-hidden w-full p-12 flex flex-col items-center justify-center gap-4 rounded-3xl border-2 border-dashed transition-all cursor-pointer
              ${isDragging ? 'border-violet-500 bg-violet-500/5 scale-[1.02]' : 'border-border bg-card/50 hover:bg-card hover:border-violet-400/50 hover:shadow-glow'}
              ${isAnalyzing ? 'pointer-events-none' : ''}
            `}
          >
            <input 
              type="file" 
              className="hidden" 
              ref={fileInputRef} 
              accept="image/png, image/jpeg, image/webp"
              onChange={handleFileChange}
            />

            <AnimatePresence mode="wait">
              {isAnalyzing ? (
                <motion.div 
                  key="analyzing"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center text-center space-y-6"
                >
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full animate-ping bg-violet-500/30 opacity-75"></div>
                    <div className="relative bg-violet-500 p-4 rounded-full text-white shadow-glow">
                      <Wand2 size={32} className="animate-pulse" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-display font-semibold gradient-text">Analyzing UI...</h3>
                    <p className="text-muted-foreground text-sm flex items-center justify-center gap-2">
                      <Loader2 size={14} className="animate-spin" />
                      Evaluating visual hierarchy and accessibility
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div 
                  key="upload"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center text-center space-y-4"
                >
                  <div className="p-4 bg-secondary rounded-full text-muted-foreground">
                    <UploadCloud size={32} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-1">Upload or drop an image</h3>
                    <p className="text-muted-foreground text-sm">
                      Supports PNG, JPG, or WebP. You can also paste from clipboard.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Suggestions */}
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 w-full max-w-2xl"
        >
          {suggestions.map((suggestion, i) => (
            <button 
              key={i}
              className="px-4 py-2 rounded-full border border-border bg-card text-sm font-medium hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground shadow-sm"
            >
              {suggestion}
            </button>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
