const physicsQuizzes = {
  grade9: [
    {
      question: "What is the unit of force?",
      options: ["Joule", "Newton", "Watt", "Pascal"],
      answer: 1,
      explanation: "Newton is the SI unit of force (N). Joule is energy, Watt is power, Pascal is pressure."
    },
    {
      question: "What is speed?",
      options: [
        "Distance × time",
        "Distance ÷ time",
        "Time ÷ distance",
        "Mass × velocity"
      ],
      answer: 1,
      explanation: "Speed is distance divided by time. 'Distance × time' and 'Time ÷ distance' are incorrect; 'Mass × velocity' is momentum."
    }
  ],

  grade10: [
    {
      question: "What is the acceleration due to gravity on Earth?",
      options: ["9.8 m/s²", "10 m/s²", "8.9 m/s²", "12 m/s²"],
      answer: 0,
      explanation: "Approximately 9.8 m/s² is the standard value for gravitational acceleration near Earth's surface. The others are approximations or incorrect."
    },
    {
      question: "What type of energy is stored in objects?",
      options: [
        "Kinetic energy",
        "Potential energy",
        "Heat energy",
        "Light energy"
      ],
      answer: 1,
      explanation: "Potential energy is stored energy due to position or configuration (e.g., height). Kinetic is motion energy; heat and light are forms of energy transfer."
    }
  ],

  grade11: [
    {
      question: "What is Ohm’s Law?",
      options: ["V = IR", "P = VI", "F = ma", "E = mc²"],
      answer: 0,
      explanation: "Ohm's Law relates voltage (V), current (I), and resistance (R): V = I × R. P = VI is power, F = ma is Newton's second law, E = mc² is mass–energy equivalence."
    },
    {
      question: "What is the unit of electric current?",
      options: ["Volt", "Ampere", "Ohm", "Watt"],
      answer: 1,
      explanation: "Ampere (A) is the SI unit of electric current. Volt is potential difference, Ohm is resistance, Watt is power."
    }
  ],

  grade12: [
    {
      question: "What is the speed of light?",
      options: [
        "3 × 10^8 m/s",
        "3 × 10^6 m/s",
        "3 × 10^5 m/s",
        "3 × 10^7 m/s"
      ],
      answer: 0,
      explanation: "The speed of light in vacuum is about 3 × 10^8 meters per second. The others are orders of magnitude off."
    },
    {
      question: "What does E = mc² represent?",
      options: [
        "Energy-mass equivalence",
        "Force",
        "Speed",
        "Power"
      ],
      answer: 0,
      explanation: "E = mc² is Einstein's mass–energy equivalence: energy equals mass times the speed of light squared. It's not force, speed, or power."
    }
  ]
};
window.physicsQuizzes = physicsQuizzes;
