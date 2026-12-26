import cvAsset from "@/assets/Chiamaka_Onuegbu_CV.pdf.asset.json";

/** All portfolio copy lives here so pages only handle presentation. */
export const profile = {
  name: "Chiamaka Onuegbu",
  title: "Graduate Microbiologist",
  focus: ["Food Microbiology", "Biotechnology", "Industrial Process Optimization"],
  location: "Port Harcourt, Nigeria",
  tagline:
    "Microbiology graduate working at the meeting point of food microbiology, biotechnology and process optimization in industry.",
  intro:
    "I study how storage, processing and handling shape the microbial quality of the foods we eat, and I turn research data into clear, publishable findings.",
  email: "conuegbu183@uniport.edu.ng",
  cvUrl: cvAsset.url,
  links: {
    linkedin: "https://ng.linkedin.com/in/chiamaka-onuegbu-884715278",
    substack: "https://substack.com/@chiamakaonuegbu",
  },
} as const;

export const about = {
  paragraphs: [
    "I am a microbiology graduate of the University of Port Harcourt (B.Sc., Second Class Honours, Upper Division) with a strong interest in food microbiology, biotechnology and process optimization in industries.",
    "My research so far has centred on Nigerian foods and fermented drinks: isolating Staphylococcus species from ground Egusi under different storage conditions, studying bacterial count and pH in kunun-zaki, and mapping fifteen years of probiotic research on Nigerian fermented foods.",
    "With a year of experience in research structure development and academic writing, and access to research tools and materials, I write academic papers, run data and statistical analysis on research data, and carry out bibliometric analysis to map research trends and identify research gaps.",
    "I am also an AI enthusiast in education, and I enjoy strategy ideation and opportunity development: probing everyday, mundane things and finding solutions in them.",
  ],
  facts: [
    { label: "Degree", value: "B.Sc. Microbiology" },
    { label: "University", value: "University of Port Harcourt" },
    { label: "Class", value: "Second Class Upper, CGPA 3.97 / 5.0" },
    { label: "Based in", value: "Port Harcourt, Nigeria" },
  ],
} as const;

export const education = [
  {
    degree: "B.Sc. Microbiology",
    school: "University of Port Harcourt, Nigeria",
    period: "2021 – 2025",
    detail: "Second Class Honours (Upper Division), CGPA 3.97 / 5.0",
    coursework: ["Food Microbiology", "Process Optimization and Design", "Strategic Thinking and Ideation"],
  },
] as const;

export const experience = [
  {
    role: "Research Assistant, Fermentation and Food Microbiology",
    place: "Tepache (fermented drink) study",
    period: "2026",
    points: ["Assisted a Lecturer II with the literature review and research writing."],
  },
  {
    role: "Academic Writing and Research Structure Development",
    place: "Independent",
    period: "1 year",
    points: [
      "Write academic papers and develop research structures.",
      "Conduct data and statistical analysis for research data.",
      "Run bibliometric analyses to map research trends and identify research gaps.",
    ],
  },
  {
    role: "SIWES Student Intern",
    place: "De-vine Medical Laboratory, Port Harcourt, Nigeria",
    period: "May 2024 – October 2024",
    points: [
      "Performed microscopy, culture and antibiotic susceptibility testing on urine, semen, stool (Salmonella and Shigella) and high vaginal swab samples.",
      "Carried out a wide range of daily tests, including full blood count, genotype, blood group, and screening for HIV, Hepatitis B and C, and tuberculosis.",
      "Collected blood samples (phlebotomy) and handled laboratory registration and records.",
    ],
  },
] as const;

export const certifications = [
  {
    name: "Certificate of Participation, 1st Faculty of Science Annual Conference",
    issuer: "Rivers State University",
    date: "October 2026",
  },
  {
    name: "Entrepreneurship Practical Course (GES 400)",
    issuer: "University of Port Harcourt Entrepreneurial Centre",
    date: "April 2025",
  },
] as const;

export const skills = [
  {
    group: "Food microbiology",
    items: [
      "Isolation and identification of bacteria from food samples",
      "Effect of storage conditions on microbial contamination",
      "Acid value determination (Soxhlet extraction)",
    ],
  },
  {
    group: "Laboratory practice",
    items: [
      "Culture and isolation",
      "Microscopy",
      "Antibiotic susceptibility testing",
      "Sample collection and laboratory registration",
    ],
  },
  {
    group: "Data and research",
    items: [
      "Statistical analysis (JASP)",
      "Bibliometric analysis (VOSviewer, Lens.org)",
      "Academic and research writing",
      "Microsoft Excel, Word and PowerPoint",
    ],
  },
  {
    group: "Strategy and thinking",
    items: [
      "Strategy ideation",
      "Opportunity development",
      "AI in education",
      "Teamwork and clear communication",
    ],
  },
] as const;

export const work = [
  {
    kind: "Publication",
    title:
      "Effect of Storage Conditions and Maize Variety on the Total Heterotrophic Bacterial Count and pH of Kunun-zaki",
    meta: "Nnodim, L. C., Onyeche, J. C., and Onuegbu, C. (2026). Asian Journal of Food Research and Nutrition, 5(4), 1224–1237.",
    summary: "Co-authored, peer-reviewed paper on how storage and maize variety affect the microbial quality of kunun-zaki.",
    links: [
      {
        label: "Read on ResearchGate",
        href: "https://www.researchgate.net/profile/Nnodim-Lasbry/publication/415196459_Effect_of_Storage_Conditions_and_Maize_Variety_on_the_Total_Heterotrophic_Bacterial_Count_and_pH_of_Kunun-zaki/links/6ac12228b43d142169d05482/Effect-of-Storage-Conditions-and-Maize-Variety-on-the-Total-Heterotrophic-Bacterial-Count-and-pH-of-Kunun-zaki.pdf",
      },
      { label: "DOI", href: "https://doi.org/10.9734/ajfrn/2026/v5i4447" },
    ],
  },
  {
    kind: "Final-year project",
    title: "Isolation of Staphylococcus species and acid value of ground shelved Egusi",
    meta: "University of Port Harcourt, 2025",
    summary:
      "Isolated and identified Staphylococcus species from ground Egusi stored for two weeks in containers, open air and polyethylene bags, and determined acid value by Soxhlet extraction. Open-air storage carried the most Staphylococcus; containers performed best.",
    links: [],
  },
  {
    kind: "Bibliometric analysis",
    title: "Probiotic studies of Nigerian fermented foods",
    meta: "October 2026",
    summary:
      "Mapped 630 articles (2010–2026) from Lens.org with VOSviewer. Yearly output rose from 6 to 100 papers.",
    links: [],
  },
  {
    kind: "Writing",
    title: "Personal essays and articles",
    meta: "Substack",
    summary: "Essays and articles on ideas, learning and everyday observations.",
    links: [{ label: "Read on Substack", href: "https://substack.com/@chiamakaonuegbu" }],
  },
] as const;

export const services = [
  { name: "Academic writing", detail: "Research papers, literature reviews and research structure development." },
  { name: "Data and statistical analysis", detail: "Cleaning, analysing and reporting research data." },
  { name: "Bibliometric analysis", detail: "Mapping research trends and identifying research gaps." },
] as const;

export const availability = {
  status: "Open to opportunities",
  items: [
    { name: "Research collaborations", detail: "Food microbiology, fermentation, probiotics and biotechnology." },
    { name: "Internships", detail: "Industrial, quality control and research laboratory placements." },
    { name: "Workshops", detail: "Training and conferences in science, research methods and AI in education." },
    { name: "Job opportunities", detail: "Microbiology, quality control and process optimization roles." },
  ],
} as const;
