 import { motion } from "framer-motion";
 import { FilmStripDecoration } from "./FilmStripDecoration";
 
 interface IntroStoryProps {
   nomeCasal: string;
 }
 
 export function IntroStory({ nomeCasal }: IntroStoryProps) {
   return (
     <div className="flex flex-col items-center justify-center h-full px-8 text-center bg-background relative overflow-hidden">
       <FilmStripDecoration color="green" side="left" />
       <FilmStripDecoration color="green" side="right" />
 
       <motion.h1
         initial={{ opacity: 0, scale: 0.8 }}
         animate={{ opacity: 1, scale: 1 }}
         transition={{ delay: 0.3, type: "spring" }}
         className="text-4xl md:text-5xl font-bold text-spotify-green mb-4 relative z-10"
       >
         {nomeCasal}
       </motion.h1>
       
       <motion.p
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.5 }}
         className="text-muted-foreground text-lg relative z-10"
       >
         Os momentos que marcaram
       </motion.p>
       
       <motion.p
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.6 }}
         className="text-muted-foreground text-lg relative z-10"
       >
         essa relação
       </motion.p>
     </div>
   );
 }