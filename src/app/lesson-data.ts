export type SectorName = "Primary" | "Secondary" | "Tertiary";

export type SectorSeries = {
  year: string;
  values: Record<SectorName, number>;
};

export const sectors: {
  name: SectorName;
  shortName: string;
  color: string;
  description: string;
}[] = [
  {
    name: "Primary",
    shortName: "Primary",
    color: "#47734F",
    description: "Uses natural resources: farming, fishing, forestry",
  },
  {
    name: "Secondary",
    shortName: "Secondary",
    color: "#B85F45",
    description: "Makes goods from raw materials: factories, construction",
  },
  {
    name: "Tertiary",
    shortName: "Services",
    color: "#456E8A",
    description: "Provides services: transport, shops, banking, education",
  },
];

export const sectorData: Record<
  "gva" | "employment",
  { years: SectorSeries[]; approximate: boolean }
> = {
  gva: {
    approximate: true,
    years: [
      {
        year: "1977–78",
        values: { Primary: 48, Secondary: 22, Tertiary: 30 },
      },
      {
        year: "2017–18",
        values: { Primary: 19, Secondary: 28, Tertiary: 53 },
      },
    ],
  },
  employment: {
    approximate: false,
    years: [
      {
        year: "1977–78",
        values: { Primary: 71, Secondary: 11, Tertiary: 18 },
      },
      {
        year: "2017–18",
        values: { Primary: 44, Secondary: 25, Tertiary: 31 },
      },
    ],
  },
};

export const chapterSections = [
  { id: "overview", number: "01", label: "Start here" },
  { id: "journey", number: "02", label: "One crop, three sectors" },
  { id: "counting", number: "03", label: "What GDP counts" },
  { id: "comparison", number: "04", label: "The changing picture" },
  { id: "work", number: "05", label: "Work & employment" },
  { id: "classroom", number: "06", label: "Pause & discuss" },
];

export const ncertSource =
  "NCERT, Understanding Economic Development, Class X, Chapter 2: “Sectors of the Indian Economy”, Reprint 2026–27, p. 25, Graphs 2 and 3.";
