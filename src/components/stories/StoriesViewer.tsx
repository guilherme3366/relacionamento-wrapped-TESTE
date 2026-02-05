 import { useState, useEffect, useCallback } from "react";
 import { motion, AnimatePresence } from "framer-motion";
 import { X, Volume2, VolumeX } from "lucide-react";
 import { StoryProgress } from "./StoryProgress";
 import { IntroStory } from "./IntroStory";
 import { HorasJuntosStory } from "./HorasJuntosStory";
 import { MomentosStory } from "./MomentosStory";
 import { PhotoCarouselStory } from "./PhotoCarouselStory";
 import { SkyStory } from "./SkyStory";
 import { FirstDayStory } from "./FirstDayStory";
 import { WrappedFinalStory } from "./WrappedFinalStory";
 import { RetrospectiveData } from "@/types/retrospective";
 import { useTimeCounter } from "@/hooks/useTimeCounter";
 
 interface StoriesViewerProps {
   data: RetrospectiveData;
   onClose: () => void;
 }
 
 const STORY_DURATION = 5000; // 5 seconds per story
 
 export function StoriesViewer({ data, onClose }: StoriesViewerProps) {
   const [currentIndex, setCurrentIndex] = useState(0);
   const [progress, setProgress] = useState(0);
   const [isPaused, setIsPaused] = useState(false);
   const [isMuted, setIsMuted] = useState(false);
   
   const timeCount = useTimeCounter(data.dataInicio);
   
   // Get month and year from start date
   const startMonth = data.dataInicio.toLocaleDateString('pt-BR', { month: 'long' }).toUpperCase();
   const startYear = data.dataInicio.getFullYear();
   
   // Sample photos for carousel - in real app these would come from data
   const carouselPhotos = [
     { url: "/stories/story4-01.jpg", caption: "Nossa primeira viagem juntos" },
     { url: "/stories/story4-02.jpg", caption: "Momento especial" },
     { url: "/stories/story4-03.jpg", caption: "Dia inesquecível" },
   ];
   
   const stories = [
     // Story 1: Intro with green film strips
     <IntroStory key="intro" nomeCasal={data.nomeCasal} />,
     // Story 2: Hours together with stars
     <HorasJuntosStory 
       key="horas" 
       horasJuntos={timeCount.horas}
       porcentagem={data.estatisticas.porcentagemCasais}
     />,
     // Story 3: Momentos Inesquecíveis with gold film strips
     <MomentosStory key="momentos" />,
     // Story 4: Photo carousel
     <PhotoCarouselStory 
       key="carousel"
       photos={carouselPhotos}
     />,
     // Story 5: Sky when worlds collided
     <SkyStory key="sky" />,
     // Story 6: First day photo
     <FirstDayStory 
       key="firstday"
       imageUrl="/stories/story6-firstday.jpg"
       mes={startMonth}
       ano={startYear}
     />,
     // Story 7: Final wrapped card
     <WrappedFinalStory 
       key="final"
       nomeCasal={data.nomeCasal}
       nomePartner1={data.nomePartner1}
       nomePartner2={data.nomePartner2}
       dataEspecial={data.dataInicio}
       diasJuntos={timeCount.dias}
       fotoUrl={data.fotoCapaUrl}
     />,
   ];
 
   const goToNext = useCallback(() => {
     if (currentIndex < stories.length - 1) {
       setCurrentIndex(prev => prev + 1);
       setProgress(0);
     } else {
       onClose();
     }
   }, [currentIndex, stories.length, onClose]);
 
   const goToPrev = useCallback(() => {
     if (currentIndex > 0) {
       setCurrentIndex(prev => prev - 1);
       setProgress(0);
     }
   }, [currentIndex]);
 
   useEffect(() => {
     if (isPaused) return;
     
     const interval = setInterval(() => {
       setProgress(prev => {
         if (prev >= 100) {
           goToNext();
           return 0;
         }
         return prev + (100 / (STORY_DURATION / 100));
       });
     }, 100);
 
     return () => clearInterval(interval);
   }, [isPaused, goToNext]);
 
   // Check if current story is the carousel (index 3)
   const isCarouselStory = currentIndex === 3;
 
   const handleTap = (e: React.MouseEvent | React.TouchEvent) => {
     // Don't handle tap navigation on carousel story - it has its own controls
     if (isCarouselStory) {
       // Only handle taps on the edges for carousel
       const target = e.target as HTMLElement;
       if (target.closest('button') || target.closest('[data-carousel]')) {
         return;
       }
     }
     
     const rect = e.currentTarget.getBoundingClientRect();
     const clientX = 'touches' in e ? e.touches[0]?.clientX ?? 0 : e.clientX;
     const x = clientX - rect.left;
     const isLeft = x < rect.width / 3;
     const isRight = x > (rect.width * 2) / 3;
     
     if (isLeft) {
       goToPrev();
     } else if (isRight) {
       goToNext();
     }
   };
 
   return (
     <motion.div
       initial={{ opacity: 0 }}
       animate={{ opacity: 1 }}
       exit={{ opacity: 0 }}
       className="fixed inset-0 z-50 bg-background"
     >
       {/* Progress bars */}
       <div className="absolute top-4 left-0 right-0 z-20 px-4">
         <StoryProgress 
           totalStories={stories.length} 
           currentIndex={currentIndex} 
           progress={progress}
         />
       </div>
       
       {/* Close button */}
       <div className="absolute top-12 right-4 z-20 flex items-center gap-2">
         <button 
           onClick={() => setIsMuted(!isMuted)}
           className="p-2 text-foreground/70 hover:text-foreground transition-colors"
         >
           {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
         </button>
         <button 
           onClick={onClose}
           className="p-2 text-foreground/70 hover:text-foreground transition-colors"
         >
           <X className="w-6 h-6" />
         </button>
       </div>
       
       {/* Story content */}
       <div 
         className="h-full w-full cursor-pointer"
         onClick={handleTap}
         onMouseDown={() => setIsPaused(true)}
         onMouseUp={() => setIsPaused(false)}
         onMouseLeave={() => setIsPaused(false)}
         onTouchStart={() => setIsPaused(true)}
         onTouchEnd={() => setIsPaused(false)}
       >
         <AnimatePresence mode="wait">
           <motion.div
             key={currentIndex}
             initial={{ opacity: 0, x: 50 }}
             animate={{ opacity: 1, x: 0 }}
             exit={{ opacity: 0, x: -50 }}
             transition={{ duration: 0.3 }}
             className="h-full w-full"
           >
             {stories[currentIndex]}
           </motion.div>
         </AnimatePresence>
       </div>
     </motion.div>
   );
 }