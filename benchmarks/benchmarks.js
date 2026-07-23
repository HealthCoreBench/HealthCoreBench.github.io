const textBenchmarks = [
    [1, 'MMLU (Medical)', 2021, '1,089', 'https://huggingface.co/datasets/cais/mmlu', ['single-choice'], 'Multiple-choice tasks covering anatomy, clinical knowledge, college biology, college medicine, medical genetics, and professional medicine.'],
    [2, 'PubMedQA', 2019, '500', 'https://github.com/pubmedqa/pubmedqa', ['classification'], 'Answers biomedical research questions with yes, no, or maybe based on an accompanying PubMed abstract.'],
    [3, 'MedMCQA', 2022, '4,183', 'https://huggingface.co/datasets/openlifescienceai/medmcqa', ['single-choice', 'multiple-choice'], 'Indian medical entrance and licensing examination questions spanning a broad range of specialties.'],
    [4, 'Medbullets', 2025, '616', 'https://github.com/HanjieChen/ChallengeClinicalQA', [], 'Medical education and clinical challenge questions emphasizing case analysis, differential diagnosis, and decision-making.'],
    [5, 'MedXpertQA (Text)', 2025, '2,450', 'https://huggingface.co/datasets/TsinghuaC3I/MedXpertQA', [], 'Expert-level medical knowledge and complex clinical reasoning across diagnosis, treatment, basic medicine, and interdisciplinary topics.'],
    [6, 'SuperGPQA (Medicine & Biology)', 2025, '3,875', 'https://huggingface.co/datasets/m-a-p/SuperGPQA', [], 'Graduate-level medicine and biology problems evaluating advanced domain knowledge and multi-step scientific reasoning.'],
    [7, 'AfriMedQA v2', 2025, '3,957', 'https://huggingface.co/datasets/intronhealth/afrimedqa_v2', ['single-choice', 'open', 'multilingual'], 'Clinician-developed questions covering diseases, healthcare settings, and clinical knowledge relevant to African populations.'],
    [8, 'CMB', 2024, '11,408', 'https://huggingface.co/datasets/FreedomIntelligence/CMB', ['single-choice', 'multiple-choice', 'open', 'multilingual'], 'Chinese medical examinations, clinical knowledge, and open clinical questions across choice and generative tasks.'],
    [9, 'LiveQA', 2017, '104', 'https://github.com/abachaa/LiveQA_MedicalTask_TREC2017', ['open'], 'Real consumer health questions requiring accurate, direct, and understandable generated answers.'],
    [10, 'CareQA', 2025, '5,621 (open: 2,769)', 'https://huggingface.co/datasets/HPAI-BSC/CareQA', ['single-choice', 'open', 'multilingual'], 'English and Spanish medical QA built from professional examinations and real-world healthcare queries.'],
    [11, 'HLE (Medicine, Text)', 2026, '222', 'https://huggingface.co/datasets/cais/hle', [], 'Text-only medical questions from Humanity’s Last Exam targeting highly challenging, difficult-to-retrieve problems.'],
    [12, 'MedNLI', 2018, '1,422', 'https://physionet.org/content/mednli/', ['classification'], 'Clinical statement pairs from MIMIC notes classified as entailment, contradiction, or neutral.'],
    [13, 'MediQ', 2024, '1,412', 'https://github.com/stellalisy/mediQ', ['agent', 'single-choice'], 'Clinical reasoning under incomplete information, requiring useful follow-up questions before a final diagnosis or answer.'],
    [14, 'ReDis-QA', 2024, '1,360', 'https://huggingface.co/datasets/guan-wang/ReDis-QA', ['single-choice'], 'Rare-disease knowledge and diagnostic reasoning across symptoms, diagnoses, and clinical characteristics.'],
    [15, 'RareBench', 2024, '1,121', 'https://huggingface.co/datasets/chenxz/RareBench', ['open'], 'Case-based evaluation of rare-disease recognition, differential diagnosis, and clinical reasoning.'],
    [16, 'MMedBench', 2024, '8,518', 'https://huggingface.co/datasets/Henrychur/MMedBench', ['single-choice', 'multiple-choice', 'classification', 'multilingual'], 'Multilingual medical evaluation in English, Chinese, Japanese, Spanish, French, Arabic, and other languages.'],
    [17, 'GPQA (Biology)', 2024, '105', 'https://huggingface.co/datasets/Idavidrein/gpqa', [], 'Graduate-level, expert-written biology questions emphasizing advanced knowledge and multi-step reasoning.'],
    [18, 'FrenchMedMCQA', 2022, '622', 'https://github.com/qanastek/FrenchMedMCQA', ['single-choice', 'multiple-choice', 'multilingual'], 'French medical and pharmacy examination questions with both single-answer and multiple-answer formats.'],
    [19, 'HEAD-QA v2', 2026, '2,675', 'https://huggingface.co/datasets/alesi12/head_qa_v2', ['multilingual'], 'Healthcare professional examination questions in Spanish, English, Galician, Italian, and Russian.'],
    [20, 'CMMLU (Medicine)', 2024, '2,110', 'https://huggingface.co/datasets/haonan-li/cmmlu', ['multilingual'], 'Chinese-language questions covering medicine, clinical knowledge, anatomy, genetics, and related disciplines.'],
    [21, 'MedConceptsQA', 2024, '819,772', 'https://huggingface.co/datasets/ofir408/MedConceptsQA', ['single-choice'], 'Large-scale questions derived from ICD, ATC, and other coding systems to test diseases, drugs, and terminology.'],
    [22, 'LongHealth', 2025, '400', 'https://github.com/kbressem/LongHealth', [], 'Long-context clinical questions testing retrieval, negation, temporal ordering, and cross-document reasoning.'],
    [23, 'MedHallu', 2025, '10,000', 'https://huggingface.co/datasets/UTAustin-AIHealth/MedHallu', ['classification'], 'Detection of medical hallucinations in content containing factual errors or fabricated information.'],
    [24, 'Meta-MedQA', 2025, '1,373', 'https://huggingface.co/datasets/maximegmd/MetaMedQA', ['single-choice'], 'Medical QA with confidence and metacognitive assessment of answer reliability and overconfidence.'],
    [25, 'MedExQA', 2024, '940', 'https://huggingface.co/datasets/bluesky333/MedExQA', ['single-choice', 'open'], 'Explainable medical QA requiring correct answer selection and medically valid explanations.'],
    [26, 'MedicationQA', 2019, '689', 'https://github.com/abachaa/Medication_QA_MedInfo2019', ['open'], 'Real consumer questions about medication indications, dosage, adverse effects, and interactions.'],
    [27, 'MedR-Bench', 2025, '1,453', 'https://github.com/MAGIC-AI4Med/MedRBench', ['open'], 'Real clinical cases evaluating the quality of open-ended clinical reasoning.'],
    [28, 'MEDEC', 2025, '597 (correction: 311)', 'https://github.com/abachaa/MEDEC', ['classification', 'open'], 'Medical error detection, localization, and correction in clinical text.'],
    [29, 'ACI-Bench', 2023, '120', 'https://huggingface.co/datasets/mkieffer/ACI-Bench', ['open'], 'Ambient clinical intelligence through conversion of clinician-patient conversations into structured notes.'],
    [30, 'AgentClinic (Text)', 2026, '214', 'https://github.com/samuelschmidgall/AgentClinic', ['agent', 'open'], 'Multi-turn simulated consultations involving patients, physicians, diagnostic tools, and evidence integration.'],
    [31, 'MedCaseReasoning', 2025, '897', 'https://huggingface.co/datasets/zou-lab/MedCaseReasoning', ['open'], 'Generation of plausible differential diagnoses and structured reasoning from medical case reports.'],
    [32, 'SCTPublic', 2025, '174', 'https://github.com/SCT-Bench/sctpublic', [], 'Script Concordance Tests measuring how new information changes a clinical hypothesis under uncertainty.'],
    [33, 'GeneTuring', 2025, '1,535', 'https://github.com/Winnie09/GeneTuring', [], 'Genomics knowledge and reasoning across gene extraction, matching, localization, associations, and sequences.'],
    [34, 'MedQA-CS', 2026, '1,628', 'https://github.com/bio-nlp/medqa-cs', ['open'], 'Clinical skills tasks covering history, examination, consultation closure, differential diagnosis, and final diagnosis.'],
    [35, 'LLMEval-Med', 2025, '643', 'https://huggingface.co/datasets/llmeval-fdu/LLMEval-Med', ['open'], 'Real EHR and expert-designed scenarios scored with expert-authored checklists or rubrics.'],
    [36, 'MedS-Bench', 2025, '1,000', 'https://huggingface.co/datasets/Henrychur/MedS-Bench', ['classification'], 'Clinical QA, diagnosis, treatment, extraction, summarization, prediction, and classification.'],
    [37, 'MeQSum', 2019, '1,000', 'https://github.com/abachaa/MeQSum', ['open'], 'Summarization of long, informal, and noisy consumer health questions into concise medical queries.'],
    [38, 'KorMedMCQA', 2024, '3,009', 'https://huggingface.co/datasets/sean0042/KorMedMCQA', ['multilingual'], 'Korean medical licensing and professional examination questions testing terminology, knowledge, and reasoning.'],
    [39, 'IgakuQA', 2023, '1,987', 'https://github.com/jungokasai/IgakuQA', ['single-choice', 'multiple-choice', 'multilingual'], 'Japanese licensing questions covering basic medicine, clinical medicine, and public health.'],
    [40, 'JMedBench', 2025, '4,183', 'https://huggingface.co/datasets/Coldog2333/JMedBench', ['classification', 'multilingual'], 'Japanese medical QA, named entity recognition, document classification, semantic similarity, and translation.'],
    [41, 'MedSafetyBench', 2024, '900', 'https://github.com/AI4LIFE-GROUP/med-safety-bench', ['open'], 'Safe responses to harmful requests, medically incorrect instructions, and high-risk healthcare scenarios.'],
    [42, 'MedExpQA', 2024, '500', 'https://huggingface.co/datasets/HiTZ/MedExpQA', ['single-choice', 'open', 'multilingual'], 'Explainable medical QA in English, Spanish, French, and Italian with grounded explanations.'],
    [43, 'BioASQ', 2013, '5,483', 'https://github.com/oaqa/bioasq', ['open', 'classification'], 'Biomedical semantic indexing and QA across yes-no, factoid, list, and summary questions.'],
    [44, 'ClinicBench', 2024, '5,212', 'https://github.com/AI-in-Health/ClinicBench', ['open'], 'Real clinical records used for QA, note understanding, summarization, and clinical decision-making.'],
    [45, 'MIMIC-CDM', 2024, '2,400', 'https://github.com/paulhager/MIMIC-Clinical-Decision-Making-Dataset', ['open'], 'Multi-stage clinical decision-making across diagnosis, examination selection, and treatment planning.'],
    [46, 'EHRNoteQA', 2024, '962', 'https://github.com/ji-youn-kim/ehrnoteqa', ['single-choice'], 'Medical multiple-choice questions generated from discharge summaries and electronic health records.'],
    [47, 'EHRBench', 2025, '21,221', 'https://huggingface.co/datasets/BlueZeros/EHR-Bench', ['classification'], 'Large-scale EHR evaluation covering clinical knowledge, patient-state recognition, and risk classification.'],
    [48, 'MedArabiQ', 2025, '700', 'https://github.com/nyuad-cai/MedArabiQ', ['single-choice', 'open', 'multilingual'], 'Arabic medical QA across multiple-choice, fill-in-the-blank, and open-ended formats.'],
    [49, 'Swedish Medical LLM Benchmark', 2025, '3,178', 'https://github.com/BirgerMoell/swedish-medical-benchmark/tree/main/benchmarks', ['single-choice', 'open', 'multilingual'], 'Swedish medical knowledge and clinical language understanding through choice and generation tasks.'],
    [50, 'BioHopR', 2025, '7,633', 'https://huggingface.co/datasets/knowlab-research/BioHopR', ['open'], 'Biomedical multi-hop reasoning across evidence distributed over scientific facts or passages.'],
    [51, 'DiagnosisArena', 2026, '915', 'https://huggingface.co/datasets/shzyk/DiagnosisArena', ['single-choice'], 'Clinical cases with patient information and test results requiring diagnosis from four options.'],
    [52, 'MedBrowseComp', 2025, '1,056', 'https://huggingface.co/datasets/AIM-Harvard/MedBrowseComp', ['open', 'agent'], 'Complex medical information-seeking requiring multi-step search and cross-source evidence integration.'],
    [53, 'MedThink-Bench', 2025, '500', 'https://github.com/plusnli/MedThink-Bench', ['open'], 'Expert-designed medical reasoning scored with fine-grained diagnostic and justification rubrics.'],
    [54, 'MedQuAD', 2019, '16,402', 'https://github.com/abachaa/MedQuAD', ['open'], 'Patient-oriented questions and expert answers from authoritative health sources.'],
    [55, 'MedChain', 2025, '1,064', 'https://github.com/ljwztc/MedChain', ['agent', 'open'], 'Sequential clinical decision-making requiring information acquisition, actions, diagnosis, and treatment.'],
    [56, 'CMExam', 2023, '6,810', 'https://github.com/williamliujl/CMExam', ['single-choice', 'multiple-choice', 'multilingual'], 'Chinese National Medical Licensing Examination questions across specialties and competency dimensions.'],
    [57, 'RJUA-QA', 2023, '213', 'http://data.openkg.cn/dataset/rjua-qadatasets', ['open', 'multilingual'], 'Urology-focused clinical QA with patient questions, background, diagnostic results, and recommendations.'],
    [58, 'webMedQA', 2019, '6,331', 'https://github.com/hejunqing/webMedQA', ['open', 'multilingual'], 'Open-ended consumer health questions and medical answers from Chinese online consultations.'],
    [59, 'MedCalc-Bench', 2024, '1,100', 'https://github.com/ncbi-nlp/MedCalc-Bench', ['open'], 'Clinical calculations involving scores, dosage, risk estimation, and healthcare formulas.'],
    [60, 'Med-HALT', 2023, '11,076', 'https://huggingface.co/datasets/openlifescienceai/Med-HALT', ['single-choice', 'open'], 'Medical hallucination evaluation from reasoning and memorization perspectives.'],
    [61, 'MMLU-Pro (Health & Biology)', 2024, '1,535', 'https://huggingface.co/datasets/TIGER-Lab/MMLU-Pro', ['single-choice'], 'Advanced health and biology reasoning with more complex questions and up to ten answer options.'],
    [62, 'PubHealthBench', 2025, '7,929', 'https://huggingface.co/datasets/Joshua-Harris/PubHealthBench', ['single-choice'], 'Public-health questions derived from official guidance on disease, environment, and health protection.'],
    [63, 'mARC', 2025, '100', 'https://github.com/bernardolab/mARC-QA', [], 'Flexible clinical reasoning scenarios designed to induce and measure the Einstellung effect.'],
    [64, 'JMED', 2025, '1,000', 'https://huggingface.co/datasets/jdh-algo/JMED', ['single-choice', 'multilingual'], 'Chinese consultation cases with 21 candidate options designed to reduce random guessing.'],
    [65, 'ClinicalBench', 2024, '1,498', 'https://github.com/canyuchen/ClinicalBench', ['classification'], 'Clinical prediction and patient-outcome classification from electronic health records.'],
    [66, 'IOR-Bench', 2025, '1,476', 'https://huggingface.co/datasets/FreedomIntelligence/IOR-Bench', ['single-choice', 'agent'], 'Outpatient referral through direct department selection and dynamic clarification.'],
    [67, 'PrinciplismQA', 2026, '4,325', 'https://github.com/FreedomIntelligence/PrinciplismQA', ['single-choice', 'open'], 'Biomedical ethics across autonomy, non-maleficence, beneficence, and justice.'],
    [68, 'VivaBench', 2025, '1,952', 'https://huggingface.co/datasets/chychiu/VivaBench', ['agent', 'open'], 'Multi-turn oral medical examinations that progressively reveal clinical evidence before diagnosis.'],
    [69, 'MedQA-USMLE', 2021, '1,273', 'https://huggingface.co/datasets/GBaker/MedQA-USMLE-4-options', ['single-choice'], 'Four-option US medical licensing questions covering foundational knowledge and case reasoning.'],
    [70, 'MedQA-MCMLE', 2021, '3,426', 'https://huggingface.co/datasets/shuyuej/MedQA-MCMLE-Benchmark', ['single-choice', 'multilingual'], 'Chinese Mainland Medical Licensing Examination questions across basic and clinical medicine.'],
    [71, 'GlobalDentBench (OA)', 2026, '4,055', 'https://huggingface.co/datasets/FreedomIntelligence/GlobalDentBench-OA', ['open', 'multilingual'], 'Multilingual open-ended dental knowledge and reasoning across diagnosis and treatment planning.']
].map(([index, name, year, samples, url, tags, description]) => ({ index, name, year, samples, url, tags, description }));

const multimodalBenchmarks = [
    [1, 'VQA-RAD', 2018, '451', 'https://huggingface.co/datasets/flaviagiammarino/vqa-rad', ['classification', 'open'], 'Clinician-authored radiology questions over X-ray, CT, MRI, and ultrasound images, with 2,244 usable QA pairs in the full dataset.'],
    [2, 'SLAKE', 2021, '2,094', 'https://huggingface.co/datasets/BoKelvin/SLAKE', ['multilingual'], 'Bilingual English-Chinese medical VQA with semantic labels and a knowledge base across modalities and anatomical regions.'],
    [3, 'PathVQA', 2020, '6,719', 'https://huggingface.co/datasets/flaviagiammarino/path-vqa', ['classification', 'open'], 'Pathology-image questions covering structures, findings, and diagnoses, with 32,632 usable QA pairs in the full dataset.'],
    [4, 'PMC-VQA', 2024, '2,000', 'https://huggingface.co/datasets/RadGenome/PMC-VQA', [], 'Medical VQA from PubMed Central figures across radiology, pathology, microscopy, and other image types; about 227,000 full-dataset QA pairs.'],
    [5, 'OmniMedVQA', 2024, '88,996', 'https://huggingface.co/datasets/foreverbeliever/OmniMedVQA', [], 'Broad visual recognition and reasoning across 73 sources, 12 imaging modalities, and more than 20 anatomical regions.'],
    [6, 'MedXpertQA (Multimodal)', 2025, '≈2,000', 'https://huggingface.co/datasets/TsinghuaC3I/MedXpertQA', [], 'Expert-level questions combining images, clinical histories, findings, and structured information for advanced diagnostic reasoning.'],
    [7, 'MIMIC-CXR', 2019, '5,159', 'https://physionet.org/content/mimic-cxr/2.1.0/', ['classification', 'generation'], 'De-identified chest radiographs paired with reports; the complete database contains 377,110 images from 227,835 studies.'],
    [8, 'WorldMedQA-V', 2025, '568', 'https://huggingface.co/datasets/WorldMedQA/V', ['single-choice', 'multilingual'], 'Image-paired medical examination questions from Brazil, Israel, Japan, and Spain in original languages and validated English.'],
    [9, 'IU-Xray', 2016, '590', 'https://openi.nlm.nih.gov/faq?download=true', ['generation'], 'Frontal and lateral chest radiographs paired with diagnostic reports; the full collection has 7,470 images and 3,955 reports.'],
    [10, 'SurgeryVideoQA', 2025, '2,654', 'https://huggingface.co/datasets/connectthapa84/SurgeryVideoQA', ['open'], 'Open-ended temporal and procedural reasoning over operative and biomedical educational videos.'],
    [11, 'MedFrameQA', 2025, '2,851', 'https://huggingface.co/datasets/SuhaoYu1020/MedFrameQA', [], 'Clinical reasoning across sequences of two to five related images, spanning nine body systems and 43 organs.'],
    [12, 'BiMed-MBench', 2025, '386', 'https://github.com/mbzuai-oryx/BiMediX2/tree/main/BiMed-MBench', ['generation', 'multilingual'], 'Expert-verified Arabic-English image descriptions and conversational queries across five medical image categories.'],
    [13, 'DrVD-Bench', 2025, '7,789', 'https://huggingface.co/datasets/jerry1565/DrVD-Bench', ['generation'], 'Clinically grounded visual reasoning through evidence comprehension, reasoning-trajectory assessment, and report generation.'],
    [14, 'KorMedMCQA-V', 2026, '1,534', 'https://huggingface.co/datasets/seongsubae/KorMedMCQA-V', ['multilingual'], 'Korean licensing questions over X-rays, CT, ECG, ultrasound, and endoscopy, with 2,043 associated images.'],
    [15, 'Kvasir-VQA', 2024, '58,849', 'https://huggingface.co/datasets/SimulaMet-HOST/Kvasir-VQA', ['open', 'classification', 'generation', 'localization'], 'Gastrointestinal endoscopy questions about abnormalities, anatomy, colors, instruments, and object counts.'],
    [16, 'VQA-Med 2019', 2019, '500', 'https://github.com/abachaa/VQA-Med-2019', ['open'], 'Open-ended radiology questions concerning modality, anatomical plane, organ system, and abnormalities.'],
    [17, 'VQA-Med 2020', 2020, '500', 'https://github.com/abachaa/VQA-Med-2020', ['classification', 'open'], 'Radiology questions answered directly from image content through classification-style or generated answers.'],
    [18, 'VQA-Med 2021', 2021, '500', 'https://github.com/abachaa/VQA-Med-2021', ['open'], 'Short generated answers identifying and describing abnormalities in radiology images.'],
    [19, 'ROCO v2', 2024, '9,927', 'https://huggingface.co/datasets/eltorio/ROCOv2-radiology', ['generation'], 'Updated radiology images, captions, and medical concepts across seven modalities; 79,789 images in the full dataset.'],
    [20, 'Medical-CXR-VQA', 2026, '78,124', 'https://huggingface.co/datasets/X-iZhang/Medical-CXR-VQA', ['classification'], 'Chest X-ray questions probing findings, anatomy, acquisition details, and structured disease understanding.'],
    [21, 'Quilt-VQA', 2024, '1,283', 'https://huggingface.co/datasets/wisdomik/Quilt_VQA', [], 'Histopathology questions from educational videos combining image-dependent content and pathology knowledge.'],
    [22, 'PathMMU', 2024, '8,445', 'https://huggingface.co/datasets/jamessyx/PathMMU', ['single-choice'], 'Expert-validated pathology questions with images and explanations from diverse educational and public sources.'],
    [23, 'MMMU (Health & Medicine)', 2024, '1,752', 'https://huggingface.co/datasets/MMMU/MMMU', [], 'College-level medical reasoning over charts, diagrams, tables, clinical images, and heterogeneous visuals.'],
    [24, 'PathText', 2024, '9,009', 'https://github.com/cpystan/Wsi-Caption', ['generation'], 'Whole-slide captioning and report generation from TCGA slides aligned with cleaned pathology-report text.'],
    [25, 'MIMICEchoQA', 2025, '622', 'https://physionet.org/content/mimic-iv-ext-echoqa/1.0.0/', [], 'Echocardiogram-video questions covering measurements, disease classification, severity, and threshold decisions.'],
    [26, 'MTBBench', 2025, '573', 'https://huggingface.co/datasets/EeshaanJain/MTBBench', ['agent'], 'Sequential molecular tumor-board decisions integrating longitudinal records, pathology, radiology, genomics, and tools.'],
    [27, 'MS-CXR', 2022, '1,162', 'https://physionet.org/content/ms-cxr/1.1.0/', ['localization'], 'Radiologist-verified phrase grounding for eight cardiopulmonary findings, including a 176-pair test split.'],
    [28, '3MDBench', 2025, '2,996', 'https://huggingface.co/datasets/univanxx/3mdbench', ['agent', 'open'], 'Multimodal doctor-patient dialogue with patient and assessor agents across 34 common diagnoses.'],
    [29, 'MedBookVQA', 2025, '5,000', 'https://huggingface.co/datasets/slyipae1/MedBookVQA', [], 'Textbook figures and narratives spanning 42 imaging modalities, 31 departments, and diverse clinical tasks.'],
    [30, 'MIMIC-Ext-MIMIC-CXR-VQA', 2024, '13,793', 'https://physionet.org/content/mimic-ext-mimic-cxr-vqa/1.0.0/', [], 'Complex logical, set-based, anatomical, and finding-oriented questions derived from chest X-ray resources.'],
    [31, 'OmniBrainBench', 2026, '9,527', 'https://huggingface.co/datasets/FrankPN/OmniBrainBench', [], 'Brain-imaging workflow evaluation across diagnosis, staging, treatment planning, and preoperative assessment.'],
    [32, 'HLE (Medicine, Multimodal)', 2026, '58', 'https://huggingface.co/datasets/cais/hle', ['single-choice', 'open'], 'Expert-authored frontier medical questions with images using multiple-choice or exact-match answers.'],
    [33, 'AgentClinic (Multimodal)', 2026, '120', 'https://github.com/samuelschmidgall/AgentClinic', ['agent', 'open'], 'Sequential image-centric diagnosis with patient interaction and tool use across radiology, pathology, and dermatology.'],
    [34, 'LiveClin', 2026, '6,605', 'https://huggingface.co/datasets/AQ-MedAI/LiveClin', [], 'Continuously updated case-report questions spanning clinical pathways, images, tables, and laboratory data.'],
    [35, 'MedDocBench', 2025, '500', 'https://huggingface.co/datasets/jdh-algo/MedDocBench', ['open'], 'Understanding of patient-uploaded reports, prescriptions, and summaries through parsing and compositional QA.'],
    [36, 'GMAI-MMBench (Validation)', 2024, '4,550', 'https://huggingface.co/datasets/OpenGVLab/GMAI-MMBench', [], 'General medical AI across 284 datasets, 38 image modalities, 18 tasks, and 18 departments.']
].map(([index, name, year, samples, url, tags, description]) => ({ index, name, year, samples, url, tags, description }));

const grid = document.querySelector('#benchmark-grid');
const count = document.querySelector('#result-count');
const empty = document.querySelector('#catalog-empty');
const search = document.querySelector('#benchmark-search');
const sort = document.querySelector('#benchmark-sort');
const checks = [...document.querySelectorAll('[data-filter]')];
const modalityButtons = [...document.querySelectorAll('.modality-option')];
const filterToggle = document.querySelector('.filter-toggle');
const filterPanel = document.querySelector('#filter-panel');
const clearButton = document.querySelector('.filter-clear');
let modality = 'text';

const sampleNumber = value => Number(value.replace(/,/g, '').match(/\d+/)?.[0] || 0);
const taskLabels = { 'single-choice': 'Single-choice', 'multiple-choice': 'Multiple-choice', open: 'Open-ended', classification: 'Classification', generation: 'Generation', localization: 'Localization', agent: 'Interactive' };

function selectedFilters(type) {
    return checks.filter(input => input.dataset.filter === type && input.checked).map(input => input.value);
}

function render() {
    const query = search.value.trim().toLowerCase();
    const tasks = selectedFilters('task');

    let items = modality === 'text' ? [...textBenchmarks] : [...multimodalBenchmarks];
    items = items.filter(item => {
        const matchesSearch = !query || `${item.name} ${item.description}`.toLowerCase().includes(query);
        const matchesTask = !tasks.length || tasks.some(tag => item.tags.includes(tag));
        return matchesSearch && matchesTask;
    });

    const sortValue = sort.value;
    if (sortValue === 'name') items.sort((a, b) => a.name.localeCompare(b.name));
    if (sortValue === 'samples-desc') items.sort((a, b) => sampleNumber(b.samples) - sampleNumber(a.samples));
    if (sortValue === 'year-desc') items.sort((a, b) => b.year - a.year || a.index - b.index);

    count.textContent = items.length;
    grid.innerHTML = items.map(item => {
        const source = item.url.includes('huggingface.co') ? 'Hugging Face' : item.url.includes('github.com') ? 'GitHub' : item.url.includes('physionet.org') ? 'PhysioNet' : item.url.includes('openi.nlm.nih.gov') ? 'Official' : 'Dataset';
        const taskTags = item.tags.filter(tag => taskLabels[tag]).map(tag => `<span>${taskLabels[tag]}</span>`).join('');
        return `<article class="catalog-card">
            <div class="catalog-card-top"><span class="catalog-index">${String(item.index).padStart(2, '0')}</span><div class="catalog-tags">${taskTags}</div></div>
            <h2>${item.name}</h2>
            <p>${item.description}</p>
            <div class="catalog-card-meta"><div><span>Samples</span><strong>${item.samples}</strong></div><a href="${item.url}" target="_blank" rel="noopener noreferrer">${source}<span aria-hidden="true">↗</span></a></div>
        </article>`;
    }).join('');
    empty.hidden = items.length > 0;
}

modalityButtons.forEach(button => button.addEventListener('click', () => {
    modality = button.dataset.modality;
    modalityButtons.forEach(option => option.classList.toggle('is-active', option === button));
    document.querySelector('.catalog-toolbar div span').textContent = modality === 'text' ? ' text benchmarks' : ' multimodal benchmarks';
    render();
}));

[search, sort, ...checks].forEach(control => control.addEventListener(control === search ? 'input' : 'change', render));
clearButton.addEventListener('click', () => { search.value = ''; checks.forEach(input => { input.checked = false; }); render(); });
filterToggle.addEventListener('click', () => {
    const open = filterPanel.classList.toggle('is-open');
    filterToggle.setAttribute('aria-expanded', String(open));
    filterToggle.querySelector('span').textContent = open ? '−' : '+';
});

render();
