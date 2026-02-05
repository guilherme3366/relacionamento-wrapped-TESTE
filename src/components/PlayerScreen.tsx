 import { useState } from "react";
 import { motion } from "framer-motion";
 import { Heart, ChevronDown, Play } from "lucide-react";
 import { Button } from "@/components/ui/button";
 import coupleCover from "@/assets/couple-cover.jpg";
 import { RetrospectiveData } from "@/types/retrospective";
 import { useTimeCounter } from "@/hooks/useTimeCounter";
 import { MusicPlayer } from "@/components/MusicPlayer";
 
 interface PlayerScreenProps {
   data: RetrospectiveData;
   onStartStories: () => void;
 }
 
 export function PlayerScreen({ data, onStartStories }: PlayerScreenProps) {
   const [isHovered, setIsHovered] = useState(false);
   const timeCount = useTimeCounter(data.dataInicio);
 
   return (
     <div className="min-h-screen flex flex-col items-center justify-between px-6 py-8 gradient-story-dark">
       {/* Spacer for top */}
       <div className="flex-shrink-0" />
 
       {/* Album Art */}
       <motion.div
         initial={{ opacity: 0, scale: 0.8 }}
         animate={{ opacity: 1, scale: 1 }}
         transition={{ duration: 0.6 }}
         className="relative mb-6 cursor-pointer"
         onHoverStart={() => setIsHovered(true)}
         onHoverEnd={() => setIsHovered(false)}
         onClick={onStartStories}
       >
         <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-2xl overflow-hidden shadow-2xl">
           <img 
             src={coupleCover} 
             alt={data.nomeCasal}
             className="w-full h-full object-cover"
           />
           
           {/* Overlay gradient */}
           <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
           
           {/* Play button overlay */}
           <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: isHovered ? 1 : 0 }}
             className="absolute inset-0 flex items-center justify-center bg-background/30 backdrop-blur-sm"
           >
             <div className="text-foreground text-sm font-medium">
               Ver Stories
             </div>
           </motion.div>
         </div>
         
         {/* Heart badge */}
         <motion.div
           initial={{ scale: 0 }}
           animate={{ scale: 1 }}
           transition={{ delay: 0.4, type: "spring" }}
           className="absolute -bottom-3 -right-3 w-14 h-14 rounded-full gradient-romantic flex items-center justify-center shadow-lg"
         >
           <Heart className="w-7 h-7 text-foreground" fill="currentColor" />
         </motion.div>
       </motion.div>
 
       {/* Stats preview */}
       <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.3 }}
         className="glass rounded-2xl p-4 mb-6 max-w-xs w-full"
       >
         <div className="grid grid-cols-3 gap-3 text-center">
           <div>
             <div className="text-xl font-bold text-foreground">{timeCount.dias}</div>
             <div className="text-xs text-muted-foreground">dias</div>
           </div>
           <div>
             <div className="text-xl font-bold text-primary">{timeCount.meses}</div>
             <div className="text-xs text-muted-foreground">meses</div>
           </div>
           <div>
             <div className="text-xl font-bold text-foreground">{timeCount.anos}</div>
             <div className="text-xs text-muted-foreground">anos</div>
           </div>
         </div>
       </motion.div>
 
       {/* CTA Button */}
       <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.6 }}
         className="mb-6"
       >
         <Button
           onClick={onStartStories}
           size="lg"
           className="rounded-full px-8 py-6 text-lg font-semibold bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
         >
           <Play className="w-5 h-5 mr-2" fill="currentColor" />
           Abrir Retrospectiva 2024
         </Button>
       </motion.div>

       {/* Music Player */}
       <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.7 }}
         className="w-full max-w-md"
       >
         <MusicPlayer
           musicaNome={data.musicaNome}
           musicaArtista={data.musicaArtista}
           coverImage={coupleCover}
           onCoverClick={onStartStories}
         />
       </motion.div>
 
       {/* Scroll indicator */}
       <motion.div
         initial={{ opacity: 0 }}
         animate={{ opacity: 1, y: [0, 10, 0] }}
         transition={{ delay: 1, y: { repeat: Infinity, duration: 2 } }}
         className="mt-6 text-muted-foreground"
       >
         <ChevronDown className="w-6 h-6" />
       </motion.div>
     </div>
   );
 }