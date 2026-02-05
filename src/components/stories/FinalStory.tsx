 import { motion } from "framer-motion";
 import { Heart, Music, Calendar, Share2 } from "lucide-react";
 import { Button } from "@/components/ui/button";
 
 interface FinalStoryProps {
   nomeCasal: string;
   diasJuntos: number;
   musicaNome: string;
   musicaArtista: string;
 }
 
 export function FinalStory({ nomeCasal, diasJuntos, musicaNome, musicaArtista }: FinalStoryProps) {
   // Floating hearts for celebration
   const hearts = Array.from({ length: 15 }).map((_, i) => ({
     id: i,
     x: Math.random() * 100,
     delay: Math.random() * 1,
     size: 12 + Math.random() * 20,
     duration: 3 + Math.random() * 2,
   }));
 
   return (
     <div className="flex flex-col items-center justify-center h-full px-8 text-center gradient-romantic relative overflow-hidden">
       {/* Celebration hearts */}
       {hearts.map((heart) => (
         <motion.div
           key={heart.id}
           initial={{ y: "110%", x: `${heart.x}%`, opacity: 0, scale: 0 }}
           animate={{ 
             y: "-20%", 
             opacity: [0, 1, 1, 0],
             scale: [0, 1, 1, 0.5],
           }}
           transition={{
             duration: heart.duration,
             delay: heart.delay,
             repeat: Infinity,
             ease: "easeOut",
           }}
           className="absolute"
           style={{ left: `${heart.x}%` }}
         >
           <Heart
             className="text-foreground/20 fill-foreground/20"
             style={{ width: heart.size, height: heart.size }}
           />
         </motion.div>
       ))}
 
       <motion.div
         initial={{ scale: 0, rotate: -10 }}
         animate={{ scale: 1, rotate: 0 }}
         transition={{ type: "spring", delay: 0.2, bounce: 0.4 }}
         className="glass rounded-3xl p-8 max-w-sm w-full relative z-10"
       >
         <motion.div
           initial={{ opacity: 0, y: -20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.4 }}
         >
           <motion.div
             animate={{ scale: [1, 1.15, 1] }}
             transition={{ duration: 1, repeat: Infinity }}
           >
             <Heart className="w-14 h-14 text-primary mx-auto mb-4 fill-primary drop-shadow-[0_0_20px_rgba(236,72,153,0.6)]" />
           </motion.div>
         </motion.div>
         
         <motion.h2
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 0.5 }}
           className="text-2xl font-bold text-foreground mb-4"
         >
           {nomeCasal}
         </motion.h2>
 
         <motion.p
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 0.55 }}
           className="text-sm text-muted-foreground mb-6"
         >
           Wrapped 2024 💕
         </motion.p>
         
         <motion.div
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.6 }}
           className="flex items-center justify-center gap-2 text-foreground/90 mb-4"
         >
           <Calendar className="w-5 h-5" />
           <span className="text-lg font-semibold">{diasJuntos.toLocaleString()} dias juntos</span>
         </motion.div>
         
         <motion.div
           initial={{ opacity: 0, y: 10 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.7 }}
           className="flex items-center justify-center gap-2 text-foreground/70 text-sm"
         >
           <Music className="w-5 h-5" />
           <span>{musicaNome} - {musicaArtista}</span>
         </motion.div>
         
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ delay: 0.9 }}
           className="mt-8"
         >
           <Button
             variant="outline"
             className="rounded-full px-6 border-foreground/20 text-foreground hover:bg-foreground/10"
           >
             <Share2 className="w-4 h-4 mr-2" />
             Compartilhar
           </Button>
         </motion.div>
       </motion.div>
     </div>
   );
 }