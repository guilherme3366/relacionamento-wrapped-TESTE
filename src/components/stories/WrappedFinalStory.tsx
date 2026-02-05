 import { motion } from "framer-motion";
 import { Calendar, Share2, Heart, Volume2 } from "lucide-react";
 import { Button } from "@/components/ui/button";
 
 interface WrappedFinalStoryProps {
   nomeCasal: string;
   nomePartner1: string;
   nomePartner2: string;
   dataEspecial: Date;
   diasJuntos: number;
   fotoUrl?: string;
   mensagem?: string;
 }
 
 export function WrappedFinalStory({
   nomeCasal,
   nomePartner1,
   nomePartner2,
   dataEspecial,
   diasJuntos,
   fotoUrl,
   mensagem = "O nosso amor começou no Verão e já durou 18 estações",
 }: WrappedFinalStoryProps) {
   const formattedDate = dataEspecial.toLocaleDateString('pt-BR', {
     day: 'numeric',
     month: 'long',
   });
 
   // Hearts animation
   const hearts = Array.from({ length: 10 }).map((_, i) => ({
     id: i,
     x: Math.random() * 100,
     delay: Math.random() * 2,
     size: 10 + Math.random() * 15,
   }));
 
   return (
     <div className="flex flex-col items-center h-full px-6 py-8 text-center bg-gradient-to-b from-teal-950/50 via-background to-background relative overflow-hidden">
       {/* Floating hearts */}
       {hearts.map((heart) => (
         <motion.div
           key={heart.id}
           initial={{ y: "110%", opacity: 0 }}
           animate={{ y: "-20%", opacity: [0, 0.3, 0] }}
           transition={{
             duration: 4,
             delay: heart.delay,
             repeat: Infinity,
           }}
           className="absolute"
           style={{ left: `${heart.x}%` }}
         >
           <Heart
             className="text-spotify-green/30 fill-spotify-green/20"
             style={{ width: heart.size, height: heart.size }}
           />
         </motion.div>
       ))}
 
       {/* Header badge */}
       <motion.div
         initial={{ opacity: 0, y: -20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.2 }}
         className="flex items-center gap-2 mb-6"
       >
         <div className="bg-spotify-green/20 text-spotify-green px-4 py-1.5 rounded-full text-sm font-medium">
           WRAPPED DO CASAL
         </div>
         <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full">
           <Volume2 className="w-4 h-4" />
         </Button>
       </motion.div>
 
       {/* Couple photo */}
       <motion.div
         initial={{ scale: 0.8, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
         transition={{ delay: 0.3, type: "spring" }}
         className="w-24 h-24 rounded-2xl overflow-hidden shadow-lg mb-4 border-2 border-spotify-green/30"
       >
         <img
           src={fotoUrl || "/placeholder.svg"}
           alt={nomeCasal}
           className="w-full h-full object-cover"
         />
       </motion.div>
 
       {/* Title */}
       <motion.h2
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ delay: 0.4 }}
         className="text-3xl font-bold text-foreground mb-1"
       >
         Momento
       </motion.h2>
       <motion.h2
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ delay: 0.45 }}
         className="text-3xl font-bold text-foreground mb-2"
       >
         Especial
       </motion.h2>
 
       {/* Names */}
       <motion.p
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ delay: 0.5 }}
         className="text-spotify-green text-lg mb-4"
       >
         {nomePartner1} & {nomePartner2}
       </motion.p>
 
       {/* Message card */}
       <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.6 }}
         className="glass rounded-2xl px-6 py-4 max-w-xs mb-4"
       >
         <p className="text-foreground/90 text-sm leading-relaxed">
           {mensagem}
         </p>
       </motion.div>
 
       {/* Special date */}
       <motion.div
         initial={{ opacity: 0, y: 10 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 0.7 }}
         className="flex items-center gap-2 bg-muted/50 rounded-full px-4 py-2 mb-6"
       >
         <Calendar className="w-4 h-4 text-muted-foreground" />
         <span className="text-muted-foreground text-sm">DATA ESPECIAL</span>
         <span className="text-foreground font-semibold text-sm">{formattedDate}</span>
       </motion.div>
 
       {/* Days counter */}
       <motion.div
         initial={{ opacity: 0, scale: 0.8 }}
         animate={{ opacity: 1, scale: 1 }}
         transition={{ delay: 0.8 }}
         className="mb-6"
       >
         <p className="text-muted-foreground text-xs uppercase tracking-wider mb-1">
           Total de dias juntos
         </p>
         <div className="flex items-baseline justify-center gap-1">
           <span className="text-5xl font-bold text-spotify-green">
             {diasJuntos.toLocaleString('pt-BR')}
           </span>
           <span className="text-lg text-muted-foreground">dias</span>
         </div>
       </motion.div>
 
       {/* Share button */}
       <motion.div
         initial={{ opacity: 0, y: 20 }}
         animate={{ opacity: 1, y: 0 }}
         transition={{ delay: 1 }}
       >
         <Button
           className="rounded-full px-8 bg-spotify-green hover:bg-spotify-green/90 text-black font-semibold"
         >
           <Share2 className="w-4 h-4 mr-2" />
           Compartilhar
         </Button>
       </motion.div>
 
       {/* Footer */}
       <motion.div
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ delay: 1.2 }}
         className="mt-auto pt-4 flex items-center justify-between w-full text-muted-foreground text-xs"
       >
         <span>lovable.dev</span>
         <span>Wrapped 2025</span>
       </motion.div>
     </div>
   );
 }