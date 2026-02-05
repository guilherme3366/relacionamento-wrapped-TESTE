 import { motion } from "framer-motion";
 
 interface FilmStripDecorationProps {
   color?: "green" | "gold";
   side: "left" | "right";
 }
 
 export function FilmStripDecoration({ color = "green", side }: FilmStripDecorationProps) {
   const colorClass = color === "green" ? "bg-spotify-green" : "bg-story-gold";
   const isLeft = side === "left";
   
   const rectangles = Array.from({ length: 8 }).map((_, i) => ({
     id: i,
     delay: i * 0.1,
   }));
 
   return (
     <div className={`absolute top-0 bottom-0 ${isLeft ? 'left-0' : 'right-0'} w-12 flex flex-col justify-around py-8 pointer-events-none`}>
       {rectangles.map((rect) => (
         <motion.div
           key={rect.id}
           initial={{ scale: 0, rotate: isLeft ? -10 : 10 }}
           animate={{ 
             scale: [0, 1.1, 1],
             rotate: [isLeft ? -10 : 10, isLeft ? 5 : -5, 0],
           }}
           transition={{
             duration: 0.5,
             delay: rect.delay,
             ease: "easeOut",
           }}
           className={`${colorClass} rounded-lg w-10 h-8 mx-auto opacity-90`}
           style={{
             boxShadow: color === "green" 
               ? '0 0 20px rgba(29, 185, 84, 0.4)' 
               : '0 0 20px rgba(250, 204, 21, 0.4)',
           }}
         />
       ))}
     </div>
   );
 }