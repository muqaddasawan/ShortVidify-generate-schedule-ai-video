"use client";

import { useState, useRef, useEffect } from "react";
import { Check, Play, Square, Volume2, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

export interface VoiceData {
  language: string;
  voiceId: string;
}

interface VoiceSelectionProps {
  value: VoiceData | null;
  onChange: (value: VoiceData) => void;
}

const LANGUAGES = [
  "English (US)", "English (UK)", "Spanish", "French", "German",
  "Italian", "Portuguese", "Russian", "Japanese", "Korean",
  "Chinese (Mandarin)", "Arabic", "Hindi", "Bengali", "Turkish",
  "Vietnamese", "Polish", "Dutch", "Indonesian", "Thai"
];

const MOCK_VOICES = [
  { id: "v1", name: "Adam", gender: "Male", previewUrl: "/voices/adam.wav" },
  { id: "v2", name: "Rachel", gender: "Female", previewUrl: "/voices/rachel.wav" },
  { id: "v3", name: "Antoni", gender: "Male", previewUrl: "/voices/antoni.wav" },
  { id: "v4", name: "Elli", gender: "Female", previewUrl: "/voices/elli.wav" },
  { id: "v5", name: "Josh", gender: "Male", previewUrl: "/voices/josh.wav" },
  { id: "v6", name: "Arnold", gender: "Male", previewUrl: "/voices/arnold.wav" },
  { id: "v7", name: "Bella", gender: "Female", previewUrl: "/voices/bella.wav" },
  { id: "v8", name: "Domi", gender: "Female", previewUrl: "/voices/domi.wav" },
  { id: "v9", name: "Sam", gender: "Male", previewUrl: "/voices/sam.wav" },
];

export function VoiceSelection({ value, onChange }: VoiceSelectionProps) {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const handleLanguageChange = (language: string | null) => {
    if (!language) return;
    onChange({
      language,
      voiceId: value?.voiceId || "",
    });
  };

  const handleVoiceSelect = (voiceId: string) => {
    onChange({
      language: value?.language || LANGUAGES[0],
      voiceId,
    });
  };

  const togglePlay = (voiceId: string, url: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (playingId === voiceId) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setPlayingId(null);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      
      const audio = new Audio(url);
      audio.onended = () => setPlayingId(null);
      audio.play().catch(err => console.error("Audio playback failed", err));
      audioRef.current = audio;
      setPlayingId(voiceId);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-10">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-extrabold tracking-tight text-gray-900">
          Choose a Voice
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Select the language and the perfect AI voice for your videos. 
          Preview the voices below to find the best match for your content.
        </p>
      </div>

      <div className="flex flex-col gap-8 bg-white p-6 sm:p-10 rounded-2xl border border-gray-100 shadow-sm">
        {/* Language Selection */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 border-b border-gray-100 pb-8">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-500" />
              Target Language
            </h3>
            <p className="text-sm text-muted-foreground mt-1">
              Select the language for your generated short video
            </p>
          </div>
          <div className="w-full sm:w-72">
            <Select 
              value={value?.language || ""} 
              onValueChange={(val) => handleLanguageChange(val)}
            >
              <SelectTrigger className="w-full h-12 text-base">
                <SelectValue placeholder="Select a language" />
              </SelectTrigger>
              <SelectContent>
                {LANGUAGES.map((lang) => (
                  <SelectItem key={lang} value={lang}>
                    {lang}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Voice Cards */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
              <Volume2 className="w-5 h-5 text-purple-500" />
              Available Voices
            </h3>
            <span className="text-sm font-medium bg-gray-100 px-3 py-1 rounded-full text-gray-600">
              {MOCK_VOICES.length} voices
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-h-[500px] overflow-y-auto pr-2 pb-4 pt-2">
            {MOCK_VOICES.map((voice) => {
              const isSelected = value?.voiceId === voice.id;
              const isPlaying = playingId === voice.id;

              return (
                <Card 
                  key={voice.id}
                  className={cn(
                    "cursor-pointer transition-all duration-200 hover:shadow-md hover:border-blue-200",
                    isSelected 
                      ? "ring-2 ring-blue-500 border-blue-500 bg-blue-50/10" 
                      : "border-gray-200"
                  )}
                  onClick={() => handleVoiceSelect(voice.id)}
                >
                  <CardHeader className="p-4 pb-2">
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <CardTitle className="text-lg flex items-center gap-2">
                          {voice.name}
                          {isSelected && (
                            <span className="bg-blue-500 text-white rounded-full p-0.5 shadow-sm">
                              <Check className="w-3 h-3" />
                            </span>
                          )}
                        </CardTitle>
                        <CardDescription className="text-sm font-medium">
                          {voice.gender}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4 pt-2 flex justify-start">
                    <Button 
                      variant={isPlaying ? "destructive" : "secondary"}
                      size="sm"
                      className={cn(
                        "rounded-full gap-2 transition-all w-full",
                        !isPlaying && "bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium"
                      )}
                      onClick={(e) => togglePlay(voice.id, voice.previewUrl, e)}
                    >
                      {isPlaying ? (
                        <>
                          <Square className="w-4 h-4" /> Stop Audio
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 ml-0.5" /> Preview Audio
                        </>
                      )}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
