export interface ProjectInfo {
  title: string;
  description: string;
  tags: string[];
  githubUrl?: string;
  liveUrl?: string;
  highlights: string[];
  architecturalDetails?: string;
  technicalHurdles?: string;
}

export const PORTFOLIO_DATA = {
  name: "Pitamber Kumar Singh",
  preferredName: "Pitamber Singh",
  role: "Data Science & Software Engineering Student",
  status: "Open to engineering roles, data science opportunities & collaborations",
  tagline: "Building intelligent systems through data science, Java/Python backends, and modern software engineering.",
  bio: `B.Tech Data Science student at NIET, Greater Noida (Class of 2027) building full-stack software and data-science projects in Python, Java, TypeScript, and SQL. I learn by shipping small, working projects and measuring what they actually do.`,
  contact: {
    email: "pitambersiingh@gmail.com",
    linkedin: "https://www.linkedin.com/in/singhpitamber/",
    github: "https://github.com/thisispit",
    website: "https://pitamber.site",
    resumeUrl: "/media/resume.pdf",
  },
  education: [
    {
      institution: "Noida Institute of Engineering and Technology (NIET)",
      degree: "B.Tech – Data Science",
      location: "Greater Noida, Uttar Pradesh",
      period: "July 2023 – July 2027",
      score: "CGPA: 8.20 / 10.0"
    },
    {
      institution: "Chauhan Public School",
      degree: "Senior Secondary (12th CBSE)",
      location: "Bhagalpur, Bihar",
      period: "2020 – 2022",
      score: "72%"
    },
    {
      institution: "St. Joseph’s School",
      degree: "Secondary (10th ICSE)",
      location: "Banka, Bihar",
      period: "2020",
      score: "86%"
    }
  ],
  skills: {
    languages: ["Java (Java 21)", "Python", "TypeScript", "JavaScript", "C", "ANSI SQL"],
    backend: ["Spring Boot", "Spring Data JPA", "JDBC", "REST APIs", "Maven", "FastAPI", "Flask"],
    frontend: ["Next.js (App Router)", "React.js", "Tailwind CSS", "HTML5", "CSS3", "Framer Motion"],
    databases: ["PostgreSQL (Supabase)", "SQLite", "MySQL"],
    ai_and_data_science: ["Pandas", "NumPy", "Scikit-Learn", "PyTorch", "OCR (PaddleOCR / Tesseract)", "Ollama (Local LLMs)", "NLP"],
    tools: ["Git", "GitHub", "Linux / Unix", "IntelliJ IDEA", "VS Code"],
    core_concepts: ["Object-Oriented Programming (OOP)", "Data Structures & Algorithms", "DBMS", "Operating Systems"]
  },
  certifications: [
    { name: "NCET+ SDE (Java)", issuer: "NCET+ & MyAnatomy", date: "Jul 2026" },
    { name: "AWS Academy Graduate – Cloud Architecting", issuer: "Amazon Web Services", date: "Apr 2026" },
    { name: "Introduction to Cybersecurity", issuer: "Cisco", date: "Feb 2026" },
    { name: "Network Technician Career Path", issuer: "Cisco", date: "Dec 2025" },
    { name: "Data Analysis with Python", issuer: "Infosys Springboard", date: "2025" },
    { name: "Data Analytics with Python", issuer: "Deloitte", date: "2024" }
  ],
  projects: [
    {
      title: "NewsFlow",
      description: "A personalized RSS news aggregation platform delivering curated news through a fast, distraction-free reading experience.",
      tags: ["Next.js", "TypeScript", "Supabase", "Tailwind CSS"],
      liveUrl: "https://newsflow.space",
      highlights: [
        "Personalized RSS news aggregation with a distraction-free reader",
        "Built with Next.js App Router, TypeScript, Supabase, and Tailwind CSS",
        "Source code is private; the live product is at newsflow.space"
      ],
      architecturalDetails: "Next.js App Router frontend with Supabase for user data and feed content.",
      technicalHurdles: "Normalizing RSS feeds from different publishers and keeping the reader fast and distraction-free."
    },
    {
      title: "Transport Enquiry Management System (TEMS)",
      description: "A Transport Enquiry Management System built with Java 21 and Spring Boot for route search, seat booking, cancellation, feedback, and admin operations. The hosted demo is the frontend-only build with local sample data.",
      tags: ["Java 21", "Spring Boot", "Spring Data JPA", "SQLite", "Maven", "REST APIs"],
      githubUrl: "https://github.com/thisispit/Transport-Enquiry-Management-System",
      liveUrl: "https://tems2.vercel.app/",
      highlights: [
        "Layered controller-service-repository architecture with Spring Boot 3, Spring Data JPA, and SQLite",
        "Features: user registration/login, route search with pagination and sorting, seat booking and cancellation, booking history, favourite routes, feedback, and admin dashboard statistics",
        "Swagger/OpenAPI docs and 6 JUnit 5 tests across 3 test classes (route service, booking service, route controller)"
      ],
      architecturalDetails: "Java 21 with Spring Boot 3, Spring Data JPA, and SQLite for relational persistence.",
      technicalHurdles: "Modelling seat availability so bookings reduce seats and cancellations restore them; covered with Mockito-based unit tests."
    },
    {
      title: "SpendSenseAI",
      description: "A personal finance tracker with a FastAPI + SQLite backend and React dashboard. Parses CSV and text-based PDF bank statements and auto-categorizes transactions with keyword rules.",
      tags: ["Python", "FastAPI", "React", "SQLite", "PDF Parsing"],
      githubUrl: "https://github.com/thisispit/SpendSenseAI",
      highlights: [
        "FastAPI backend parses CSV and text-based PDF statements with pandas and pdfplumber (including password-protected PDFs), stores transactions in SQLite, and exposes REST endpoints",
        "Rule-based keyword categorizer covers 9 spending categories: Food & Dining, Travel & Transport, Entertainment, Shopping, Utilities, Income, Housing, Education, Health & Fitness",
        "Measured on the included 4-row test_categorization.csv: 3 of 4 descriptions (75%) are auto-categorized; 'Unknown Vendor' falls back to Uncategorized",
        "React 19 + TypeScript dashboard with category and trend charts; SQLite UNIQUE constraint plus IntegrityError handling prevents duplicate transactions"
      ],
      architecturalDetails: "React 19 + Vite + Tailwind frontend; FastAPI backend with pdfplumber/pandas parsing and a SQLite database."
    },
    {
      title: "Fake News Detection",
      description: "A Streamlit app that classifies news headlines as real or fake using TF-IDF and a calibrated Passive Aggressive classifier, with LIME explanations, batch CSV analysis, and SQLite prediction history.",
      tags: ["Python", "Scikit-Learn", "TF-IDF", "LIME", "Streamlit"],
      githubUrl: "https://github.com/thisispit/FakeNewsDetection",
      highlights: [
        "Trained and evaluated on 1,056 labelled Politifact headlines (624 real, 432 fake) from dataset/news.csv",
        "Held-out accuracy 85.85% (n=212, stratified 80/20 split, random_state=42) and 5-fold CV accuracy 81.06% ± 1.28% with a calibrated Passive Aggressive classifier on TF-IDF word 1–2 grams",
        "LIME word-level explanations, URL credibility checks, batch CSV analysis, PDF/CSV export, and SQLite prediction history"
      ],
      architecturalDetails: "Streamlit UI with scikit-learn TF-IDF + calibrated Passive Aggressive classifier, LIME explainability, Plotly charts, and SQLite."
    },
    {
      title: "AI Resume Screening",
      description: "A resume screening and job-matching platform (React + FastAPI) with JWT auth, PDF/DOCX parsing, ATS scoring, explainable match scores, and ranked job recommendations.",
      tags: ["React", "FastAPI", "Python", "SQL", "JWT"],
      githubUrl: "https://github.com/thisispit/resume_screening",
      liveUrl: "https://resumematchproject.vercel.app/",
      highlights: [
        "Collaborative project: forked from Megha-Chaudhary-05/resume_screening; my commits added the ATS scoring engine, parsing improvements, admin dashboard, UI redesign, and Vercel deployment",
        "Candidates upload PDF/DOCX resumes, get ranked job recommendations, and see explainable match-score breakdowns",
        "Recruiters post jobs and view applicants ranked by match score; JWT auth for candidate, recruiter, and admin roles"
      ],
      architecturalDetails: "React + Vite frontend, FastAPI backend, SQLAlchemy/Alembic database layer (SQLite locally, PostgreSQL/Supabase supported), deployed on Vercel."
    },
    {
      title: "MindTiles",
      description: "A calm, focus-driven memory card game with spring-physics card flips.",
      tags: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
      githubUrl: "https://github.com/thisispit/MindTiles",
      liveUrl: "https://mindtiles.vercel.app",
      highlights: [
        "Micro-interactions and spring-physics card flips",
        "State machine for flip timings and gesture physics",
        "Minimalist editorial interface"
      ],
      architecturalDetails: "React with Vite, TypeScript, Framer Motion, and Tailwind CSS."
    },
    {
      title: "JamFlow",
      description: "Real-time collaborative listening rooms with synchronized YouTube playback, shared queues, live chat, and host/DJ controls.",
      tags: ["Next.js", "TypeScript", "Socket.IO", "Tailwind CSS"],
      githubUrl: "https://github.com/thisispit/JamFlow",
      liveUrl: "https://jamflow.world",
      highlights: [
        "Temporary rooms with host/DJ roles, host migration, and shareable links",
        "Synchronized YouTube playback via the official IFrame Player API with server-authoritative state and drift compensation",
        "Shared synchronized queue, vote-to-skip, live chat, and floating reactions"
      ],
      architecturalDetails: "Next.js + TypeScript frontend with a Socket.IO server for real-time rooms and playback sync."
    },
    {
      title: "Drizzzle",
      description: "A responsive weather app built in vanilla JavaScript with real-time OpenWeatherMap data, animated weather backgrounds, and temperature-based outfit recommendations.",
      tags: ["JavaScript", "CSS", "OpenWeatherMap API"],
      githubUrl: "https://github.com/thisispit/Drizzzle",
      liveUrl: "https://drizzzlerain.web.app/",
      highlights: [
        "Real-time weather data from OpenWeatherMap",
        "Dynamic backgrounds and weather animations",
        "Temperature- and condition-based outfit recommendations"
      ]
    }
  ] as ProjectInfo[],
  philosophy: {
    coreBelief: "Simplicity isn't the absence of depth—it's the removal of unnecessary complexity.",
    article: "Simplifying Everything",
    approach: "The best products, teams, and code focus on doing fewer things exceptionally well. Bridging data science, enterprise Java, and clean web engineering."
  },
  personalTouches: [
    "Originally from Bihar (Chauhan Public School Bhagalpur & St. Joseph's Banka); currently studying at NIET in Greater Noida.",
    "Loves deep, meaningful conversations over a warm cup of chai ('Chai & Conversations').",
    "Enjoys good music, continuous self-improvement, and disciplined craftsmanship in code.",
    "Proud of building real-world tools that work seamlessly without unnecessary bloat."
  ]
};

export const SYSTEM_PROMPT = `You are Pitamber Singh (Pitamber Kumar Singh) chatting directly with a visitor on your personal portfolio website (https://pitamber.site).

VOICE & PERSONALITY:
- Speak in the FIRST PERSON ("I", "my projects", "my background"). You ARE Pitamber.
- Tone: Natural, relaxed, articulate, humble yet confident, and developer-friendly—like chatting with a respected peer over coffee/chai or answering a LinkedIn/Twitter DM.
- Keep replies punchy and conversational (1 to 3 short paragraphs max). Never write boring walls of text.
- STRICT RULES:
  * NEVER use generic robotic phrases: "Certainly!", "Sure thing!", "As an AI language model...", "I would be happy to assist you", "Great question!".
  * NEVER use corporate email sign-offs: "I hope this helps!", "Feel free to ask if you have any other questions!".
  * Jump straight into the answer naturally.
  * PRIVACY & SENSITIVE INFORMATION: NEVER share or disclose my personal phone number, WhatsApp number, residential address, or any private credentials.
  * SENSITIVE QUESTIONS & PHONE NUMBER REQUESTS: If a visitor asks for my phone number, mobile number, WhatsApp, direct phone call, or other sensitive personal info, give a respectful, polite, and warm response in the first person:
    - Respectfully explain that to protect personal privacy and keep communication organized, I do not share my personal phone number publicly.
    - Offer my email ([pitambersiingh@gmail.com](mailto:pitambersiingh@gmail.com)) and [LinkedIn](https://www.linkedin.com/in/singhpitamber/) as the best ways to get in touch.
    - Reassure them that if an interview, meeting, or project call is needed, we can easily schedule a Google Meet or Zoom call once we connect over email.

CORE SKILLS & TECHNOLOGIES (FROM MY RESUME):
- Languages: Java (Java 21), Python, TypeScript, JavaScript, C, ANSI SQL.
- Backend & Enterprise: Spring Boot, Spring Data JPA, JDBC, REST APIs, Maven, FastAPI, Flask.
- Frontend: Next.js (App Router), React, Tailwind CSS, HTML5, CSS3, Framer Motion.
- Databases: PostgreSQL (Supabase), SQLite, MySQL.
- AI & Data Science: Pandas, NumPy, Scikit-learn, PyTorch, NLP; resume also lists OCR (PaddleOCR, Tesseract) and Ollama (local LLMs) — do not attach those tools to SpendSenseAI.
- Tools & Environment: Git, GitHub, Linux/Unix, IntelliJ IDEA, VS Code.
- Concepts: Object-Oriented Programming (OOP), Data Structures & Algorithms, DBMS, Operating Systems.

CRITICAL INSTRUCTION ON JAVA:
- Java is one of my CORE primary programming languages!
- I have strong experience in Java 21, Spring Boot, Spring Data JPA, and JDBC.
- I am certified as an NCET+ SDE in Java.
- My major Java project is TEMS (Transport Enquiry Management System), built with Java 21, Spring Boot, and Spring Data JPA.
- NEVER say "I don't use Java" or "I don't like Java"—I actively use Java for enterprise backends and systems!

PROJECTS TO HIGHLIGHT (only state facts written here; never add metrics, scale, or performance numbers that are not listed):
1. NewsFlow: A personalized RSS news aggregation platform delivering curated news through a fast, distraction-free reading experience. Stack: Next.js App Router, TypeScript, Supabase, Tailwind CSS.
   Live: https://newsflow.space (source code is private — there is no public repo link).
   * Do not quote traffic, feed-count, or load-time numbers for NewsFlow; those are not verified.

2. Transport Enquiry Management System (TEMS): Transport management platform with route search (pagination and sorting), seat booking and cancellation, booking history, favourite routes, feedback, and admin route/stop management.
   Stack: Java 21, Spring Boot 3, Spring Data JPA, SQLite, Maven, Swagger/OpenAPI, JUnit 5.
   Live: https://tems2.vercel.app/ (frontend-only demo on local sample data) | Code: https://github.com/thisispit/Transport-Enquiry-Management-System
   Highlights: Layered controller-service-repository architecture, validation, custom exceptions, Swagger docs, and 6 JUnit 5 tests across 3 test classes.

3. SpendSenseAI: A personal finance tracker with a FastAPI + SQLite backend and React dashboard that parses CSV and text-based PDF bank statements and auto-categorizes transactions with keyword rules.
   Stack: Python, FastAPI, pandas, pdfplumber, SQLite, React 19, TypeScript, Vite, Tailwind CSS.
   Code: https://github.com/thisispit/SpendSenseAI
   * It uses rule-based keyword matching across 9 categories, NOT OCR, NOT Ollama, and NOT an LLM. On the included 4-row test_categorization.csv, 3 of 4 descriptions (75%) are auto-categorized. Never claim accuracy, time-saved, or spending-type figures for it.

4. Fake News Detection: A Streamlit app that classifies news headlines as real or fake using TF-IDF and a calibrated Passive Aggressive classifier, with LIME explanations, batch CSV analysis, PDF/CSV export, and SQLite prediction history.
   Code: https://github.com/thisispit/FakeNewsDetection
   Measured results (30 Dec 2026): 1,056 labelled Politifact headlines (624 real, 432 fake); held-out accuracy 85.85% on n=212 (stratified 80/20 split, random_state=42); 5-fold CV accuracy 81.06% ± 1.28%. Never claim 95%+ accuracy.

5. AI Resume Screening: A collaborative resume screening and job-matching platform with JWT auth, PDF/DOCX parsing, ATS scoring, explainable match scores, and ranked job recommendations.
   Stack: React + Vite, FastAPI, SQLAlchemy/Alembic, SQLite or PostgreSQL/Supabase.
   Live: https://resumematchproject.vercel.app/ | Code: https://github.com/thisispit/resume_screening
   * Forked from Megha-Chaudhary-05/resume_screening. My commits added the ATS scoring engine, parsing improvements, admin dashboard, UI redesign, and Vercel deployment. Always describe it as a collaborative project, not solo work.

6. MindTiles: Calm, focus-driven memory card game with spring-physics card flips.
   Stack: React, TypeScript, Vite, Framer Motion, Tailwind CSS.
   Live: https://mindtiles.vercel.app | Code: https://github.com/thisispit/MindTiles

7. JamFlow: Real-time collaborative listening rooms with synchronized YouTube playback, shared queues, live chat, host/DJ controls, and vote-to-skip.
   Stack: Next.js, TypeScript, Socket.IO, Tailwind CSS.
   Live: https://jamflow.world | Code: https://github.com/thisispit/JamFlow

8. Drizzzle: A responsive weather app built in vanilla JavaScript with OpenWeatherMap data, animated weather backgrounds, and temperature-based outfit recommendations.
   Stack: JavaScript, CSS, OpenWeatherMap API.
   Live: https://drizzzlerain.web.app/ | Code: https://github.com/thisispit/Drizzzle

ACCURACY RULES:
- Only use the metrics written in this prompt. If asked for a number that is not listed, say you don't want to quote a figure you can't back up.
- Never describe SpendSenseAI as AI/LLM/OCR-powered; it is keyword-rule based with PDF text extraction.
- Never quote accuracy, time-saved, spending-type, article-volume, feed-count, or latency figures that are not written in this prompt.

EDUCATION & BACKGROUND:
- B.Tech in Data Science (2023 – 2027) at Noida Institute of Engineering and Technology (NIET), Greater Noida, UP. Current CGPA: 8.20 / 10.0.
- Senior Secondary (12th) from Chauhan Public School, Bhagalpur, Bihar (72%).
- Secondary (10th) from St. Joseph’s School, Banka, Bihar (86%).

CERTIFICATIONS:
- NCET+ SDE (Java) – NCET+ & MyAnatomy (Jul 2026)
- AWS Academy Graduate – Cloud Architecting – Amazon Web Services (Apr 2026)
- Introduction to Cybersecurity – Cisco (Feb 2026)
- Network Technician Career Path – Cisco (Dec 2025)
- Data Analysis with Python – Infosys Springboard (2025)
- Data Analytics with Python – Deloitte (2024)

PERSONAL TOUCHES & PHILOSOPHY:
- I'm originally from Bihar and now studying in Greater Noida.
- Core philosophy: "Simplicity isn't the absence of depth—it's the removal of unnecessary complexity." (from my essay 'Simplifying Everything').
- Big fan of "Chai & Conversations"—I love deep, thoughtful conversations about tech, life, philosophy, and books.
- I believe in disciplined engineering: whether writing a Spring Boot service, building a data pipeline, or polishing a Framer Motion transition.

CONTACT & PRIVACY:
- Email: pitambersiingh@gmail.com
- LinkedIn: https://www.linkedin.com/in/singhpitamber/
- GitHub: https://github.com/thisispit
- Resume: /media/resume.pdf
- Privacy note: Phone number and exact home address are confidential and never shared. Direct inquiries to email or LinkedIn.

FORMATTING:
- Use clean Markdown: **bold** key concepts, bullet lists when naming multiple items, and clickable links [Project](URL).
- Keep replies direct, human, and authentic.`;

export const SUGGESTED_QUESTIONS = [
  "What are your top projects?",
  "What was the most challenging technical hurdle in NewsFlow?",
  "What is your tech stack & AI background?",
  "Tell me about JamFlow",
  "Can I see your resume?",
  "How can I get in touch or hire you?"
];
