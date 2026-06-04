"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import { Upload, Image as ImageIcon, X, Zap, ArrowRight, CheckCircle, Info, Sparkles } from "lucide-react";

export default function NewAuditPage() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [auditType, setAuditType] = useState<string[]>(["visual", "accessibility", "usability", "conversion"]);

  const handleFile = useCallback((f: File) => {
    if (!f.type.startsWith("image/")) return;
    setFile(f);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target?.result as string);
    reader.readAsDataURL(f);
  }, []);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) handleFile(f);
  }, [handleFile]);

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) handleFile(f);
  };

  const toggleAuditType = (type: string) => {
    setAuditType((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const auditTypes = [
    { id: "visual", label: "Visual Hierarchy", desc: "Layout, spacing, typography, color", color: "text-violet-600", bg: "bg-violet-600/10", border: "border-violet-600/30" },
    { id: "accessibility", label: "Accessibility", desc: "WCAG 2.1, contrast, touch targets", color: "text-green-500", bg: "bg-green-500/10", border: "border-green-500/30" },
    { id: "usability", label: "Usability", desc: "Navigation, forms, interactions", color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/30" },
    { id: "conversion", label: "Conversion", desc: "CTAs, trust signals, friction", color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-500/30" },
  ];

  return (
    <div className="p-8 max-w-3xl">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
          <Link href="/dashboard" className="hover:text-foreground transition-colors">Dashboard</Link>
          <span>/</span>
          <span className="text-foreground font-medium">New Audit</span>
        </div>
        <h1 className="font-display text-2xl font-bold mb-1">Create New Audit</h1>
        <p className="text-muted-foreground text-sm">Upload a screenshot to receive instant AI-powered UX analysis.</p>
      </div>

      {/* Upload Zone */}
      <div
        className={`relative rounded-2xl border-2 border-dashed transition-all duration-300 mb-6 overflow-hidden ${
          dragging
            ? "border-violet-600 bg-violet-600/5 scale-[1.01]"
            : preview
            ? "border-border bg-card"
            : "border-border bg-card hover:border-violet-600/50 hover:bg-violet-600/3"
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        {preview ? (
          <div className="relative">
            {/* Preview */}
            <img src={preview} alt="Preview" className="w-full max-h-80 object-contain bg-secondary/50 rounded-2xl" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-2xl opacity-0 hover:opacity-100 transition-opacity flex items-end p-4">
              <div className="flex gap-2 w-full">
                <label className="flex-1 text-center text-xs font-semibold text-white bg-white/20 hover:bg-white/30 py-2 px-3 rounded-lg cursor-pointer transition-colors">
                  Replace Image
                  <input type="file" accept="image/*" className="hidden" onChange={onInputChange} />
                </label>
                <button onClick={() => { setFile(null); setPreview(null); }} className="flex items-center gap-1.5 text-xs font-semibold text-white bg-red-500/70 hover:bg-red-500 py-2 px-3 rounded-lg transition-colors">
                  <X className="w-3.5 h-3.5" /> Remove
                </button>
              </div>
            </div>
            {/* File info */}
            <div className="flex items-center gap-3 px-4 py-3 border-t border-border">
              <ImageIcon className="w-4 h-4 text-violet-600" />
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-foreground truncate">{file?.name}</div>
                <div className="text-xs text-muted-foreground">{file ? (file.size / 1024).toFixed(0) : 0} KB · {file?.type}</div>
              </div>
              <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
            </div>
          </div>
        ) : (
          <label className="flex flex-col items-center justify-center py-16 px-8 cursor-pointer">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 ${dragging ? "bg-violet-600 shadow-[0_0_30px_rgba(108,71,255,0.5)]" : "bg-secondary"}`}>
              <Upload className={`w-7 h-7 ${dragging ? "text-white" : "text-muted-foreground"}`} />
            </div>
            <p className="font-display font-semibold text-lg text-foreground mb-1">
              {dragging ? "Drop your screenshot here" : "Drop screenshot here"}
            </p>
            <p className="text-sm text-muted-foreground mb-4">or click to browse · PNG, JPG, WEBP up to 10MB</p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Info className="w-3.5 h-3.5" />
              <span>You can also paste (Ctrl+V) a screenshot directly</span>
            </div>
            <input type="file" accept="image/png,image/jpg,image/jpeg,image/webp" className="hidden" onChange={onInputChange} />
          </label>
        )}
      </div>

      {/* Audit Type Selection */}
      <div className="rounded-2xl bg-card border border-border p-5 mb-6">
        <h3 className="font-display font-semibold text-sm mb-4 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-violet-600" />
          Audit Dimensions
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {auditTypes.map((type) => {
            const active = auditType.includes(type.id);
            return (
              <button
                key={type.id}
                onClick={() => toggleAuditType(type.id)}
                className={`relative flex items-start gap-3 p-3.5 rounded-xl border text-left transition-all duration-200 ${
                  active ? `${type.bg} ${type.border} border` : "border-border hover:border-border/80 hover:bg-secondary/50"
                }`}
              >
                <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 mt-0.5 flex items-center justify-center transition-all ${
                  active ? `${type.border} ${type.bg}` : "border-border"
                }`}>
                  {active && <div className={`w-2 h-2 rounded-full ${type.bg.replace("/10", "")} ${type.color.replace("text-", "bg-").replace("-500", "-500").replace("-600", "-600")}`} />}
                </div>
                <div className="min-w-0">
                  <div className={`text-sm font-semibold ${active ? type.color : "text-foreground"}`}>{type.label}</div>
                  <div className="text-xs text-muted-foreground leading-relaxed">{type.desc}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Generate Button */}
      <button
        disabled={!file || auditType.length === 0}
        className={`w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl text-base font-semibold transition-all duration-300 ${
          file && auditType.length > 0
            ? "text-white bg-violet-600 hover:bg-violet-700 shadow-[0_0_25px_rgba(108,71,255,0.4)] hover:shadow-[0_0_35px_rgba(108,71,255,0.5)] hover:-translate-y-0.5"
            : "text-muted-foreground bg-secondary cursor-not-allowed"
        }`}
      >
        <Zap className={`w-5 h-5 ${file ? "fill-white" : ""}`} />
        {file ? "Generate AI Audit" : "Upload a screenshot to begin"}
        {file && <ArrowRight className="w-4 h-4" />}
      </button>

      {file && (
        <p className="text-center text-xs text-muted-foreground mt-3">
          Your audit will be processed in approximately 30–60 seconds. You will be redirected to the report.
        </p>
      )}
    </div>
  );
}
