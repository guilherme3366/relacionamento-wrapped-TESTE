 import { motion } from "framer-motion";
 import { useEffect, useState } from "react";
 
 interface HorasJuntosStoryProps {
   horasJuntos: number;
   porcentagem: number;
 }
 
 export function HorasJuntosStory({ horasJuntos, porcentagem }: HorasJuntosStoryProps) {
   const [displayValue, setDisplayValue] = useState(0);
 
   useEffect(() => {
     const duration = 2000;
     const steps = 80;
     const stepDuration = duration / steps;
     let currentStep = 0;
 
     const timer = setInterval(() => {
       currentStep++;
       const progress = currentStep / steps;
       const easedProgress = 1 - Math.pow(1 - progress, 3);
       setDisplayValue(Math.floor(easedProgress * horasJuntos));
 
       if (currentStep >= steps) {
         setDisplayValue(horasJuntos);
         clearInterval(timer);
       }
     }, stepDuration);
 
     return () => clearInterval(timer);
   }, [horasJuntos]);
 
   // Twinkling stars
   const stars = Array.from({ length: 50 }).map((_, i) => ({
     id: i,
     x: Math.random() * 100,
     y: Math.random() * 100,
     size: 1 + Math.random() * 2,
     delay: Math.random() * 3,
     duration: 1 + Math.random() * 2,
   }));
 
   return (
     <div className="flex flex-col items-center justify-center h-full px-8 text-center bg-background relative overflow-hidden">
       {/* Stars background */}
       {stars.map((star) => (
         <motion.div
           key={star.id}
           initial={{ opacity: 0 }}
           animate={{ opacity: [0, 1, 0] }}
           transition={{
             duration: star.duration,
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
 
       <motion.p
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.2 }}
         className="text-muted-foreground text-lg mb-6"
       >
         Horas juntos
       </motion.p>
 
       <motion.div
         initial={{ scale: 0.3, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
         transition={{ delay: 0.4, type: "spring", stiffness: 100 }}
         className="text-7xl md:text-8xl font-bold text-foreground mb-6"
       >
         {displayValue.toLocaleString('pt-BR')}
       </motion.div>
 
       <motion.p
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ delay: 1.5 }}
         className="text-muted-foreground text-base"
       >
         {porcentagem}% dos casais no mundo 🌟
       </motion.p>
     </div>
   );
 }