export type ThemeCategory = "medical";

export type WebsiteTheme = {
  id: string;
  category: ThemeCategory;
  number: string;
  name: [string, string];
  text: [string, string];
  image: string;
  width: number;
  height: number;
};

export const themeFilters = [
  ["all", "Alle Designs", "All designs", 8],
  ["medical", "Medizin & Praxis", "Medical & clinic", 8],
] as const;

export const websiteThemes: WebsiteTheme[] = [
  {
    id: "surgical-authority",
    category: "medical",
    number: "01",
    name: ["Surgical Authority", "Surgical Authority"],
    text: ["Kontraststarkes Premium-Design für spezialisierte Chirurgie und medizinische Expertise.", "A high-contrast premium design for specialist surgery and medical expertise."],
    image: "/website-themes/surgical-authority.png",
    width: 1024,
    height: 1536,
  },
  {
    id: "wellness-horizon",
    category: "medical",
    number: "02",
    name: ["Wellness Horizon", "Wellness Horizon"],
    text: ["Ruhiges, modernes Klinikdesign für Prävention, Wohlbefinden und persönliche Betreuung.", "A calm, modern clinic design for prevention, wellbeing and personalised care."],
    image: "/website-themes/wellness-horizon.png",
    width: 1086,
    height: 1448,
  },
  {
    id: "personal-medical-elegance",
    category: "medical",
    number: "03",
    name: ["Personal Medical Elegance", "Personal Medical Elegance"],
    text: ["Eleganter persönlicher Auftritt für Ärztinnen, Ärzte und hochwertige Privatmedizin.", "An elegant personal presence for physicians and premium private medicine."],
    image: "/website-themes/personal-medical-elegance.png",
    width: 971,
    height: 1619,
  },
  {
    id: "surgical-precision-journal",
    category: "medical",
    number: "04",
    name: ["Surgical Precision Journal", "Surgical Precision Journal"],
    text: ["Editoriales Facharztdesign mit klarer Expertise, Forschung und Patienteninformation.", "An editorial specialist design combining expertise, research and patient information."],
    image: "/website-themes/surgical-precision-journal.png",
    width: 1024,
    height: 1536,
  },
  {
    id: "clinical-storytelling",
    category: "medical",
    number: "05",
    name: ["Clinical Storytelling", "Clinical Storytelling"],
    text: ["Bildstarke Präsentation für medizinische Persönlichkeit, Leistungen und Vertrauen.", "An image-led presentation for medical personality, services and trust."],
    image: "/website-themes/clinical-storytelling.png",
    width: 1402,
    height: 1122,
  },
  {
    id: "family-care-connect",
    category: "medical",
    number: "06",
    name: ["Family Care Connect", "Family Care Connect"],
    text: ["Conversion-starkes Praxisdesign mit Terminbuchung, Team, Leistungen und Bewertungen.", "A conversion-focused practice design with booking, team, services and reviews."],
    image: "/website-themes/family-care-connect.png",
    width: 1086,
    height: 1448,
  },
  {
    id: "nova-specialist",
    category: "medical",
    number: "07",
    name: ["Nova Specialist", "Nova Specialist"],
    text: ["Markantes Dunkeldesign mit korallfarbenen Akzenten und konsequenter mobiler Darstellung.", "A distinctive dark design with coral accents and a consistent mobile experience."],
    image: "/website-themes/nova-specialist.png",
    width: 1536,
    height: 1024,
  },
  {
    id: "surgical-clarity",
    category: "medical",
    number: "08",
    name: ["Surgical Clarity", "Surgical Clarity"],
    text: ["Helles Facharztdesign mit präziser Leistungsübersicht und vertrauensvoller Patientenansprache.", "A bright specialist design with a precise service overview and reassuring patient communication."],
    image: "/website-themes/surgical-clarity.png",
    width: 979,
    height: 1606,
  },
];
