 import { motion } from "framer-motion";
 import { useEffect, useState } from "react";
 
 interface StatisticStoryProps {
   value: string;
   label: string;
   subtitle?: string;
   variant?: "pink" | "purple" | "coral" | "dark";
 }
 
 export function StatisticStory({ value, label, subtitle, variant = "purple" }: StatisticStoryProps) {
   const gradientClass = {
     pink: "gradient-story-pink",
     purple: "gradient-story-purple",
     coral: "gradient-story-coral",
     dark: "gradient-story-dark",
   }[variant];
 
   // Extract number for counting animation
   const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
   const suffix = value.replace(/[0-9]/g, '');
   const [displayValue, setDisplayValue] = useState(0);
 
   useEffect(() => {
     const duration = 1500;
     const steps = 60;
     const stepDuration = duration / steps;
     let currentStep = 0;
 
     const timer = setInterval(() => {
       currentStep++;
       const progress = currentStep / steps;
       const easedProgress = 1 - Math.pow(1 - progress, 3);
       setDisplayValue(Math.floor(easedProgress * numericValue));
 
       if (currentStep >= steps) {
         setDisplayValue(numericValue);
         clearInterval(timer);
       }
     }, stepDuration);
 
     return () => clearInterval(timer);
   }, [numericValue]);
 
   // Confetti particles
   const particles = Array.from({ length: 20 }).map((_, i) => ({
     id: i,
     x: 50 + (Math.random() - 0.5) * 80,
     delay: 0.5 + Math.random() * 0.5,
     color: ['#ec4899', '#a855f7', '#f97316', '#facc15'][Math.floor(Math.random() * 4)],
   }));
 
   return (
     <div className={`flex flex-col items-center justify-center h-full px-8 text-center ${gradientClass} relative overflow-hidden`}>
       {/* Confetti burst */}
       {particles.map((particle) => (
         <motion.div
           key={particle.id}
           initial={{ 
             y: "50%", 
             x: `${particle.x}%`, 
             scale: 0,
             opacity: 0 
           }}
           animate={{ 
             y: [null, `${20 + Math.random() * 60}%`],
             x: [null, `${particle.x + (Math.random() - 0.5) * 40}%`],
             scale: [0, 1, 0.5],
             opacity: [0, 1, 0],
             rotate: [0, 360],
           }}
           transition={{
             duration: 2,
             delay: particle.delay,
             ease: "easeOut",
           }}
           className="absolute w-3 h-3 rounded-full"
           style={{ backgroundColor: particle.color }}
         />
       ))}
 
       <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.2 }}
         className="text-muted-foreground text-lg mb-4 relative z-10"
       >
         {label}
       </motion.div>
       
       <motion.div
         initial={{ scale: 0.3, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
         transition={{ delay: 0.4, type: "spring", stiffness: 150, damping: 12 }}
         className="text-story-stat text-foreground relative z-10"
         style={{ 
           textShadow: '0 0 60px rgba(236, 72, 153, 0.5), 0 0 100px rgba(168, 85, 247, 0.3)' 
         }}
       >
         {displayValue.toLocaleString()}{suffix}
       </motion.div>
       
       {subtitle && (
         <motion.p
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 0.7 }}
           className="text-muted-foreground mt-6 text-base max-w-xs relative z-10"
         >
           {subtitle}
         </motion.p>
       )}
     </div>
   );
 }