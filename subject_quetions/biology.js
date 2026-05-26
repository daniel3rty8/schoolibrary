const bioQuizzes = {
  grade9: [
    {
      question: "What is the basic unit of life?",
      options: ["Tissue", "Cell", "Organ", "System"],
      answer: 1,
      explanation: "The cell is the basic structural and functional unit of all living organisms. Option A (Tissue) is made of multiple cells working together. Option C (Organ) is made of multiple tissues. Option D (System) is made of multiple organs working together."
    },
    {
      question: "Which part of the plant makes food?",
      options: ["Root", "Stem", "Leaf", "Flower"],
      answer: 2,
      explanation: "Leaves contain chlorophyll and perform photosynthesis to produce food for the plant. Option A (Root) absorbs water and minerals from soil. Option B (Stem) supports the plant and transports nutrients. Option D (Flower) is involved in reproduction, not food production."
    },
    {
      question: "What gas do plants release during photosynthesis?",
      options: ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
      answer: 1,
      explanation: "Plants release oxygen (O2) as a byproduct of photosynthesis when they convert CO2 and water into glucose. Option A (Carbon dioxide) is absorbed, not released. Option C (Nitrogen) is absorbed from soil. Option D (Hydrogen) is not released during photosynthesis."
    },
    {
      question: "Which organ helps in breathing?",
      options: ["Heart", "Lungs", "Kidney", "Liver"],
      answer: 1,
      explanation: "The lungs are the primary organs of the respiratory system, responsible for gas exchange (oxygen in, CO2 out). Option A (Heart) pumps blood through the circulatory system. Option C (Kidney) filters waste from blood. Option D (Liver) processes nutrients and detoxifies chemicals."
    }
  ],

  grade10: [
    {
      question: "What is the function of red blood cells?",
      options: [
        "Fight infection",
        "Carry oxygen",
        "Clot blood",
        "Digest food"
      ],
      answer: 1,
      explanation: "Red blood cells contain hemoglobin, which binds to oxygen and transports it from lungs to body tissues. Option A (Fight infection) is the function of white blood cells. Option C (Clot blood) is the function of platelets. Option D (Digest food) occurs in the digestive system, not in blood cells."
    },
    {
      question: "What process do plants use to make food?",
      options: ["Respiration", "Photosynthesis", "Digestion", "Transpiration"],
      answer: 1,
      explanation: "Photosynthesis is the process where plants use sunlight, CO2, and water to produce glucose (food). Option A (Respiration) releases energy from food. Option C (Digestion) breaks down food, but plants don't digest like animals. Option D (Transpiration) is water loss from leaves."
    },
    {
      question: "Which system controls the body?",
      options: [
        "Digestive system",
        "Nervous system",
        "Respiratory system",
        "Circulatory system"
      ],
      answer: 1,
      explanation: "The nervous system (brain, spinal cord, nerves) controls and coordinates body functions through electrical signals. Option A (Digestive) processes food. Option C (Respiratory) handles breathing. Option D (Circulatory) transports blood and nutrients."
    },
    {
      question: "Which organ filters blood?",
      options: ["Heart", "Liver", "Kidney", "Lungs"],
      answer: 2,
      explanation: "Kidneys filter waste products, excess water, and toxins from blood to produce urine. Option A (Heart) pumps blood, doesn't filter it. Option B (Liver) processes toxins but doesn't primarily filter blood like kidneys. Option D (Lungs) exchange gases, not filter blood."
    }
  ],

  grade11: [
    {
      question: "What is the function of mitochondria?",
      options: [
        "Protein synthesis",
        "Energy production",
        "Cell division",
        "Storage"
      ],
      answer: 1,
      explanation: "Mitochondria are the 'powerhouses of the cell' that produce ATP (energy) through cellular respiration. Option A (Protein synthesis) occurs in ribosomes. Option C (Cell division) involves the nucleus and centrioles. Option D (Storage) occurs in vacuoles."
    },
    {
      question: "Which molecule carries genetic information?",
      options: ["RNA", "DNA", "Protein", "Lipid"],
      answer: 1,
      explanation: "DNA (deoxyribonucleic acid) carries the genetic instructions for development, functioning, and reproduction of all organisms. Option A (RNA) helps in protein synthesis but is the primary genetic carrier only in some viruses. Option C (Protein) is made from DNA instructions. Option D (Lipid) stores energy and forms membranes."
    },
    {
      question: "What is mitosis?",
      options: [
        "Cell division",
        "Food production",
        "Gas exchange",
        "Energy release"
      ],
      answer: 0,
      explanation: "Mitosis is cell division that produces two identical daughter cells for growth and repair. Option B (Food production) is photosynthesis. Option C (Gas exchange) occurs in lungs. Option D (Energy release) is cellular respiration."
    },
    {
      question: "Which blood cells fight infections?",
      options: [
        "Red blood cells",
        "White blood cells",
        "Platelets",
        "Plasma"
      ],
      answer: 1,
      explanation: "White blood cells (leukocytes) are part of the immune system and defend against infections and foreign invaders. Option A (Red blood cells) carry oxygen. Option C (Platelets) help blood clot. Option D (Plasma) is the liquid portion of blood containing proteins and nutrients."
    }
  ],

  grade12: [
    {
      question: "What is natural selection?",
      options: [
        "Random mutation",
        "Survival of the fittest",
        "Cell division",
        "Energy production"
      ],
      answer: 1,
      explanation: "Natural selection is the process where organisms better adapted to their environment survive and reproduce more successfully (survival of the fittest). Option A (Random mutation) provides variation but isn't selection itself. Option C (Cell division) is unrelated. Option D (Energy production) is cellular respiration."
    },
    {
      question: "Which process produces gametes?",
      options: ["Mitosis", "Meiosis", "Photosynthesis", "Respiration"],
      answer: 1,
      explanation: "Meiosis produces gametes (sperm and egg cells) with half the chromosome number for sexual reproduction. Option A (Mitosis) produces identical body cells. Option C (Photosynthesis) produces food in plants. Option D (Respiration) releases energy."
    },
    {
      question: "What is an enzyme?",
      options: [
        "A hormone",
        "A catalyst",
        "A cell",
        "A tissue"
      ],
      answer: 1,
      explanation: "An enzyme is a biological catalyst that speeds up chemical reactions in living organisms without being consumed. Option A (Hormone) is a chemical messenger, not a catalyst. Option C (A cell) is the basic unit of life. Option D (A tissue) is a group of similar cells."
    },
    {
      question: "What is homeostasis?",
      options: [
        "Cell division",
        "Maintaining internal balance",
        "Energy production",
        "Growth"
      ],
      answer: 1,
      explanation: "Homeostasis is the maintenance of a stable internal environment despite external changes (e.g., body temperature, pH). Option A (Cell division) is mitosis/meiosis. Option C (Energy production) is cellular respiration. Option D (Growth) is increase in size or cell number."
    }
  ]
};

window.bioQuizzes = bioQuizzes;