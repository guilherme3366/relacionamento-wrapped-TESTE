 import { motion } from "framer-motion";
 
 interface SkyStoryProps {
   imageUrl?: string;
 }
 
 export function SkyStory({ imageUrl }: SkyStoryProps) {
   // Stars twinkling
   const stars = Array.from({ length: 30 }).map((_, i) => ({
     id: i,
     x: Math.random() * 100,
     y: Math.random() * 60,
     size: 1 + Math.random() * 2,
     delay: Math.random() * 2,
   }));
 
   return (
     <div className="flex flex-col items-center justify-center h-full text-center relative overflow-hidden">
       {/* Background image - sky with moon */}
       <div 
         className="absolute inset-0 bg-cover bg-center"
         style={{
           backgroundImage: imageUrl 
             ? `url(${imageUrl})` 
             : 'linear-gradient(to bottom, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
         }}
       >
         <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/80" />
       </div>
 
       {/* Twinkling stars */}
       {!imageUrl && stars.map((star) => (
         <motion.div
           key={star.id}
           initial={{ opacity: 0 }}
           animate={{ opacity: [0.3, 1, 0.3] }}
           transition={{
             duration: 2,
             delay: star.delay,
             repeat: Infinity,
           }}
           className="absolute rounded-full bg-white"
           style={{
             left: `${star.x}%`,
             top: `${star.y}%`,
             width: star.size,
             height: star.size,
           }}
         />
       ))}
 
       {/* Moon */}
       {!imageUrl && (
         <motion.div
           initial={{ scale: 0, opacity: 0 }}
           animate={{ scale: 1, opacity: 0.9 }}
           transition={{ delay: 0.3, duration: 1 }}
           className="absolute top-1/4 w-32 h-32 rounded-full bg-gradient-to-br from-gray-200 to-gray-400 opacity-80"
           style={{
             boxShadow: '0 0 60px rgba(255, 255, 255, 0.3), 0 0 100px rgba(200, 200, 255, 0.2)',
           }}
         />
       )}
 
       {/* Text */}
       <motion.div
         initial={{ opacity: 0, y: 30 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.5 }}
         className="relative z-10 px-8 mt-auto mb-32"
       >
         <h2 className="text-2xl md:text-3xl font-semibold text-foreground leading-relaxed">
           O céu quando os nossos
         </h2>
         <h2 className="text-2xl md:text-3xl font-semibold text-foreground">
           mundos se colidiram
         </h2>
       </motion.div>
     </div>
   );
 }