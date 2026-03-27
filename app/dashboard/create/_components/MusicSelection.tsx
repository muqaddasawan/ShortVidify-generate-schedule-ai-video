"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Play, Square, Music, UploadCloud, Volume2 } from "lucide-react";

export interface MusicData {
  type: "library" | "custom" | "none";
  trackId?: string;
  customFile?: File | null;
  volume: number; // Volume percentage 0-100
}

interface MusicSelectionProps {
  value: MusicData | null;
  onChange: (value: MusicData) => void;
}

const LIBRARY_TRACKS = [
  { id: "track3", title: "Upbeat Corporate", author: "SoundHelix", url: "/music/track3.mp3" },
  { id: "track4", title: "Ambient Journey", author: "SoundHelix", url: "/music/track4.mp3" },
  { id: "track5", title: "Lo-Fi Chill", author: "SoundHelix", url: "/music/track5.mp3" },
  { id: "track6", title: "Cinematic Epic", author: "SoundHelix", url: "/music/track6.mp3" },
  { id: "track7", title: "Electric Pop", author: "SoundHelix", url: "/music/track7.mp3" },
];

export function MusicSelection({ value, onChange }: MusicSelectionProps) {
  const currentType = value?.type || "none";
  const currentTrackId = value?.trackId || "";
  const currentVolume = value?.volume ?? 20;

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

  const togglePlay = (trackId: string, url: string, e: React.MouseEvent) => {
    e.stopPropagation();
    
    if (playingId === trackId) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      setPlayingId(null);
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      
      const audio = new Audio(url);
      audio.volume = currentVolume / 100;
      audio.onended = () => setPlayingId(null);
      audio.play().catch(err => console.error("Audio playback failed", err));
      audioRef.current = audio;
      setPlayingId(trackId);
    }
  };

  const handleUpdate = (updates: Partial<MusicData>) => {
    const newData: MusicData = {
      type: value?.type || "none",
      trackId: value?.trackId,
      customFile: value?.customFile,
      volume: value?.volume ?? 20,
      ...updates
    };
    onChange(newData);
    
    // Update live playing volume if audio is currently playing
    if (audioRef.current && updates.volume !== undefined) {
      audioRef.current.volume = updates.volume / 100;
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleUpdate({ type: "custom", customFile: e.target.files[0] });
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto flex flex-col gap-10 animate-in fade-in duration-500">
      <div className="text-center space-y-3">
        <h2 className="text-4xl font-extrabold tracking-tight text-gray-900">
          Background Music
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Set the tone by adding a subtle background track to your generated video.
        </p>
      </div>

      <div className="flex flex-col gap-8 bg-white p-6 sm:p-10 rounded-2xl border border-gray-100 shadow-sm">
        
        {/* Toggle None / Library / Custom */}
        <div className="flex flex-wrap gap-4 pb-4 border-b border-gray-100">
          <Button
            variant={currentType === "none" ? "default" : "outline"}
            className="rounded-full"
            onClick={() => handleUpdate({ type: "none" })}
          >
            No Music
          </Button>
          <Button
            variant={currentType === "library" ? "default" : "outline"}
            className="rounded-full"
            onClick={() => handleUpdate({ type: "library", trackId: currentTrackId || LIBRARY_TRACKS[0].id })}
          >
            <Music className="w-4 h-4 mr-2" /> Use Library
          </Button>
          <Button
            variant={currentType === "custom" ? "default" : "outline"}
            className="rounded-full"
            onClick={() => handleUpdate({ type: "custom" })}
          >
            <UploadCloud className="w-4 h-4 mr-2" /> Upload Custom
          </Button>
        </div>

        {/* Library Selection */}
        {currentType === "library" && (
          <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <h3 className="text-xl font-semibold text-gray-900">
              Select a Track
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[400px] overflow-y-auto pr-2 pb-2">
              {LIBRARY_TRACKS.map((track) => {
                const isSelected = currentType === "library" && currentTrackId === track.id;
                const isPlaying = playingId === track.id;

                return (
                  <Card 
                    key={track.id}
                    className={cn(
                      "cursor-pointer transition-all duration-200 hover:shadow-md hover:border-blue-200",
                      isSelected 
                        ? "ring-2 ring-blue-500 border-blue-500 bg-blue-50/10" 
                        : "border-gray-200"
                    )}
                    onClick={() => handleUpdate({ type: "library", trackId: track.id })}
                  >
                    <CardHeader className="p-4 pb-2">
                      <CardTitle className="text-base">{track.title}</CardTitle>
                      <CardDescription className="text-xs">{track.author}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-4 pt-2">
                      <Button 
                        variant={isPlaying ? "destructive" : "secondary"}
                        size="sm"
                        className="w-full rounded-full gap-2 transition-all font-medium"
                        onClick={(e) => togglePlay(track.id, track.url, e)}
                      >
                        {isPlaying ? (
                          <><Square className="w-4 h-4" /> Stop</>
                        ) : (
                          <><Play className="w-4 h-4 ml-0.5" /> Preview</>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        )}

        {/* Custom Upload */}
        {currentType === "custom" && (
          <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
             <h3 className="text-xl font-semibold text-gray-900">
              Upload Your Own Music
            </h3>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-10 flex flex-col items-center justify-center bg-gray-50 text-center hover:bg-gray-100 transition-colors">
              <UploadCloud className="w-10 h-10 text-gray-400 mb-4" />
              <p className="text-sm text-gray-600 mb-4 max-w-sm">
                Upload any `.mp3` or `.wav` file to use as the background music. Make sure you have the rights to use the audio!
              </p>
              <Input 
                type="file" 
                accept="audio/mp3, audio/wav, audio/mpeg" 
                className="max-w-xs cursor-pointer"
                onChange={handleFileUpload}
              />
              {value?.customFile && (
                <div className="mt-4 text-sm font-medium text-blue-600 bg-blue-50 px-4 py-2 rounded-full flex items-center gap-2">
                  <Music className="w-4 h-4" /> {value.customFile.name}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Volume / Tone Control */}
        {currentType !== "none" && (
          <div className="space-y-6 pt-6 border-t border-gray-100 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
              <div>
                <Label className="text-xl font-semibold text-gray-900 flex items-center gap-2 mb-1">
                  <Volume2 className="w-5 h-5 text-purple-500" />
                  Background Volume 
                </Label>
                <p className="text-sm text-muted-foreground text-left">
                  Adjust how loud the background music plays
                </p>
              </div>
              <span className="text-lg font-bold text-gray-900 bg-gray-100 px-3 py-1 rounded-lg">
                {currentVolume}%
              </span>
            </div>
            
            <div className="px-2">
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                className="w-full h-2 my-4 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
                value={currentVolume}
                onChange={(e) => handleUpdate({ volume: parseInt(e.target.value) })}
              />
              <div className="flex justify-between text-xs font-medium text-gray-400 mt-2">
                <span>Very Low (0%)</span>
                <span>Subtle (20%)</span>
                <span>Balanced (50%)</span>
                <span>Loud (100%)</span>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
