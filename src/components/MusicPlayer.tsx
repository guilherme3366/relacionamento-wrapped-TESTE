 import { useState, useRef, useEffect } from "react";
 import { motion } from "framer-motion";
 import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Check } from "lucide-react";
 import { Slider } from "@/components/ui/slider";
 
 interface MusicPlayerProps {
   musicaNome: string;
   musicaArtista: string;
   coverImage: string;
   audioSrc?: string;
   onCoverClick?: () => void;
 }
 
 export function MusicPlayer({ 
   musicaNome, 
   musicaArtista, 
   coverImage, 
   audioSrc,
   onCoverClick 
 }: MusicPlayerProps) {
   const [isPlaying, setIsPlaying] = useState(false);
   const [currentTime, setCurrentTime] = useState(0);
   const [duration, setDuration] = useState(0);
   const [isAdded, setIsAdded] = useState(true);
   const audioRef = useRef<HTMLAudioElement>(null);
 
   useEffect(() => {
     const audio = audioRef.current;
     if (!audio) return;
 
     const updateTime = () => setCurrentTime(audio.currentTime);
     const updateDuration = () => setDuration(audio.duration);
 
     audio.addEventListener('timeupdate', updateTime);
     audio.addEventListener('loadedmetadata', updateDuration);
 
     return () => {
       audio.removeEventListener('timeupdate', updateTime);
       audio.removeEventListener('loadedmetadata', updateDuration);
     };
   }, []);
 
   const togglePlay = () => {
     const audio = audioRef.current;
     if (!audio) return;
 
     if (isPlaying) {
       audio.pause();
     } else {
       audio.play().catch(() => {
         // Auto-play blocked, user needs to interact
       });
     }
     setIsPlaying(!isPlaying);
   };
 
   const handleSeek = (value: number[]) => {
     const audio = audioRef.current;
     if (!audio) return;
     audio.currentTime = value[0];
     setCurrentTime(value[0]);
   };
 
   const formatTime = (time: number) => {
     if (isNaN(time)) return "0:00";
     const minutes = Math.floor(time / 60);
     const seconds = Math.floor(time % 60);
     return `${minutes}:${seconds.toString().padStart(2, '0')}`;
   };
 
   // Mock duration if no audio
   const displayDuration = duration || 211; // 3:31 default
   const displayCurrent = currentTime || 0;
 
   return (
     <div className="w-full max-w-md mx-auto px-6">
       {/* Hidden audio element */}
       {audioSrc && <audio ref={audioRef} src={audioSrc} />}
       
       {/* Song info header */}
       <div className="flex items-start justify-between mb-6">
         <div className="flex-1">
           <h2 className="text-xl font-bold text-foreground">{musicaNome}</h2>
           <p className="text-muted-foreground text-sm">{musicaArtista}</p>
         </div>
         <motion.button
           whileTap={{ scale: 0.9 }}
           onClick={() => setIsAdded(!isAdded)}
           className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition-colors ${
             isAdded 
             ? 'bg-spotify-green border-spotify-green' 
               : 'bg-transparent border-muted-foreground'
           }`}
         >
         <Check className={`w-4 h-4 ${isAdded ? 'text-background' : 'text-muted-foreground'}`} />
         </motion.button>
       </div>
 
       {/* Progress bar */}
       <div className="mb-4">
         <Slider
           value={[displayCurrent]}
           max={displayDuration}
           step={1}
           onValueChange={handleSeek}
           className="w-full cursor-pointer"
         />
         <div className="flex justify-between mt-2 text-xs text-muted-foreground">
           <span>{formatTime(displayCurrent)}</span>
           <span>-{formatTime(displayDuration - displayCurrent)}</span>
         </div>
       </div>
 
       {/* Controls */}
       <div className="flex items-center justify-between">
         <motion.button
           whileTap={{ scale: 0.9 }}
           className="p-2 text-muted-foreground hover:text-foreground transition-colors"
         >
           <Shuffle className="w-5 h-5" />
         </motion.button>
 
         <motion.button
           whileTap={{ scale: 0.9 }}
           className="p-2 text-foreground hover:text-foreground/80 transition-colors"
         >
           <SkipBack className="w-7 h-7" fill="currentColor" />
         </motion.button>
 
         <motion.button
           whileHover={{ scale: 1.05 }}
           whileTap={{ scale: 0.95 }}
           onClick={togglePlay}
         className="w-16 h-16 rounded-full bg-spotify-green flex items-center justify-center shadow-lg"
         >
           {isPlaying ? (
           <Pause className="w-8 h-8 text-background" fill="currentColor" />
           ) : (
           <Play className="w-8 h-8 text-background ml-1" fill="currentColor" />
           )}
         </motion.button>
 
         <motion.button
           whileTap={{ scale: 0.9 }}
           className="p-2 text-foreground hover:text-foreground/80 transition-colors"
         >
           <SkipForward className="w-7 h-7" fill="currentColor" />
         </motion.button>
 
         <motion.button
           whileTap={{ scale: 0.9 }}
           className="p-2 text-muted-foreground hover:text-foreground transition-colors"
         >
           <Repeat className="w-5 h-5" />
         </motion.button>
       </div>
     </div>
   );
 }