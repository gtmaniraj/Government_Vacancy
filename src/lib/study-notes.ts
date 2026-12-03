export type StudySection = { heading: string; body: string };

const nrbExam = {
  heading: "How this exam is set",
  body: "Nepal Rastra Bank runs a written exam and then an interview. Each group has its own syllabus on the bank’s site. Read the first pages of that file for the marks, the pass mark and the question pattern, then revise the headings in the order they are printed. The notes below are the reading for the subject this advertisement names. They are not a copy of the file.",
};

const karExam = {
  heading: "How this exam is set",
  body: "Karnali Province PSC is still taking forms at double fee until 21 Mangsir 2083. The preliminary exam is 26 Poush 2083. Apply at ppsconline.karnali.gov.np. The linked PDF is the syllabus. Start with its exam scheme, then the units in printed order. These notes are the English reading for those units.",
};

export const STUDY_NOTES: Record<string, StudySection[]> = {
  "nrb-11-2083": [
    nrbExam,
    {
      heading: "Economics",
      body: "Revise demand and supply, inflation, unemployment, national income, and the balance of payments. Then Nepal’s monetary system: what the central bank does, the tools of monetary policy (policy rate, cash reserve, open-market operations), and how a change in the rate reaches bank lending. Be able to explain a recent monetary-policy stance in a short essay, not only as a definition.",
    },
    {
      heading: "Management",
      body: "Cover planning, organisation, staffing, direction and control. Add motivation, leadership and decision-making, and the difference between a manager and a leader. Practise one 10-mark answer that applies a theory to a bank branch, not a definition copied from a book.",
    },
    {
      heading: "Public administration",
      body: "Revise the federal set-up, the civil service, and how a public body is accountable. Include ethics, corruption risks, and the difference between policy and implementation. The advertisement accepts economics, management or public administration, so the paper can draw on any of the three. Do not open the accounts, law or information-technology syllabus for this post.",
    },
  ],
  "nrb-12-2083": [
    nrbExam,
    {
      heading: "Accounting",
      body: "This post is for CA, ACCA or CPA. Revise financial statements, recognition and measurement, consolidation at the level your qualification already tested, and the adjustments an examiner uses to move from a trial balance to a statement of profit and cash flow. Show workings. A correct final figure with no workings rarely scores.",
    },
    {
      heading: "Audit",
      body: "Revise the audit cycle: acceptance, risk, materiality, evidence, sampling, and the report. Know the difference between a qualified opinion, an adverse opinion and a disclaimer, and when each is used. Add Nepal’s legal framework for companies and tax only as far as the bank’s accounts-and-audit file lists it. Do not study the general administration syllabus.",
    },
  ],
  "nrb-13-2083": [
    nrbExam,
    {
      heading: "Commercial law",
      body: "Revise contract (offer, acceptance, consideration, breach and remedies), company law (incorporation, directors, meetings, accounts), and negotiable instruments (cheque, bill, holder in due course). Add banking law: what a bank may do, and the central bank’s power to license and supervise. The advertisement also accepts a master’s in economics, management or public administration if you already hold a bachelor’s in law, so a short economics or management question is possible. Use the commercial-law file, not the administration file.",
    },
  ],
  "nrb-14-2083": [
    nrbExam,
    {
      heading: "Information technology",
      body: "Revise computer organisation, operating systems, networks, databases, and software engineering at bachelor level. Add information security: confidentiality, integrity, availability, access control, and the common attacks on a banking network. The degree on the advertisement is computer, information technology, or electronics and communication. Use the information-technology syllabus. Do not revise from the cyber-security file unless that file is the one the advertisement names.",
    },
    {
      heading: "How to answer",
      body: "For a technical long question, define the term, draw or list the steps, then say why a bank would choose it. A diagram of a three-tier application, a backup plan, or a simple SQL constraint is worth more than a paragraph of jargon.",
    },
  ],
  "nrb-15-2083": [
    nrbExam,
    {
      heading: "Before you apply",
      body: "You need 10+2 or the equivalent, and a Lok Sewa pre-qualification certificate that is still valid. Without that certificate the form is not accepted. The fee on the notice is Rs 800, plus Rs 300 for each extra inclusive group.",
    },
    {
      heading: "General paper",
      body: "Revise arithmetic that can be done without a calculator: percentage, ratio, average, profit and loss, simple and compound interest, and time and work. Add Nepal general knowledge: geography, the constitution in outline, current office-holders, and the central bank’s role. Practise under a time limit. Assistant papers punish slow arithmetic more than they punish a missing essay.",
    },
    {
      heading: "Service paper",
      body: "After the general paper, revise the service headings in the Assistant syllabus of 1 Kartik 2082, in the order the file prints them. That is office knowledge, banking basics and the rules the file names. Do not switch to the officer syllabus.",
    },
  ],
  "nea-open-2083-84": [
    {
      heading: "Last day",
      body: "The double-fee window ends 17 Mangsir 2083. Apply at career.nea.org.np. This advertisement covers several services. Open the open-competition syllabus shelf and download the file for your own service and level. Do not use the internal-promotion shelf.",
    },
    {
      heading: "The written exam",
      body: "Officer and assistant technical syllabi approved in 2080 use two stages: a written exam of 200 marks, then an interview of 30. The first paper starts with general knowledge and an IQ section, then moves to the service. Revise Nepal general knowledge and numerical reasoning before the technical chapters, because that section is common.",
    },
    {
      heading: "The service subject",
      body: "For an electrical or power post, revise generation, transmission, distribution, transformers, protection, and safety around live equipment. For a civil post, revise survey, concrete, roads and water. For an administration or accounts post, use that file’s office and accounting units. The shelf, not this paragraph, decides which units are in your paper.",
    },
  ],
  "karnali-admin-asst": [
    karExam,
    {
      heading: "What this paper covers",
      body: "You and the accounts assistant share one PDF. Read the exam scheme and follow only the paper it assigns to administration. The usual ground is Nepal’s constitution in outline, the federal and local structure, office procedure, and the Local Government Operation Act: what a municipality may decide, what a ward does, and how a decision is recorded.",
    },
    {
      heading: "How to practise",
      body: "Write one tippani and one official letter from memory. Then explain, in half a page, how a citizen’s application moves from the ward desk to a decision. Examiners at this level want the steps in order, not a slogan about good governance.",
    },
  ],
  "karnali-accounts-asst": [
    karExam,
    {
      heading: "What this paper covers",
      body: "Use the same PDF as the administration assistant, and follow the accounts paper the scheme names. Revise double entry, a cash book, a bank reconciliation, the difference between capital and revenue, and the shape of a government budget: appropriation, virement, and why an audit queries a payment without a bill.",
    },
    {
      heading: "How to practise",
      body: "Do one small set of books by hand: opening balance, five transactions, trial balance. Then write what an internal auditor looks for. Do not revise agriculture or nursing for this post.",
    },
  ],
  "karnali-jta": [
    karExam,
    {
      heading: "The six groups in the file",
      body: "The agriculture PDF, and only that PDF, is yours. Its groups are crop protection, crop development, horticulture, extension, soil science, and agricultural economics. Take them in that order.",
    },
    {
      heading: "What to be able to explain",
      body: "Crop protection: name a pest and a disease of a hill cereal or vegetable, and the non-chemical step you take first. Crop development: a seasonal calendar for rice or wheat in a mid-hill district. Horticulture: nursery, grafting, and one cash fruit. Extension: a method demonstration versus a result demonstration, and how a farmer group is used. Soil: texture, pH, compost and the risk of too much nitrogen. Economics: cost of production and why a cooperative market beats a single trader. This is not the livestock paper.",
    },
  ],
  "karnali-jah": [
    karExam,
    {
      heading: "Animal health, not crops",
      body: "This is the junior animal-health paper. Do not revise the crop file or the nurse file. On the commission’s 4th-level list, open the row that names animal health. Revise the handling of a sick animal, vaccination, parasites, zoonoses that pass to people, and the drugs a technician may use under the rules the PDF names.",
    },
  ],
  "karnali-livestock": [
    karExam,
    {
      heading: "Livestock service, not crops",
      body: "This is the junior livestock-service paper. Revise housing, feeding, breeding, and the records a ward livestock desk keeps. Add one hill species in detail, usually cattle, buffalo or goat: age at first service, common diseases, and the extension message you would give a farmer. Open the livestock row on the 4th-level list. The crop PDF is a different exam.",
    },
  ],
  "karnali-amin": [
    karExam,
    {
      heading: "Survey, checked against the list",
      body: "Amin is a survey post. The linked civil and sanitary file is the nearest paper on the technical list. Before you rely on it, open the 4th-level list and see whether a separate survey row exists. If it does, that file is the one to study.",
    },
    {
      heading: "If you are on the survey units",
      body: "Revise chain and tape, compass, levelling, contour, and how area is computed from a closed traverse. Be able to say, in order, how you would set out a small plot and how you would spot a booking error. A neat field book scores more than a memorised definition.",
    },
  ],
  "karnali-sub-eng": [
    karExam,
    {
      heading: "Civil, sanitary, and water",
      body: "Use the civil, sanitary and water-supply PDF. After the exam scheme, revise materials (brick, cement, concrete, steel), a simple building, road cross-section, and estimating. Then sanitary units: a pit latrine, a septic tank, and why slope matters in a drain. Then water: a source, a reservoir, pipe flow, and a leak.",
    },
  ],
  "karnali-wss": [
    karExam,
    {
      heading: "Water supply and sanitation",
      body: "You share the civil PDF with the assistant sub-engineer. After the exam scheme, spend the time on water and sanitation. Revise a gravity scheme: intake, transmission, reservoir, distribution, and residual chlorine. Add a household latrine, wastewater, and the failures you inspect in a ward: a dry tap, a contaminated source, a blocked drain.",
    },
  ],
  "karnali-anm": [
    karExam,
    {
      heading: "Nursing and community",
      body: "Use the auxiliary-nurse-midwife PDF. Revise antenatal care, danger signs in pregnancy, a normal delivery, immediate newborn care, postnatal visits, breastfeeding, immunisation, and family planning methods you can explain to a woman in a health post. Add the community bag: what you carry, and what you refer.",
    },
  ],
  "karnali-ahw": [
    karExam,
    {
      heading: "Health inspection",
      body: "Use the auxiliary-health-worker PDF, not the nurse file. Revise primary health care, the common illnesses seen at a health post, first aid, immunisation, nutrition screening, and the registers a health post must keep. Be able to write the steps of one visit: history, check, treatment within your scope, and referral.",
    },
  ],
  "bhumi-pho": [
    {
      heading: "This is a municipal contract, not Lok Sewa",
      body: "Forms are open until 23 Mangsir 2083. You apply in person at Bhumikasthan Municipality, Nuwakot, Arghakhanchi. There is no Public Service Commission syllabus for this notice. The municipality examines the qualification it printed: a bachelor’s in public health and registration with the council.",
    },
    {
      heading: "What to revise",
      body: "Revise primary health care, epidemiology in plain numbers (a rate, an outbreak curve), maternal and child programmes, and how a municipal health section plans a camp. Be ready to say what you would do in the first month in a municipality that already has health posts: which register you would read first, and which indicator you would report to the chief.",
    },
  ],
  "bhumi-sn": [
    {
      heading: "Staff nurse, contract",
      body: "Open until 23 Mangsir 2083. Apply in person with the certificates the municipal notice lists, including Nepal Nursing Council registration. There is no Lok Sewa nursing syllabus attached to this advertisement.",
    },
    {
      heading: "What to revise",
      body: "Revise ward procedures from the PCL nursing course: vital signs, medicine administration, infection prevention, a pre-operative checklist, and when you call a doctor. Add one emergency: bleeding, and the order of the steps. The hospital under the municipality is the workplace named for several of these posts, so think of a small hospital, not a teaching hospital.",
    },
  ],
  "bhumi-school-nurse": [
    {
      heading: "School nurse, contract",
      body: "Five seats, assistant 5th, open until 23 Mangsir 2083. Same notice and the same in-person application. Registration and the PCL nursing certificate are what the notice asks you to bring.",
    },
    {
      heading: "What to revise",
      body: "Revise the school day rather than a ward: morning inspection, first aid, immunisation records, nutrition, menstrual health, and how you talk to a parent. Know the danger signs you do not treat at school and must refer. A short health-education talk, practised out loud, is the likely interview.",
    },
  ],
  "bhumi-surveyor": [
    {
      heading: "Surveyor, contract",
      body: "One seat, assistant 5th, advertisement 05/083/084, open until 23 Mangsir 2083. Apply in person. The notice does not attach a Lok Sewa syllabus.",
    },
    {
      heading: "What to revise",
      body: "Revise the diploma: chain and compass, levelling, booking, area, and reading a cadastral map. Be able to describe how you would measure a plot that is not a rectangle, and how you would report a discrepancy to the municipal office. Bring the academic certificates the notice names.",
    },
  ],
  "bhumi-radio": [
    {
      heading: "Radiographer, contract",
      body: "One seat, assistant 5th, open until 23 Mangsir 2083. Apply in person with council registration if the notice requires it. There is no national radiology syllabus attached.",
    },
    {
      heading: "What to revise",
      body: "Revise positioning for chest, limbs and spine, radiation protection for the patient and for yourself, and the difference between a film and a digital image. In a municipal hospital the questions are practical: what you check before an exposure, and what you refuse to do without a request form.",
    },
  ],
  "bhumi-watch": [
    {
      heading: "Watchman",
      body: "Unclassified, one seat, open until 23 Mangsir 2083. There is no academic paper. Read the municipal notice for age and the documents. At the office, be ready to say which gate you would watch, how you record a visitor, and what you do if there is a fire.",
    },
  ],
  "bhumi-helper": [
    {
      heading: "Office helper",
      body: "Unclassified, one seat, open until 23 Mangsir 2083. There is no syllabus. Read the notice for the documents. The work is the office: files, tea, cleaning, and carrying a letter. Be ready to describe a morning routine and how you would not misplace a registered document.",
    },
  ],
};

export function studyGuide(id: string): StudySection[] | undefined {
  return STUDY_NOTES[id];
}
