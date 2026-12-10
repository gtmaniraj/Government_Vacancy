/** Written-exam dates from the Lok Sewa notice published 23 Mangsir 2083.
 * File: https://psc.gov.np/site_uploads/files/-1931509832.pdf
 * Pages 17 and 18 of that file. Times are the ones printed there.
 */

export type ExamWhen = { examDateBs: string; examLabel: string };

const JOINT: ExamWhen = {
  examDateBs: "2083-10-23",
  examLabel: "First paper 23 Magh 2083, 11:00. Second paper 27 Chaitra 2083, 1:00.",
};

export function examForPscPost(post: string): ExamWhen | undefined {
  const name = post.replace(/\s+/g, " ");
  if (/मानव अधिकार/.test(name) && /लेखापाल/.test(name)) {
    return {
      examDateBs: "2083-12-24",
      examLabel: "Human rights: 24 and 25 Chaitra 2083, 1:00. Accounts assistant: first paper 26 Chaitra 2083, 1:00.",
    };
  }
  if (/मानव अधिकार/.test(name)) {
    return {
      examDateBs: "2083-12-24",
      examLabel: "First paper 24 Chaitra 2083. Second paper 25 Chaitra 2083. Both at 1:00.",
    };
  }
  if (/लेखापाल/.test(name)) {
    return { examDateBs: "2083-12-26", examLabel: "First paper 26 Chaitra 2083, 1:00." };
  }
  if (/हेल्थ|अहेव|अ\.हे\.व/.test(name)) {
    return { examDateBs: "2083-11-04", examLabel: "4 Falgun 2083. First paper 1:00, second paper 2:15." };
  }
  if (/सर्भे|सर्वे/.test(name)) {
    return { examDateBs: "2083-11-05", examLabel: "5 Falgun 2083. First paper 1:00, second paper 2:15." };
  }
  if (/मौसम/.test(name)) {
    return { examDateBs: "2083-10-29", examLabel: "29 Magh 2083. First paper 1:00, second paper 2:15." };
  }
  if (/जियोलोज/.test(name)) {
    return { examDateBs: "2083-10-28", examLabel: "28 Magh 2083, 8:00. Second paper 9:15." };
  }
  if (/सिनियर इलेक्ट्र|सिनियर इलेक्ट/.test(name)) {
    return { examDateBs: "2083-11-10", examLabel: "10 Falgun 2083, 8:00. Second paper 9:15." };
  }
  if (/इलेक्ट्र/.test(name)) {
    return { examDateBs: "2083-11-02", examLabel: "2 Falgun 2083, 8:00. Second paper 9:15." };
  }
  if (/कम्प्यूटर टेक्निसियन|कम्प्युटर टेक्निसियन/.test(name)) {
    return { examDateBs: "2083-11-06", examLabel: "6 Falgun 2083, 8:00. Second paper 9:15." };
  }
  if (/कम्प्यूटर|कम्प्युटर/.test(name)) {
    return {
      examDateBs: "2083-10-25",
      examLabel: "Parliament information-technology: 25 Magh 2083, 8:00. Other computer-operator posts: 1 Falgun 2083, 1:00.",
    };
  }
  if (/सव-?\s*इन्जिनियर|सब-?\s*इन्जिनियर|सव- इन्जिनियर/.test(name)) {
    return {
      examDateBs: "2083-11-02",
      examLabel: "Civil, highway or sanitary: 2 Falgun 2083, 1:00. Building and architecture: 5 Falgun 2083, 8:00.",
    };
  }
  if (/रेन्जर|रेञ्जर/.test(name)) {
    return { examDateBs: "2083-10-28", examLabel: "28 Magh 2083. First paper 1:00, second paper 2:15." };
  }
  if (/पुस्तकालय/.test(name)) {
    return { examDateBs: "2083-10-29", examLabel: "29 Magh 2083. First paper 1:00, second paper 2:15." };
  }
  if (/स्टाफ नर्स|स्टाफ नर्?स/.test(name)) {
    return { examDateBs: "2083-11-08", examLabel: "8 Falgun 2083. First paper 1:00, second paper 2:15." };
  }
  if (/मिडवाइफ|मिडवाइफ/.test(name)) {
    return { examDateBs: "2083-11-09", examLabel: "9 Falgun 2083. First paper 1:00, second paper 2:15." };
  }
  if (/डेन्टल|डेंटल/.test(name)) {
    return { examDateBs: "2083-11-08", examLabel: "8 Falgun 2083, 8:00. Second paper 9:15." };
  }
  if (/कविराज|कविराज/.test(name)) {
    return { examDateBs: "2083-11-04", examLabel: "4 Falgun 2083, 8:00. Second paper 9:15." };
  }
  if (/ल्याब/.test(name)) {
    return { examDateBs: "2083-10-27", examLabel: "27 Magh 2083, 8:00. Second paper 9:15." };
  }
  if (/फार्मेसी|फारमेसी/.test(name)) {
    return { examDateBs: "2083-10-26", examLabel: "26 Magh 2083. First paper 1:00, second paper 2:15." };
  }
  if (/रेडियोग्राफर/.test(name)) {
    return { examDateBs: "2083-11-09", examLabel: "9 Falgun 2083, 8:00. Second paper 9:15." };
  }
  if (/अप्टिसियन|अप्टिसियन/.test(name)) {
    return { examDateBs: "2083-11-03", examLabel: "3 Falgun 2083. First paper 1:00, second paper 2:15." };
  }
  if (/सूचना प्रविधि/.test(name)) {
    return { examDateBs: "2083-10-28", examLabel: "28 Magh 2083, 8:00. Second paper 9:15." };
  }
  if (/छविकार|छवीकार/.test(name)) {
    return { examDateBs: "2083-11-04", examLabel: "4 Falgun 2083, 8:00. Second paper 9:15." };
  }
  if (/पथ प्र/.test(name)) {
    return { examDateBs: "2083-11-06", examLabel: "6 Falgun 2083. First paper 1:00, second paper 2:15." };
  }
  if (/केमिष्ट|केमिस्ट/.test(name)) {
    return { examDateBs: "2083-11-01", examLabel: "1 Falgun 2083, 8:00. Second paper 9:15." };
  }
  if (/प्राविधिक सहायक/.test(name)) {
    return {
      examDateBs: "2083-10-27",
      examLabel: "Agriculture 27 Magh, archaeology 29 Magh or 3 Falgun, revenue inspection 3 Falgun 2083. The group is on the advertisement.",
    };
  }
  if (/ना\.?\s*सु|नायब सुब्बा|नायव सुब्बा/.test(name)) return JOINT;
  return undefined;
}
