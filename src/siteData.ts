// All website copy that repeats: hospital details, departments, doctors, questions.
export const siteData = {
  name: 'Islamabad Medical Center',
  phones: ['051-2740001', '0347-7791999'],
  address: '4 & 5 Adnan Plaza, Main Sawan Road, G-10 Markaz, Islamabad',
  map: 'https://www.google.com/maps/search/?api=1&query=Islamabad+Medical+Center+Adnan+Plaza+Main+Sawan+Road+G-10+Markaz+Islamabad',

  departments: [
    { id: 'gynaecology', name: 'Gynaecology and Pregnancy Care', short: 'Gynaecology', icon: 'woman', color: 'teal', lead: true,
      title: 'Gynaecologist in Islamabad', line: 'Pregnancy check-ups and women’s health',
      long: 'Regular check-ups during pregnancy and confidential care for women at every stage of life.',
      intro: 'Our gynaecologists provide confidential care for women, from routine consultations to regular check-ups during pregnancy. Ultrasound and laboratory tests are available in the same building.',
      who: 'a gynaecologist', reasons: ['Pregnancy check-ups', 'Irregular, heavy or painful periods', 'Polycystic ovary syndrome (PCOS)', 'Menopause symptoms', 'Other gynaecological concerns'] },
    { id: 'paediatrics', name: 'Paediatrics and Child Health', short: 'Paediatrics', icon: 'baby', color: 'peach', lead: true,
      title: 'Child Specialist in Islamabad', line: 'Medical care for infants, children and teenagers',
      long: 'Medical care for infants, children and teenagers, with clear guidance for parents.',
      intro: 'Our paediatricians, also known as child specialists, provide medical care for infants, children and teenagers. They explain each child’s condition and treatment clearly to parents.',
      who: 'a paediatrician', reasons: ['Fever, cough and chest infections', 'Vomiting, diarrhoea and stomach pain', 'Feeding difficulties', 'Concerns about growth or development'] },
    { id: 'general-medicine', name: 'General Medicine', short: 'General Medicine', icon: 'stethoscope', color: 'navy', lead: true,
      title: 'General Physician in Islamabad', line: 'Fever, infections, blood pressure and diabetes',
      long: 'Consultations for fever, infections, blood pressure, diabetes and general health concerns.',
      intro: 'Our general physicians diagnose and treat common illnesses and manage long-term conditions. They also arrange tests and refer patients to a specialist when required.',
      who: 'a general physician', reasons: ['Fever, cough, flu and infections', 'High blood pressure', 'Diabetes', 'Tiredness, weakness or unexplained weight changes', 'General health concerns and check-ups'] },
    { id: 'gastroenterology', name: 'Gastroenterology', short: 'Gastroenterology', icon: 'stomach', color: 'sky', lead: true,
      title: 'Gastroenterologist in Islamabad', line: 'Stomach, bowel and liver conditions',
      long: 'Diagnosis and treatment of acidity, stomach pain, bowel problems and liver conditions.',
      intro: 'Our gastroenterologists diagnose and treat conditions of the stomach, bowel and liver.',
      who: 'a gastroenterologist', reasons: ['Acidity and heartburn', 'Ongoing stomach pain or bloating', 'Constipation or diarrhoea that does not settle', 'Liver conditions, including hepatitis', 'Difficulty swallowing or unexplained weight loss'],
      urgent: 'Vomiting blood or passing black stools requires immediate emergency care.' },
    { id: 'dermatology', name: 'Dermatology and Skin Care', short: 'Dermatology', icon: 'sparkles', color: 'peach',
      title: 'Skin Specialist in Islamabad', line: 'Skin, hair and nail conditions',
      intro: 'Our dermatology team diagnoses and treats conditions of the skin, hair and nails in adults and children.',
      who: 'a skin specialist', reasons: ['Acne', 'Eczema, rashes and itching', 'Fungal infections', 'Hair loss and scalp conditions', 'Nail conditions'] },
    { id: 'rheumatology', name: 'Rheumatology and Joint Care', short: 'Rheumatology', icon: 'bone', color: 'sky',
      title: 'Rheumatologist in Islamabad', line: 'Arthritis and joint conditions',
      intro: 'Rheumatology is the treatment of arthritis and related conditions of the joints and muscles. Early treatment can help to protect the joints from lasting damage.',
      who: 'a rheumatologist', reasons: ['Swollen, painful, red or hot joints', 'Morning stiffness that lasts more than an hour', 'Rheumatoid arthritis', 'Gout'] },
    { id: 'neurosurgery', name: 'Neurosurgery: Brain and Spine Care', short: 'Neurosurgery', icon: 'brain', color: 'navy',
      title: 'Neurosurgeon in Islamabad', line: 'Brain, spine and nerve conditions',
      intro: 'Our neurosurgeon assesses conditions of the brain, spine and nerves, and advises each patient on whether surgical or non-surgical treatment is suitable.',
      who: 'a neurosurgeon', reasons: ['Slipped disc', 'Back or neck pain that spreads to an arm or leg', 'Numbness or weakness caused by a compressed nerve', 'A brain or spine condition referred by another doctor'],
      urgent: 'Sudden weakness or numbness on one side of the body requires immediate emergency care.' },
    { id: 'urology', name: 'Urology', short: 'Urology', icon: 'droplets', color: 'teal',
      title: 'Urologist in Islamabad', line: 'Kidney, bladder and prostate conditions',
      intro: 'Our consultant urologist diagnoses and treats conditions of the kidneys, bladder and prostate.',
      who: 'a urologist', reasons: ['Kidney stones', 'Repeated urinary infections', 'Blood in the urine', 'Difficulty passing urine', 'Prostate conditions'] },
    { id: 'physiotherapy', name: 'Physiotherapy and Rehabilitation', short: 'Physiotherapy', icon: 'person-standing', color: 'peach',
      title: 'Physiotherapist in Islamabad', line: 'Pain relief, movement and recovery',
      intro: 'Our physiotherapists assess each patient’s movement and prepare an exercise plan that can be continued at home.',
      who: 'a physiotherapist', reasons: ['Back and neck pain', 'Joint stiffness', 'Sports injuries', 'Recovery after a fracture or operation'] },
    { id: 'nutrition', name: 'Nutrition and Diet', short: 'Nutrition and Diet', icon: 'salad', color: 'teal',
      title: 'Dietitian in Islamabad', line: 'Meal planning for health conditions',
      intro: 'Our clinical dietitian prepares practical meal plans based on each patient’s health, daily routine and food preferences.',
      who: 'a dietitian', reasons: ['Diabetes', 'High blood pressure', 'Weight management', 'Children’s nutrition'] },
    { id: 'clinical-psychology', name: 'Clinical Psychology', short: 'Clinical Psychology', icon: 'message-circle-heart', color: 'sky',
      title: 'Clinical Psychologist in Islamabad', line: 'Support for emotional and mental health',
      intro: 'Our clinical psychologist provides confidential sessions for people experiencing emotional or mental health difficulties, with practical methods for managing them.',
      who: 'a clinical psychologist', reasons: ['Anxiety and stress', 'Low mood or depression', 'Sleep difficulties', 'Difficulties in relationships or daily life'] }
  ],

  // Add photo: 'file.jpg' to a doctor to replace the drawn avatar.
  doctors: [
    { name: 'Dr Humaira Shoukat', role: 'Gynaecologist', dept: ['gynaecology'] },
    { name: 'Dr Fizza', role: 'Consultant Gynaecologist', dept: ['gynaecology'] },
    { name: 'Dr Syeda Shaheera Shah', role: 'Paediatrician', dept: ['paediatrics'] },
    { name: 'Dr Ainur', role: 'Paediatrician', dept: ['paediatrics'] },
    { name: 'Dr Sayed Tariq Jan', role: 'General Physician', dept: ['general-medicine'] },
    { name: 'Dr Saira Shafqat', role: 'Consultant Medical Specialist and Rheumatologist', dept: ['general-medicine', 'rheumatology'] },
    { name: 'Dr Irfan Ali', role: 'Medical Specialist', dept: ['general-medicine'] },
    { name: 'Dr Inam Ullah', role: 'Medical Specialist and Registrar Rheumatology', dept: ['general-medicine', 'rheumatology'] },
    { name: 'Dr Adil Raja', role: 'Gastroenterologist', dept: ['gastroenterology'] },
    { name: 'Dr Anum Tanvir', role: 'Consultant Gastroenterologist', dept: ['gastroenterology'] },
    { name: 'Dr Nadia Khan', role: 'Dermatologist', dept: ['dermatology'] },
    { name: 'Dr Zarmina Zafar', role: 'Registrar Dermatology', dept: ['dermatology'] },
    { name: 'Dr Tauseef Ullah', role: 'Neurosurgeon, minimally invasive brain and spine surgery', dept: ['neurosurgery'] },
    { name: 'Dr Farooq Hashim', role: 'Consultant Urologist', dept: ['urology'] },
    { name: 'Dr Syed Issa Shah', role: 'Physiotherapist', dept: ['physiotherapy'] },
    { name: 'Dr Syeda Nemra Shah', role: 'Physiotherapist', dept: ['physiotherapy'] },
    { name: 'Mehwish Khan', role: 'Clinical Dietitian', dept: ['nutrition'] },
    { name: 'Zara Asghar', role: 'Clinical Psychologist', dept: ['clinical-psychology'] }
  ],

  finder: [
    { who: 'My child', items: [['Fever or cough', 'paediatrics'], ['Stomach upset', 'paediatrics'], ['Feeding or growth', 'paediatrics'], ['Skin rash', 'dermatology'], ['Healthy eating', 'nutrition']] },
    { who: 'Women’s health', items: [['Pregnancy check-up', 'gynaecology'], ['Period problems', 'gynaecology'], ['PCOS', 'gynaecology'], ['Menopause', 'gynaecology']] },
    { who: 'An adult', items: [['Fever or infection', 'general-medicine'], ['Blood pressure', 'general-medicine'], ['Diabetes', 'general-medicine'], ['Acidity or stomach pain', 'gastroenterology'], ['Swollen joints', 'rheumatology'], ['Back or neck pain', 'physiotherapy'], ['Slipped disc', 'neurosurgery'], ['Kidney stones', 'urology'], ['Skin or hair', 'dermatology'], ['Weight or diet', 'nutrition'], ['Stress or poor sleep', 'clinical-psychology']] }
  ],

  why: [
    ['wallet', 'Affordable fees', 'Our consultation fees are set with families in mind. Ask reception for the fee when you call, so you know the cost before you visit.'],
    ['house', 'Close to home', 'We are in G-10 Markaz, within easy reach of the surrounding sectors, with parking available.'],
    ['calendar-days', 'Open every day', 'Our clinics are open seven days a week, and emergency care is available 24 hours a day.'],
    ['hand-heart', 'One visit', 'Your consultation, tests and medicines are all in the same building.']
  ],

  steps: [
    ['phone', 'Call us', 'Reception helps you choose a doctor and confirms your appointment.'],
    ['stethoscope', 'See your doctor', 'Your doctor listens, examines you and explains the next steps.'],
    ['microscope', 'Complete your tests', 'If tests are needed, many can be done in the same building.'],
    ['pill', 'Collect your medicines', 'Our pharmacy provides your prescription before you leave.']
  ],

  onSite: [
    ['microscope', 'Laboratory', 'Our laboratory tests blood and other samples. Some tests require fasting, so please ask for instructions before your visit.'],
    ['pill', 'Pharmacy', 'The pharmacy is beside the main entrance. Our pharmacy staff can explain how and when to take your medicines.']
  ],

  signs: ['Chest pain', 'Difficulty breathing', 'Sudden weakness or numbness on one side of the body, or sudden difficulty speaking', 'Heavy bleeding', 'Serious injury or burns', 'Fits, fainting or confusion', 'Vomiting blood or passing black stools'],
  childSigns: ['Fast or difficult breathing, or the chest pulling in with each breath', 'Blue or grey lips', 'Unusual drowsiness or difficulty waking', 'Any fever in a baby under 3 months', 'High fever with fits'],

  faqs: [
    ['How do I book an appointment?', 'Please call 051-2740001 or 0347-7791999. Reception will confirm the date and time of your appointment.'],
    ['On which days are the clinics open?', 'Our clinics are open every day of the week. Each doctor has separate timings, so please call to confirm before you visit.'],
    ['How much is the consultation fee?', 'Fees vary by doctor. Reception can tell you the fee when you call to book.'],
    ['Do I need an appointment for emergency care?', 'No. The emergency department is open 24 hours a day and you may come directly.'],
    ['Which doctor should I consult?', 'If you are unsure, describe your symptoms when you call. Reception will direct you to a suitable department, or you may begin with a general physician.'],
    ['Can tests be completed on the same day?', 'Many tests can be completed during your visit. Some require preparation, so please ask when you book.']
  ]
};
