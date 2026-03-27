"use client";

import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Smartphone, MonitorPlay, Square as SquareIcon, Check } from "lucide-react";
import Image from "next/image";

export interface VisualData {
  ratio: "9:16" | "16:9" | "1:1";
  style: string;
  captionStyle: string;
  customPrompt: string;
}

interface VisualSelectionProps {
  value: VisualData | null;
  onChange: (value: VisualData) => void;
}

const RATIOS = [
  { id: "9:16", label: "Portrait", desc: "TikTok, Reels, Shorts", icon: Smartphone },
  { id: "16:9", label: "Landscape", desc: "YouTube, Web Video", icon: MonitorPlay },
  { id: "1:1", label: "Square", desc: "Instagram, Facebook", icon: SquareIcon },
] as const;

const STYLES = [
  { id: "cinematic", label: "Cinematic Film", image: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=300&q=80" },
  { id: "cartoon", label: "Cartoonic", image: "https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?w=300&q=80" },
  { id: "nature", label: "Nature & Garden", image: "https://images.unsplash.com/photo-1416879598555-1416879598555?w=300&q=80" },
  { id: "realistic", label: "Clear Realistic", image: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=300&q=80" },
  { id: "watercolor", label: "Watercolor", image: "https://images.unsplash.com/photo-1580136608260-4eb11f4b24fe?w=300&q=80" },
  { id: "neon", label: "Neon Cyberpunk", image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=300&q=80" },
  { id: "3d", label: "3D Render", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&q=80" },
  { id: "anime", label: "Anime Style", image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=300&q=80" },
];

const CAPTION_STYLES = [
  { id: "hormozi", label: "Hormozi Style", desc: "Bold, pop-out words, emojis" },
  { id: "mrbeast", label: "MrBeast Style", desc: "High-impact, colorful, bouncy" },
  { id: "ali_abdaal", label: "Ali Abdaal", desc: "Clean sans-serif, keywords highlighted" },
  { id: "netflix", label: "Netflix Standard", desc: "Subtle, readable, minimal" },
  { id: "neon", label: "Neon Glow", desc: "Cyberpunk aesthetic, glowing text" },
  { id: "none", label: "No Captions", desc: "Clean video without text" },
];

export function VisualSelection({ value, onChange }: VisualSelectionProps) {
  const currentRatio = value?.ratio || "9:16";
  const currentStyle = value?.style || "";
  const currentCaptionStyle = value?.captionStyle || "";
  const currentPrompt = value?.customPrompt || "";

  const updateField = (field: keyof VisualData, val: string) => {
    onChange({
      ratio: currentRatio,
      style: currentStyle,
      captionStyle: currentCaptionStyle,
      customPrompt: currentPrompt,
      [field]: val
    } as VisualData);
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-10 animate-in fade-in duration-500">
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-extrabold tracking-tight text-gray-900">
          Determine the Visuals
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Choose the aspect ratio and artistic style for your video generation.
        </p>
      </div>

      <div className="flex flex-col gap-10 bg-white p-6 sm:p-10 rounded-2xl border border-gray-100 shadow-sm">
        
        {/* Aspect Ratio Section */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-100 pb-2">
            1. Video Size (Aspect Ratio)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {RATIOS.map((ratio) => {
              const Icon = ratio.icon;
              const isSelected = currentRatio === ratio.id;

              return (
                <Card 
                  key={ratio.id}
                  className={cn(
                    "cursor-pointer transition-all duration-200 hover:shadow-md",
                    isSelected 
                      ? "ring-2 ring-blue-500 border-blue-500 bg-blue-50/10" 
                      : "border-gray-200"
                  )}
                  onClick={() => updateField("ratio", ratio.id)}
                >
                  <CardHeader className="p-4 flex flex-row items-center gap-4 space-y-0">
                    <div className={cn(
                      "p-3 rounded-xl shadow-sm",
                      isSelected ? "bg-blue-500 text-white" : "bg-gray-100 text-gray-600"
                    )}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-lg flex justify-between items-center">
                        {ratio.label} ({ratio.id})
                        {isSelected && <Check className="w-5 h-5 text-blue-500" />}
                      </CardTitle>
                      <CardDescription className="text-sm mt-1">
                        {ratio.desc}
                      </CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Visual Style Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2">
            <h3 className="text-xl font-semibold text-gray-900">
              2. Visual Format & Style
            </h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
            {STYLES.map((style) => {
              const isSelected = currentStyle === style.id;

              return (
                <div 
                  key={style.id}
                  className={cn(
                    "relative group cursor-pointer overflow-hidden rounded-xl border-2 transition-all duration-200",
                    isSelected 
                      ? "border-blue-500 shadow-md ring-2 ring-blue-500/20" 
                      : "border-transparent hover:border-gray-300"
                  )}
                  onClick={() => updateField("style", style.id)}
                >
                  <div className="aspect-square relative w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img 
                      src={style.image} 
                      alt={style.label}
                      className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    
                    {isSelected && (
                      <div className="absolute top-2 right-2 bg-blue-500 text-white rounded-full p-1 shadow-sm">
                        <Check className="w-4 h-4" />
                      </div>
                    )}
                    
                    <div className="absolute bottom-3 left-3 right-3 text-white font-medium text-sm">
                      {style.label}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Caption Style Section */}
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-2">
            <h3 className="text-xl font-semibold text-gray-900">
              3. Caption Style
            </h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
            {CAPTION_STYLES.map((caption) => {
              const isSelected = currentCaptionStyle === caption.id;

              return (
                <Card 
                  key={caption.id}
                  className={cn(
                    "cursor-pointer transition-all duration-200 hover:shadow-md",
                    isSelected 
                      ? "ring-2 ring-blue-500 border-blue-500 bg-blue-50/10" 
                      : "border-gray-200"
                  )}
                  onClick={() => updateField("captionStyle", caption.id)}
                >
                  <CardHeader className="p-4 flex flex-col items-start gap-2">
                    <CardTitle className="text-lg w-full flex justify-between items-center">
                      {caption.label}
                      {isSelected && <Check className="w-5 h-5 text-blue-500" />}
                    </CardTitle>
                    <CardDescription className="text-sm">
                      {caption.desc}
                    </CardDescription>
                  </CardHeader>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Custom Prompt Box */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-gray-900 border-b border-gray-100 pb-2">
            4. Custom Instructions (Optional)
          </h3>
          <div className="pt-2">
            <Label htmlFor="custom-style" className="text-base text-gray-700 mb-2 block">
              Want something specific? Let our AI know exactly what visuals you have in mind:
            </Label>
            <Input 
              id="custom-style"
              placeholder="e.g. Vintage 1980s retro style with neon glowing outlines, or hyper-realistic 4K dramatic lighting..."
              className="h-14 text-base px-4 border-gray-300 focus-visible:ring-blue-500"
              value={currentPrompt}
              onChange={(e) => updateField("customPrompt", e.target.value)}
            />
          </div>
        </div>

      </div>
    </div>
  );
}
