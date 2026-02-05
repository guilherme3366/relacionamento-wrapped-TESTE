 export interface RetrospectiveData {
   nomeCasal: string;
   nomePartner1: string;
   nomePartner2: string;
   dataInicio: Date;
   musicaNome: string;
   musicaArtista: string;
   fotoCapaUrl: string;
   estatisticas: {
     diasJuntos: number;
     horasJuntos: number;
     porcentagemCasais: number;
   };
   memorias: string[];
   frases: string[];
 }
 
 export const mockData: RetrospectiveData = {
   nomeCasal: "Ana & Pedro",
   nomePartner1: "Ana",
   nomePartner2: "Pedro",
   dataInicio: new Date("2022-06-15"),
   musicaNome: "Perfect",
   musicaArtista: "Ed Sheeran",
   fotoCapaUrl: "",
   estatisticas: {
     diasJuntos: 0,
     horasJuntos: 0,
     porcentagemCasais: 97,
   },
   memorias: [
     "Primeiro encontro no café",
     "Viagem para a praia",
     "Aniversário surpresa",
   ],
   frases: [
     "Vocês passaram mais tempo juntos do que 97% dos casais",
     "Cada dia ao seu lado é um presente",
     "O amor é a nossa trilha sonora",
   ],
 };