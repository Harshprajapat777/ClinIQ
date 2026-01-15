// Mock AI Analysis - In production, this would call your actual AI backend

const sampleAnalysisProfiles = [
  {
    patientInfo: {
      name: 'John Smith',
      age: '45 years',
      date: new Date().toLocaleDateString(),
    },
    affectedParts: [
      {
        id: 'heart',
        severity: 'warning',
        shortSummary: 'Elevated cholesterol levels detected',
        summary: 'The patient shows signs of elevated LDL cholesterol and slightly irregular heart rhythm patterns. Blood pressure readings are borderline high.',
        findings: [
          'LDL Cholesterol: 165 mg/dL (above normal range)',
          'HDL Cholesterol: 38 mg/dL (below optimal)',
          'Mild arrhythmia detected in ECG',
          'Blood pressure: 145/92 mmHg',
        ],
        recommendations: [
          'Start low-dose statin therapy',
          'Dietary modifications - reduce saturated fats',
          'Regular cardiovascular exercise (30 min/day)',
          'Follow-up ECG in 3 months',
        ],
        values: [
          { name: 'LDL Cholesterol', value: '165', unit: 'mg/dL', range: '<100', abnormal: true },
          { name: 'HDL Cholesterol', value: '38', unit: 'mg/dL', range: '>40', abnormal: true },
          { name: 'Blood Pressure', value: '145/92', unit: 'mmHg', range: '<120/80', abnormal: true },
        ],
      },
      {
        id: 'liver',
        severity: 'mild',
        shortSummary: 'Slightly elevated liver enzymes',
        summary: 'Minor elevation in liver enzyme levels, possibly related to medication or dietary factors. No signs of significant liver damage.',
        findings: [
          'ALT slightly elevated at 52 U/L',
          'AST within normal range',
          'No signs of fatty liver on imaging',
        ],
        recommendations: [
          'Reduce alcohol consumption',
          'Review current medications',
          'Repeat liver panel in 6 weeks',
        ],
        values: [
          { name: 'ALT', value: '52', unit: 'U/L', range: '7-35', abnormal: true },
          { name: 'AST', value: '28', unit: 'U/L', range: '8-33', abnormal: false },
        ],
      },
    ],
  },
  {
    patientInfo: {
      name: 'Sarah Johnson',
      age: '62 years',
      date: new Date().toLocaleDateString(),
    },
    affectedParts: [
      {
        id: 'lungs',
        severity: 'critical',
        shortSummary: 'Significant respiratory abnormalities detected',
        summary: 'Chest X-ray reveals consolidation in the lower right lobe consistent with pneumonia. Oxygen saturation levels are concerning.',
        findings: [
          'Right lower lobe consolidation visible on X-ray',
          'Oxygen saturation: 91% on room air',
          'Elevated white blood cell count',
          'Productive cough with possible bacterial infection',
        ],
        recommendations: [
          'Immediate antibiotic therapy',
          'Supplemental oxygen as needed',
          'Hospitalization may be required',
          'Repeat chest X-ray in 48-72 hours',
        ],
        values: [
          { name: 'O2 Saturation', value: '91', unit: '%', range: '>95', abnormal: true },
          { name: 'WBC Count', value: '14.5', unit: 'K/uL', range: '4-11', abnormal: true },
          { name: 'Respiratory Rate', value: '24', unit: '/min', range: '12-20', abnormal: true },
        ],
      },
      {
        id: 'kidneys',
        severity: 'warning',
        shortSummary: 'Kidney function showing early decline',
        summary: 'Creatinine levels indicate early stage chronic kidney disease. GFR is reduced but not yet critical.',
        findings: [
          'eGFR: 52 mL/min (Stage 3a CKD)',
          'Creatinine: 1.4 mg/dL',
          'Microalbuminuria present',
        ],
        recommendations: [
          'Monitor blood pressure closely',
          'Limit protein intake',
          'Avoid NSAIDs and nephrotoxic medications',
          'Referral to nephrologist',
        ],
        values: [
          { name: 'Creatinine', value: '1.4', unit: 'mg/dL', range: '0.6-1.2', abnormal: true },
          { name: 'eGFR', value: '52', unit: 'mL/min', range: '>90', abnormal: true },
          { name: 'BUN', value: '28', unit: 'mg/dL', range: '7-20', abnormal: true },
        ],
      },
    ],
  },
  {
    patientInfo: {
      name: 'Michael Chen',
      age: '35 years',
      date: new Date().toLocaleDateString(),
    },
    affectedParts: [
      {
        id: 'blood',
        severity: 'warning',
        shortSummary: 'Abnormal blood glucose levels',
        summary: 'Fasting blood glucose and HbA1c indicate pre-diabetic condition. Early intervention recommended.',
        findings: [
          'Fasting glucose: 118 mg/dL',
          'HbA1c: 6.2%',
          'Insulin resistance indicated',
        ],
        recommendations: [
          'Lifestyle modifications - diet and exercise',
          'Weight management program',
          'Repeat testing in 3 months',
          'Consider metformin if no improvement',
        ],
        values: [
          { name: 'Fasting Glucose', value: '118', unit: 'mg/dL', range: '<100', abnormal: true },
          { name: 'HbA1c', value: '6.2', unit: '%', range: '<5.7', abnormal: true },
        ],
      },
      {
        id: 'spine',
        severity: 'mild',
        shortSummary: 'Minor spinal disc degeneration',
        summary: 'MRI shows mild degenerative disc disease at L4-L5 level. Common for age, but monitoring advised.',
        findings: [
          'Mild disc bulge at L4-L5',
          'No nerve root compression',
          'Facet joint arthritis beginning',
        ],
        recommendations: [
          'Physical therapy for core strengthening',
          'Proper ergonomics at work',
          'Avoid heavy lifting',
          'Follow-up if symptoms worsen',
        ],
        values: [],
      },
    ],
  },
  {
    patientInfo: {
      name: 'Emily Davis',
      age: '28 years',
      date: new Date().toLocaleDateString(),
    },
    affectedParts: [
      {
        id: 'brain',
        severity: 'mild',
        shortSummary: 'Tension headache patterns detected',
        summary: 'Patient reports chronic headaches. Examination suggests tension-type headaches without concerning neurological findings.',
        findings: [
          'No structural abnormalities on CT',
          'Normal neurological examination',
          'Muscle tension in neck and shoulders',
          'Stress-related triggers identified',
        ],
        recommendations: [
          'Stress management techniques',
          'Regular sleep schedule',
          'OTC pain relief as needed',
          'Consider massage therapy',
        ],
        values: [],
      },
      {
        id: 'eyes',
        severity: 'mild',
        shortSummary: 'Digital eye strain detected',
        summary: 'Visual examination reveals signs of digital eye strain. No serious conditions detected.',
        findings: [
          'Mild dry eye syndrome',
          'Eye strain from screen use',
          'Vision within normal limits',
        ],
        recommendations: [
          'Follow 20-20-20 rule for screen breaks',
          'Use artificial tears as needed',
          'Consider blue light filtering glasses',
          'Annual eye examination',
        ],
        values: [],
      },
    ],
  },
];

export const analyzePatientReport = (file) => {
  // In production, this would send the file to your AI backend
  // For now, return a random sample analysis
  const randomIndex = Math.floor(Math.random() * sampleAnalysisProfiles.length);
  const analysis = sampleAnalysisProfiles[randomIndex];

  // Add the uploaded file name to the response
  return {
    ...analysis,
    uploadedFile: file.name,
    analyzedAt: new Date().toISOString(),
  };
};

export const getEmptyAnalysis = () => ({
  patientInfo: null,
  affectedParts: [],
});
