import type { CourseId } from "./pricing";

export const programs: {
  id: CourseId;
  name: string;
  topics: string[];
}[] = [
  {
    id: "kalkulus-1",
    name: "Kalkulus 1",
    topics: ["Fungsi & limit", "Turunan", "Aplikasi turunan", "Integral dasar"],
  },
  {
    id: "kalkulus-2",
    name: "Kalkulus 2",
    topics: [
      "Teknik integrasi",
      "Aplikasi integral",
      "Barisan & deret",
      "Koordinat polar",
    ],
  },
];
