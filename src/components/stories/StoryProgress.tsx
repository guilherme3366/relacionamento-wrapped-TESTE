 import { motion } from "framer-motion";
 
 interface StoryProgressProps {
   totalStories: number;
   currentIndex: number;
   progress: number;
 }
 
 export function StoryProgress({ totalStories, currentIndex, progress }: StoryProgressProps) {
   return (
     <div className="flex gap-1 w-full px-2">
       {Array.from({ length: totalStories }).map((_, index) => (
         <div
           key={index}
           className="flex-1 h-1 rounded-full bg-foreground/20 overflow-hidden"
         >
           <motion.div
             className="h-full bg-foreground rounded-full"
             initial={{ width: 0 }}
             animate={{
               width:
                 index < currentIndex
                   ? "100%"
                   : index === currentIndex
                   ? `${progress}%`
                   : "0%",
             }}
             transition={{ duration: 0.1 }}
           />
         </div>
       ))}
     </div>
   );
 }