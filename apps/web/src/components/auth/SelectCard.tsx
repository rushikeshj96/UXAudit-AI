"use client";

import { LucideIcon } from "lucide-react";

interface SelectCardProps {
  id: string;
  icon: LucideIcon;
  title: string;
  selected: boolean;
  onClick: (id: string) => void;
}

export default function SelectCard({ id, icon: Icon, title, selected, onClick }: SelectCardProps) {
  return (
    <button
      onClick={() => onClick(id)}
      type="button"
      className={`relative w-full p-4 rounded-xl border text-left transition-all duration-300 flex items-center gap-3 ${
        selected
          ? "border-violet-600 bg-violet-600/10 shadow-[0_0_15px_rgba(108,71,255,0.15)]"
          : "border-border bg-card hover:border-violet-600/30 hover:bg-secondary/50"
      }`}
    >
      <div
        className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
          selected ? "bg-violet-600 text-white" : "bg-secondary text-muted-foreground"
        }`}
      >
        <Icon className="w-5 h-5" />
      </div>
      <span className={`font-medium text-sm transition-colors ${selected ? "text-violet-600" : "text-foreground"}`}>
        {title}
      </span>
      {selected && (
        <div className="absolute top-1/2 right-4 -translate-y-1/2 w-2 h-2 rounded-full bg-violet-600 shadow-[0_0_8px_rgba(108,71,255,0.8)]" />
      )}
    </button>
  );
}
