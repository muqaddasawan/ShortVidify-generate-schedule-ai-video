"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Ghost, Target, Lightbulb, Landmark, Rocket, Smile, Cpu, MoonStar } from "lucide-react";

const predefinedNiches = [
  { id: "scary-stories", icon: Ghost, title: "Scary Stories", description: "Creepy and suspenseful horror tales" },
  { id: "motivational", icon: Target, title: "Motivational", description: "Inspiring quotes and life advice" },
  { id: "facts-trivia", icon: Lightbulb, title: "Facts & Trivia", description: "Interesting unknown facts about the world" },
  { id: "history", icon: Landmark, title: "History", description: "Fascinating moments from the past" },
  { id: "science", icon: Rocket, title: "Science", description: "Mind-blowing discoveries and scientific facts" },
  { id: "comedy", icon: Smile, title: "Comedy & Memes", description: "Funny scenarios and viral internet humor" },
  { id: "tech", icon: Cpu, title: "Technology News", description: "Latest tech trends and gadget updates" },
  { id: "bedtime-stories", icon: MoonStar, title: "Bedtime Stories", description: "Calming stories to help you sleep" },
];

export type NicheData = { type: "available" | "custom"; value: string } | null;

interface NicheSelectionProps {
  value: NicheData;
  onChange: (nicheData: NicheData) => void;
}

export function NicheSelection({ value, onChange }: NicheSelectionProps) {
  const currentTab = value?.type || "available";

  return (
    <div className="w-full max-w-4xl mx-auto flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="text-center mb-10 w-full max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 mb-3">Select a Niche</h2>
        <p className="text-muted-foreground text-lg">
          Choose a trending niche or describe your own unique idea for your next video series.
        </p>
      </div>
      
      <Tabs 
        value={currentTab} 
        onValueChange={(v) => {
          if (v === "available") {
            onChange(null); // Reset when switching to avoid carrying over custom text
          } else {
            onChange({ type: "custom", value: "" });
          }
        }} 
        className="w-full"
      >
        <TabsList className="grid w-full grid-cols-2 mb-8 h-12 p-1 bg-gray-200/50 rounded-xl">
          <TabsTrigger value="available" className="h-full text-base rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
            Available Niche
          </TabsTrigger>
          <TabsTrigger value="custom" className="h-full text-base rounded-lg data-[state=active]:bg-white data-[state=active]:shadow-sm">
            Custom Niche
          </TabsTrigger>
        </TabsList>

        <TabsContent value="available" className="w-full mt-0 outline-none">
          <div className="h-[450px] overflow-y-auto pr-4 pb-4 -mr-4">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {predefinedNiches.map((niche) => (
                <Card
                  key={niche.id}
                  className={`cursor-pointer transition-all duration-200 border-2 flex flex-col p-4 gap-2 hover:shadow-md ${
                    value?.type === "available" && value.value === niche.id
                      ? "border-primary bg-primary/5 shadow-sm ring-1 ring-primary/20"
                      : "border-gray-200/60 bg-white hover:border-primary/40"
                  }`}
                  onClick={() => onChange({ type: "available", value: niche.id })}
                >
                  <div className="flex items-center gap-3 mb-1">
                    <div className={`p-2 rounded-lg ${
                      value?.type === "available" && value.value === niche.id 
                        ? "bg-primary text-primary-foreground" 
                        : "bg-gray-100 text-gray-600"
                    }`}>
                      <niche.icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-semibold text-base text-gray-900 leading-tight">{niche.title}</h3>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed">{niche.description}</p>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="custom" className="w-full h-[450px] mt-0 outline-none">
          <div className="flex flex-col gap-4 bg-white p-6 rounded-xl border border-gray-200/60 shadow-sm h-full">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Describe Your Custom Niche</h3>
              <p className="text-gray-500 text-sm">
                Provide as much detail as possible about the theme, tone, and specific topics you want to cover.
                The more specific you are, the better the AI can generate content for you.
              </p>
            </div>
            <Textarea
              placeholder="e.g. A series exploring the deepest, most mysterious parts of the ocean and the unusual creatures that survive there, with a slightly eerie and educational tone..."
              className="flex-1 text-base resize-none p-4 rounded-lg bg-gray-50 focus-visible:bg-white transition-colors border-gray-200"
              value={value?.type === "custom" ? value.value : ""}
              onChange={(e) => onChange({ type: "custom", value: e.target.value })}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
