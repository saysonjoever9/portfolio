/* Content only. Edit here; components in script.js render it. */
window.DATA = {
  expertise: [
    [
      "Software engineering",
      "Full-stack web and mobile apps in Python, JavaScript, TypeScript, C, C++, C#, Java, PHP and Dart. React, Vue, Angular, Tailwind, Laravel, Node.js, Express, Flask, React Native, Flutter. MySQL and PostgreSQL.",
    ],
    [
      "AI and machine learning",
      "Computer vision and image classification with CNNs. TensorFlow, Keras, OpenCV. Transfer learning, with experiments in YOLO and vision transformers.",
    ],
    [
      "Computer engineering",
      "Arduino, ESP32, ESP32-CAM and Raspberry Pi. Sensor and actuator integration, and the communication layer between hardware and software.",
    ],
    [
      "Systems and infrastructure",
      "Linux, Docker, Kubernetes, Nginx, Google Cloud. Network troubleshooting, computer maintenance, technical support.",
    ],
    [
      "Testing and quality",
      "Manual and alpha testing; Playwright, Cypress, Selenium, Postman, JMeter, Lighthouse CI. Reviews against WCAG 2.1 AA, OWASP Top 10 basics and Core Web Vitals.",
    ],
  ],
  hardware: [
    ["Arduino UNO R4 WiFi", "Renesas RA4M1 and ESP32"],
    ["ESP32-CAM", "OV2640, Wi-Fi and Bluetooth"],
    ["Raspberry Pi 4 Model B", "4 GB RAM, BCM2711"],
    ["ESP32 WROOM DevKit", "Dual-core, Wi-Fi and Bluetooth"],
    ["Arduino Nano", "ATmega328P"],
    ["Arduino Uno", "ATmega328P"],
  ],
  cases: [
    {
      cat: "web",
      kind: "Educational web guide for students",
      title: "Fieldwork: explore the five computing disciplines",
      url: "https://fieldwork-lemon.vercel.app/",
      stack: [
        "Computer Science",
        "Computer Engineering",
        "Information Technology",
        "Information Systems",
        "Software Engineering",
      ],
      problem:
        "Students choosing a computing program often cannot tell the five disciplines apart or see what each one does in practice.",
      solution:
        "A guide that explains each discipline through real-world applications, challenges and learning resources. It states plainly that course lists are representative, programs and job titles vary by school and country, and challenges are proposed solutions, not deployed systems.",
    },
    {
      cat: "ai",
      kind: "AI, IoT and hardware. Thesis, published.",
      title: "AgriGuard: pest and disease monitoring for banana Lakatan",
      stack: [
        "Python",
        "TensorFlow",
        "Keras",
        "OpenCV",
        "Arduino",
        "Raspberry Pi",
      ],
      problem:
        "Manual inspection is slow and depends on individual expertise, so it does not scale across a plantation.",
      solution:
        "A working prototype that classifies pests and diseases from camera images with a CNN, then triggers an automated spraying mechanism with no manual step.",
      role: [
        "Trained and evaluated the CNN classifier; experimented with ViT and YOLO approaches.",
        "Integrated sensors and actuators on Arduino and Raspberry Pi.",
        "Built the hardware-to-software communication layer and spraying control.",
        "Developed the monitoring dashboard and database integration.",
      ],
      flow: [
        "Camera and sensors",
        "CNN model",
        "Decision layer",
        "Actuators",
        "Dashboard",
      ],
    },
    {
      cat: "ai",
      kind: "Computer vision",
      title: "PlantDoc: one model for many crops",
      stack: ["Python", "TensorFlow", "OpenCV", "Flask"],
      problem:
        "Most plant-disease models cover a single crop, which does not help farmers who grow several.",
      solution:
        "A transfer-learning CNN that detects 33 disease types across multiple plants. A user uploads a leaf image and receives a diagnosis with confidence scores.",
      role: [
        "Built the OpenCV pipeline that normalizes real-world leaf images.",
        "Applied transfer learning to a pre-trained CNN backbone.",
        "Wrote the Flask inference server and upload interface, and evaluated failure modes.",
      ],
    },
    {
      cat: "web",
      kind: "Full-stack. Real business client.",
      title: "Stock management and sales system for an electronics shop",
      stack: ["Laravel", "PHP", "MySQL"],
      problem:
        "A local electronics and sensors shop tracked inventory by hand, causing stockouts, mismatched sales records and no separation of roles.",
      solution:
        "An inventory and point-of-sale system with real-time stock updates, low-stock alerts, sales reports, receipts, and separate admin and cashier access.",
      role: [
        "Designed the relational schema for products, categories, sales and users.",
        "Built the Laravel backend with role-based access control.",
        "Implemented stock deduction, low-stock alerts, reporting and receipts.",
      ],
    },
  ],
  qa: [
    [
      "SwineTrack 2.0",
      "Modular architecture, MFA and RBAC, load testing",
      "https://swinetrack-2-0.vercel.app/",
    ],
    [
      "SmartDocs, school records",
      "No present-record report; images not consistently stored",
      "https://ai-powered-documment-diditization.onrender.com/registrar/login",
    ],
    [
      "QuizArena",
      "Caps Lock indicator, focus states, unlabeled password toggle",
      "https://quizarena.site/",
    ],
    [
      "SERBISYOLINK",
      "Placeholder FAQ text; what “Verified” actually means",
      "https://webis-nine.vercel.app/",
    ],
    [
      "PawsLink",
      "Unverifiable vet-clearance claim; adoption flow unreachable",
      "https://apathy12.github.io/partial-PawsLink/",
    ],
    [
      "Prominente IMIIT",
      "Quotation, inventory deduction, cross-browser",
      "https://prominente-system.onrender.com/app.html",
    ],
    [
      "Classroom system for C++",
      "Student data privacy, tablet readability",
      "https://cmscodelab3d.vercel.app/",
    ],
    [
      "John Gil’s Secret Place",
      "Booking flow, metadata, SEO fundamentals",
      "https://johngils-secretplace.com/",
    ],
    [
      "Frontaccease",
      "Contrast, screen reader, keyboard navigation",
      "https://www.frontaccease.com/",
    ],
    [
      "LC Rokawit",
      "Load speed, navigation across viewports",
      "https://lcrokawit.com/",
    ],
    ["InsightAttend", "HR-approved password recovery, leave deactivation", ""],
    [
      "Micro-expression detection system",
      "CNN + LSTM + Random Forest, Data Privacy Act compliance",
      "",
    ],
    ["GymMaster", "Payment security, booking calendar, workout logging", ""],
  ],
  experience: [
    [
      "Current",
      "Medical records system management",
      "Mindanao Medical Center, Inc., General Santos City. Full-time.",
      "Maintaining the hospital’s records management system: encoding and validating patient information, supporting data privacy and access control, and troubleshooting for users.",
    ],
    [
      "2023 to present",
      "Freelance software engineer",
      "Remote and General Santos City",
      "End-to-end projects in full-stack and mobile (Laravel, React, Flutter), computer vision (Python, TensorFlow, OpenCV) and IoT systems linking applications to Arduino, ESP32 and Raspberry Pi.",
    ],
    [
      "June to July 2025",
      "On-the-job training",
      "Mommy Gina Tuna Resources Inc., General Santos City",
      "Helped build and test internal web applications, configured an IoT room-temperature monitoring system for storage areas, and handled network troubleshooting and IT support.",
    ],
  ],
  /* level: "International and national" | "Regional". type: what the certificate says. img: file in /images, shown cropped to the paper. */
  featuredCert: {
    img: "image/8.jpg",
    level: "International and national",
    type: "Certificate of Participation",
    title: "3rd International Convention and 11th National Convention of ICpEP",
    date: "14 to 16 September 2023 (certificate dated 15 September)",
    venue: "The Farm @ Carpenter Hill, Koronadal City, South Cotabato",
    theme:
      "Engineering Digital Transformation for Smart and Sustainable Communities",
    issuer: "Institute of Computer Engineers of the Philippines (ICpEP)",
    signed:
      "Engr. Percila M. Panagdato, PCpE (Overall Chairman, ICpEP IntNatCon 2023; President, ICpEP-R12); Dr. Roben A. Juanatas, PCpE (National President, ICpEP)",
  },
  certs: [
    {
      year: 2026,
      img: "image/6.jpg",
      level: "Regional",
      type: "Certificate of Appreciation",
      title: "10th ICpEP.SE Regional Convention",
      date: "13 February 2026",
      venue: "KCC Convention Hall, General Santos City",
      theme:
        "One-ICpEP: Nation Building thru Engineering: Inspiring Change, Excellence, and Partnership",
      issuer: "ICpEP Student Edition, Region XII",
      signed:
        "Engr. Mark Bryan Tenebroso (ICpEP RXII President); Raven April Shayne F. Visitas (ICpEP.SE RXII President)",
    },
    {
      year: 2026,
      img: "image/7.jpg",
      level: "Regional",
      type: "Certificate of Appreciation",
      title: "Tech Talk I",
      event: "10th ICpEP.SE Regional Convention",
      date: "13 February 2026",
      venue: "KCC Convention Hall, General Santos City",
      issuer: "ICpEP Student Edition, Region XII",
      signed: "Engr. Mark Bryan Tenebroso; Raven April Shayne F. Visitas",
    },
    {
      year: 2026,
      img: "image/10.jpg",
      level: "Regional",
      type: "Certificate of Appreciation",
      title: "Tech Talk II",
      event: "10th ICpEP.SE Regional Convention",
      date: "13 February 2026",
      venue: "KCC Convention Hall, General Santos City",
      issuer: "ICpEP Student Edition, Region XII",
      signed: "Engr. Mark Bryan Tenebroso; Raven April Shayne F. Visitas",
    },
    {
      year: 2025,
      img: "image/9.jpg",
      level: "Regional",
      type: "Certificate of Participation",
      title: "9th ICpEP.SE Regional Convention",
      date: "7 February 2025",
      venue: "KCC Convention Hall, General Santos City",
      theme:
        "AI and Global Sustainability: Innovating for a Better Tomorrow in Region 12",
      issuer: "ICpEP.SE Region XII",
      signed:
        "Reygie Lloyd D. Lopez (ICpEP.SE RXII President); Engr. Percila M. Panagdato, PCpE (ICpEP RXII President)",
    },
    {
      year: 2025,
      img: "image/3.jpg",
      level: "Regional",
      type: "Certificate of Appreciation",
      title: "Ethical AI for Sustainable Solution",
      event: "9th ICpEP.SE Regional Convention",
      date: "7 February 2025",
      venue: "KCC Convention Hall, General Santos City",
      issuer: "ICpEP Region XII",
      signed: "Engr. Percila M. Panagdato, PCpE (ICpEP RXII President)",
    },
    {
      year: 2025,
      img: "image/4.jpg",
      level: "Regional",
      type: "Certificate of Appreciation",
      title: "Innovate Technology and Technopreneurship",
      event: "9th ICpEP.SE Regional Convention",
      date: "7 February 2025",
      venue: "KCC Convention Hall, General Santos City",
      issuer: "ICpEP Region XII",
      signed:
        "Mary Rose Ofianga, MM (DICT Representative); Engr. Percila M. Panagdato, PCpE",
    },
    {
      year: 2024,
      img: "image/5.jpg",
      level: "Regional",
      type: "Certificate of Participation",
      title: "Artificial Intelligence",
      event: "8th ICpEP.SE Regional Convention",
      date: "16 February 2024",
      venue: "Notre Dame of Marbel University, Koronadal City",
      issuer: "ICpEP Region XII",
      signed:
        "Dr. Raymond G. Mamaril (Resource Speaker); Engr. Percila M. Panagdato, PCpE",
    },
    {
      year: 2024,
      img: "image/1.jpg",
      level: "Regional",
      type: "Certificate of Participation",
      title: "8th ICpEP.SE Regional Convention",
      date: "16 February 2024",
      venue: "Notre Dame of Marbel University, Koronadal City",
      theme:
        "Emerging Digital Transformation for Smart and Sustainable Communities in Region 12",
      issuer: "ICpEP Region XII",
      signed:
        "Ferdinand H. Lopez II (ICpEP.SE RXII President); Engr. Percila M. Panagdato, PCpE",
    },
    {
      year: 2024,
      img: "image/2.jpg",
      level: "Regional",
      type: "Certificate of Participation",
      title: "Latest Emerging Technologies",
      event: "8th ICpEP.SE Regional Convention",
      date: "15 February 2024",
      venue: "Notre Dame of Marbel University, Koronadal City",
      issuer: "ICpEP Region XII",
      signed:
        "Engr. Hannah Grace M. Parcon (DICT Representative); Engr. Percila M. Panagdato, PCpE",
    },
  ],
  process: [
    [
      "Understand",
      "Analyze requirements, find the real problem, define the objective.",
    ],
    ["Architect", "Design the system, workflows and technical approach."],
    ["Develop", "Build functional, maintainable applications."],
    ["Integrate", "Connect APIs, databases, hardware and AI models."],
    ["Validate", "Test, debug, optimize and check quality."],
    ["Deliver", "Deploy, document and maintain the solution."],
  ],
};
