import { Scissors, Sparkles, Crown, Droplets, Wand2, Brush } from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  durationMinutes: number;
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    id: "corte-classico",
    name: "Corte Clássico",
    description: "Corte tradicional com tesoura e máquina, acabamento impecável.",
    price: 45,
    durationMinutes: 30,
    icon: Scissors,
  },
  {
    id: "barba",
    name: "Barba Completa",
    description: "Modelagem, toalha quente e finalização com produtos premium.",
    price: 35,
    durationMinutes: 30,
    icon: Brush,
  },
  {
    id: "combo",
    name: "Combo Corte + Barba",
    description: "O pacote completo para quem quer o visual perfeito.",
    price: 70,
    durationMinutes: 60,
    icon: Crown,
  },
  {
    id: "pigmentacao",
    name: "Pigmentação",
    description: "Camuflagem de fios brancos e disfarces personalizados.",
    price: 60,
    durationMinutes: 45,
    icon: Wand2,
  },
  {
    id: "sobrancelha",
    name: "Design de Sobrancelha",
    description: "Alinhamento e acabamento para realçar o olhar.",
    price: 20,
    durationMinutes: 15,
    icon: Sparkles,
  },
  {
    id: "hidratacao",
    name: "Hidratação Capilar",
    description: "Tratamento profundo para cabelos saudáveis e brilhantes.",
    price: 40,
    durationMinutes: 30,
    icon: Droplets,
  },
];

export function getServiceById(id: string) {
  return services.find((s) => s.id === id);
}
