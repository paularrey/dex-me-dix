/**
 * Public service catalogue — static, typed, no database access.
 * Content is the single source of truth for the services page, home bento and booking form.
 */

export type StaticServiceTest = {
  id: string;
  name: string;
  turnaround: string | null;
  serviceId: string;
};

export type StaticService = {
  id: string;
  name: string;
  slug: string;
  category: string;
  icon: string;
  featured: boolean;
  description: string;
  tests: StaticServiceTest[];
};

type SeedService = {
  name: string;
  slug: string;
  category: string;
  icon: string;
  featured?: boolean;
  description: string;
  tests: { name: string; turnaround?: string }[];
};

const seed: SeedService[] = [
  {
    name: "Blood Tests",
    slug: "blood-tests",
    category: "Blood",
    icon: "droplet",
    featured: true,
    description:
      "Full blood profiling from routine blood counts to advanced panels — the foundation of most diagnoses, processed on automated analyzers within hours of collection.",
    tests: [
      { name: "Full Blood Count (FBC/CBC)", turnaround: "Same day" },
      { name: "Blood Glucose (Fasting & Random)", turnaround: "2 hours" },
      { name: "Lipid Profile (Cholesterol Panel)", turnaround: "Same day" },
      { name: "Liver Function Test (LFT)", turnaround: "Same day" },
      { name: "Renal Function Test (RFT)", turnaround: "Same day" },
      { name: "Electrolytes (U&E)", turnaround: "Same day" },
      { name: "Haemoglobin Electrophoresis", turnaround: "48 hours" },
      { name: "Blood Grouping & Cross Matching", turnaround: "2 hours" },
    ],
  },
  {
    name: "Urine Tests",
    slug: "urine-tests",
    category: "Urine",
    icon: "test-tube",
    featured: true,
    description:
      "Urinalysis and culture to detect infections, kidney disease, diabetes and metabolic disorders — with microscopy and sensitivity where required.",
    tests: [
      { name: "Urine Routine & Microscopy (R&M)", turnaround: "3 hours" },
      { name: "Urine Culture & Sensitivity", turnaround: "48–72 hours" },
      { name: "Urine Pregnancy Test (hCG)", turnaround: "1 hour" },
      { name: "Urine Ketones & Protein", turnaround: "2 hours" },
      { name: "24-Hour Urine Protein", turnaround: "24 hours" },
    ],
  },
  {
    name: "Genetic Testing",
    slug: "genetic-testing",
    category: "Genetic",
    icon: "dna",
    featured: true,
    description:
      "Molecular and genetic screening for inherited conditions, carrier status and pharmacogenomic insight, reported by our specialist molecular team.",
    tests: [
      { name: "Sickle Cell Genotyping (HbS/HbC)", turnaround: "5 days" },
      { name: "Carrier Screening Panel", turnaround: "7 days" },
      { name: "Pharmacogenomic Panel", turnaround: "7 days" },
      { name: "Karyotyping", turnaround: "10–14 days" },
    ],
  },
  {
    name: "Microbiology",
    slug: "microbiology",
    category: "Microbiology",
    icon: "microscope",
    featured: true,
    description:
      "Culture, sensitivity and targeted infection testing for bacteria, fungi and parasites — helping identify the cause so treatment can be targeted.",
    tests: [
      { name: "Throat & Stool Culture", turnaround: "48 hours" },
      { name: "Wound Swab Culture", turnaround: "48 hours" },
      { name: "Malaria Parasite Test (mRDT/MSF)", turnaround: "1 hour" },
      { name: "Typhoid (Widal / IgM)", turnaround: "3 hours" },
    ],
  },
  {
    name: "Hormone & Fertility Tests",
    slug: "hormone-tests",
    category: "Hormone & Fertility",
    icon: "activity",
    featured: true,
    description:
      "Hormone testing for fertility, reproductive health and adrenal assessment, including beta-hCG and established fertility markers.",
    tests: [
      { name: "β-hCG" },
      { name: "Anti-Müllerian Hormone (AMH)" },
      { name: "Follicle Stimulating Hormone (FSH)", turnaround: "24 hours" },
      { name: "Luteinising Hormone (LH)", turnaround: "24 hours" },
      { name: "Prolactin (PRL)", turnaround: "24 hours" },
      { name: "Testosterone (Total/Free)", turnaround: "24 hours" },
      { name: "Progesterone", turnaround: "24 hours" },
      { name: "Estradiol (E2)", turnaround: "24 hours" },
      { name: "Cortisol", turnaround: "24 hours" },
    ],
  },
  {
    name: "Diabetes & Renal Function",
    slug: "diabetes-renal-function",
    category: "Diabetes & Renal",
    icon: "droplet",
    description:
      "Tests supporting the assessment of glucose control, insulin production and kidney function.",
    tests: [
      { name: "HbA1c" },
      { name: "Microalbumin" },
      { name: "C-Peptide" },
      { name: "Cystatin C" },
      { name: "β2-Microglobulin" },
      { name: "NGAL (Acute Kidney Injury Marker)" },
      { name: "Insulin", turnaround: "24 hours" },
    ],
  },
  {
    name: "Cardiac Markers",
    slug: "cardiac-markers",
    category: "Cardiac",
    icon: "activity",
    description:
      "Blood tests for cardiac biomarkers and related clinical assessment.",
    tests: [
      { name: "Troponin I (cTnI)" },
      { name: "Troponin T (cTnT)" },
      { name: "CK-MB" },
      { name: "Myoglobin (MYO)" },
      { name: "D-Dimer" },
      { name: "BNP" },
      { name: "NT-proBNP" },
    ],
  },
  {
    name: "Cancer/Tumor Markers",
    slug: "cancer-tumor-markers",
    category: "Cancer & Tumor",
    icon: "stethoscope",
    description:
      "Tumour marker and stool blood testing to support appropriate clinical investigation.",
    tests: [
      { name: "PSA", turnaround: "72 hours" },
      { name: "Free PSA (fPSA)" },
      { name: "AFP" },
      { name: "CEA", turnaround: "72 hours" },
      { name: "CA125", turnaround: "72 hours" },
      { name: "CA15-3" },
      { name: "CA19-9" },
      { name: "Ferritin", turnaround: "24 hours" },
      { name: "Fecal Occult Blood Test (FOBT)" },
      { name: "Fecal Immunochemical Test (FIT)" },
    ],
  },
  {
    name: "Thyroid Function Tests",
    slug: "thyroid-function-tests",
    category: "Thyroid",
    icon: "activity",
    description:
      "Thyroid and related hormone tests, from routine thyroid function to specialist markers.",
    tests: [
      { name: "TSH", turnaround: "24 hours" },
      { name: "Neonatal hsTSH" },
      { name: "Total T3" },
      { name: "Total T4" },
      { name: "Free T3 (FT3)" },
      { name: "Free T4 (FT4)" },
      { name: "Reverse T3 (rT3)" },
      { name: "Thyroglobulin" },
      { name: "Anti-Thyroid Peroxidase (Anti-TPO)" },
      { name: "Parathyroid Hormone (PTH)" },
    ],
  },
  {
    name: "Infectious Disease Tests",
    slug: "infectious-disease-tests",
    category: "Infectious Disease",
    icon: "microscope",
    description:
      "Targeted screening and antigen, antibody and serology tests for common infectious diseases.",
    tests: [
      { name: "HIV/RVST", turnaround: "Same day" },
      { name: "HBsAg (Hepatitis B)", turnaround: "Same day" },
      { name: "HCV", turnaround: "Same day" },
      { name: "Hepatitis Panel" },
      { name: "Syphilis" },
      { name: "H. pylori Antigen" },
      { name: "H. pylori Antibody" },
      { name: "COVID-19 Antigen" },
      { name: "Influenza A/B" },
      { name: "COV/FLU Combo" },
      { name: "RSV" },
      { name: "Rotavirus" },
      { name: "Adenovirus" },
      { name: "Astrovirus" },
      { name: "Strep A" },
      { name: "Mycoplasma IgM" },
      { name: "Dengue NS1" },
      { name: "HSV Type 1" },
      { name: "HSV Type 2" },
      { name: "Clostridioides difficile Toxin A" },
      { name: "Clostridioides difficile GDH" },
    ],
  },
  {
    name: "Specialized Tests",
    slug: "specialized-tests",
    category: "Specialized",
    icon: "stethoscope",
    featured: true,
    description:
      "Advanced diagnostics including histopathology, autoimmune markers and coagulation testing.",
    tests: [
      { name: "Histopathology / Biopsy Report", turnaround: "5–7 days" },
      { name: "Autoimmune Markers (ANA)", turnaround: "72 hours" },
      { name: "Coagulation Profile", turnaround: "6 hours" },
    ],
  },
  {
    name: "Inflammation & Rheumatology",
    slug: "inflammation-rheumatology",
    category: "Inflammation & Rheumatology",
    icon: "activity",
    description:
      "Inflammatory and rheumatology markers used to support clinical investigation.",
    tests: [
      { name: "CRP" },
      { name: "Procalcitonin (PCT)" },
      { name: "Serum Amyloid A (SAA)" },
      { name: "Interleukin" },
      { name: "Heparin Binding Protein (HBP)" },
      { name: "Rheumatoid Factor (RF)" },
      { name: "Anti-CCP" },
      { name: "ASO" },
      { name: "Calprotectin" },
    ],
  },
  {
    name: "Vitamins & Nutrition",
    slug: "vitamins-nutrition",
    category: "Vitamins & Nutrition",
    icon: "droplet",
    description:
      "Vitamin and nutritional testing to help assess common deficiencies.",
    tests: [
      { name: "Vitamin D", turnaround: "24 hours" },
      { name: "Vitamin D3" },
      { name: "Vitamin B12", turnaround: "24 hours" },
      { name: "Folate (Folic Acid)" },
    ],
  },
  {
    name: "Gastric Function",
    slug: "gastric-function",
    category: "Gastric Function",
    icon: "test-tube",
    description:
      "Pepsinogen testing to support assessment of gastric function.",
    tests: [{ name: "PG I/PG II (Pepsinogen I & II)" }],
  },
  {
    name: "Immunology & Allergy",
    slug: "immunology-allergy",
    category: "Immunology & Allergy",
    icon: "microscope",
    description:
      "Immunoglobulin testing used in immunology and allergy investigations.",
    tests: [{ name: "IgA" }, { name: "IgE" }],
  },
  {
    name: "Drug of Abuse Screening",
    slug: "drug-of-abuse-screening",
    category: "Drug of Abuse Screening",
    icon: "flask",
    description:
      "Screening tests for commonly assessed drugs and their metabolites.",
    tests: [
      { name: "Amphetamine" },
      { name: "Methamphetamine" },
      { name: "MDMA (Ecstasy)" },
      { name: "Cocaine" },
      { name: "Heroin" },
      { name: "Morphine" },
      { name: "6-Acetylmorphine" },
      { name: "Marijuana (THC)" },
      { name: "Synthetic Marijuana (K2)" },
      { name: "Tramadol" },
      { name: "Fentanyl" },
      { name: "Ketamine" },
      { name: "Benzodiazepines" },
      { name: "Barbiturates" },
    ],
  },
];

export const services: StaticService[] = seed.map((s) => ({
  id: `svc_${s.slug}`,
  name: s.name,
  slug: s.slug,
  category: s.category,
  icon: s.icon,
  featured: s.featured ?? false,
  description: s.description,
  tests: s.tests.map((t, i) => ({
    id: `svc_${s.slug}_t${i}`,
    name: t.name,
    turnaround: t.turnaround ?? null,
    serviceId: `svc_${s.slug}`,
  })),
}));
