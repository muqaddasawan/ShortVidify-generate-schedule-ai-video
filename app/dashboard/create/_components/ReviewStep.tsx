"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ShieldCheck, PlayCircle, Settings, Type, FileVideo, Volume2, Music, CheckCircle2, Wand2, Download, AlertTriangle, Loader2, Calendar } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FaTiktok, FaYoutube, FaInstagram, FaEnvelope } from "react-icons/fa";

// We can receive all form data as props to display contextual review if needed
// For now, we will handle internal UI state for the adjustments
interface ReviewStepProps {
  formData?: any;
  onExport?: () => void;
}

export function ReviewStep({ formData, onExport }: ReviewStepProps) {
  const [voiceVolume, setVoiceVolume] = useState(80);
  const [musicVolume, setMusicVolume] = useState(20);
  const [captionsEnabled, setCaptionsEnabled] = useState(true);
  const [checklist, setChecklist] = useState({
    script: false,
    sync: false,
    visuals: false,
    audio: false,
    captions: false
  });

  const [isScheduling, setIsScheduling] = useState(false);
  const [scheduleProgress, setScheduleProgress] = useState(0);
  const [exportStatus, setExportStatus] = useState("Initializing...");
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(["tiktok"]);

  const togglePlatform = (platformId: string) => {
    setSelectedPlatforms(prev => 
      prev.includes(platformId) ? prev.filter(p => p !== platformId) : [...prev, platformId]
    );
  };

  const handleSchedule = () => {
    setIsScheduling(true);
    setScheduleProgress(10);
    setScheduleStatus("Preparing series details...");

    setTimeout(() => {
      setScheduleProgress(45);
      setScheduleStatus("Connecting to platform...");
    }, 1000);

    setTimeout(() => {
      setScheduleProgress(80);
      setScheduleStatus("Finalizing schedule...");
    }, 2000);

    setTimeout(() => {
      setScheduleProgress(100);
      setScheduleStatus("Scheduled successfully!");
      
      setTimeout(() => {
        // After initiating schedule, notify parent to redirect
        if (onExport) onExport();
      }, 800);
    }, 3000);
  };

  const toggleChecklist = (key: keyof typeof checklist) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const isChecklistComplete = Object.values(checklist).every(Boolean);

  // Extract the chosen style from formData if available, otherwise default to a robust HD clip
  const styleStr = formData?.visual?.style || "default";
  let previewVideoSrc = "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4";

  if (styleStr === "nature" || styleStr === "watercolor") {
    previewVideoSrc = "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4"; // HD Nature
  } else if (styleStr === "cartoon" || styleStr === "anime" || styleStr === "3d") {
    previewVideoSrc = "https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"; // HD Animation
  } else if (styleStr === "cinematic" || styleStr === "neon") {
    previewVideoSrc = "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"; // HD Drive
  } else if (styleStr === "realistic") {
    previewVideoSrc = "https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4"; // HD Sci-Fi
  }

  return (
    <div className="w-full max-w-6xl mx-auto animate-in fade-in duration-500">
      
      <div className="text-center space-y-3 mb-10">
        <h2 className="text-4xl font-extrabold tracking-tight text-gray-900">
          Final Review & Schedule
        </h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Perform a final quality control check. Tweak the script, balance your audio, add series details, and configure the time to schedule your video.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-start">
        
        {/* Left Column: Video Preview Sticky */}
        <div className="w-full lg:w-[400px] shrink-0 sticky top-6 space-y-6">
          <Card className="overflow-hidden border-gray-200 shadow-md">
            <div className="aspect-[9/16] bg-black relative flex items-center justify-center group rounded-t-xl overflow-hidden">
              <video 
                key={previewVideoSrc}
                src={previewVideoSrc}
                className="w-full h-full object-cover"
                controls
                playsInline
              />
              
              {/* Fake Captions Overlay */}
              {captionsEnabled && (
                <div className="absolute bottom-24 left-0 right-0 text-center px-4 pointer-events-none">
                  <span className="bg-black/60 text-white font-bold text-xl px-3 py-1 rounded inline-block shadow-lg">
                    Did you know? 🤯
                  </span>
                </div>
              )}
            </div>
            <CardContent className="p-4 bg-gray-900 text-gray-300">
              <div className="flex items-center justify-between text-sm">
                <span>00:00 / 01:15</span>
                <span className="flex items-center gap-2">
                  <Settings className="w-4 h-4" /> 1080p
                </span>
              </div>
              {/* Mock Progress Bar */}
              <div className="w-full h-1 bg-gray-700 mt-3 rounded-full overflow-hidden">
                <div className="w-1/3 h-full bg-blue-500"></div>
              </div>
            </CardContent>
          </Card>

          {/* Compliance Check Alert */}
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex gap-4 shadow-sm">
            <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
            <div>
              <h4 className="font-semibold text-emerald-900">Compliance Passed</h4>
              <p className="text-sm text-emerald-700 mt-1">
                Visuals, audio, and script successfully meet standard platform guidelines (YouTube Shorts, TikTok, Reels). Copyright cleared.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column: Editing and Checklist */}
        <div className="w-full flex-1 space-y-8">
          
          {/* Quality Control Checklist */}
          <Card className="border-gray-200 shadow-sm">
            <CardHeader className="pb-3 border-b border-gray-100 bg-gray-50/50">
              <CardTitle className="text-xl flex items-center justify-between">
                Quality Control Checklist
                {isChecklistComplete ? (
                   <span className="text-sm font-medium bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full flex items-center gap-1">
                     <CheckCircle2 className="w-4 h-4" /> Ready
                   </span>
                ) : (
                  <span className="text-sm font-medium bg-amber-100 text-amber-700 px-3 py-1 rounded-full flex items-center gap-1">
                     <AlertTriangle className="w-4 h-4" /> Review Required
                  </span>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: "script", label: "Script Quality & Pacing" },
                  { id: "sync", label: "Voiceover Sync" },
                  { id: "visuals", label: "Visual Consistency" },
                  { id: "audio", label: "Audio Levels & Balance" },
                  { id: "captions", label: "Captions Accuracy" },
                ].map((item) => (
                  <div key={item.id} className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer" onClick={() => toggleChecklist(item.id as keyof typeof checklist)}>
                    <Checkbox 
                      id={`chk-${item.id}`} 
                      checked={checklist[item.id as keyof typeof checklist]} 
                      onCheckedChange={() => toggleChecklist(item.id as keyof typeof checklist)}
                      className="data-[state=checked]:bg-blue-600 data-[state=checked]:border-blue-600"
                    />
                    <Label htmlFor={`chk-${item.id}`} className="text-sm font-medium cursor-pointer flex-1">
                      {item.label}
                    </Label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Inline Quick Edits Accordion */}
          <Card className="border-gray-200 shadow-sm overflow-hidden">
             <CardHeader className="pb-0 pt-6 px-6 bg-white">
              <CardTitle className="text-xl">Quick Adjustments</CardTitle>
            </CardHeader>
            <Accordion className="w-full">
              {/* Script Edit */}
              <AccordionItem value="script" className="border-b border-gray-100 px-6">
                <AccordionTrigger className="hover:no-underline hover:text-blue-600 py-4 font-semibold">
                  <div className="flex items-center gap-3">
                    <Type className="w-5 h-5 text-purple-500" />
                    Script & Keywords
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                   <Textarea 
                      className="min-h-[120px] mb-3 focus-visible:ring-blue-500" 
                      defaultValue="Did you know that honey never spoils? Archaeologists have found pots of honey in ancient Egyptian tombs that are over 3,000 years old and still perfectly safe to eat!"
                   />
                   <div className="flex justify-end gap-2">
                     <Button size="sm" variant="outline">Reset</Button>
                     <Button size="sm">Save Edits</Button>
                   </div>
                </AccordionContent>
              </AccordionItem>
              
              {/* Audio Controls */}
              <AccordionItem value="audio" className="border-b border-gray-100 px-6">
                <AccordionTrigger className="hover:no-underline hover:text-blue-600 py-4 font-semibold">
                   <div className="flex items-center gap-3">
                    <Volume2 className="w-5 h-5 text-blue-500" />
                    Audio Balance
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6 space-y-6">
                  <div className="space-y-4 pt-2">
                    <div className="flex items-center justify-between">
                      <Label className="font-semibold text-gray-700 flex items-center gap-2">
                        <Wand2 className="w-4 h-4 text-purple-500"/> Voiceover Volume
                      </Label>
                      <span className="font-medium text-sm bg-gray-100 px-2 py-0.5 rounded">{voiceVolume}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={voiceVolume}
                      onChange={(e) => setVoiceVolume(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-500"
                    />
                  </div>

                  <div className="space-y-4">
                     <div className="flex items-center justify-between">
                      <Label className="font-semibold text-gray-700 flex items-center gap-2">
                        <Music className="w-4 h-4 text-blue-500"/> Background Music Volume
                      </Label>
                      <span className="font-medium text-sm bg-gray-100 px-2 py-0.5 rounded">{musicVolume}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={musicVolume}
                      onChange={(e) => setMusicVolume(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
                    />
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Captions & CTA Toggle */}
              <AccordionItem value="captions" className="border-b-0 px-6">
                <AccordionTrigger className="hover:no-underline hover:text-blue-600 py-4 font-semibold">
                   <div className="flex items-center gap-3">
                    <FileVideo className="w-5 h-5 text-emerald-500" />
                    Captions & CTA
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-6 space-y-6 pt-2">
                  <div className="flex items-center justify-between p-4 border border-gray-200 rounded-xl bg-gray-50/50">
                    <div className="space-y-1">
                      <Label className="text-base font-semibold">Show Captions</Label>
                      <p className="text-sm text-muted-foreground">Display animated subtitles on the video.</p>
                    </div>
                    <Switch 
                      checked={captionsEnabled} 
                      onCheckedChange={setCaptionsEnabled} 
                      className="data-[state=checked]:bg-blue-600"
                    />
                  </div>
                  
                  <div className="space-y-3">
                    <Label className="text-base font-semibold">Call to Action (Outro Text)</Label>
                    <Input defaultValue="Subscribe for more daily facts! 🚀" className="h-12" />
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </Card>

          {/* Series Details & Scheduling */}
          <Card className="border-gray-200 shadow-sm bg-gradient-to-br from-white to-blue-50/30">
            <CardHeader className="pb-4">
              <CardTitle className="text-xl flex items-center gap-2">
                <Calendar className="w-5 h-5 text-blue-600" /> 
                Series Details & Scheduling
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="font-semibold text-gray-700">Series Name</Label>
                  <Input placeholder="Enter series name (e.g., Daily Facts)" className="h-11 bg-white" />
                </div>

                <div className="grid grid-cols-1 gap-6">
                  <div className="space-y-2">
                    <Label className="font-semibold text-gray-700">Video Duration</Label>
                    <Select defaultValue="30-50">
                      <SelectTrigger className="w-full h-11 bg-white">
                        <SelectValue placeholder="Select duration" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="30-50">30-50 sec video</SelectItem>
                        <SelectItem value="60-70">60-70 sec video</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-3">
                    <Label className="font-semibold text-gray-700">Platforms to Publish</Label>
                    <div className="flex flex-wrap gap-3">
                      {[
                        { id: "tiktok", label: "TikTok", icon: FaTiktok, colorClass: "text-black dark:text-white" },
                        { id: "youtube", label: "YouTube", icon: FaYoutube, colorClass: "text-[#FF0000]" },
                        { id: "instagram", label: "Instagram", icon: FaInstagram, colorClass: "text-[#E1306C]" },
                        { id: "email", label: "Email", icon: FaEnvelope, colorClass: "text-blue-500" },
                      ].map((platform) => {
                        const isSelected = selectedPlatforms.includes(platform.id);
                        return (
                          <button
                            key={platform.id}
                            onClick={() => togglePlatform(platform.id)}
                            className={cn(
                              "flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition-all duration-200 font-medium",
                              isSelected 
                                ? "border-blue-600 bg-blue-50/50 text-blue-700 shadow-sm" 
                                : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                            )}
                          >
                            <platform.icon 
                              className={cn("w-5 h-5", isSelected ? platform.colorClass : "text-gray-400")} 
                            /> 
                            {platform.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="font-semibold text-gray-700">Time to Publish</Label>
                  <Input type="datetime-local" className="h-11 bg-white" />
                  <p className="text-sm text-muted-foreground mt-1.5 italic">
                    Note: Video will generate 3-6 hours before video publish
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Button 
            className="w-full h-14 text-lg rounded-xl font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition-transform active:scale-[0.98] gap-2"
            onClick={handleSchedule}
            disabled={isScheduling}
          >
            {isScheduling ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> {scheduleStatus} {scheduleProgress}%</>
            ) : (
              <><Calendar className="w-5 h-5" /> Schedule Video</>
            )}
          </Button>
          
          {isScheduling && (
             <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden mt-4 shadow-inner">
               <div 
                 className="h-full bg-blue-600 transition-all duration-300 ease-out"
                 style={{ width: `${scheduleProgress}%` }}
               />
             </div>
          )}

        </div>
      </div>
    </div>
  );
}
