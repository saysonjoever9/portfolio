/* Content only. Edit here; components in script.js render it. */
window.DATA = {
  contact: {
    email: "saysonjoever9@gmail.com",
    endpoint: "",
    response: "within two business days",
    budgets: [
      "Not sure yet",
      "Under PHP 25,000",
      "PHP 25,000 to 100,000",
      "PHP 100,000 to 300,000",
      "Above PHP 300,000",
    ],
    timelines: [
      "Not sure yet",
      "Within 1 month",
      "1 to 3 months",
      "3 to 6 months",
      "Ongoing support",
    ],
  },
  services: [
    {
      name: "Custom Software Development",
      solves:
        "Off-the-shelf software forces your team to bend its workflow around the tool, or leaves gaps no product covers.",
      who: "Small businesses, clinics, schools and startups with a process no existing product fits.",
      delivers:
        "A written scope, working software built to it, source code, deployment and handover documentation.",
      benefit:
        "Software that matches how you work, which you own and can extend.",
    },
    {
      name: "Full-Stack Web Application Development",
      solves:
        "Paper, chat and spreadsheet workflows that cause errors, duplicated records and delays.",
      who: "Shops, organizations and startups that need a web system with logins, data and reports.",
      delivers:
        "Responsive front end, backend and API, database, role-based access and deployment, in Laravel, React, Node.js, Flask or the stack that fits.",
      benefit:
        "One system your staff can use from any device, with records that stay consistent.",
    },
    {
      name: "Mobile Application Development",
      solves:
        "Customers or staff need your service on a phone, and a desktop website is not enough.",
      who: "Businesses, schools and research teams that need an Android and iOS app.",
      delivers:
        "A cross-platform app in Flutter or React Native, connected to a backend, with a test build and release support.",
      benefit:
        "One codebase for both platforms, so less to build and less to maintain.",
    },
    {
      name: "AI and Machine Learning Solutions",
      solves:
        "Visual or repetitive judgment work that is slow, inconsistent or does not scale with people alone.",
      who: "Agriculture, education and research teams with image or sensor data and a decision to support.",
      delivers:
        "Dataset review, a trained and evaluated model (CNN, transfer learning), an interface or API to use it, and a plain-language report of accuracy and limits.",
      benefit:
        "Faster, more consistent decisions, with honest numbers on where the model can fail.",
    },
    {
      name: "Business Process Automation",
      solves:
        "Repetitive tasks such as retyping data, compiling reports and sending notices by hand.",
      who: "Offices, shops and school or clinic administrators with routine paperwork.",
      delivers:
        "A process review, scripts or workflow tools, automated reports and notifications, links between your existing tools, and documentation.",
      benefit: "Hours of routine work removed and fewer manual errors.",
    },
    {
      name: "System Development and Integration",
      solves:
        "Separate systems that do not talk to each other, so data is entered twice or goes missing.",
      who: "Organizations running several tools, or a legacy system, that need to work together.",
      delivers:
        "API and data-sync design, integration code, data migration, testing against real records, and documentation.",
      benefit: "A single source of truth and less duplicated work.",
    },
    {
      name: "Database Design and Management",
      solves:
        "Data scattered across files, duplicated, slow to query or poorly protected.",
      who: "Anyone outgrowing spreadsheets, or inheriting a database nobody fully understands.",
      delivers:
        "A relational schema in MySQL or PostgreSQL, migration from spreadsheets, tuned queries, a backup plan and access control.",
      benefit: "Records that are reliable, searchable and protected.",
    },
    {
      name: "Hardware–Software and IoT Integration",
      solves:
        "Equipment, sensors or cameras that produce data nobody collects or acts on.",
      who: "Farms, storage facilities, labs and makers who want monitoring or automated control.",
      delivers:
        "Sensor and actuator wiring and firmware on Arduino, ESP32, ESP32-CAM or Raspberry Pi, a communication layer to your software, plus a dashboard and alerts.",
      benefit:
        "Monitoring and automatic action without someone checking by hand.",
    },
    {
      name: "Technical Support and System Maintenance",
      solves: "Software that breaks, ages or loses its developer after launch.",
      who: "Teams running a system with no in-house developer.",
      delivers:
        "Bug fixes, updates, backups, performance and security checks, user support and written maintenance notes.",
      benefit: "A system that keeps working, with one person who knows it.",
    },
  ],
  engage: [
    [
      "Small-scale projects",
      "A landing site, a single feature, a script, a bug fix or a prototype. A short scope that is quick to approve.",
      "Good for: a first project together, or a clearly bounded task.",
    ],
    [
      "Custom software projects",
      "A full system built from requirements: data model, backend, interface, deployment and handover.",
      "Good for: businesses replacing manual or spreadsheet workflows.",
    ],
    [
      "Business automation",
      "Removing repetitive work such as reports, notices, data entry and syncing between tools.",
      "Good for: offices and shops where routine tasks take staff time.",
    ],
    [
      "AI and machine learning implementation",
      "Image classification or prediction models, trained and evaluated on your data, with an interface to use them.",
      "Good for: teams with image or sensor data and a clear decision to support.",
    ],
    [
      "Long-term development and maintenance",
      "Ongoing improvements, fixes, updates and support after launch, on a regular or as-needed basis.",
      "Good for: systems that need a developer who already knows them.",
    ],
  ],
  estimate: [
    [
      "Send the inquiry",
      "Describe the problem, who will use the system and your timeline in the form below.",
    ],
    [
      "Clarify",
      "I reply with questions and, if useful, a short call or chat to confirm what you need.",
    ],
    [
      "Receive the estimate",
      "A written scope, timeline and cost, based on what the work actually involves.",
    ],
    [
      "Start building",
      "Once the scope is agreed, work moves in stages you can review.",
    ],
  ],
  expertise: [
    [
      "Software engineering",
      "Full-stack web and mobile apps in Python, JavaScript, TypeScript, C, C++, C#, Java, PHP and Dart. React, Vue, Angular, Tailwind, Laravel, Node.js, Express, Flask, React Native, Flutter. Google Search Console, MySQL and PostgreSQL. ",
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
      cat: "ai",
      kind: "AI-assisted research workspace",
      title: "ResearchMate AI",
      summary:
        "A browser-based workspace for topic discovery, literature search, and citation export.",
      svc: "AI and Machine Learning Solutions",
      url: "https://researchmate-ai-delta.vercel.app/",
      image: "assets/images/work/researchmate.webp",
      imageAlt:
        "ResearchMate AI topic discovery screen with discipline filters and generated research topics.",
      stack: [
        "React",
        "Vite",
        "Tailwind CSS",
        "OpenAlex + Crossref",
        "LocalStorage",
      ],
      problem:
        "Students and early-career researchers bounce between separate tools to choose a topic, find related studies, track research gaps, and format citations. The process is slow and easy to lose track of.",
      solution:
        "A browser-based research workspace covering topic discovery, live literature search through OpenAlex and Crossref, gap finding, RRL and RRS matrices, question and methodology builders, APA 7 citation export, project notes, and an optional AI assistant.",
      role: [
        "Built the React and Tailwind interface, onboarding flow, and browser-based workspace.",
        "Integrated live OpenAlex literature search and Crossref DOI lookup.",
        "Implemented topic discovery, gap finder, RRL/RRS matrices, question and methodology tools.",
        "Added APA 7 citation export, local project storage, and an optional Gemini or Claude assistant with a rule-based fallback.",
      ],
      flow: [
        "Topic discovery",
        "Literature search",
        "Gaps & matrices",
        "Citations & notes",
      ],
    },
    {
      cat: "web",
      kind: "Educational web guide for students",
      title: "Fieldwork: explore the five computing disciplines",
      summary:
        "A plain-language guide that makes the five computing disciplines concrete for incoming students.",
      svc: "Full-Stack Web Application Development",
      url: "https://fieldwork-lemon.vercel.app/",
      image: "assets/images/work/fieldwork.webp",
      imageAlt:
        "Fieldwork homepage asking how computing solves real problems, with a hospital scenario and five discipline tabs.",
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
      flow: [
        "Choose a discipline",
        "Hospital scenario",
        "Compare roles",
        "Find resources",
      ],
    },
    {
      cat: "web",
      kind: "Multi-channel customer inbox. Prototype.",
      title: "Omni-Inbox: one shared inbox for five customer channels",
      summary:
        "A customer communication prototype that puts email, chat and website messages in one queue with a clear owner.",
      svc: "Custom Software Development",
      url: "https://omni-inbox-ten.vercel.app/",
      image: "assets/images/work/omni-inbox.webp",
      imageAlt:
        "Omni-Inbox overview dashboard showing conversation volume, channel mix, branch performance, agent workload and recent activity.",
      stack: ["React", "Tailwind CSS", "localStorage", "Vercel"],
      problem:
        "Customer enquiries arrive on email, Messenger, Instagram, WhatsApp and the website. Staff switch between tabs, two people answer the same customer while other messages stay unassigned, and owners have no single view of workload or response time across branches.",
      solution:
        "A centralized inbox prototype: one queue across five channels, agent assignment and takeover with confirmation, internal notes and conversation history, an unassigned queue, channel settings, and Overview, Analytics and Reports screens for branch performance, agent workload and service quality.",
      outcome:
        "Prototype scope: channels are simulated, data stays in browser localStorage, and production authentication, role-based access, backend sync and real messaging APIs were deliberately left out.",
      role: [
        "Scoped a five-hour prototype, prioritizing the inbox, assignment, ownership controls and unassigned queue, and documenting what was left out.",
        "Built the responsive React interface: workspace setup, sample data, channel filters, conversation view, internal notes and mobile back navigation.",
        "Implemented agent assignment, reply restrictions for conversations owned by someone else, and takeover confirmation.",
        "Added channel settings persisted in localStorage, plus Overview, Analytics and Reports screens driven by demonstration data.",
      ],
      flow: [
        "Workspace setup",
        "Unified inbox",
        "Assign or take over",
        "Branch & agent visibility",
      ],
    },
    {
      cat: "ai",
      kind: "AI, IoT and hardware. Thesis, published.",
      title: "AgriGuard: pest and disease monitoring for banana Lakatan",
      summary:
        "A CNN-based monitor that classifies crop disease and triggers automated spraying.",
      svc: "Hardware–Software and IoT Integration",
      outcome:
        "Published in the American Journal of Agricultural Science, Engineering, and Technology, Vol. 10, No. 2 (2026).",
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
        "Camera & sensors",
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
      summary:
        "A transfer-learning model that diagnoses 33 plant diseases across multiple crops.",
      svc: "AI and Machine Learning Solutions",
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
      flow: [
        "Leaf image upload",
        "OpenCV pipeline",
        "Transfer-learned CNN",
        "Diagnosis + confidence",
      ],
    },
    {
      cat: "web",
      kind: "Full-stack. Real business client.",
      title: "Stock management and sales system for an electronics shop",
      summary:
        "Inventory and point-of-sale software for a local electronics and sensors shop.",
      svc: "Full-Stack Web Application Development",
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
      flow: [
        "Products & stock",
        "Point-of-sale entry",
        "Stock deducted",
        "Alerts & reports",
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
    [
      "Logic Lab, learning workspace",
      "Complex UI/UX: multi-step workspace flows, navigation clarity, form validation, responsive layout",
      "https://thesis-frontend-1mxy.onrender.com/",
    ],
    [
      "Vitol, deepfake video detection",
      "Complex UI/UX: video upload flow, loading and error states, readability of forensic signals and heatmap",
      "https://vi-tol.vercel.app/",
    ],
    [
      "EPROP VIEW, environmental property risk dashboard",
      "Login flow and access to the risk assessment dashboard",
      "https://eprop-view.vercel.app/",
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
      "assets/images/logos/logo-mmc.png",
    ],
    [
      "2023 to present",
      "Freelance software engineer",
      "Remote and General Santos City",
      "End-to-end projects in full-stack and mobile (Laravel, React, Flutter), computer vision (Python, TensorFlow, OpenCV) and IoT systems linking applications to Arduino, ESP32 and Raspberry Pi.",
      "assets/images/logos/logo-joever.svg",
    ],
    [
      "2025 to present",
      "Freelance data analyst",
      "Dun & Bradstreet (dnb.com), remote",
      "Freelance data analysis: cleaning and validating business data, finding patterns and anomalies, and turning the results into clear reports and summaries the team can act on.",
      "assets/images/logos/logo-dnb.png",
    ],
    [
      "June to July 2025",
      "On-the-job training",
      "Mommy Gina Tuna Resources Inc., General Santos City",
      "Helped build and test internal web applications, configured an IoT room-temperature monitoring system for storage areas, and handled network troubleshooting and IT support.",
      "assets/images/logos/logo-mgtr.png",
    ],
  ],
  awardCert: {
    year: 2026,
    img: "assets/images/certificates/thumb/11.webp",
    full: "assets/images/certificates/full/11.webp",
    level: "Regional",
    type: "Certificate of First Place",
    title: "Sumobot competition",
    event: "10th ICpEP.SE Regional Convention",
    date: "13 February 2026",
    venue: "KCC Convention Hall, General Santos City",
    theme:
      "One-ICpEP: Nation Building thru Engineering: Inspiring Change, Excellence, and Partnership",
    issuer:
      "Institute of Computer Engineers of the Philippines, Student Edition, Region XII",
    signed:
      "Engr. Mark Bryan Tenebroso (ICpEP RXII President); Raven April Shayne F. Visitas (ICpEP.SE RXII President)",
  },
  featuredCert: {
    year: 2026,
    w: 1800,
    h: 1276,
    img: "assets/images/certificates/thumb/12.webp",
    full: "assets/images/certificates/full/12.webp",
    level: "International",
    type: "Certificate of Publication",
    title:
      "Pest and Disease Monitoring System for Banana Lakatan Farming Using CNN Algorithm",
    event:
      "American Journal of Agricultural Science, Engineering, and Technology (AJASET)",
    date: "13 June 2026",
    published: "Volume 10, Issue 2 (2026)",
    manuscript: "AJASET-7712",
    authors:
      "Joever L. Sayson, Zyryx H. Lusañes, Yzyl S. Domingo, Hardy M. Bankas, Lloyd O. Arenas",
    issn: "2158-8104 (Online), 2164-0920 (Print)",
    issuer: "e-palli (journals.e-palli.com), Managing Editor, AJASET",
    signed: "",
  },
  certs: [
    {
      year: 2026,
      img: "assets/images/certificates/thumb/6.webp",
      full: "assets/images/certificates/full/6.webp",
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
      img: "assets/images/certificates/thumb/7.webp",
      full: "assets/images/certificates/full/7.webp",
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
      img: "assets/images/certificates/thumb/10.webp",
      full: "assets/images/certificates/full/10.webp",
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
      img: "assets/images/certificates/thumb/9.webp",
      full: "assets/images/certificates/full/9.webp",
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
      img: "assets/images/certificates/thumb/3.webp",
      full: "assets/images/certificates/full/3.webp",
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
      img: "assets/images/certificates/thumb/4.webp",
      full: "assets/images/certificates/full/4.webp",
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
      img: "assets/images/certificates/thumb/5.webp",
      full: "assets/images/certificates/full/5.webp",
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
      img: "assets/images/certificates/thumb/1.webp",
      full: "assets/images/certificates/full/1.webp",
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
      img: "assets/images/certificates/thumb/2.webp",
      full: "assets/images/certificates/full/2.webp",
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
    {
      year: 2023,
      img: "assets/images/certificates/thumb/8.webp",
      full: "assets/images/certificates/full/8.webp",
      level: "International and national",
      type: "Certificate of Participation",
      title:
        "3rd International Convention and 11th National Convention of ICpEP",
      date: "14 to 16 September 2023 (certificate dated 15 September)",
      venue: "The Farm @ Carpenter Hill, Koronadal City, South Cotabato",
      theme:
        "Engineering Digital Transformation for Smart and Sustainable Communities",
      issuer: "Institute of Computer Engineers of the Philippines (ICpEP)",
      signed:
        "Engr. Percila M. Panagdato, PCpE (Overall Chairman, ICpEP IntNatCon 2023; President, ICpEP-R12); Dr. Roben A. Juanatas, PCpE (National President, ICpEP)",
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
