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
  updated: "2026-12-21",

  owner: {
    name: "Raghul Sairam",
    city: "Chennai, India",
    photo: "media/raghul.webp",
    lead: "I shoot and cut travel films, build full-stack and AI apps, and make VR training tools in Unity. Everything here is live, so you can open it and try it.",
  },

  // Big numbers in the first screen
  stats: [
    { n: "2+", l: "years building, filming and shipping" },
    { n: "7", l: "apps live on the web and VR" },
    { n: "4", l: "research papers on transformers" },
    { n: "21,143", l: "km travelled solo in 2026, camera on" },
  ],

  links: {
    instagram: { label: "@raghul.s33", url: "https://www.instagram.com/raghul.s33/" },
    youtube: { label: "@kashontheroad", url: "https://www.youtube.com/@kashontheroad" },
    linkedin: { label: "Raghul S", url: "https://www.linkedin.com/in/raghul-s-81b044256/" },
    github: { label: "raghuls33", url: "https://github.com/raghuls33" },
  },

  // What I do. Each row lists the tools and the proof further down the page.
  skills: [
    { name: "Videography", img: "media/spiti-15000.jpg", tools: ["Phone cinematography", "Road trips", "Himalaya and South India"], proof: "4 trips filmed in 2026, Spiti to Ayodhya" },
    { name: "Photography", img: "media/kash-2026.jpg", tools: ["Travel", "Landscape", "Covers and thumbnails"], proof: "Reel covers and YouTube thumbnails for my travel channel" },
    { name: "Editing", img: "media/spiti-circuit.jpg", tools: ["Stabilisation", "Colour", "Voiceover films", "9:16 Reels"], proof: "Spiti Valley film, 2:03, on YouTube" },
    { name: "Web development", img: "media/dv-path.jpg", tools: ["React 19", "TypeScript", "Vite", "Tailwind", "PWA"], proof: "DeutschVerse, NihongoVerse, IELTS Desk" },
    { name: "Full-stack apps", img: "media/solo-map-2026.jpg", tools: ["Next.js", "FastAPI", "Firebase", "Supabase", "Hugging Face"], proof: "Tripwise AI, front end plus Python API" },
    { name: "AI and ML", tools: ["Python", "Transformers", "TF-IDF", "Naive Bayes", "Logistic ensembles"], proof: "Admit Compass and 4 papers on BERT" },
    { name: "XR and Unity", tools: ["Unity", "Unreal Engine", "Meta Quest", "Hand tracking", "OpenCV"], proof: "HoloCode on SideQuest" },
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
      name: "Tripwise AI",
      tag: "fullstack",
      status: "Live",
      year: "2026",
      blurb: "An India-first trip planner. Give it dates, group size and budget, and it returns a day-by-day plan, an itemised budget, route, season and permit checks, and real stays from OpenStreetMap. Every number says whether it was checked live or estimated.",
      stack: ["Next.js 15", "TypeScript", "FastAPI", "Pydantic", "Firebase Hosting", "Hugging Face Space"],
      url: "https://tripwise-ai-app.web.app",
    },
    {
      name: "Admit Compass",
      tag: "ai",
      status: "Live",
      year: "2026",
      blurb: "Predicts which German master's programmes a student can get into. It maps a syllabus to subject credits with a Naive Bayes classifier and TF-IDF, scores admit odds with an ensemble of 15 logistic regressions, and checks each university's rules across 1,787 programmes.",
      stack: ["Naive Bayes", "TF-IDF", "Logistic ensemble", "Rule engine", "Supabase", "GitHub Pages"],
      url: "https://raghuls33.github.io/admit-compass/",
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
      name: "Transformers for travel recommendation",
      tag: "ai",
      status: "Published",
      year: "2026",
      blurb: "Final-year research comparing BERT with RoBERTa, T5, GPT and LLaMA at recommending travel destinations from reviews. Four papers and posters at Tech Star Summit 2026.",
      stack: ["Python", "BERT", "RoBERTa", "T5", "GPT", "LLaMA"],
      url: "https://github.com/raghuls33/travel-destination-recommendation-transformers",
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
    { when: "Nov 2026 – now", what: "Travel creator", where: "YouTube @kashontheroad and Instagram @raghul.s33", note: "Films and Reels from Spiti, Munnar, Varanasi and Ayodhya." },
    { when: "Sep 2025 – now", what: "AR/VR Developer", where: "Saveetha School of Engineering, Chennai", note: "Builds VR training tools, teaches final-year students and guides their final-year projects." },
    { when: "Jul 2024 – Aug 2025", what: "AR/VR Developer Intern", where: "Wizardlenz XR Studio (OPC) Private Limited", note: "Paid internship, 14 months. The completion letter from the director credits my curiosity and dedication." },
    { when: "2024 – 2026", what: "Founder", where: "Nayanam Simulation Tech Pvt Ltd", note: "Ran a simulation start-up for about two years with 7 shareholders and a board of 5 directors." },
    { when: "2026", what: "4 research papers", where: "Tech Star Summit 2026, SIMATS", note: "BERT against RoBERTa, T5, GPT and LLaMA for travel recommendation." },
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
