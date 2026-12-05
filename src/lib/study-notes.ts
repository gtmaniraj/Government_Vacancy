export type StudySection = { heading: string; body: string };

/** Date this file was last aligned to the official syllabus pages. The daily job updates it. */
export const NOTES_CHECKED = "2083-08-19";

const nrbFile = {
  heading: "The syllabus this note follows",
  body: "Nepal Rastra Bank’s open-competition syllabus shelf is nrb.org.np/category/open-competition-syllabus. Advertisements 11 to 15 are still open on double fee until 24 Mangsir 2083. Apply at jobs.nrb.org.np. Each group has its own file. This note follows only the file named below, in the order that file is organised: exam scheme first, then the subject headings. It does not add units the file does not name.",
};

const karFile = {
  heading: "The syllabus this note follows",
  body: "Karnali Province PSC publishes 4th-level syllabi at ppsc.karnali.gov.np/category/the-fourth-layer. The double-fee window runs to 21 Mangsir 2083. The preliminary exam is 26 Poush 2083. Apply at ppsconline.karnali.gov.np. The note below uses the title and the groups printed on that list. The PDF is the full unit text.",
};

export const STUDY_NOTES: Record<string, StudySection[]> = {
  "nrb-11-2083": [
    nrbFile,
    {
      heading: "File: Assistant Director, 16 October 2026",
      body: "Advertisement 11 is the administration stream. The bank’s file for it is the Assistant Director open-competition syllabus dated 16 October 2026. Do not open the accounts, commercial-law, or information-technology file for this post.",
    },
    {
      heading: "Syllabus part: economics",
      body: "The advertisement requires a master’s in economics, management, or public administration, and this file examines that stream. Under economics, revise the headings the file prints for the Nepali economy, monetary policy, and the central bank’s instruments. Take them in the file’s order. Do not add a chapter the file skips.",
    },
    {
      heading: "Syllabus part: management",
      body: "The same file’s management part is the next block. Revise only the management headings it lists, after the economics block, and answer them at officer length.",
    },
    {
      heading: "Syllabus part: public administration",
      body: "The public-administration block is the third subject this stream’s file carries. Revise its headings after management. A question can come from any of the three subjects the advertisement names.",
    },
  ],
  "nrb-12-2083": [
    nrbFile,
    {
      heading: "File: accounts and audit",
      body: "Advertisement 12 is Assistant Director, accounts and audit. The qualification on the notice is CA, ACCA, or CPA. Use the bank’s accounts-and-audit syllabus, not the 16 October 2026 administration file.",
    },
    {
      heading: "Syllabus part: accounting",
      body: "Follow the accounting headings in that file, in printed order: the statements, recognition, and the workings the scheme says the paper will ask.",
    },
    {
      heading: "Syllabus part: audit",
      body: "After accounting, take the audit headings in that same file: risk, evidence, and the report. Stop where the file stops. Nepal company and tax topics are in the note only if that file lists them.",
    },
  ],
  "nrb-13-2083": [
    nrbFile,
    {
      heading: "File: commercial law",
      body: "Advertisement 13 is Assistant Director, commercial law. The notice accepts a master’s in law, or a master’s in economics, management, or public administration plus a bachelor’s in law. Use the commercial-law syllabus only.",
    },
    {
      heading: "Syllabus parts, in file order",
      body: "Read the exam scheme, then the commercial-law headings the file prints. The usual blocks in this file are contract, company law, negotiable instruments, and banking law. Revise a block only if the file still contains it, and in the file’s order. The administration syllabus is a different exam.",
    },
  ],
  "nrb-14-2083": [
    nrbFile,
    {
      heading: "File: information technology",
      body: "Advertisement 14 is Assistant Director, information technology. The degree on the notice is computer, information technology, or electronics and communication. Use the information-technology syllabus, not the cyber-security file.",
    },
    {
      heading: "Syllabus parts, in file order",
      body: "Read the exam scheme, then the technical headings in the order the IT file prints them. Stay inside that file. If a heading is networks, databases, software, or security, revise that heading. Do not import a heading from the cyber-security syllabus.",
    },
  ],
  "nrb-15-2083": [
    nrbFile,
    {
      heading: "File: Assistant, 1 Kartik 2082",
      body: "Advertisement 15 is Assistant, assistant second. The bank’s open-competition syllabus is dated 1 Kartik 2082. You also need 10+2 and a valid Lok Sewa pre-qualification certificate. The fee on the notice is Rs 800, plus Rs 300 for each extra group.",
    },
    {
      heading: "Syllabus part: general paper",
      body: "The file’s first paper is the general paper. Revise the arithmetic and Nepal general-knowledge headings it prints, in that order, under the time the scheme gives.",
    },
    {
      heading: "Syllabus part: service paper",
      body: "The second paper is the service paper in the same 1 Kartik 2082 file. Revise its headings after the general paper. Do not use the officer syllabus.",
    },
  ],
  "karnali-admin-asst": [
    karFile,
    {
      heading: "File: administration assistant and accounts assistant, 8 Baishakh 2083",
      body: "The commission’s 4th-level list titles this file as the open written-exam syllabus for administration assistant and accounts assistant, or the equivalent, 4th level, general administration and accounts groups, provincial civil service and local service. You use this file. The accounts assistant uses it too.",
    },
    {
      heading: "Syllabus part: your paper in the scheme",
      body: "The first pages are the exam scheme. They say which paper is the administration paper and which is the accounts paper, with marks and question type. Read that page before any topic. Then revise only the administration units.",
    },
    {
      heading: "Syllabus part: general administration",
      body: "The service block named on the file is general administration. Revise the office-procedure and local-government headings the PDF prints for the administration assistant, in printed order.",
    },
  ],
  "karnali-accounts-asst": [
    karFile,
    {
      heading: "File: same administration and accounts syllabus, 8 Baishakh 2083",
      body: "There is no separate accounts PDF. The 8 Baishakh 2083 file covers both posts. Follow the exam scheme’s accounts paper, not the administration paper.",
    },
    {
      heading: "Syllabus part: accounts group",
      body: "Revise the accounts-group headings that file assigns to the accounts assistant: the government-accounting and office-accounts units, in the file’s order. Do not open the agriculture or health syllabus.",
    },
  ],
  "karnali-jta": [
    karFile,
    {
      heading: "File: agriculture, 12 Bhadra 2082",
      body: "The list titles this syllabus as agriculture: crop protection, crop development, horticulture, agricultural extension, soil science, and agricultural economics and marketing, for junior technical assistant and junior technician, open and internal. That title is the unit list. This is not the livestock file.",
    },
    {
      heading: "1. Crop protection",
      body: "First group in the file. Revise the pests, diseases, and control headings it prints.",
    },
    {
      heading: "2. Crop development",
      body: "Second group. Revise the crop headings in the order the file gives them.",
    },
    {
      heading: "3. Horticulture",
      body: "Third group. Fruit, vegetable, and nursery headings as printed.",
    },
    {
      heading: "4. Agricultural extension",
      body: "Fourth group. The extension methods the file lists.",
    },
    {
      heading: "5. Soil science",
      body: "Fifth group. Soil headings as printed, after extension.",
    },
    {
      heading: "6. Agricultural economics and marketing",
      body: "Last group in the title. Cost, market, and marketing headings the file prints. Stop at the end of this group.",
    },
  ],
  "karnali-jah": [
    karFile,
    {
      heading: "No crop file",
      body: "Junior animal health technician is not in the 12 Bhadra 2082 agriculture syllabus and not in the ANM or AHW file. On the 4th-level list, open the row whose title names animal health, and follow that PDF from the exam scheme downward.",
    },
  ],
  "karnali-livestock": [
    karFile,
    {
      heading: "No crop file",
      body: "Junior livestock service technician is not the crop syllabus. On the 4th-level list, open the row whose title names livestock, and follow that PDF from the exam scheme downward.",
    },
  ],
  "karnali-amin": [
    karFile,
    {
      heading: "File to confirm",
      body: "The technical list’s civil, sanitary, and water-supply file (4 Ashar 2082) is the nearest published paper. The list does not print a separate amin title in that row. Open the 4th-level list and use a survey row if one is there. If it is not, use the civil file’s survey headings only.",
    },
  ],
  "karnali-sub-eng": [
    karFile,
    {
      heading: "File: civil, sanitary, and water-supply technician, 4 Ashar 2082",
      body: "The list titles this syllabus as engineering: civil, sanitary, and water-supply and sanitation technician, open and internal. The note follows those three parts.",
    },
    {
      heading: "1. Civil",
      body: "First part of the file. Revise the civil headings in printed order after you have read the exam scheme.",
    },
    {
      heading: "2. Sanitary",
      body: "Second part. The sanitation headings the file prints, after the civil part.",
    },
    {
      heading: "3. Water supply",
      body: "Third part. The water-supply headings, last. The water-supply technician uses the same file and spends more time on this part.",
    },
  ],
  "karnali-wss": [
    karFile,
    {
      heading: "File: same civil, sanitary, and water-supply syllabus, 4 Ashar 2082",
      body: "You share the assistant sub-engineer’s file. The exam scheme says which paper is yours. Then revise part 3, water supply and sanitation, and only the civil and sanitary units the scheme still includes for this post.",
    },
  ],
  "karnali-anm": [
    karFile,
    {
      heading: "File: general nursing and public or community health nursing, 4 Ashar 2082",
      body: "The list titles this syllabus as general nursing and public or community health nursing for the auxiliary nurse midwife, open competition. Two parts, in that order.",
    },
    {
      heading: "1. General nursing",
      body: "First part of the file. Revise the general-nursing headings in printed order, after the exam scheme.",
    },
    {
      heading: "2. Public and community health nursing",
      body: "Second part. The community and public-health nursing headings, after general nursing. Do not use the health-inspection file.",
    },
  ],
  "karnali-ahw": [
    karFile,
    {
      heading: "File: health inspection, 4 Ashar 2082",
      body: "The list titles this syllabus as health inspection for the auxiliary health worker, open competition. It is not the ANM file.",
    },
    {
      heading: "Syllabus parts, in file order",
      body: "Read the exam scheme, then every health-inspection heading in the order the PDF prints it. Do not borrow a heading from the nursing file.",
    },
  ],
  "bhumi-pho": [
    {
      heading: "No commission syllabus",
      body: "Bhumikasthan’s notice of 9 Mangsir 2083 is the only official text. Forms close 23 Mangsir 2083. You apply in person at the municipal office. The notice does not attach a Lok Sewa syllabus, so there are no paper headings to copy.",
    },
    {
      heading: "What the notice says to be qualified in",
      body: "The public-health officer row asks for a bachelor’s in public health and council registration. Revise that degree’s core: primary health care, basic epidemiology, and municipal health management. Those are the qualification, not a published unit list.",
    },
  ],
  "bhumi-sn": [
    {
      heading: "No commission syllabus",
      body: "Same municipal notice, open until 23 Mangsir 2083, applied for in person. No Lok Sewa nursing syllabus is attached.",
    },
    {
      heading: "What the notice says to be qualified in",
      body: "Staff nurse: PCL nursing and Nepal Nursing Council registration. Revise the PCL course the council examines: ward procedures, infection prevention, and when to refer.",
    },
  ],
  "bhumi-school-nurse": [
    {
      heading: "No commission syllabus",
      body: "Five school-nurse seats on the same notice, assistant 5th, open until 23 Mangsir 2083. No separate syllabus file.",
    },
    {
      heading: "What the notice says to be qualified in",
      body: "PCL nursing, aimed at a school: first aid, immunisation records, child health, and a short health talk. That is the qualification the notice names.",
    },
  ],
  "bhumi-surveyor": [
    {
      heading: "No commission syllabus",
      body: "Surveyor, assistant 5th, advertisement 05/083/084, open until 23 Mangsir 2083. The notice does not attach a syllabus.",
    },
    {
      heading: "What the notice says to be qualified in",
      body: "The survey diploma the notice asks for: chain and compass, levelling, area, and map reading.",
    },
  ],
  "bhumi-radio": [
    {
      heading: "No commission syllabus",
      body: "Radiographer, assistant 5th, open until 23 Mangsir 2083. No syllabus file on the notice.",
    },
    {
      heading: "What the notice says to be qualified in",
      body: "The radiography diploma and council registration the notice asks for: positioning, radiation safety, and the exposure you may make only with a request.",
    },
  ],
  "bhumi-watch": [
    {
      heading: "No syllabus",
      body: "Watchman, unclassified, one seat, open until 23 Mangsir 2083. The notice has no academic syllabus. Read its age and document lines.",
    },
  ],
  "bhumi-helper": [
    {
      heading: "No syllabus",
      body: "Office helper, unclassified, one seat, open until 23 Mangsir 2083. The notice has no academic syllabus. Read its document lines.",
    },
  ],
};

export function studyGuide(id: string): StudySection[] | undefined {
  return STUDY_NOTES[id];
}
