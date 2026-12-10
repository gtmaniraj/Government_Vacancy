export type SourceId =
  | "psc"
  | "ppsc"
  | "tsc"
  | "nrb"
  | "banks"
  | "ntc"
  | "nea"
  | "local"
  | "hospital";

export type VacancyStatus = "open" | "double" | "closed" | "notice";

export type PostCategory =
  | "it"
  | "teaching"
  | "medical"
  | "administration"
  | "law"
  | "accounts"
  | "engineering"
  | "agriculture"
  | "forestry"
  | "other";

export type Vacancy = {
  id: string;
  sourceId: SourceId;
  source: string;
  title: string;
  titleEn?: string;
  titleNp?: string;
  organization: string;
  post?: string;
  level?: string;
  openings?: number;
  code?: string;
  applications?: number;
  category?: PostCategory;
  province?: string;
  note?: string;
  deadlineBs?: string;
  doubleDeadlineBs?: string;
  /** First written-exam date, Bikram Sambat YYYY-MM-DD, from the official notice. */
  examDateBs?: string;
  /** Exam date and time as printed. Used when one post has more than one paper. */
  examLabel?: string;
  publishedLabel?: string;
  href: string;
  applyUrl?: string;
  pdfUrl?: string;
  kind: "vacancy" | "notice";
  status: VacancyStatus;
  daysLeft: number | null;
};

export type SyllabusPaper = { label: string; url: string };

export type Syllabus = {
  publisher: string;
  indexUrl: string;
  papers: SyllabusPaper[];
  english: string[];
  notes?: string[];
};

export type SourceHealth = {
  id: SourceId;
  name: string;
  homepage: string;
  ok: boolean;
  count: number;
  error?: string;
};

export type Board = {
  fetchedAt: string;
  todayBs: string;
  todayLabel: string;
  sources: SourceHealth[];
  items: Vacancy[];
};

export const SOURCE_FILTERS: { id: SourceId; label: string }[] = [
  { id: "psc", label: "Lok Sewa Aayog" },
  { id: "ppsc", label: "Province PSC" },
  { id: "tsc", label: "Teachers" },
  { id: "local", label: "Municipalities" },
  { id: "hospital", label: "Hospitals" },
  { id: "banks", label: "A-class banks" },
  { id: "nrb", label: "Nepal Rastra Bank" },
  { id: "ntc", label: "Nepal Telecom" },
  { id: "nea", label: "Nepal Electricity Authority" },
];

export type OfficeGroup = "commission" | "local" | "hospital" | "bank" | "nrb" | "company";

export const OFFICE_GROUPS: { id: OfficeGroup; label: string; sources: SourceId[] }[] = [
  { id: "commission", label: "Commissions", sources: ["psc", "ppsc", "tsc"] },
  { id: "local", label: "Municipalities", sources: ["local"] },
  { id: "hospital", label: "Hospitals", sources: ["hospital"] },
  { id: "bank", label: "A-class banks", sources: ["banks"] },
  { id: "nrb", label: "Rastra Bank", sources: ["nrb"] },
  { id: "company", label: "Telecom and power", sources: ["ntc", "nea"] },
];
