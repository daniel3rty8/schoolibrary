const chemQuizzes = {
  grade9: [
    {
      question: "What is the chemical symbol for water?",
      options: ["O2", "H2O", "CO2", "NaCl"],
      answer: 1,
      explanation: "Water's chemical formula is H2O, meaning two hydrogen atoms bonded to one oxygen atom. Option A (O2) is oxygen gas. Option C (CO2) is carbon dioxide. Option D (NaCl) is sodium chloride (table salt)."
    },
    {
      question: "Which state of matter has a fixed shape?",
      options: ["Liquid", "Gas", "Solid", "Plasma"],
      answer: 2,
      explanation: "Solids have a fixed shape and volume because their particles are tightly packed in a rigid structure. Option A (Liquid) takes the shape of its container. Option B (Gas) expands to fill any container. Option D (Plasma) has no fixed shape and is an ionized gas."
    },
    {
      question: "What is air mainly composed of?",
      options: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"],
      answer: 2,
      explanation: "Air is approximately 78% nitrogen, making it the primary component. Option A (Oxygen) is about 21% of air. Option B (Carbon dioxide) is less than 0.05% of air. Option D (Hydrogen) is present in trace amounts only."
    },
    {
      question: "What is the pH of pure water?",
      options: ["5", "7", "9", "14"],
      answer: 1,
      explanation: "Pure water has a neutral pH of 7 because it contains equal concentrations of H+ and OH- ions. Option A (5) is slightly acidic (like coffee). Option C (9) is basic (like baking soda). Option D (14) is extremely basic (like drain cleaner)."
    }
  ],

  grade10: [
    {
      question: "What type of bond involves sharing electrons?",
      options: ["Ionic", "Covalent", "Metallic", "Hydrogen"],
      answer: 1,
      explanation: "Covalent bonds involve atoms sharing electrons to achieve stable electron configurations. Option A (Ionic) involves transferring electrons from one atom to another. Option C (Metallic) involves a 'sea' of delocalized electrons. Option D (Hydrogen) is an intermolecular force, not a true chemical bond."
    },
    {
      question: "What is NaCl?",
      options: ["Water", "Salt", "Acid", "Base"],
      answer: 1,
      explanation: "NaCl is sodium chloride, commonly known as table salt, formed from sodium (Na+) and chloride (Cl-) ions. Option A (Water) is H2O. Option C (Acid) has a pH below 7 (HCl is hydrochloric acid). Option D (Base) has a pH above 7 (NaOH is sodium hydroxide)."
    },
    {
      question: "Which element is a noble gas?",
      options: ["Oxygen", "Nitrogen", "Neon", "Hydrogen"],
      answer: 2,
      explanation: "Neon is a noble gas (Group 18) with a full outer electron shell, making it chemically unreactive. Option A (Oxygen) is a reactive nonmetal. Option B (Nitrogen) is a diatomic nonmetal. Option D (Hydrogen) is the lightest element, not a noble gas."
    },
    {
      question: "What happens in oxidation?",
      options: [
        "Gain of electrons",
        "Loss of electrons",
        "Sharing electrons",
        "No change"
      ],
      answer: 1,
      explanation: "Oxidation is the loss of electrons from an atom or ion during a chemical reaction. Option A (Gain of electrons) describes reduction (the opposite of oxidation). Option C (Sharing electrons) describes covalent bonding. Option D (No change) would mean no reaction occurred."
    }
  ],

  grade11: [
    {
      question: "What is the molar mass of water (H2O)?",
      options: ["16 g/mol", "18 g/mol", "20 g/mol", "22 g/mol"],
      answer: 1,
      explanation: "The molar mass of water is 18 g/mol (H = 1×2 = 2, O = 16, total = 18 g/mol). Option A (16 g/mol) is just oxygen's atomic mass. Option C (20 g/mol) adds too much. Option D (22 g/mol) is incorrect calculation."
    },
    {
      question: "What is Avogadro's number?",
      options: [
        "6.02 × 10^23",
        "3.00 × 10^8",
        "1.60 × 10^-19",
        "9.81"
      ],
      answer: 0,
      explanation: "Avogadro's number (6.02 × 10^23) is the number of particles (atoms, molecules, ions) in one mole of a substance. Option B (3.00 × 10^8 m/s) is the speed of light. Option C (1.60 × 10^-19 C) is the charge of an electron. Option D (9.81 m/s²) is gravitational acceleration."
    },
    {
      question: "Which law states that mass is conserved?",
      options: [
        "Boyle's law",
        "Charles's law",
        "Law of conservation of mass",
        "Ohm's law"
      ],
      answer: 2,
      explanation: "The Law of Conservation of Mass states that mass is neither created nor destroyed in chemical reactions. Option A (Boyle's law) relates pressure and volume of gases. Option B (Charles's law) relates volume and temperature. Option D (Ohm's law) relates voltage, current, and resistance in electricity."
    },
    {
      question: "What is a catalyst?",
      options: [
        "Slows reaction",
        "Stops reaction",
        "Speeds up reaction",
        "Changes product"
      ],
      answer: 2,
      explanation: "A catalyst speeds up chemical reactions by lowering activation energy without being consumed. Option A (Slows reaction) describes an inhibitor. Option B (Stops reaction) describes a poison or deactivator. Option D (Changes product) - catalysts don't change products, just reaction rate."
    }
  ],

  grade12: [
    {
      question: "What is the pH of a strong acid?",
      options: ["0–3", "7", "8–10", "11–14"],
      answer: 0,
      explanation: "Strong acids like HCl have pH values from 0-3, indicating high H+ ion concentration. Option B (7) is neutral (pure water). Option C (8-10) describes weak bases. Option D (11-14) describes strong bases like NaOH."
    },
    {
      question: "Which process involves loss of electrons?",
      options: ["Reduction", "Oxidation", "Neutralization", "Hydrolysis"],
      answer: 1,
      explanation: "Oxidation is the loss of electrons (mnemonic: OIL RIG - Oxidation Is Loss). Option A (Reduction) is gain of electrons. Option C (Neutralization) is acid-base reaction. Option D (Hydrolysis) is reaction with water."
    },
    {
      question: "What is an alkene?",
      options: [
        "Single bond hydrocarbon",
        "Double bond hydrocarbon",
        "Triple bond hydrocarbon",
        "Ionic compound"
      ],
      answer: 1,
      explanation: "Alkenes are hydrocarbons containing at least one carbon-carbon double bond (C=C). Option A describes alkanes. Option C describes alkynes. Option D describes ionic compounds, not hydrocarbons."
    },
    {
      question: "What is electrolysis?",
      options: [
        "Heating a substance",
        "Using electricity to break compounds",
        "Mixing solutions",
        "Cooling reaction"
      ],
      answer: 1,
      explanation: "Electrolysis uses electrical energy to drive non-spontaneous chemical reactions, breaking compounds into their elements. Option A (Heating) is thermal decomposition. Option C (Mixing solutions) is physical combination. Option D (Cooling) slows reactions or causes condensation."
    }
  ]
};

window.chemQuizzes = chemQuizzes;