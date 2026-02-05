 import { useState, useEffect, useMemo } from "react";
 
 interface TimeCount {
   dias: number;
   horas: number;
   minutos: number;
   segundos: number;
   meses: number;
   anos: number;
 }
 
 export function useTimeCounter(startDate: Date): TimeCount {
   const [now, setNow] = useState(new Date());
 
   useEffect(() => {
     const interval = setInterval(() => {
       setNow(new Date());
     }, 1000);
 
     return () => clearInterval(interval);
   }, []);
 
   const timeCount = useMemo(() => {
     const diff = now.getTime() - startDate.getTime();
     
     const segundos = Math.floor(diff / 1000) % 60;
     const minutos = Math.floor(diff / (1000 * 60)) % 60;
     const horas = Math.floor(diff / (1000 * 60 * 60)) % 24;
     const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
     const meses = Math.floor(dias / 30.44);
     const anos = Math.floor(dias / 365.25);
 
     return {
       dias,
       horas: Math.floor(diff / (1000 * 60 * 60)),
       minutos,
       segundos,
       meses,
       anos,
     };
   }, [now, startDate]);
 
   return timeCount;
 }