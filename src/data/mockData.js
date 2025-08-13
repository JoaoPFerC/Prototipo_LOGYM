export const academies = [
  {
    id: 1,
    name: "Academia FitMax",
    address: "Rua das Flores, 123 - Centro",
    phone: "(11) 99999-1111",
    rating: 4.8,
    services: ["Musculação", "Crossfit", "Pilates"],
    email: "contato@fitmax.com"
  },
  {
    id: 2,
    name: "PowerGym",
    address: "Av. Principal, 456 - Jardins",
    phone: "(11) 99999-2222",
    rating: 4.5,
    services: ["Musculação", "Natação", "Yoga"],
    email: "info@powergym.com"
  },
  {
    id: 3,
    name: "Strong Fitness",
    address: "Rua da Saúde, 789 - Vila Nova",
    phone: "(11) 99999-3333",
    rating: 4.7,
    services: ["Crossfit", "Funcional", "Boxe"],
    email: "contato@strongfitness.com"
  }
];

export const reviews = [
  {
    id: 1,
    academyId: 1,
    userName: "João Silva",
    rating: 5,
    comment: "Excelente academia, equipamentos novos e professores qualificados!"
  },
  {
    id: 2,
    academyId: 1,
    userName: "Maria Santos",
    rating: 4,
    comment: "Muito boa, apenas o estacionamento é pequeno."
  },
  {
    id: 3,
    academyId: 2,
    userName: "Pedro Costa",
    rating: 5,
    comment: "A piscina é incrível e o ambiente é muito limpo."
  }
];

export const services = [
  "Musculação",
  "Crossfit",
  "Pilates",
  "Natação",
  "Yoga",
  "Funcional",
  "Boxe",
  "Dança",
  "Spinning"
];