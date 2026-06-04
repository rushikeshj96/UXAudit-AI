"use client";

interface StepProgressProps {
  currentStep: number;
  totalSteps: number;
}

export default function StepProgress({ currentStep, totalSteps }: StepProgressProps) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {Array.from({ length: totalSteps }).map((_, i) => {
        const step = i + 1;
        const isActive = step === currentStep;
        const isCompleted = step < currentStep;

        return (
          <div
            key={step}
            className={`h-1 flex-1 rounded-full transition-all duration-500 ${
              isActive
                ? "bg-violet-600 shadow-[0_0_8px_rgba(108,71,255,0.6)]"
                : isCompleted
                ? "bg-violet-600/40"
                : "bg-secondary"
            }`}
          />
        );
      })}
    </div>
  );
}
