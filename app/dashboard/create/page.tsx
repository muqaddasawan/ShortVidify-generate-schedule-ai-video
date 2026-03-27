"use client";

import { useState } from "react";
import { Stepper } from "./_components/Stepper";
import { NicheSelection, NicheData } from "./_components/NicheSelection";
import { VoiceSelection, VoiceData } from "./_components/VoiceSelection";
import { ScriptSelection, ScriptData } from "./_components/ScriptSelection";
import { VisualSelection, VisualData } from "./_components/VisualSelection";
import { MusicSelection, MusicData } from "./_components/MusicSelection";
import { ReviewStep } from "./_components/ReviewStep";
import { Button } from "@/components/ui/button";

interface FormState {
  niche: NicheData | null;
  voice: VoiceData | null;
  script: ScriptData | null;
  visual: VisualData | null;
  music: MusicData | null;
  // future steps will add more fields here
}

const TOTAL_STEPS = 6;

export default function CreateSeriesPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormState>({
    niche: null,
    voice: null,
    script: { type: "ai", text: "" },
    visual: { ratio: "9:16", style: "", captionStyle: "", customPrompt: "" },
    music: { type: "none", volume: 20 }
  });

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  // Determine if the "Continue" button should be enabled based on current step
  const isContinueEnabled = () => {
    if (currentStep === 1) {
      return formData.niche !== null && (
        (formData.niche.type === "available" && formData.niche.value.length > 0) ||
        (formData.niche.type === "custom" && formData.niche.value.trim().length > 0)
      );
    }
    if (currentStep === 2) {
      return formData.voice !== null && formData.voice.language.length > 0 && formData.voice.voiceId.length > 0;
    }
    if (currentStep === 3) {
      return formData.script !== null && formData.script.text.trim().length > 0;
    }
    if (currentStep === 4) {
      const hasStyle = formData.visual !== null && (formData.visual.style.length > 0 || formData.visual.customPrompt.trim().length > 0);
      const hasCaption = formData.visual !== null && formData.visual.captionStyle.length > 0;
      return hasStyle && hasCaption;
    }
    if (currentStep === 5) {
      if (formData.music?.type === "library") return !!formData.music.trackId;
      if (formData.music?.type === "custom") return !!formData.music.customFile;
      return true; // "none" handles no selection
    }
    return true; // placeholder for other steps
  };

  return (
    <div className="w-full max-w-5xl mx-auto py-6 animate-in fade-in duration-500 min-h-[calc(100vh-8rem)] flex flex-col">
      {/* Stepper Section */}
      <div className="mb-14 px-4 sm:px-8 shrink-0">
        <Stepper currentStep={currentStep} />
      </div>

      {/* Step Content Section */}
      <div className="px-4 w-full flex-1">
        {currentStep === 1 && (
          <NicheSelection 
            value={formData.niche} 
            onChange={(niche) => setFormData(prev => {
              const nicheChanged = prev.niche?.value !== niche?.value || prev.niche?.type !== niche?.type;
              return {
                ...prev,
                niche,
                ...(nicheChanged && { script: { type: "ai", text: "" } })
              };
            })} 
          />
        )}
        
        {currentStep === 2 && (
          <VoiceSelection
            value={formData.voice}
            onChange={(voice) => setFormData(prev => ({ ...prev, voice }))}
          />
        )}

        {currentStep === 3 && (
          <ScriptSelection
            value={formData.script}
            onChange={(script) => setFormData(prev => ({ ...prev, script }))}
          />
        )}

        {currentStep === 4 && (
          <VisualSelection
            value={formData.visual}
            onChange={(visual) => setFormData(prev => ({ ...prev, visual }))}
          />
        )}

        {currentStep === 5 && (
          <MusicSelection
            value={formData.music}
            onChange={(music) => setFormData(prev => ({ ...prev, music }))}
          />
        )}

        {currentStep === 6 && (
          <ReviewStep 
            formData={formData}
            onExport={() => window.location.href = "/dashboard"} 
          />
        )}
      </div>

      {/* Navigation Footer */}
      {currentStep < 6 && (
        <div className="mt-10 px-4 w-full max-w-4xl mx-auto flex justify-between items-center shrink-0 border-t border-gray-200 pt-6 pb-4">
          <Button 
            variant="outline" 
            size="lg" 
            onClick={handleBack} 
            disabled={currentStep === 1}
            className="px-8 text-base h-12 rounded-full font-medium transition-all"
          >
            Back
          </Button>
          <Button 
            size="lg" 
            onClick={handleNext} 
            disabled={!isContinueEnabled() || currentStep === TOTAL_STEPS}
            className="px-8 text-base h-12 rounded-full font-medium transition-all"
          >
            {currentStep === TOTAL_STEPS - 1 ? 'Review Video' : 'Continue'}
          </Button>
        </div>
      )}
    </div>
  );
}
