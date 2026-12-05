import orgSyllabi from "@/data/org-syllabi.json";
import pscCourses from "@/data/psc-courses.json";
import type { Syllabus, Vacancy } from "@/lib/vacancies";

type OrgRow = {
  publisher: string;
  indexUrl: string;
  papers: { label: string; url: string }[];
  note?: string;
};

type PscCourse = {
  service: string;
  level: string;
  post: string;
  group: string;
  date: string;
  papers: { label: string; url: string }[];
};

const ORG = orgSyllabi as Record<string, OrgRow>;
const COURSES = (pscCourses as { courses: PscCourse[] }).courses;

const PSC_INDEX = "https://psc.gov.np/category/course";
const NTC_910 = "https://www.ntc.net.np/post/syllabus-for-level-9-and-level-10";
const NTC_78 = "https://www.ntc.net.np/post/syllabus-for-level-7-and-level-8";
const NTC_56 = "https://www.ntc.net.np/post/syllabus-level-5-and-level-6";
const NRB_INDEX = "https://www.nrb.org.np/category/open-competition-syllabus/";
const NRB_AD =
  "https://www.nrb.org.np/hrm/%e0%a4%b8%e0%a4%b9%e0%a4%be%e0%a4%af%e0%a4%95-%e0%a4%a8%e0%a4%bf%e0%a4%b0%e0%a5%8d%e0%a4%a6%e0%a5%87%e0%a4%b6%e0%a4%95-%e0%a4%85%e0%a4%a7%e0%a4%bf%e0%a4%95%e0%a5%83%e0%a4%a4-%e0%a4%a4%e0%a5%83-19/";
const NRB_ASSISTANT =
  "https://www.nrb.org.np/hrm/%e0%a4%b8%e0%a4%b9%e0%a4%be%e0%a4%af%e0%a4%95-%e0%a4%b8%e0%a4%b9%e0%a4%be%e0%a4%af%e0%a4%95-%e0%a4%a6%e0%a5%8d%e0%a4%b5%e0%a4%bf%e0%a4%a4%e0%a5%80%e0%a4%af-%e0%a4%aa%e0%a4%a6%e0%a4%95%e0%a5%8b-5/";
const NRB_ACCOUNTS =
  "https://www.nrb.org.np/hrm/%e0%a4%b8%e0%a4%b9%e0%a4%be%e0%a4%af%e0%a4%95-%e0%a4%a8%e0%a4%bf%e0%a4%b0%e0%a5%8d%e0%a4%a6%e0%a5%87%e0%a4%b6%e0%a4%95-%e0%a4%b2%e0%a5%87%e0%a4%96%e0%a4%be-%e0%a4%b2%e0%a5%87%e0%a4%96%e0%a4%be-2/";
const NRB_LAW =
  "https://www.nrb.org.np/hrm/%e0%a4%b8%e0%a4%b9%e0%a4%be%e0%a4%af%e0%a4%95-%e0%a4%a8%e0%a4%bf%e0%a4%b0%e0%a5%8d%e0%a4%a6%e0%a5%87%e0%a4%b6%e0%a4%95-%e0%a4%b5%e0%a4%be%e0%a4%a3%e0%a4%bf%e0%a4%9c%e0%a5%8d%e0%a4%af-%e0%a4%95-2/";
const NRB_IT =
  "https://www.nrb.org.np/hrm/%e0%a4%b8%e0%a4%b9%e0%a4%be%e0%a4%af%e0%a4%95-%e0%a4%a8%e0%a4%bf%e0%a4%b0%e0%a5%8d%e0%a4%a6%e0%a5%87%e0%a4%b6%e0%a4%95-%e0%a4%b8%e0%a5%82%e0%a4%9a%e0%a4%a8%e0%a4%be-%e0%a4%aa%e0%a5%8d%e0%a4%b0-3/";

function fold(value: string): string {
  return value
    .toLowerCase()
    .replace(/नायब/g, "नायव")
    .replace(/वा सो सरह/g, "")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function syllabus(
  publisher: string,
  indexUrl: string,
  url: string,
  label: string,
  english: string[],
  notes?: string[],
): Syllabus {
  return { publisher, indexUrl, papers: [{ label, url }], english, notes };
}

const NRB_WINDOW =
  "Still open on double fee until 24 Mangsir 2083. The normal fee ended 17 Mangsir. Apply on jobs.nrb.org.np.";

const NRB_NOTES: Record<string, string[]> = {
  "nrb-11-2083": [
    NRB_WINDOW,
    "Open the Assistant Director syllabus dated 16 October 2026. Do not study the accounts, law, or information-technology file.",
    "The advertisement asks for a master’s in economics, management, or public administration. Revise that subject to officer depth.",
    "Read the exam scheme on the first pages of the file (marks, pass mark, question type) before the topic list, then take the headings in the order they are printed.",
  ],
  "nrb-12-2083": [
    NRB_WINDOW,
    "Open the accounts-and-audit syllabus, not the general administration file.",
    "The qualification is CA, ACCA, or CPA. Revise the accounting, audit, and Nepal law topics that this file names, in the file’s order.",
    "Start with the exam scheme on the first pages so you know which paper those topics sit in.",
  ],
  "nrb-13-2083": [
    NRB_WINDOW,
    "Open the commercial-law syllabus only.",
    "The advertisement accepts a master’s in law, or a master’s in economics, management, or public administration plus a bachelor’s in law.",
    "Study the headings in the commercial-law file. The administration syllabus is a different exam.",
  ],
  "nrb-14-2083": [
    NRB_WINDOW,
    "Open the information-technology syllabus, not the cyber-security file.",
    "The degree named on the advertisement is computer, information technology, or electronics and communication.",
    "Read the exam scheme first, then the technical headings in the order the file prints them.",
  ],
  "nrb-15-2083": [
    NRB_WINDOW,
    "Open the Assistant syllabus dated 1 Kartik 2082.",
    "You need 10+2 and a valid Lok Sewa pre-qualification certificate before the form will be accepted.",
    "Read the exam scheme, then the general paper, then the service paper, in the order the file prints them. The fee on the notice is Rs 800, plus Rs 300 for each extra group.",
  ],
};

const KAR_WINDOW =
  "Still open on double fee until 21 Mangsir 2083. The preliminary exam is 26 Poush 2083. Apply at ppsconline.karnali.gov.np.";

const KAR_NOTES: Record<string, string[]> = {
  "karnali-admin-asst": [
    KAR_WINDOW,
    "Use the administration-and-accounts PDF. It covers both the administration assistant and the accounts assistant, 4th level.",
    "Study order: the exam scheme on the first pages, then the general-administration units, and only the accounts units if the scheme puts them in your paper.",
  ],
  "karnali-accounts-asst": [
    KAR_WINDOW,
    "Use the same administration-and-accounts PDF as the administration assistant.",
    "Study order: the exam scheme, then the accounts units the file assigns to this post. Do not switch to the agriculture or health file.",
  ],
  "karnali-jta": [
    KAR_WINDOW,
    "Use the agriculture PDF, not the health or engineering file.",
    "The file’s groups are crop protection, crop development, horticulture, extension, soil science, and agricultural economics. Study them in that printed order.",
  ],
  "karnali-jah": [
    KAR_WINDOW,
    "This is the junior animal-health technician paper. It is not the crop and horticulture file and not the nurse file.",
    "On the commission’s 4th-level list, open the row that names animal health, then study that PDF from the exam scheme forward.",
  ],
  "karnali-livestock": [
    KAR_WINDOW,
    "This is the junior livestock-service paper, not the crop file.",
    "On the 4th-level list, open the row that names livestock, then study that PDF from the exam scheme forward.",
  ],
  "karnali-amin": [
    KAR_WINDOW,
    "Amin sits on the technical list. The linked civil and sanitary file is the nearest published paper. Confirm the surveyor row on the 4th-level list before you revise from it.",
    "If the list names a separate survey syllabus, study that file instead.",
  ],
  "karnali-sub-eng": [
    KAR_WINDOW,
    "Use the civil, sanitary, and water-supply technician PDF.",
    "Study order: exam scheme, then the civil units, then sanitary and water-supply units as the file splits them.",
  ],
  "karnali-wss": [
    KAR_WINDOW,
    "Use the same civil, sanitary, and water-supply PDF as the assistant sub-engineer.",
    "After the exam scheme, spend the time on the water-supply and sanitation units the file assigns to this post.",
  ],
  "karnali-anm": [
    KAR_WINDOW,
    "Use the auxiliary-nurse-midwife PDF: general nursing and public or community health nursing.",
    "Study order: exam scheme, then the general-nursing units, then the community-nursing units.",
  ],
  "karnali-ahw": [
    KAR_WINDOW,
    "Use the auxiliary-health-worker PDF, health inspection group. Do not revise from the nurse file.",
    "Study order: exam scheme, then the health-inspection units in the order the file prints them.",
  ],
};

const NTC_TAIL =
  "Nepal Telecom prints the unit list in the PDF. These English lines are the exam shape taken from that file, not a substitute for it.";

const NTC_CA = [
  "Nepal Telecom, Level 9, Deputy Manager (Chartered Accountant). Administration service, accounts group. Open and internal.",
  "The syllabus is split into two stages. Stage 1 is a written exam of 200 marks. Stage 2 is an interview of 30 marks.",
  "Paper I is institutional and managerial knowledge: 100 marks, pass mark 40, 3 hours. Six analytical questions of 10 marks and two problem-solving questions of 20 marks.",
  "Paper II is the service subject (chartered accountancy): 100 marks, pass mark 40, 3 hours, with the same question pattern.",
  "The two papers are held separately. Questions may be in Nepali, English, or both, and answers may be in either language.",
  NTC_TAIL,
];

const NTC_ENGINEER = [
  "Nepal Telecom officer syllabus, open and internal. Written exam 200 marks, then an interview of 30 marks.",
  "Paper I is general awareness, management and institutional awareness: 100 marks, pass mark 40. Fifty multiple-choice questions of 1 mark (45 minutes), then six short questions of 5 marks and two long questions of 10 marks (1 hour 30 minutes).",
  "Paper II is the technical subject for this service: 100 marks, pass mark 40, 3 hours. Four short questions of 5 marks and eight long questions of 10 marks.",
  "A wrong multiple-choice answer costs 20 percent of that question. A blank answer is not penalised. Mark A, B, C or D in capital letters.",
  NTC_TAIL,
];

const NTC_ASSISTANT = [
  "Nepal Telecom assistant-level syllabus, open competition. Written exam 200 marks, then an interview of 30 marks.",
  "Paper I is general knowledge and mathematics: 100 marks, pass mark 40. Fifty multiple-choice questions of 2 marks, in 45 minutes.",
  "Paper II is institutional knowledge and the service: 100 marks, pass mark 40, 2 hours 30 minutes. Twelve short questions of 5 marks and four long questions of 10 marks.",
  "A wrong multiple-choice answer costs 20 percent of that question. A blank answer is not penalised. Calculators are not allowed on the multiple-choice paper.",
  NTC_TAIL,
];

const NTC_TECH_ASSISTANT = [
  "Nepal Telecom technical assistant syllabus. The advertisement also sets a practical test for Telecom Technician (level 4) and Junior Technician (level 3), on top of the written exam and interview.",
  "Read the official PDF for the mark split. The written papers follow the assistant-level pattern: a general-knowledge paper, then a service paper.",
  NTC_TAIL,
];

const NTC_FILES: Record<string, { url: string; index: string; english: string[]; label: string }> = {
  "40/2083-84": {
    url: "https://cms.ntc.net.np/storage/media/3JSgN9iax7vk45Y8gGVgDYfFYGPc6Kow1XFDmqsm.pdf",
    index: NTC_910,
    english: NTC_CA,
    label: "Level 9 Deputy Manager (CA)",
  },
  "41/2083-84": {
    url: "https://cms.ntc.net.np/storage/media/vEkLMtsro2nWcQof2xPHWOtcp2zQEyXUeYnMu4gb.pdf",
    index: NTC_78,
    english: NTC_ENGINEER,
    label: "Level 8 Senior Engineer (Telecom)",
  },
  "42/2083-84": {
    url: "https://cms.ntc.net.np/storage/media/ro7L7JTyEk2DMx1a59sOSzE6N0mzliC2kWBvnbtx.pdf",
    index: NTC_78,
    english: NTC_ENGINEER,
    label: "Level 8 Senior Business Officer",
  },
  "43/2083-84": {
    url: "https://cms.ntc.net.np/storage/media/UcO4DAzacnWMpey60m3nQiEMPOQC3MIYjahxsHnW.pdf",
    index: NTC_78,
    english: NTC_ENGINEER,
    label: "Level 8 Senior Accounts Officer",
  },
  "44/2083-84": {
    url: "https://cms.ntc.net.np/storage/media/S13u1wsKvCZbTN6mblzwZQJ7hdU10XouX5LyBADi.pdf",
    index: NTC_78,
    english: NTC_ENGINEER,
    label: "Level 7 Electronics and Communication",
  },
  "45/2083-84": {
    url: "https://cms.ntc.net.np/storage/media/BFF4YyBxf0jXNo9Ihl1wCelOUkpnu2zNcpaEDwJX.pdf",
    index: NTC_78,
    english: NTC_ENGINEER,
    label: "Level 7 Computer Engineer",
  },
  "46/2083-84": {
    url: "https://cms.ntc.net.np/storage/media/yprWsFhAetmZyy97YAMPvABcKK3N6Umw6fZFb3fs.pdf",
    index: NTC_78,
    english: NTC_ENGINEER,
    label: "Level 7 Electrical Engineer",
  },
  "47/2083-84": {
    url: "https://cms.ntc.net.np/storage/media/GnaaPCrifxs7ArnyaF27Viyiy2NLVH3d6AUWFI8h.pdf",
    index: NTC_56,
    english: NTC_ASSISTANT,
    label: "Level 6 Assistant Administrative Officer",
  },
  "48/2083-84": {
    url: "https://cms.ntc.net.np/storage/media/40v8LXpJgWajxg9vvd03A51I3zC2KPNWQSYnrV9J.pdf",
    index: NTC_56,
    english: NTC_ASSISTANT,
    label: "Level 6 Assistant Business Officer",
  },
  "49/2083-84": {
    url: "https://cms.ntc.net.np/storage/media/dTGBgc7X9mAmVyChthIuHwnjFsEidtHJByRDgWt9.pdf",
    index: NTC_56,
    english: NTC_ASSISTANT,
    label: "Level 6 Assistant Accounts Officer",
  },
  "50/2083-84": {
    url: "https://cms.ntc.net.np/storage/media/wFQUgKMYErJ4xUpVgdPqfZmQQEfMFy1sgAN3gl8n.pdf",
    index: NTC_56,
    english: NTC_ASSISTANT,
    label: "Level 5 Overseer",
  },
  "51/2083-84": {
    url: "https://cms.ntc.net.np/storage/media/4Bi6sgPoLMyxH3hFqvBixbMQUycUW5RFFj0xA0md.pdf",
    index: NTC_56,
    english: NTC_TECH_ASSISTANT,
    label: "Level 4 Telecom Technician",
  },
  "52/2083-84": {
    url: "https://cms.ntc.net.np/storage/media/IBa7sY2GES4OPVBBxn2RPFZ18468LzqAXuTDIP9k.pdf",
    index: NTC_56,
    english: NTC_ASSISTANT,
    label: "Level 4 Assistant",
  },
  "53/2083-84": {
    url: "https://cms.ntc.net.np/storage/media/FXTRMyP1JQnnZyAJdegjdhr14Di5P5y9KlqRfM11.pdf",
    index: NTC_56,
    english: NTC_TECH_ASSISTANT,
    label: "Level 3 Junior Technician",
  },
};

const PROVINCE_ENGLISH: Record<string, string[]> = {
  "koshi-mo": [
    "Medical Officer, health service, general health services, officer 8th level.",
    "Koshi Province PSC published this syllabus for advertisements of fiscal year 2083/84.",
    "It is the written-exam curriculum for that post. The file is in Nepali.",
  ],
  "koshi-eng": [
    "Civil engineer, officer 7th level. The file covers the general, highway, hydropower, irrigation, sanitary and airport subgroups.",
    "Koshi Province PSC applies it from fiscal year 2083/84.",
  ],
  "koshi-arch": [
    "Engineer, civil group, building and architecture subgroup, officer 7th level.",
    "Koshi Province PSC applies it from fiscal year 2083/84.",
  ],
  "koshi-agri-ext": [
    "Agriculture extension, with plant protection, agronomy, horticulture, soil science, and agricultural economics and marketing. Officer 7th level.",
    "One Koshi syllabus covers this group of agriculture posts.",
  ],
  "koshi-crop": [
    "Crop development sits in the agronomy group of the same 7th-level agriculture syllabus (plant protection, agronomy, horticulture, extension, soil, agricultural economics).",
  ],
  "koshi-vet": ["Veterinary officer, agriculture service, veterinary group, officer 7th level. In force for 2083/84 advertisements."],
  "koshi-livestock": [
    "Livestock development officer. Agriculture service, livestock, poultry and dairy development group, officer 7th level.",
  ],
  "koshi-fish": ["Fisheries development officer, agriculture service, fisheries group, officer 7th level."],
  "koshi-edu": ["Education officer, education administration group, officer 7th level. The Koshi file is the inspection-officer curriculum for that group."],
  "koshi-pho": [
    "Public health track at officer 7th level. Koshi publishes this as the health inspection group syllabus.",
  ],
  "koshi-lab": ["Medical lab technologist, officer 7th level, medical laboratory technology group."],
  "koshi-so": [
    "Section officer, officer 7th level. The file covers general administration, accounts, revenue and internal audit in one curriculum.",
  ],
  "koshi-ao": [
    "Accounts officer uses the same 7th-level administration syllabus as the section officer: general administration, accounts, revenue and internal audit.",
  ],
  "koshi-law": ["Law officer, local law service, law group, officer 7th level."],
  "karnali-admin-asst": [
    "Administration assistant, 4th level, provincial civil service and local service, general administration group.",
    "The same Karnali file also covers the accounts assistant.",
  ],
  "karnali-accounts-asst": [
    "Accounts assistant, 4th level. Karnali published one syllabus for the administration assistant and the accounts assistant.",
  ],
  "karnali-jta": [
    "Junior technical assistant in agriculture, 4th level. The file covers crop protection, crop development, horticulture, extension, soil science, and agricultural economics.",
  ],
  "karnali-sub-eng": [
    "Assistant sub-engineer, civil, 4th level. Karnali’s file is the civil, sanitary, and water-supply and sanitation technician syllabus.",
  ],
  "karnali-wss": [
    "Water supply and sanitation technician, 4th level, included in Karnali’s civil and sanitary technician syllabus.",
  ],
  "karnali-anm": ["Auxiliary nurse midwife, 4th level. General nursing and public or community health nursing, open competition."],
  "karnali-ahw": ["Auxiliary health worker, 4th level. Health inspection group, open competition."],
  "karnali-amin": [
    "Amin (surveyor), 4th level technical. Use Karnali’s 4th-level technical list and confirm the surveyor row in the PDF before you study a civil paper.",
  ],
};

function provinceSyllabus(id: string): Syllabus | undefined {
  if (id === "karnali-jah" || id === "karnali-livestock") {
    return syllabus(
      "Karnali Province PSC",
      "https://ppsc.karnali.gov.np/category/the-fourth-layer/",
      "https://ppsc.karnali.gov.np/category/the-fourth-layer/",
      "4th-level syllabus list",
      [
        id === "karnali-jah"
          ? "Junior animal health technician, local service, 4th level technical."
          : "Junior livestock service technician, local service, 4th level technical.",
        "Karnali’s published 4th-level list has a crop and horticulture file, and separate health files. Animal health and livestock are not those crop papers.",
        "Open the commission’s 4th-level syllabus list and take the row that names this post. The list is the official source.",
      ],
      KAR_NOTES[id],
    );
  }
  const row = ORG[id];
  if (!row) return undefined;
  const english = [
    ...(PROVINCE_ENGLISH[id] ?? [row.note ?? "Official syllabus published by the province commission."]),
    "Study the commission PDF. This English reading names the post and the service. It does not rewrite the Nepali units.",
  ];
  return { publisher: row.publisher, indexUrl: row.indexUrl, papers: row.papers, english, notes: KAR_NOTES[id] };
}

function nrb(id: string): Syllabus | undefined {
  const common = [
    "Nepal Rastra Bank publishes a separate open-competition syllabus for each group. The link is the bank’s own page.",
    "Written exam, then interview. Paper-wise marks and the topic list are in that file, which is in Nepali and English depending on the group.",
  ];
  if (id === "nrb-11-2083") {
    return syllabus(
      "Nepal Rastra Bank",
      NRB_INDEX,
      NRB_AD,
      "Assistant Director syllabus",
      [
        "Assistant Director, officer third, open and inclusive. Administration stream: economics, management or public administration.",
        "The bank’s current open-competition file for this post is the 16 October 2026 syllabus.",
        ...common,
      ],
      NRB_NOTES[id],
    );
  }
  if (id === "nrb-12-2083") {
    return syllabus("Nepal Rastra Bank", NRB_INDEX, NRB_ACCOUNTS, "Accounts and audit syllabus", [
      "Assistant Director (accounts and audit), officer third. Qualification on the advertisement is CA, ACCA or CPA.",
      "Use the bank’s accounts-and-audit open-competition syllabus, not the general administration file.",
      ...common,
    ],
    NRB_NOTES[id]);
  }
  if (id === "nrb-13-2083") {
    return syllabus("Nepal Rastra Bank", NRB_INDEX, NRB_LAW, "Commercial law syllabus", [
      "Assistant Director (commercial law), officer third.",
      "Use the bank’s commercial-law open-competition syllabus.",
      ...common,
    ],
    NRB_NOTES[id],
  );
  }
  if (id === "nrb-14-2083") {
    return syllabus("Nepal Rastra Bank", NRB_INDEX, NRB_IT, "Information technology syllabus", [
      "Assistant Director (information technology), officer third.",
      "Use the bank’s information-technology open-competition syllabus, not the cyber-security file unless the advertisement names that group.",
      ...common,
    ],
    NRB_NOTES[id],
  );
  }
  if (id === "nrb-15-2083") {
    return syllabus("Nepal Rastra Bank", NRB_INDEX, NRB_ASSISTANT, "Assistant syllabus", [
      "Assistant, assistant second. The bank’s open-competition syllabus is dated 1 Kartik 2082 (17 November 2025).",
      "The advertisement also requires a valid Lok Sewa pre-qualification certificate.",
      ...common,
    ],
    NRB_NOTES[id],
  );
  }
  return undefined;
}

function ntc(id: string): Syllabus | undefined {
  const code = id.replace(/^ntc-/, "");
  const file = NTC_FILES[code];
  if (!file) return undefined;
  return syllabus("Nepal Telecom", file.index, file.url, file.label, file.english);
}

function closedBank(item: Vacancy): Syllabus | undefined {
  if (item.id.startsWith("rbb-") && item.kind === "vacancy") {
    const law = /law|कानुन|कानून/i.test(`${item.title} ${item.titleNp ?? ""}`);
    return syllabus(
      "Rastriya Banijya Bank",
      "https://www.rbb.com.np/career",
      law
        ? "https://www.rbb.com.np/uploads/files/career/1771752254Level%206,%20Law%20(Assistant%20Manager-Law).pdf"
        : "https://www.rbb.com.np/career",
      law ? "Level 6 law syllabus" : "Syllabus on the career page",
      [
        `${item.title}, ${item.level ?? "officer or assistant"}. Applications for this advertisement are closed.`,
        law
          ? "Paper I is economics and banking (two sections of 50 marks). Paper II is banking and related laws, systems and precedent."
          : "Rastriya Banijya Bank’s officer papers are a written exam of 200 marks. The first paper on the published administration syllabus is banking, accounting, financial analysis and economic policy.",
        "The career page is where the bank files the syllabus PDF for each level. Study that file.",
      ],
    );
  }
  if (item.id.startsWith("adbl-") && item.kind === "vacancy") {
    return syllabus(
      "Agricultural Development Bank",
      "https://vacancy.adbl.gov.np/",
      "https://vacancy.adbl.gov.np/",
      "Syllabus on the recruitment portal",
      [
        `${item.title}. Applications are closed. The written exam is conducted with Lok Sewa.`,
        "ADBL posts the syllabus on its recruitment portal: branch manager (level 8), business officer (level 6), and account officer CA/ACCA (level 6).",
        "Open that portal and download the PDF for this row. The English here only identifies which file to open.",
      ],
    );
  }
  if (item.id.startsWith("nbl-") && item.kind === "vacancy") {
    return syllabus(
      "Nepal Bank Limited",
      "https://jobs.nepalbank.com.np/",
      "https://jobs.nepalbank.com.np/",
      "Recruitment portal",
      [
        `${item.title}. Applications are closed. Lok Sewa has published the written-exam centres.`,
        "Nepal Bank takes the application on its own portal. The written syllabus is the one Lok Sewa approved for that level and group.",
        "Start from the bank portal, then the Lok Sewa course list if the bank page does not attach a PDF.",
      ],
    );
  }
  if (item.id.startsWith("nea-")) {
    return syllabus(
      "Nepal Electricity Authority",
      "https://www.nea.org.np/recruitment_open",
      "https://www.nea.org.np/recruitment_open",
      "Open-competition syllabus shelf",
      [
        "NEA keeps an open-competition syllabus shelf on its recruitment page, separate from the advertisement.",
        "Officer and assistant technical syllabi approved in 2080 use two stages: a written exam of 200 marks, then an interview of 30.",
        "The first paper starts with general knowledge and an IQ section, then the service subject. Pick the level that matches this advertisement.",
      ],
      item.id === "nea-open-2083-84"
        ? [
            "The double-fee window ended 17 Mangsir 2083. This advertisement is closed.",
            "The double-fee window ended 17 Mangsir 2083. This advertisement is closed.",
            "While it was open, the file to use was the open-competition syllabus shelf for your service and level, not the internal-promotion shelf.",
            "Study order: the exam scheme (written exam of 200, then an interview of 30), then the general-knowledge and IQ section, then the service subject.",
          ]
        : undefined,
    );
  }
  return undefined;
}

function pscMatch(item: Vacancy): Syllabus | undefined {
  if (item.sourceId !== "psc" || item.kind !== "vacancy") return undefined;
  const post = fold(item.post || item.title);
  const level = fold(item.level || "");
  if (post.length < 4) return undefined;
  let best: { score: number; course: PscCourse } | undefined;
  for (const course of COURSES) {
    const name = fold(course.post);
    if (name.length < 4) continue;
    let score = 0;
    if (post === name) score = 100;
    else if ((name.includes(post) || post.includes(name)) && Math.min(post.length, name.length) >= 8) score = 86;
    else continue;
    const courseLevel = fold(course.level);
    if (level && courseLevel) {
      if (level === courseLevel || courseLevel.includes(level) || level.includes(courseLevel)) score += 12;
      else score -= 20;
    }
    if (!best || score > best.score || (score === best.score && course.date > best.course.date)) {
      best = { score, course };
    }
  }
  if (!best || best.score < 80) return undefined;
  const course = best.course;
  const english = [
    `${course.post}. Level: ${course.level}. Service: ${course.service}${course.group ? `. Group: ${course.group}` : ""}.`,
    `Lok Sewa Aayog published this syllabus on ${course.date}. Each paper below is a file on psc.gov.np.`,
  ];
  if (/शाखा अधिकृत/.test(course.post)) {
    english.push(
      "On the joint officer exam the first paper is general knowledge and a general ability test. The second paper is contemporary studies and public service management. A third paper, when the file includes one, is the subject of the service group.",
    );
  } else if (/नायव सुब्बा|खरिदार/.test(course.post)) {
    english.push(
      "Assistant-level syllabi use a first paper of general knowledge and a second paper on the service. Pass marks are on the first page of the PDF.",
    );
  } else {
    english.push(
      "The first pages of the PDF are the exam scheme: full marks, pass marks, and whether the paper is multiple choice or long answer. The later pages are the topics.",
    );
  }
  english.push("The PDF is the official text. These lines only put the paper names and the exam shape in English.");
  return {
    publisher: "Lok Sewa Aayog",
    indexUrl: PSC_INDEX,
    papers: course.papers.map((paper) => ({ label: paper.label, url: paper.url })),
    english,
    notes: [
      "Study the Lok Sewa PDF for this post. The English lines name the paper. They are not the unit list.",
      "Start with the exam scheme on the first pages: full marks, pass marks, and whether the paper is multiple choice or long answer.",
      "Then revise the topic headings in the order the file prints them. Answer in the language the paper allows.",
    ],
  };
}

function bhumi(item: Vacancy): Syllabus | undefined {
  if (!item.id.startsWith("bhumi-")) return undefined;
  const subject: Record<string, string> = {
    "bhumi-pho": "Revise bachelor’s public health: primary health care, epidemiology, health management, and the council registration the notice requires.",
    "bhumi-sn": "Revise the PCL nursing curriculum, especially ward procedures and the Nepal Nursing Council registration named on the notice.",
    "bhumi-school-nurse": "Revise PCL nursing with the school-health part: child health, immunisation, first aid, and health education.",
    "bhumi-surveyor": "Revise the survey diploma: chain and compass, levelling, area, and map reading. The notice is assistant 5th, advertisement 05/083/084.",
    "bhumi-radio": "Revise the radiography diploma: positioning, radiation safety, and darkroom or digital workflow, plus the council registration.",
    "bhumi-watch": "There is no academic syllabus. Read the municipal notice for age, documents, and the unclassified post conditions.",
    "bhumi-helper": "There is no academic syllabus. Read the municipal notice for the office-helper documents and the unclassified post conditions.",
  };
  return syllabus(
    "Bhumikasthan Municipality",
    "https://www.bhumikasthanmun.gov.np/content/78/information-regarding-the-recruitment-of-employees-in/",
    "https://www.bhumikasthanmun.gov.np/content/78/information-regarding-the-recruitment-of-employees-in/",
    "Municipal contract notice",
    ["Service-contract notice of 9 Mangsir 2083. This is not a Lok Sewa syllabus."],
    [
      "Still open until 23 Mangsir 2083. Apply in person at the municipal office, Nuwakot, Arghakhanchi. The form is on the municipality site.",
      subject[item.id] ?? "Read the post row on the municipal notice and revise only that qualification.",
      "Take citizenship, the education certificates the notice names, and council registration where the post asks for it.",
    ],
  );
}

export function matchSyllabus(item: Vacancy): Syllabus | undefined {
  return provinceSyllabus(item.id) ?? nrb(item.id) ?? ntc(item.id) ?? closedBank(item) ?? pscMatch(item) ?? bhumi(item);
}
