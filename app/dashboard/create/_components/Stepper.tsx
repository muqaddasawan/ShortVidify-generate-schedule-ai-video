import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

interface StepperProps {
  currentStep: number;
}

const steps = [
  "Niche",
  "Voice",
  "Script",
  "Visuals",
  "Music",
  "Review"
];

export function Stepper({ currentStep }: StepperProps) {
  return (
    <div className="flex flex-row items-center justify-between w-full relative">
      <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-gray-200 z-0" />
      <div 
        className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-primary z-0 transition-all duration-300" 
        style={{ width: `${((Math.min(currentStep, steps.length) - 1) / (steps.length - 1)) * 100}%` }}
      />

      {steps.map((step, index) => {
        const stepNumber = index + 1;
        const isActive = currentStep === stepNumber;
        const isCompleted = currentStep > stepNumber;

        return (
          <div key={step} className="flex flex-col items-center relative z-10 bg-gray-50 px-2">
            <div
              className={cn(
                "w-10 h-10 flex items-center justify-center rounded-full border-2 transition-all duration-300",
                isActive
                  ? "border-primary text-primary bg-white shadow-sm ring-4 ring-primary/10"
                  : isCompleted
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-gray-300 bg-white text-gray-400"
              )}
            >
              {isCompleted ? <Check className="w-5 h-5" /> : <span className="text-sm font-semibold">{stepNumber}</span>}
            </div>
            <span
              className={cn(
                "absolute top-12 text-xs font-medium w-max",
                isActive || isCompleted ? "text-gray-900" : "text-gray-400"
              )}
            >
              {step}
            </span>
          </div>
        );
      })}
    </div>
  );
}
