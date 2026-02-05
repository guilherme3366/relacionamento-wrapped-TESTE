import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { PlayerScreen } from "@/components/PlayerScreen";
import { StoriesViewer } from "@/components/stories/StoriesViewer";
import { mockData, RetrospectiveData } from "@/types/retrospective";

const Index = () => {
  const [showStories, setShowStories] = useState(false);
  
  // Use mock data - in a real app, this would come from user input or API
  const data: RetrospectiveData = {
    ...mockData,
    estatisticas: {
      ...mockData.estatisticas,
      diasJuntos: Math.floor((new Date().getTime() - mockData.dataInicio.getTime()) / (1000 * 60 * 60 * 24)),
      horasJuntos: Math.floor((new Date().getTime() - mockData.dataInicio.getTime()) / (1000 * 60 * 60)),
    }
  };

  return (
    <>
      <PlayerScreen 
        data={data} 
        onStartStories={() => setShowStories(true)} 
      />
      
      <AnimatePresence>
        {showStories && (
          <StoriesViewer 
            data={data} 
            onClose={() => setShowStories(false)} 
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default Index;
