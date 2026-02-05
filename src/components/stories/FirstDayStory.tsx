 import { motion } from "framer-motion";
 
 interface FirstDayStoryProps {
   imageUrl?: string;
   mes: string;
   ano: number;
 }
 
 export function FirstDayStory({ imageUrl, mes, ano }: FirstDayStoryProps) {
   return (
     <div className="flex flex-col items-center justify-center h-full px-8 text-center bg-background relative overflow-hidden">
       {/* Photo */}
       <motion.div
         initial={{ scale: 0.8, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
         transition={{ delay: 0.2, type: "spring" }}
         className="w-full max-w-sm aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl mb-8"
       >
         <img
           src={imageUrl || "/placeholder.svg"}
           alt="O dia que tudo começou"
           className="w-full h-full object-cover"
         />
       </motion.div>
 
       {/* Date */}
       <motion.p
         initial={{ opacity: 0, y: 10 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.5 }}
         className="text-primary text-sm tracking-widest uppercase mb-2"
       >
         {mes} / {ano}
       </motion.p>
 
       {/* Title */}
       <motion.h2
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.6 }}
         className="text-2xl md:text-3xl font-bold text-foreground"
       >
         O dia em que tudo
       </motion.h2>
       <motion.h2
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.7 }}
         className="text-2xl md:text-3xl font-bold text-foreground"
       >
         começou
       </motion.h2>
     </div>
   );
 }