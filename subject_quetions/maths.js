const mathQuizzes = {
  grade9: [
    {
      question: "What is 2 + 3 × 4?",
      options: ["20", "14", "24", "10"],
      answer: 1,
      explanation: "Following order of operations (PEMDAS/BODMAS), multiplication comes before addition. So first calculate 3 × 4 = 12, then add 2 to get 14. Option A (20) is wrong because it adds first (2+3=5 then ×4=20). Option C (24) is wrong because it multiplies all numbers (2×3×4=24). Option D (10) is wrong because it subtracts instead of multiplies."
    },
    {
      question: "What is the value of x in x + 5 = 12?",
      options: ["5", "6", "7", "8"],
      answer: 2,
      explanation: "To solve for x, subtract 5 from both sides of the equation: x + 5 - 5 = 12 - 5, which gives x = 7. Option A (5) would make the equation 5+5=10 (not 12). Option B (6) gives 6+5=11 (not 12). Option D (8) gives 8+5=13 (not 12)."
    },
    {
      question: "What is the square of 6?",
      options: ["12", "18", "36", "30"],
      answer: 2,
      explanation: "The square of a number means multiplying it by itself: 6 × 6 = 36. Option A (12) is 6×2 (double, not square). Option B (18) is 6×3. Option D (30) is 6×5. None of these represent 6 squared."
    },
    {
      question: "What is 15 ÷ 3?",
      options: ["3", "4", "5", "6"],
      answer: 2,
      explanation: "Division of 15 by 3 means how many groups of 3 fit into 15: 15 ÷ 3 = 5. Option A (3) is 15÷5. Option B (4) is 16÷4. Option D (6) is 18÷3."
    }
  ],

  grade10: [
    {
      question: "What is the value of x in 2x = 10?",
      options: ["2", "3", "5", "10"],
      answer: 2,
      explanation: "To solve 2x = 10, divide both sides by 2: x = 10 ÷ 2 = 5. Option A (2) would give 2×2=4. Option B (3) gives 2×3=6. Option D (10) gives 2×10=20. Only x=5 satisfies the equation."
    },
    {
      question: "What is the area of a rectangle (l=5, w=4)?",
      options: ["9", "20", "25", "40"],
      answer: 1,
      explanation: "Area of a rectangle = length × width = 5 × 4 = 20 square units. Option A (9) is 5+4 (perimeter formula confusion). Option C (25) is 5×5. Option D (40) is (5+4)×2 or 5×8."
    },
    {
      question: "What is √49?",
      options: ["6", "7", "8", "9"],
      answer: 1,
      explanation: "The square root of 49 is the number that when multiplied by itself equals 49: 7 × 7 = 49. Option A (6) gives 36. Option C (8) gives 64. Option D (9) gives 81."
    },
    {
      question: "What is 10²?",
      options: ["20", "50", "100", "200"],
      answer: 2,
      explanation: "10² means 10 × 10 = 100. Option A (20) is 10×2. Option B (50) is 10×5. Option D (200) is 10×20 or (10²)×2."
    }
  ],

  grade11: [
    {
      question: "What is the derivative of x²?",
      options: ["x", "2x", "x²", "2"],
      answer: 1,
      explanation: "Using the power rule: d/dx(xⁿ) = n·xⁿ⁻¹. For x², bring down the exponent 2 and subtract 1: 2x¹ = 2x. Option A (x) would be the derivative of x²/2. Option C (x²) is the original function. Option D (2) would be the derivative of 2x."
    },
    {
      question: "What is the value of sin(90°)?",
      options: ["0", "1", "-1", "Undefined"],
      answer: 1,
      explanation: "On the unit circle, at 90° (π/2 radians), the y-coordinate is 1, so sin(90°) = 1. Option A (0) is sin(0°) or sin(180°). Option C (-1) is sin(270°). Option D (Undefined) is incorrect as sine is defined for all angles."
    },
    {
      question: "What is the slope of y = 3x + 2?",
      options: ["2", "3", "5", "1"],
      answer: 1,
      explanation: "In slope-intercept form y = mx + b, m represents the slope. Here y = 3x + 2, so slope = 3. Option A (2) is the y-intercept. Option C (5) is the sum of slope and intercept. Option D (1) is the coefficient of an incorrectly simplified form."
    },
    {
      question: "What is log₁₀(100)?",
      options: ["1", "2", "10", "100"],
      answer: 1,
      explanation: "log₁₀(100) asks: '10 to what power equals 100?' Since 10² = 100, the answer is 2. Option A (1) gives 10¹=10. Option C (10) gives 10¹⁰=10,000,000,000. Option D (100) is the number itself, not the logarithm."
    }
  ],

  grade12: [
    {
      question: "What is the integral of 2x?",
      options: ["x²", "2x²", "x² + C", "2x + C"],
      answer: 2,
      explanation: "The indefinite integral of 2x is x² + C. Using power rule in reverse: ∫xⁿ dx = xⁿ⁺¹/(n+1) + C, so ∫2x dx = 2·(x²/2) + C = x² + C. Option A (x²) forgets the constant of integration. Option B (2x²) would be the integral of 4x. Option D (2x + C) would be the integral of 2 (not 2x)."
    },
    {
      question: "What is the solution to x² - 4 = 0?",
      options: ["x = 2", "x = -2", "x = ±2", "x = 4"],
      answer: 2,
      explanation: "Solve x² - 4 = 0 by adding 4 to both sides: x² = 4. Then take square root of both sides: x = ±2. Both 2 and -2 satisfy the equation because 2²=4 and (-2)²=4. Option A only gives the positive solution. Option B only gives the negative solution. Option D gives x=4, which would give 16-4=12≠0."
    },
    {
      question: "What is the value of cos(0°)?",
      options: ["0", "1", "-1", "Undefined"],
      answer: 1,
      explanation: "On the unit circle, at 0° (or 0 radians), the point is at (1, 0). The x-coordinate gives the cosine value, so cos(0°) = 1. Option A (0) is cos(90°) or cos(270°). Option C (-1) is cos(180°). Option D (Undefined) is incorrect as cosine is defined for all angles."
    },
    {
      question: "What is the formula for area of a circle?",
      options: ["πr²", "2πr", "πd", "r²"],
      answer: 0,
      explanation: "The area of a circle is π times the radius squared: A = πr². Option B (2πr) is the circumference (distance around the circle). Option C (πd) is also the circumference (since d=2r). Option D (r²) is missing π and would give a much smaller number."
    }
  ]
};

window.mathQuizzes = mathQuizzes;