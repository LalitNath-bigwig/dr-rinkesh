// Single source of truth for contact details and page content.
// TODO(client): replace every value marked TODO before going live.

export const contact = {
  // Appointment desk number, in international format without spaces.
  phone: "+919870170676",
  phoneDisplay: "+91 98701 70676",
  // WhatsApp number for appointment requests (digits only, with country code).
  whatsapp: "919870170676",
  // Hero: transparent cut-out on brand green. About: studio shot on grey.
  // Both are small originals (~370px wide); swap in higher-resolution versions when available.
  portrait: "/images/dr-rinkesh-cutout.png",
  studioPortrait: "/images/dr-rinkesh.jpg",
};

export const doctor = {
  name: "Dr. Rinkesh Kumar Bansal",
  shortName: "Dr. Rinkesh Bansal",
  role: "Director & Unit Head, Gastroenterology and Hepato-Biliary Sciences",
  hospital: "Fortis Memorial Research Institute, Gurugram",
};

export const locations = [
  {
    name: "Fortis Memorial Research Institute",
    short: "FMRI, Gurugram",
    address: "Sector 44, opposite HUDA City Centre, Gurugram, Haryana 122002",
    note: "Main OPD and all procedures",
  },
  {
    name: "Fortis Hospital, Manesar",
    short: "Fortis, Manesar",
    address: "Manesar, Haryana",
    note: "Consultations",
  },
];

export type Organ = {
  id: string;
  name: string;
  what: string;
  conditions: string[];
  tests: string[];
};

export const organs: Organ[] = [
  {
    id: "oesophagus",
    name: "Food pipe",
    what: "Carries food from the mouth to the stomach.",
    conditions: [
      "Acidity, heartburn and acid reflux (GERD)",
      "Difficulty or pain when swallowing",
      "Swollen veins (varices) in liver patients",
      "Polyps and cancer of the food pipe",
    ],
    tests: ["Upper GI endoscopy", "EUS"],
  },
  {
    id: "stomach",
    name: "Stomach",
    what: "Breaks down food with acid and enzymes.",
    conditions: [
      "Stomach ulcers and gastritis",
      "Blood in vomit",
      "Bloating and unexplained weight loss",
      "Stomach polyps and cancer",
    ],
    tests: ["Upper GI endoscopy", "EUS"],
  },
  {
    id: "liver",
    name: "Liver",
    what: "Cleans the blood, makes bile and stores energy.",
    conditions: [
      "Fatty liver",
      "Hepatitis B and C",
      "Alcohol-related liver disease",
      "Cirrhosis and jaundice",
      "Liver failure and transplant",
    ],
    tests: ["Liver assessment", "Transplant evaluation", "Endoscopy for varices"],
  },
  {
    id: "gallbladder",
    name: "Gallbladder and bile ducts",
    what: "Store bile and carry it to the intestine.",
    conditions: [
      "Gallstones",
      "Blocked bile ducts",
      "Jaundice from blocked bile flow",
    ],
    tests: ["ERCP", "EUS"],
  },
  {
    id: "pancreas",
    name: "Pancreas",
    what: "Makes digestive juices and insulin.",
    conditions: [
      "Acute and chronic pancreatitis",
      "Fluid collections after pancreatitis",
      "Pancreatic cysts and tumours",
      "Pancreatic cancer pain",
    ],
    tests: ["EUS", "EUS-guided needle sampling"],
  },
  {
    id: "intestine",
    name: "Small and large intestine",
    what: "Absorb nutrients and remove waste.",
    conditions: [
      "Long-term constipation or diarrhoea",
      "Irritable bowel syndrome (IBS)",
      "Crohn's disease and ulcerative colitis",
      "Blood in stool",
      "Colon polyps and cancer screening",
    ],
    tests: ["Colonoscopy"],
  },
];

export const warningSigns = [
  "Yellow eyes or skin",
  "Vomiting blood",
  "Black, tar-like stools",
  "Swelling of the stomach or legs",
  "Confusion or unusual drowsiness",
];

export const transplantSteps = [
  {
    title: "Assessment",
    body: "Finding out whether a new liver is needed, and whether the body is fit for surgery.",
  },
  {
    title: "Preparation",
    body: "Treating complications and keeping you stable while a living family donor or a deceased donor is arranged.",
  },
  {
    title: "Surgery, as one team",
    body: "Working alongside transplant surgeons, anaesthetists and ICU doctors around the operation.",
  },
  {
    title: "After the transplant",
    body: "Managing anti-rejection medicines, blood tests, infections and other complications.",
  },
  {
    title: "Back to normal life",
    body: "Long-term follow-up so you can return to work, family and everyday routine.",
  },
];

export const timeline = [
  { year: "2005", text: "MBBS, Gauhati Medical College, Guwahati" },
  { year: "2011", text: "MD, General Medicine, Sawai Mansingh Medical College, Jaipur" },
  { year: "2014", text: "DNB, Gastroenterology and Hepatology, Sir Ganga Ram Hospital, New Delhi" },
  { year: "2015", text: "Attending Consultant, Fortis Escorts Liver and Digestive Disease Institute, New Delhi" },
  {
    year: "2015–17",
    text: "Senior Fellow in Intervention Gastroenterology, then Clinical & Transplant Hepatology, and Associate Consultant, Medanta The Medicity",
  },
  { year: "2017–now", text: "Director & Unit Head, Gastroenterology and Hepato-Biliary Sciences, FMRI Gurugram" },
];

export const awards = [
  {
    year: "2025",
    title: "Excellence in Gastroenterology Care",
    body: "India Health Next Awards. Won by Fortis Gurugram, with Dr. Bansal credited for a pivotal role.",
  },
  {
    year: "2017",
    title: "Best abstract, Endo 2017, Hyderabad",
    body: "Comparing methods of EUS-guided needle sampling.",
  },
  {
    year: "2017",
    title: "Presidential poster, ISGCON 2017, Bhubaneswar",
    body: "EUS-guided sampling of enlarged adrenal glands.",
  },
  {
    year: "2015",
    title: "International travel award, Hong Kong",
    body: "Research presented at a digestive disease week meeting.",
  },
];

export const memberships = [
  "Indian Society of Gastroenterology",
  // TODO(client): confirm exact name; source document reads "American Society for Gastrointestinal Association".
  "American Society for Gastrointestinal Association",
  "Indian National Association for Study of the Liver",
];

export const faqs = [
  {
    q: "Where can I see Dr. Bansal?",
    a: "He consults at Fortis Memorial Research Institute (FMRI) in Sector 44, Gurugram, where all procedures are done, and also at Fortis Hospital, Manesar.",
  },
  {
    q: "When should I see a gastroenterologist rather than my family doctor?",
    a: "If acidity, bloating, constipation or diarrhoea keeps coming back despite treatment, or if you notice blood in vomit or stool, yellow eyes, difficulty swallowing or weight loss without trying. Your family doctor may also refer you after abnormal liver tests or a scan.",
  },
  {
    q: "Is an endoscopy painful?",
    a: "Most endoscopies are done under light sedation, with no cuts. Recovery is quick and most patients go home the same day.",
  },
  {
    q: "What is the difference between endoscopy and EUS?",
    a: "An endoscopy uses a camera to look at the inside lining of the food pipe, stomach or bowel. EUS adds an ultrasound probe at the tip, so the doctor can also see the organs behind that lining, such as the pancreas and bile ducts, and take a sample from a lump without surgery.",
  },
  {
    q: "What should I bring to my first consultation?",
    a: "Previous reports, scans (with the CDs or films if you have them), discharge summaries and a list of the medicines you take. If you have a referral letter, bring that too.",
  },
  {
    q: "Which languages does he consult in?",
    a: "English and Hindi.",
  },
];

export const telHref = `tel:${contact.phone}`;
export const waHref = (text: string) =>
  `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
