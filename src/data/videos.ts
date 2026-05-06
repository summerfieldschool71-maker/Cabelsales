export type Video = {
  id: string;
  youtubeId: string;
  title: string;
  description: string;
};

export const videos: Video[] = [
  {
    id: "v1",
    youtubeId: "lUqIu_Hd5VI",
    title: "Cable Manufacturing Process",
    description: "Inside look at how industrial power cables are extruded and armored.",
  },
  {
    id: "v2",
    youtubeId: "X4QSI1Lf_K0",
    title: "Copper Wire Drawing",
    description: "The precision process of drawing 99.9% pure copper rods into fine strands.",
  },
  {
    id: "v3",
    youtubeId: "9dJRZuI5ifk",
    title: "Insulation & Sheathing",
    description: "Applying high-grade PVC and XLPE compounds for maximum electrical safety.",
  },
  {
    id: "v4",
    youtubeId: "x-2sB-AYuFI",
    title: "Quality Testing Lab",
    description: "Rigorous high-voltage testing ensuring every meter meets IS standards.",
  },
];
