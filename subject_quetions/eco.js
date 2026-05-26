const ecoQuizzes = {
  grade9: [
    {
      question: "What is economics?",
      options: [
        "Study of money",
        "Study of resources and choices",
        "Study of history",
        "Study of science"
      ],
      answer: 1,
      explanation: "Economics is the study of how people and societies allocate limited resources to satisfy unlimited wants and needs, focusing on choices and trade-offs. Option A (Study of money) is too narrow - economics includes money but also production, distribution, and consumption. Option C (Study of history) is a different social science. Option D (Study of science) deals with natural phenomena, not economic behavior."
    },
    {
      question: "What is demand?",
      options: [
        "Desire to buy",
        "Supply of goods",
        "Production",
        "Saving money"
      ],
      answer: 0,
      explanation: "Demand is the willingness and ability of consumers to purchase a good or service at various prices. Option B (Supply of goods) is the producer's side, not consumer demand. Option C (Production) is the process of creating goods. Option D (Saving money) is setting aside income, not the same as demanding products."
    }
  ],

  grade10: [
    {
      question: "What is supply?",
      options: [
        "Amount of goods available",
        "Buying goods",
        "Selling price",
        "Profit"
      ],
      answer: 0,
      explanation: "Supply is the quantity of a good or service that producers are willing and able to sell at various prices. Option B (Buying goods) describes demand, not supply. Option C (Selling price) is related but isn't supply itself. Option D (Profit) is revenue minus costs, not the quantity available."
    },
    {
      question: "What is inflation?",
      options: [
        "Decrease in prices",
        "Increase in prices",
        "Stable prices",
        "No change"
      ],
      answer: 1,
      explanation: "Inflation is a sustained increase in the general price level of goods and services over time, reducing purchasing power. Option A (Decrease in prices) describes deflation, the opposite of inflation. Option C (Stable prices) describes price stability, not inflation. Option D (No change) means no inflation at all."
    }
  ],

  grade11: [
    {
      question: "What is GDP?",
      options: [
        "Total value of goods/services",
        "Population",
        "Tax rate",
        "Exports only"
      ],
      answer: 0,
      explanation: "GDP (Gross Domestic Product) measures the total value of all final goods and services produced within a country's borders in a specific time period. Option B (Population) is demographic, not economic output. Option C (Tax rate) is a fiscal policy tool. Option D (Exports only) ignores domestic consumption, investment, and government spending."
    },
    {
      question: "What is opportunity cost?",
      options: [
        "Free goods",
        "Next best alternative",
        "Profit",
        "Loss"
      ],
      answer: 1,
      explanation: "Opportunity cost is the value of the next best alternative forgone when making a choice - what you give up to get something else. Option A (Free goods) have zero opportunity cost, which is rare. Option C (Profit) is financial gain, not the cost of missing alternatives. Option D (Loss) is negative profit, not the same as opportunity cost."
    }
  ],

  grade12: [
    {
      question: "What is a monopoly?",
      options: [
        "Many sellers",
        "One seller",
        "Two sellers",
        "No sellers"
      ],
      answer: 1,
      explanation: "A monopoly is a market structure with only one seller offering a unique product with no close substitutes, giving the firm significant market power. Option A (Many sellers) describes perfect competition. Option C (Two sellers) describes a duopoly. Option D (No sellers) would mean no market exists."
    },
    {
      question: "What is taxation?",
      options: [
        "Government revenue",
        "Private income",
        "Business profit",
        "Loan"
      ],
      answer: 0,
      explanation: "Taxation is the process by which governments collect revenue from individuals and businesses to fund public goods and services. Option B (Private income) is what individuals earn before taxes. Option C (Business profit) is corporate earnings, not the tax itself. Option D (Loan) is borrowed money that must be repaid, unlike tax revenue."
    }
  ]
};

window.ecoQuizzes = ecoQuizzes;