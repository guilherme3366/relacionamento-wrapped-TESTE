 import { useState } from "react";
 import { motion, AnimatePresence } from "framer-motion";
 import { ChevronLeft, ChevronRight } from "lucide-react";
 import { Button } from "@/components/ui/button";
 
 interface Photo {
   url: string;
   caption: string;
 }
 
 interface PhotoCarouselStoryProps {
   photos: Photo[];
   onNavigate?: (direction: "prev" | "next") => void;
 }
 
 export function PhotoCarouselStory({ photos, onNavigate }: PhotoCarouselStoryProps) {
   const [currentPhoto, setCurrentPhoto] = useState(0);
   const [direction, setDirection] = useState(0);
 
   const handlePrev = (e: React.MouseEvent) => {
     e.stopPropagation();
     if (currentPhoto > 0) {
       setDirection(-1);
       setCurrentPhoto(prev => prev - 1);
     }
   };
 
   const handleNext = (e: React.MouseEvent) => {
     e.stopPropagation();
     if (currentPhoto < photos.length - 1) {
       setDirection(1);
       setCurrentPhoto(prev => prev + 1);
     }
   };
 
   const handleDragEnd = (e: any, { offset, velocity }: any) => {
     const swipe = Math.abs(offset.x) * velocity.x;
     
     if (swipe < -10000 && currentPhoto < photos.length - 1) {
       setDirection(1);
       setCurrentPhoto(prev => prev + 1);
     } else if (swipe > 10000 && currentPhoto > 0) {
       setDirection(-1);
       setCurrentPhoto(prev => prev - 1);
     }
   };
 
   const variants = {
     enter: (direction: number) => ({
       x: direction > 0 ? 300 : -300,
       opacity: 0,
       scale: 0.8,
     }),
     center: {
       x: 0,
       opacity: 1,
       scale: 1,
     },
     exit: (direction: number) => ({
       x: direction < 0 ? 300 : -300,
       opacity: 0,
       scale: 0.8,
     }),
   };
 
   return (
     <div className="flex flex-col items-center justify-center h-full px-4 text-center bg-gradient-to-b from-background to-purple-950/30 relative overflow-hidden">
       {/* Photo carousel */}
       <div className="relative w-full max-w-sm aspect-square mb-6">
         {/* Background cards for depth effect */}
         {photos.map((_, index) => {
           const offset = index - currentPhoto;
           if (Math.abs(offset) > 2) return null;
           
           return (
             <motion.div
               key={index}
               animate={{
                 scale: 1 - Math.abs(offset) * 0.1,
                 x: offset * 20,
                 opacity: Math.abs(offset) > 1 ? 0 : 0.5 - Math.abs(offset) * 0.3,
                 zIndex: -10 - Math.abs(offset),
               }}
               className="absolute inset-4 rounded-2xl bg-muted"
             />
           );
         })}
 
         {/* Main photo */}
         <AnimatePresence initial={false} custom={direction}>
           <motion.div
             key={currentPhoto}
             custom={direction}
             variants={variants}
             initial="enter"
             animate="center"
             exit="exit"
             transition={{
               x: { type: "spring", stiffness: 300, damping: 30 },
               opacity: { duration: 0.2 },
             }}
             drag="x"
             dragConstraints={{ left: 0, right: 0 }}
             dragElastic={1}
             onDragEnd={handleDragEnd}
             className="absolute inset-0 cursor-grab active: className cursor-grabbing z-10"
             onClick={(e) => e.stopPropagation()}
           >
             <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl">
               <img
                 src={photos[currentPhoto]?.url || "/placeholder.svg"}
                 alt={photos[currentPhoto]?.caption}
                 className="w-full h-full object-cover"
               />
             </div>
           </motion.div>
         </AnimatePresence>
 
         {/* Navigation arrows */}
         <Button
           variant="ghost"
           size="icon"
           onClick={handlePrev}
           disabled={currentPhoto === 0}
           className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-20 h-10 w-10 rounded-full bg-background/80 hover:bg-background disabled:opacity-30"
         >
           <ChevronLeft className="w-6 h-6" />
         </Button>
 
         <Button
           variant="ghost"
           size="icon"
           onClick={handleNext}
           disabled={currentPhoto === photos.length - 1}
           className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-20 h-10 w-10 rounded-full bg-background/80 hover:bg-background disabled:opacity-30"
         >
           <ChevronRight className="w-6 h-6" />
         </Button>
       </div>
 
       {/* Caption */}
       <motion.h3
         key={currentPhoto}
         initial={{ opacity: 0, y: 10 }}
         animate={{ opacity: 1, y: 0 }}
         className="text-xl font-semibold text-foreground mb-4"
       >
         {photos[currentPhoto]?.caption}
       </motion.h3>
 
       {/* Hint */}
       <motion.p
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ delay: 1 }}
         className="text-muted-foreground text-sm"
       >
         Use as setas para ver mais fotos →
       </motion.p>
 
       {/* Dots indicator */}
       <div className="flex gap-2 mt-4">
         {photos.map((_, index) => (
           <div
             key={index}
             className={`w-2 h-2 rounded-full transition-colors ${
               index === currentPhoto ? "bg-foreground" : "bg-muted-foreground/30"
             }`}
           />
         ))}
       </div>
     </div>
   );
 }
