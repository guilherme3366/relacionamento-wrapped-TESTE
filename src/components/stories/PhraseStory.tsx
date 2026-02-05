 import { motion } from "framer-motion";
 import { Sparkles } from "lucide-react";
 
 interface PhraseStoryProps {
   phrase: string;
   highlight?: string;
   variant?: "pink" | "purple" | "coral" | "dark";
 }
 
 export function PhraseStory({ phrase, highlight, variant = "dark" }: PhraseStoryProps) {
   const gradientClass = {
     pink: "gradient-story-pink",
     purple: "gradient-story-purple",
     coral: "gradient-story-coral",
     dark: "gradient-story-dark",
   }[variant];
 
   // Split phrase into words for staggered animation
   const words = phrase.split(' ');
 
   // Sparkle particles
   const sparkles = Array.from({ length: 8 }).map((_, i) => ({
     id: i,
     x: Math.random() * 100,
     y: Math.random() * 100,
     delay: Math.random() * 2,
     scale: 0.5 + Math.random() * 0.5,
   }));
 
   return (
     <div className={`flex flex-col items-center justify-center h-full px-8 text-center ${gradientClass} relative overflow-hidden`}>
       {/* Floating sparkles */}
       {sparkles.map((sparkle) => (
         <motion.div
           key={sparkle.id}
           initial={{ opacity: 0, scale: 0 }}
           animate={{ 
             opacity: [0, 1, 0],
             scale: [0, sparkle.scale, 0],
           }}
           transition={{
             duration: 2,
             delay: sparkle.delay,
             repeat: Infinity,
           }}
           className="absolute"
           style={{ left: `${sparkle.x}%`, top: `${sparkle.y}%` }}
         >
           <Sparkles className="w-6 h-6 text-story-gold" />
         </motion.div>
       ))}
 
       <motion.div
         initial={{ scale: 0 }}
         animate={{ scale: 1 }}
         transition={{ type: "spring", bounce: 0.5 }}
         className="mb-8 relative z-10"
       >
         <motion.div
           animate={{ rotate: [0, 10, -10, 0] }}
           transition={{ duration: 2, repeat: Infinity }}
         >
           <Sparkles className="w-14 h-14 text-story-gold drop-shadow-[0_0_20px_rgba(250,204,21,0.5)]" />
         </motion.div>
       </motion.div>
       
       <div className="text-story-lg text-foreground leading-relaxed relative z-10 flex flex-wrap justify-center gap-x-2">
         {words.map((word, index) => (
           <motion.span
             key={index}
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ 
               delay: 0.3 + index * 0.1,
               type: "spring",
               stiffness: 100,
             }}
           >
             {word}
           </motion.span>
         ))}
       </div>
       
       {highlight && (
         <motion.p
           initial={{ opacity: 0, scale: 0.5 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ delay: 0.8, type: "spring", bounce: 0.4 }}
           className="text-primary text-2xl font-bold mt-6 relative z-10"
           style={{ textShadow: '0 0 30px rgba(236, 72, 153, 0.5)' }}
         >
           {highlight}
         </motion.p>
       )}
     </div>
   );
 }