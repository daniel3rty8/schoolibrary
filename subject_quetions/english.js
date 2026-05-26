const englishQuizzes = {
  grade9: [
    {
      question: "What is a noun?",
      options: [
        "An action word",
        "A naming word",
        "A describing word",
        "A linking word"
      ],
      answer: 1,
      explanation: "A noun is a naming word that identifies a person, place, thing, or idea (e.g., 'teacher', 'school', 'book', 'love'). Option A (Action word) describes a verb. Option C (Describing word) describes an adjective. Option D (Linking word) describes conjunctions or linking verbs."
    },
    {
      question: "Choose the correct sentence:",
      options: [
        "She go to school",
        "She goes to school",
        "She going to school",
        "She gone to school"
      ],
      answer: 1,
      explanation: "'She goes to school' is correct because third-person singular subjects (she/he/it) require the verb to add '-s' or '-es'. Option A uses the base form 'go' without '-s'. Option C uses the present participle without auxiliary verb. Option D uses past participle without auxiliary verb."
    },
    {
      question: "What is the plural of 'child'?",
      options: ["Childs", "Children", "Childes", "Childrens"],
      answer: 1,
      explanation: "'Children' is the correct plural form of 'child' - an irregular noun that changes completely. Option A ('Childs') incorrectly adds regular '-s'. Option C ('Childes') is not a valid plural form. Option D ('Childrens') is incorrect because 'children' is already plural."
    },
    {
      question: "Which is a verb?",
      options: ["Run", "Book", "Happy", "Blue"],
      answer: 0,
      explanation: "'Run' is a verb because it describes an action. Option B ('Book') is typically a noun (though can be a verb meaning to reserve). Option C ('Happy') is an adjective describing emotion. Option D ('Blue') is an adjective describing color."
    }
  ],

  grade10: [
    {
      question: "What is an adjective?",
      options: [
        "Action word",
        "Naming word",
        "Describing word",
        "Joining word"
      ],
      answer: 2,
      explanation: "An adjective is a describing word that modifies a noun or pronoun (e.g., 'beautiful', 'tall', 'red'). Option A (Action word) describes a verb. Option B (Naming word) describes a noun. Option D (Joining word) describes conjunctions."
    },
    {
      question: "Choose the correct past tense of 'go':",
      options: ["Goed", "Gone", "Went", "Going"],
      answer: 2,
      explanation: "'Went' is the correct past tense of 'go' - an irregular verb that doesn't follow the '-ed' rule. Option A ('Goed') incorrectly applies the regular past tense rule. Option B ('Gone') is the past participle (used with 'have/has'). Option D ('Going') is the present participle."
    },
    {
      question: "Which sentence is correct?",
      options: [
        "He don't like food",
        "He doesn't likes food",
        "He doesn't like food",
        "He not like food"
      ],
      answer: 2,
      explanation: "'He doesn't like food' is correct - 'doesn't' (does not) is used with third-person singular, and the main verb returns to base form 'like'. Option A uses 'don't' which is for plural subjects. Option B adds '-s' to both auxiliary and main verb. Option D is missing the auxiliary verb 'does'."
    },
    {
      question: "What is a synonym of 'happy'?",
      options: ["Sad", "Angry", "Joyful", "Tired"],
      answer: 2,
      explanation: "'Joyful' is a synonym of 'happy' because they share a similar meaning (feeling pleasure or contentment). Option A ('Sad') is an antonym (opposite meaning). Option B ('Angry') is a different emotion. Option D ('Tired') is unrelated to happiness."
    }
  ],

  grade11: [
    {
      question: "What is a metaphor?",
      options: [
        "A comparison using 'like' or 'as'",
        "A direct comparison",
        "An exaggeration",
        "A question"
      ],
      answer: 1,
      explanation: "A metaphor is a figure of speech that makes a direct comparison by stating one thing is another (e.g., 'Time is a thief'). Option A describes a simile, not a metaphor. Option C describes hyperbole. Option D describes a rhetorical question."
    },
    {
      question: "Which is a complex sentence?",
      options: [
        "I went home",
        "I went home and slept",
        "Although I was tired, I went home",
        "Go home"
      ],
      answer: 2,
      explanation: "'Although I was tired, I went home' is a complex sentence containing one independent clause ('I went home') and one dependent clause ('Although I was tired'). Option A is a simple sentence. Option B is a compound sentence (two independent clauses). Option D is an imperative sentence."
    },
    {
      question: "What is the antonym of 'increase'?",
      options: ["Grow", "Rise", "Decrease", "Add"],
      answer: 2,
      explanation: "'Decrease' is the antonym of 'increase' because it means to become smaller or less (opposite meaning). Option A ('Grow') and B ('Rise') are synonyms of 'increase'. Option D ('Add') means to combine, similar to increasing."
    },
    {
      question: "Identify the adverb:",
      options: ["Quick", "Quickly", "Quickness", "Quicken"],
      answer: 1,
      explanation: "'Quickly' is an adverb because it describes how an action is performed (modifying verbs, adjectives, or other adverbs). Option A ('Quick') is an adjective. Option C ('Quickness') is a noun. Option D ('Quicken') is a verb."
    }
  ],

  grade12: [
    {
      question: "What is a thesis statement?",
      options: [
        "A question",
        "Main idea of an essay",
        "Conclusion",
        "Example"
      ],
      answer: 1,
      explanation: "A thesis statement is the main idea or central argument of an essay, usually presented in the introduction. Option A is incorrect - a thesis answers a question but isn't one. Option C is incorrect - conclusion restates the thesis. Option D is incorrect - examples support the thesis."
    },
    {
      question: "What is irony?",
      options: [
        "Exact meaning",
        "Opposite of what is expected",
        "Comparison",
        "Repetition"
      ],
      answer: 1,
      explanation: "Irony is a contrast between expectation and reality, often expressing the opposite of what's literally said. Option A describes literal language. Option C describes metaphor or simile. Option D describes repetition for emphasis."
    },
    {
      question: "Which is formal writing?",
      options: [
        "Hey bro, what's up?",
        "Gonna go now",
        "I would like to inform you",
        "LOL that was funny"
      ],
      answer: 2,
      explanation: "'I would like to inform you' is formal writing using proper grammar, complete words, and polite phrasing. Option A uses informal greeting ('bro') and slang. Option B uses contraction ('gonna' for 'going to'). Option D uses internet slang ('LOL') and informal tone."
    },
    {
      question: "What is a passive sentence?",
      options: [
        "Subject does the action",
        "Subject receives the action",
        "No subject",
        "Only verb"
      ],
      answer: 1,
      explanation: "In a passive sentence, the subject receives the action (e.g., 'The ball was caught by John'). Option A describes active voice (subject performs action). Option C is incorrect - passive sentences have subjects. Option D is incorrect - passive sentences need more than just verbs."
    }
  ]
};

window.englishQuizzes = englishQuizzes;