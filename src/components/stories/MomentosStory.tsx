 import { motion } from "framer-motion";
 import { FilmStripDecoration } from "./FilmStripDecoration";
 
 export function MomentosStory() {
   return (
     <div className="flex flex-col items-center justify-center h-full px-8 text-center bg-background relative overflow-hidden">
       <FilmStripDecoration color="gold" side="left" />
       <FilmStripDecoration color="gold" side="right" />
 
       <motion.p
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.3 }}
         className="text-muted-foreground text-lg mb-2"
       >
         Alguém separou
       </motion.p>
 
       <motion.p
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.5 }}
         className="text-muted-foreground text-lg mb-4"
       >
         momentos
       </motion.p>
 
       <motion.h2
         initial={{ scale: 0.5, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
         transition={{ delay: 0.7, type: "spring", stiffness: 150 }}
         className="text-4xl md:text-5xl font-bold text-foreground"
       >
         Inesquecíveis!
       </motion.h2>
     </div>
   );
 }