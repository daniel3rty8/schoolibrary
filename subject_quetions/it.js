const itQuizzes = {
  grade9: [
    {
      question: "What does CPU stand for?",
      options: [
        "Central Processing Unit",
        "Computer Personal Unit",
        "Central Program Unit",
        "Control Processing Unit"
      ],
      answer: 0,
      explanation: "CPU stands for Central Processing Unit, which is the brain of the computer that executes instructions. Option B (Computer Personal Unit) is incorrect because CPU has nothing to do with 'personal'. Option C (Central Program Unit) is close but incorrect - it's Processing, not Program. Option D (Control Processing Unit) is incorrect because it's Central, not Control."
    },
    {
      question: "Which device is used to input data?",
      options: [
        "Monitor",
        "Keyboard",
        "Printer",
        "Speaker"
      ],
      answer: 1,
      explanation: "A keyboard is an input device used to type data into the computer. Option A (Monitor) is an output device that displays information. Option C (Printer) is an output device that prints physical copies. Option D (Speaker) is an output device that produces sound."
    },
    {
      question: "What does RAM stand for?",
      options: [
        "Random Access Memory",
        "Read Access Memory",
        "Run Access Memory",
        "Remote Access Memory"
      ],
      answer: 0,
      explanation: "RAM stands for Random Access Memory, which temporarily stores data that the CPU needs quickly. Option B (Read Access Memory) is incorrect - it's Random, not Read. Option C (Run Access Memory) is incorrect - it's Random, not Run. Option D (Remote Access Memory) is incorrect - RAM is local, not remote."
    },
    {
      question: "Which device is used to display output?",
      options: [
        "Keyboard",
        "Mouse",
        "Monitor",
        "Scanner"
      ],
      answer: 2,
      explanation: "A monitor is an output device that displays visual information. Option A (Keyboard) is an input device for typing. Option B (Mouse) is an input device for pointing and clicking. Option D (Scanner) is an input device for digitizing physical documents."
    },
  ],

  grade10: [
    {
      question: "What is software?",
      options: [
        "Physical parts of a computer",
        "Programs and applications",
        "Electric wires",
        "Hardware tools"
      ],
      answer: 1,
      explanation: "Software refers to the programs, applications, and data that tell the computer what to do. Option A (Physical parts) describes hardware, not software. Option C (Electric wires) are physical components (hardware). Option D (Hardware tools) are also physical components, not software."
    },
    {
      question: "Which is an operating system?",
      options: [
        "Windows",
        "Chrome",
        "Google",
        "Intel"
      ],
      answer: 0,
      explanation: "Windows is an operating system developed by Microsoft that manages computer hardware and software. Option B (Chrome) is a web browser, not an OS. Option C (Google) is a search engine and company, not an OS (though they have Chrome OS). Option D (Intel) is a hardware manufacturer, not an OS."
    },
    {
      question: "What is a file extension for Microsoft Word documents?",
      options: [
        ".jpg",
        ".mp3",
        ".docx",
        ".exe"
      ],
      answer: 2,
      explanation: ".docx is the standard file extension for Microsoft Word documents since Word 2007. Option A (.jpg) is for image files. Option B (.mp3) is for audio files. Option D (.exe) is for executable program files."
    },
    {
      question: "Which key is used to delete text to the left of the cursor?",
      options: [
        "Enter",
        "Shift",
        "Backspace",
        "Tab"
      ],
      answer: 2,
      explanation: "The Backspace key deletes text to the left of the cursor (behind the cursor). Option A (Enter) creates a new line. Option B (Shift) is a modifier key for capital letters and shortcuts. Option D (Tab) creates indentation or moves between fields."
    },
  ],

  grade11: [
    {
      question: "What does HTML stand for?",
      options: [
        "Hyper Text Markup Language",
        "High Tech Machine Language",
        "Hyper Tool Multi Language",
        "Home Tool Markup Language"
      ],
      answer: 0,
      explanation: "HTML stands for Hyper Text Markup Language, the standard language for creating web pages. Option B (High Tech Machine Language) is incorrect - HTML is not a machine language. Option C (Hyper Tool Multi Language) is incorrect - it's Markup, not Multi. Option D (Home Tool Markup Language) is incorrect - it's Hyper Text, not Home Tool."
    },
    {
      question: "Which is used for styling web pages?",
      options: [
        "HTML",
        "Python",
        "CSS",
        "C++"
      ],
      answer: 2,
      explanation: "CSS (Cascading Style Sheets) is used for styling and layout of web pages. Option A (HTML) is for structure, not styling. Option B (Python) is a programming language for backend development. Option D (C++) is a general-purpose programming language, not for web styling."
    },
    {
      question: "Which tag is used to create a hyperlink in HTML?",
      options: [
        "<link>",
        "<a>",
        "<href>",
        "<url>"
      ],
      answer: 1,
      explanation: "The <a> (anchor) tag is used to create hyperlinks in HTML. Option A (<link>) is used to link external resources like CSS files. Option C (<href>) is an attribute, not an HTML tag. Option D (<url>) is not a valid HTML tag - URLs go inside href attributes."
    },
    {
      question: "Which property is used in CSS to change text color?",
      options: [
        "font-size",
        "background",
        "color",
        "text-style"
      ],
      answer: 2,
      explanation: "The 'color' property in CSS changes the text color. Option A (font-size) changes the size of text. Option B (background) changes the background color, not text color. Option D (text-style) is not a standard CSS property (text-decoration or font-style are used instead)."
    },
  ],

  grade12: [
    {
      question: "What does JS stand for?",
      options: [
        "JavaStyle",
        "JavaScript",
        "JustScript",
        "JointScript"
      ],
      answer: 1,
      explanation: "JS stands for JavaScript, a programming language used to make web pages interactive. Option A (JavaStyle) is not a real thing - JavaScript is different from Java. Option C (JustScript) is incorrect. Option D (JointScript) is incorrect."
    },
    {
      question: "Which is a database management system?",
      options: [
        "MySQL",
        "HTML",
        "CSS",
        "Java"
      ],
      answer: 0,
      explanation: "MySQL is a popular relational database management system (RDBMS). Option B (HTML) is for web page structure. Option C (CSS) is for web page styling. Option D (Java) is a general-purpose programming language, not a database system."
    },
    {
      question: "Which keyword is used to declare a constant in JavaScript?",
      options: [
        "var",
        "let",
        "const",
        "define"
      ],
      answer: 2,
      explanation: "The 'const' keyword declares a constant variable that cannot be reassigned. Option A (var) declares a function-scoped variable that can be reassigned. Option B (let) declares a block-scoped variable that can be reassigned. Option D (define) is not a JavaScript keyword for variables (it's used in some other languages and preprocessors)."
    },
    {
      question: "Which SQL command is used to retrieve data?",
      options: [
        "INSERT",
        "UPDATE",
        "SELECT",
        "DELETE"
      ],
      answer: 2,
      explanation: "SELECT is the SQL command used to retrieve (query) data from a database. Option A (INSERT) adds new data to a database. Option B (UPDATE) modifies existing data. Option D (DELETE) removes data from a database."
    },
  ]
};

window.itQuizzes = itQuizzes;