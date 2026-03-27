"use client";

import { useState } from "react";
import { Sparkles, PenLine, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";

export interface ScriptData {
  type: "ai" | "custom";
  text: string;
}

const MOCK_SCRIPTS = [
  "Did you know that honey never spoils? Archaeologists have found pots of honey in ancient Egyptian tombs that are over 3,000 years old and still perfectly safe to eat!\n\nThis is because honey's low moisture content and acidic pH present a hostile environment for bacteria and microorganisms.\n\nLike and subscribe for more amazing daily facts!",
  "Here's a crazy fact about space! If two pieces of the same type of metal touch in space, they will bond together permanently. This is known as cold welding.\n\nIt happens because the atoms of the individual pieces of metal have no way of knowing that they are not part of the same piece of metal!\n\nSubscribe for more space secrets!",
  "Want to boost your productivity? Try the Pomodoro Technique!\n\nWork for 25 minutes, then take a 5-minute break. After four cycles, take a longer 15-30 minute break. This method keeps your brain fresh and focused throughout the day.\n\nHit the like button if you found this helpful and subscribe for more tips!",
  "Have you ever noticed that the color red makes you feel hungry? That's why so many fast-food chains use red in their logos!\n\nColor psychology plays a huge role in marketing, tapping into our subconscious desires before we even realize it.\n\nFollow for more psychology secrets!",
  "If you want to grow rapidly on social media, you need an undeniable hook within the first 3 seconds.\n\nCut the fluff, start mid-sentence, and create a gap of curiosity that viewers HAVE to stick around to fill.\n\nSave this video and apply it to your next post!"
];

interface ScriptSelectionProps {
  value: ScriptData | null;
  onChange: (value: ScriptData) => void;
}

export function ScriptSelection({ value, onChange }: ScriptSelectionProps) {
  const [activeType, setActiveType] = useState<"ai" | "custom">(value?.type || "ai");
  const [userText, setUserText] = useState(value?.type === "custom" ? value.text : "");
  const [aiText, setAiText] = useState(value?.type === "ai" ? value.text : "");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleTypeSelect = (type: "ai" | "custom") => {
    setActiveType(type);
    if (type === "ai") {
      onChange({ type: "ai", text: aiText });
    } else {
      onChange({ type: "custom", text: userText });
    }
  };

  const handleUserTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setUserText(text);
    if (activeType === "custom") {
      onChange({ type: "custom", text });
    }
  };

  const handleAiTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setAiText(text);
    if (activeType === "ai") {
      onChange({ type: "ai", text });
    }
  };

  const handleGenerateScript = async () => {
    setIsGenerating(true);
    // Mock API generation delay
    setTimeout(() => {
      // Pick a random script distinct from the current one (if possible)
      let nextScript = MOCK_SCRIPTS[Math.floor(Math.random() * MOCK_SCRIPTS.length)];
      if (nextScript === aiText && MOCK_SCRIPTS.length > 1) {
        nextScript = MOCK_SCRIPTS.find(s => s !== aiText) || nextScript;
      }
      setAiText(nextScript);
      onChange({ type: "ai", text: nextScript });
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-10 animate-in fade-in duration-500">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-extrabold tracking-tight text-gray-900">
          Determine the Script
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Choose whether you want our AI to generate a highly engaging script for you based on your niche, or write your own custom script.
        </p>
      </div>

      <div className="flex flex-col gap-8 bg-white p-6 sm:p-10 rounded-2xl border border-gray-100 shadow-sm">
        
        {/* Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card 
            className={cn(
              "cursor-pointer transition-all duration-200 border-2 hover:shadow-md",
              activeType === "ai" 
                ? "border-blue-500 bg-blue-50/30 ring-4 ring-blue-500/10" 
                : "border-gray-200 hover:border-blue-200"
            )}
            onClick={() => handleTypeSelect("ai")}
          >
            <CardHeader className="p-6">
              <div className="flex flex-col gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-sm",
                  activeType === "ai" ? "bg-blue-600" : "bg-gray-400"
                )}>
                  <Sparkles className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <CardTitle className="text-xl">AI Generated</CardTitle>
                  <CardDescription className="text-base">
                    Let our advanced AI write a high-converting script tailored to your selected niche. Highly recommended for quick and impressive results.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>

          <Card 
            className={cn(
              "cursor-pointer transition-all duration-200 border-2 hover:shadow-md",
              activeType === "custom" 
                ? "border-purple-500 bg-purple-50/30 ring-4 ring-purple-500/10" 
                : "border-gray-200 hover:border-purple-200"
            )}
            onClick={() => handleTypeSelect("custom")}
          >
            <CardHeader className="p-6">
              <div className="flex flex-col gap-4">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-sm",
                  activeType === "custom" ? "bg-purple-600" : "bg-gray-400"
                )}>
                  <PenLine className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <CardTitle className="text-xl">Custom Script</CardTitle>
                  <CardDescription className="text-base">
                    Write or paste your own script. Perfect if you already have a specific message or content written out that you want to transform into a video.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>
        </div>

        {/* Custom Script Editor Area */}
        {activeType === "custom" && (
          <div className="mt-4 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-gray-900">
                Write Your Script
              </h3>
              <span className="text-sm font-medium text-gray-500">
                {userText.length} characters
              </span>
            </div>
            <Textarea 
              placeholder="e.g. Did you know that the deepest part of the ocean is the Mariana Trench? It's over 36,000 feet deep..."
              className="min-h-[250px] p-5 text-base resize-y border-gray-300 focus-visible:ring-purple-500"
              value={userText}
              onChange={handleUserTextChange}
            />
          </div>
        )}

        {/* AI Editor Area */}
        {activeType === "ai" && (
          <div className="mt-4 space-y-4 animate-in fade-in slide-in-from-top-4 duration-300">
            {aiText.length === 0 ? (
              <div className="flex flex-col items-center justify-center p-10 border-2 border-dashed border-gray-200 rounded-xl bg-gray-50">
                <Button 
                  size="lg" 
                  onClick={handleGenerateScript} 
                  disabled={isGenerating}
                  className="px-8 text-base h-12 rounded-full font-medium transition-all gap-2"
                >
                  {isGenerating ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Generating Script...</>
                  ) : (
                    <><Sparkles className="w-5 h-5" /> Generate Script</>
                  )}
                </Button>
                <p className="text-sm text-muted-foreground mt-4">
                  Click to generate a high-converting script based on your selected niche.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                 <div className="flex items-center justify-between">
                  <h3 className="text-xl font-semibold text-gray-900">
                    Review AI Script
                  </h3>
                  <div className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-500">
                      {aiText.length} characters
                    </span>
                  </div>
                </div>
                <Textarea 
                  className="min-h-[250px] p-5 text-base resize-y border-gray-300 focus-visible:ring-blue-500"
                  value={aiText}
                  onChange={handleAiTextChange}
                />
                <div className="flex justify-end">
                  <Button 
                    variant="outline"
                    onClick={handleGenerateScript} 
                    disabled={isGenerating}
                    className="gap-2"
                  >
                    {isGenerating ? (
                      <><Loader2 className="w-4 h-4 animate-spin" /> Regenerating...</>
                    ) : (
                      <><Sparkles className="w-4 h-4" /> Re-Generate AI Script</>
                    )}
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
