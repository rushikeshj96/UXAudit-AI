"use client";

import { useRef, useState, KeyboardEvent, ClipboardEvent } from "react";

interface OTPInputProps {
  length?: number;
  onComplete: (code: string) => void;
  isLoading?: boolean;
}

export default function OTPInput({ length = 6, onComplete, isLoading = false }: OTPInputProps) {
  const [code, setCode] = useState<string[]>(Array(length).fill(""));
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const processInput = (e: React.ChangeEvent<HTMLInputElement>, slot: number) => {
    const num = e.target.value;
    if (/[^0-9]/.test(num)) return;
    const newCode = [...code];
    newCode[slot] = num;
    setCode(newCode);

    if (slot !== length - 1 && num !== "") {
      inputs.current[slot + 1]?.focus();
    }

    if (newCode.every((digit) => digit !== "")) {
      onComplete(newCode.join(""));
    }
  };

  const onKeyUp = (e: KeyboardEvent<HTMLInputElement>, slot: number) => {
    if (e.key === "Backspace" && !code[slot] && slot !== 0) {
      const newCode = [...code];
      newCode[slot - 1] = "";
      setCode(newCode);
      inputs.current[slot - 1]?.focus();
    }
  };

  const handlePaste = (e: ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text/plain").slice(0, length).replace(/[^0-9]/g, "");
    if (!pastedData) return;

    const newCode = [...code];
    for (let i = 0; i < length; i++) {
      newCode[i] = pastedData[i] || "";
    }
    setCode(newCode);

    const nextEmptyIndex = newCode.findIndex((val) => val === "");
    const focusIndex = nextEmptyIndex === -1 ? length - 1 : nextEmptyIndex;
    inputs.current[focusIndex]?.focus();

    if (newCode.every((digit) => digit !== "")) {
      onComplete(newCode.join(""));
    }
  };

  return (
    <div className="flex gap-2 sm:gap-3 justify-center">
      {code.map((num, idx) => (
        <input
          key={idx}
          ref={(el) => {
            inputs.current[idx] = el;
          }}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={num}
          autoFocus={idx === 0}
          disabled={isLoading}
          onChange={(e) => processInput(e, idx)}
          onKeyUp={(e) => onKeyUp(e, idx)}
          onPaste={handlePaste}
          className={`w-12 h-14 sm:w-14 sm:h-16 text-center text-xl sm:text-2xl font-bold bg-background border rounded-xl focus:outline-none focus:ring-2 focus:ring-violet-600/50 transition-all ${
            num ? "border-violet-600 shadow-[0_0_15px_rgba(108,71,255,0.15)]" : "border-border"
          } ${isLoading ? "opacity-50 cursor-not-allowed" : ""}`}
        />
      ))}
    </div>
  );
}
