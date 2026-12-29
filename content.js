/*
  CONTENT FILE: the only file you edit to update the portfolio.
  Every section of the page is drawn from this list.

  ADD A PROJECT:  copy one { name: ... } block in "projects", change the words, save.
  ADD A FILM:     copy one block in "films". Put a poster image in media/ and write its name in poster.
                  Put a short silent clip (mp4, under 8 MB) in media/ and write its name in clip to make it play on hover.
  HIDE ANYTHING:  add  hidden: true  to that block.
  A link written as "" is not shown, so empty links are safe.
*/
window.PORTFOLIO = {
  updated: "2026-12-29",

  owner: {
    name: "Raghul Sairam",
    city: "Chennai, India",
    photo: "media/raghul.webp",
    lead: "I work on AI and language models, build full-stack apps, and make VR training tools in Unity. I also film my travels. Every project marked Live opens in one click.",
  },

  // Big numbers in the first screen
  stats: [
    { n: "1,787", l: "German master's programmes covered by Admit Compass" },
    { n: "8", l: "apps live on the web and VR" },
    { n: "2+", l: "years building, filming and shipping" },
    { n: "21,143", l: "km travelled solo in 2026, camera on" },
  ],

  // cv is the PDF in this folder. Replace the file to update it. Keep phone, address and date of birth off this copy.
  cv: "Raghul_Sairam_CV.pdf",

  links: {
    email: { label: "raghul14102004@gmail.com", url: "mailto:raghul14102004@gmail.com" },
    cv: { label: "Two-page PDF", url: "Raghul_Sairam_CV.pdf" },
    github: { label: "raghuls33", url: "https://github.com/raghuls33" },
    linkedin: { label: "Raghul S", url: "https://www.linkedin.com/in/raghul-s-81b044256/" },
    youtube: { label: "@kashontheroad", url: "https://www.youtube.com/@kashontheroad" },
    instagram: { label: "@raghul.s33", url: "https://www.instagram.com/raghul.s33/" },
  },

  // What I do. Each row lists the tools and the proof further down the page.
  skills: [
    { name: "AI and ML", tools: ["Python", "TF-IDF", "Naive Bayes", "Logistic ensembles"], proof: "Admit Compass" },
    { name: "Full-stack apps", img: "media/solo-map-2026.jpg", tools: ["Next.js", "FastAPI", "Firebase", "Supabase", "Hugging Face"], proof: "Tripwise AI, front end plus Python API" },
    { name: "Web development", img: "media/dv-path.jpg", tools: ["React 19", "TypeScript", "Vite", "Tailwind", "PWA"], proof: "DeutschVerse, NihongoVerse, IELTS Desk" },
    { name: "XR and Unity", tools: ["Unity", "Unreal Engine", "Meta Quest", "Hand tracking", "OpenCV"], proof: "HoloCode on SideQuest" },
    { name: "Videography", img: "media/spiti-15000.jpg", tools: ["Phone cinematography", "Road trips", "Himalaya and South India"], proof: "4 trips filmed in 2026, Spiti to Ayodhya" },
    { name: "Photography", img: "media/kash-2026.jpg", tools: ["Travel", "Landscape", "Covers and thumbnails"], proof: "Reel covers and YouTube thumbnails for my travel channel" },
    { name: "Editing", img: "media/spiti-circuit.jpg", tools: ["Stabilisation", "Colour", "Voiceover films", "9:16 Reels"], proof: "Spiti Valley film, 2:03, on YouTube" },
  ],

  // Films. The one with featured: true is the big player. video = file in media/, ig = the Instagram post.
  // ratio is "16:9" or "9:16". A film with only url (no video) opens on YouTube.
  films: [
    {
      name: "My 2026 in a minute",
      kind: "Film · 16:9 · 0:34",
      place: "Varanasi ghats, Munnar forests, Spiti snow and festival crowds, cut to the numbers of the year.",
      video: "media/kash-2026.mp4",
      poster: "media/kash-2026.jpg",
      ratio: "16:9",
      ig: "https://www.instagram.com/reel/Dg_ZTJjMFIb/",
      featured: true,
    },
    {
      name: "My 2026, solo: the travel map",
      kind: "Reel · 9:16 · 0:45",
      place: "21,143 km travelled solo: 7 trips, 8 states and UTs, 21 places, drawn on an animated map of India.",
      video: "media/solo-map-2026.mp4",
      poster: "media/solo-map-2026.jpg",
      ratio: "9:16",
      ig: "https://www.instagram.com/reel/DhKS4DMTbu2/",
    },
    {
      name: "5 must-see stops on the Spiti circuit",
      kind: "Reel · 9:16 · 0:20",
      place: "Key Monastery, Chicham Bridge, the Giant Buddha at Langza, the highest post office at Hikkim and the cliff road in Kinnaur.",
      video: "media/spiti-circuit.mp4",
      poster: "media/spiti-circuit.jpg",
      ratio: "9:16",
      ig: "https://www.instagram.com/reel/DfzKgpYz5QD/",
    },
    {
      name: "Spiti Valley, 15,000 feet",
      kind: "Reel · 16:9 · 0:22",
      place: "Snow peaks, empty roads and Key Monastery.",
      video: "media/spiti-15000.mp4",
      poster: "media/spiti-15000.jpg",
      ratio: "16:9",
      ig: "https://www.instagram.com/reel/DYmffs3zBi8/",
    },
    {
      name: "Spiti Valley Full Circuit in 2 Minutes",
      kind: "YouTube film · 16:9 · 2:03",
      place: "Shimla to Kaza and back, May 2026, narrated.",
      url: "https://www.youtube.com/watch?v=dRS1GnQCVVQ",
      ratio: "16:9",
    },
  ],

  // Projects. tag is one of: fullstack, ai, web, xr
  projects: [
    {
      name: "BERT vs DistilBERT",
      tag: "ai",
      status: "In progress",
      year: "2026",
      blurb: "A small experiment on public IMDb reviews: how much accuracy is lost when a language model is smaller, or reads less text? The notebook is ready, written with AI help. No results yet.",
      stack: ["Python", "PyTorch", "BERT", "DistilBERT", "Google Colab"],
      url: "https://github.com/raghuls33/bert-vs-distilbert",
    },
    {
      name: "Transformers for travel recommendation",
      tag: "ai",
      status: "4 posters",
      year: "2026",
      blurb: "Final-year project, shown as four posters at Tech Star Summit 2026 (SIMATS). Topic: comparing BERT with RoBERTa, T5, GPT and LLaMA for travel recommendation. Prepared with AI help. Results not verified.",
      stack: ["BERT", "RoBERTa", "T5", "GPT", "LLaMA"],
      url: "https://github.com/raghuls33/travel-destination-recommendation-transformers",
    },
    {
      name: "Admit Compass",
      tag: "ai",
      status: "Live",
      year: "2026",
      blurb: "Estimates which German master's programmes a student can get into. It maps a syllabus to subject credits with a Naive Bayes classifier and TF-IDF, checks entry rules across 1,787 programmes, and scores the odds with 15 logistic regressions trained on simulated applicants.",
      stack: ["Naive Bayes", "TF-IDF", "Logistic ensemble", "Rule engine", "Supabase", "GitHub Pages"],
      url: "https://raghuls33.github.io/admit-compass/",
    },
    {
      name: "Hindu Sacred Atlas",
      tag: "fullstack",
      status: "Live",
      year: "2026",
      blurb: "An encyclopaedia of Hindu temples and sacred sites in English and Tamil. It lists over 1.1 lakh places, each with its source, on a 3D globe and a map, with a 3D temple scene you can walk through. Entries that match an official page are marked as checked: 1,473 so far.",
      stack: ["Next.js", "three.js", "OpenStreetMap", "Wikidata"],
      url: "https://hindusacredatlas.in",
    },
    {
      name: "DeutschVerse",
      tag: "web",
      status: "Live",
      year: "2026",
      blurb: "Free German course for the Goethe A1 exam: an alphabet and pronunciation lesson, a 16-lesson path, 25 grammar topics with 584 drills, six practice exams, spaced repetition and offline audio. No account needed.",
      stack: ["React 19", "TypeScript", "Vite", "FSRS", "PWA", "Firebase"],
      url: "https://deutschverse-app.web.app",
      shot: "media/dv-path.jpg",
    },
    {
      name: "Tripwise AI",
      tag: "fullstack",
      status: "Live",
      year: "2026",
      blurb: "An India-first trip planner. Give it dates, group size and budget, and it returns a day-by-day plan, an itemised budget, route, season and permit checks, and real stays from OpenStreetMap. Every number says whether it was checked live or estimated.",
      stack: ["Next.js 15", "TypeScript", "FastAPI", "Pydantic", "Firebase Hosting", "Hugging Face Space"],
      url: "https://tripwise-ai-app.web.app",
    },
    {
      name: "NihongoVerse",
      tag: "web",
      status: "Live",
      year: "2026",
      blurb: "Japanese from N5 to N1: guided lessons, kana charts, timed JLPT mock exams in the official 0 to 180 format, spaced-repetition review, a listening studio and a pronunciation lab. Works offline.",
      stack: ["PWA", "Firebase", "SRS", "Web Audio"],
      url: "https://nihongoverse.web.app",
    },
    {
      name: "IELTS Desk",
      tag: "web",
      status: "Live",
      year: "2026",
      blurb: "IELTS practice with a study plan that adapts to your own test date and results.",
      stack: ["PWA", "Firebase"],
      url: "https://ielts-desk.web.app",
    },
    {
      name: "JLPT Ascension",
      tag: "fullstack",
      status: "Live",
      year: "2026",
      blurb: "My first JLPT N5 trainer, built like an RPG where you rank up. 682 words, 46 grammar patterns, a timed mock exam, and accounts with PBKDF2-hashed passwords on a Supabase backend.",
      stack: ["JavaScript", "Supabase", "PBKDF2"],
      url: "https://jlpttrainer.gt.tc",
    },
    {
      name: "HoloCode",
      tag: "xr",
      status: "Live",
      year: "2026",
      blurb: "Learn Python inside VR through five game-style levels, in the spirit of a language-learning app. Built in Unity for Meta Quest and published on SideQuest.",
      stack: ["Unity", "C#", "Meta Quest", "SideQuest"],
      url: "https://sidequestvr.com/app/63128/holocode",
    },
    {
      name: "VR Surgery Simulator",
      tag: "xr",
      status: "In progress",
      year: "2026",
      blurb: "A surgical training prototype for Meta Quest 2 that uses your hands instead of controllers. Real instruments are tracked by an external camera with ArUco markers, and a rule-based score is given at the end.",
      stack: ["Unity", "Hand tracking", "OpenCV", "ArUco"],
      url: "",
    },
    {
      name: "PrepPerfect",
      tag: "ai",
      status: "Prototype",
      year: "2026",
      blurb: "Grades dental students' tooth preparations from 3D scans, with no machine learning at all: clustering, cropping and surface reconstruction on STL meshes, then fixed rules.",
      stack: ["Python", "Open3D", "Trimesh", "NumPy", "DBSCAN"],
      url: "",
    },
    {
      name: "AscendAI",
      tag: "web",
      status: "Built",
      year: "2026",
      blurb: "A game-style platform for learning AI, with Python that runs in the browser.",
      stack: ["React", "Vite", "Pyodide", "Firestore"],
      url: "",
    },
  ],

  // Experience, newest first
  timeline: [
    { when: "Sep 2025 – now", what: "AI/ML and VR Developer Intern", where: "Saveetha School of Engineering, Chennai", note: "Builds AI and VR tools, teaches final-year students and guides their final-year projects." },
    { when: "Nov 2026 – now", what: "Travel creator", where: "YouTube @kashontheroad and Instagram @raghul.s33", note: "Films and Reels from Spiti, Munnar, Varanasi and Ayodhya." },
    { when: "Jul 2024 – Aug 2025", what: "AR/VR Developer Intern", where: "Wizardlenz XR Studio (OPC) Private Limited", note: "Paid internship, 14 months. The completion letter from the director credits my curiosity and dedication." },
    { when: "2024 – 2026", what: "Founder", where: "Nayanam Simulation Tech Pvt Ltd", note: "Ran a simulation start-up for about two years with 7 shareholders and a board of 5 directors." },
    { when: "2026", what: "4 posters", where: "Tech Star Summit 2026, SIMATS", note: "Final-year project on transformer models for travel recommendation. Prepared with AI help; results not verified." },
    { when: "2022 – 2026", what: "B.Tech, Artificial Intelligence and Data Science", where: "Saveetha University (SIMATS)", note: "CGPA 8.26, first class, no backlogs." },
  ],

  // Languages. level is 1 to 5 for the bar.
  languages: [
    { name: "Tamil", native: "தமிழ்", level: 5, note: "Native" },
    { name: "English", native: "English", level: 5, note: "Fluent" },
    { name: "Telugu", native: "తెలుగు", level: 5, note: "Fluent" },
    { name: "Hindi", native: "हिन्दी", level: 3, note: "Conversational" },
    { name: "Japanese", native: "日本語", level: 2, note: "JLPT N5" },
    { name: "German", native: "Deutsch", level: 1, note: "Learning, A2 target" },
  ],
};
