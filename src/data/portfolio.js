export const PROFILE = {
  brand: 'SRIKIRAN',
  fullName: 'Srikiran Malladi',
  firstName: 'Srikiran',
  lastName: 'Malladi',
  role: 'Data Engineer · AI Engineer · Full Stack Dev',
  location: 'Guntur, IN',
  timezone: 'Asia/Kolkata',
  availability: 'Technology Intern @ Vivriti Next · Bengaluru',
  email: 'malladisrikiran@gmail.com',
  phone: '+91 7673938444',
  github: 'https://github.com/Srikiran05',
  linkedin: 'https://www.linkedin.com/in/srikiran-malladi-23a6bb274/',
  photoPath: `${import.meta.env.BASE_URL}profile.jpg`,
  tagline:
    'Building scalable data engineering pipelines, applied AI systems, and full-stack web applications — currently interning in the Technology Function at Vivriti Next.',
  bioLead:
    'Bridging data engineering, applied AI systems, and cloud-native full-stack software.',
  bioBody: [
    'I am a Computer Science undergraduate at SRM University AP, Amaravati (CGPA 8.26/10.0), focused on building reliable ETL pipelines, applied AI workflows, and clean production APIs. I am currently working as a Technology Intern at Vivriti Next Limited (Bengaluru), following freelance data engineering at Marhaba AI and a Full Stack Technical Internship at Edunet Foundation (IBM SkillsBuild).',
    'My work spans deep learning generalization in dataset condensation, local offline LLM assistants, and cloud-backed data systems. I also hold Red Hat EX188, RHCSA (EX200), and Oracle Java SE certifications.',
  ],
  emailjs: {
    publicKey: '40p0O64ecdBQF7swn',
    serviceId: 'service_wwf0stb',
    templateId: 'template_zsmkl8b',
  },
}

export const STATS = [
  { value: 2, decimals: 0, suffix: '', label: 'Featured Projects' },
  { value: 3, decimals: 0, suffix: '', label: 'Certifications' },
  { value: 3, decimals: 0, suffix: '', label: 'Roles & Internships' },
  { value: 6, decimals: 0, prefix: 'Top ', suffix: '', label: 'BITS Pilani (200+)' },
]

export const PROJECT_CATEGORIES = ['All', 'AI / ML', 'Data / Cloud', 'Full Stack', 'AI / Systems']

export const PROJECTS = [
  {
    id: 'dataset-condensation',
    index: '01',
    title: 'Advanced Dataset Condensation',
    subtitle: 'AI Engineering — Cross-Architecture Generalization',
    status: '2026',
    year: '2026',
    category: 'AI / ML',
    client: 'Independent AI Project',
    image:
      'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=900',
    description:
      'Investigated cross-architecture generalization in dataset condensation by analyzing gradient imbalance between structural and semantic optimization objectives. Designed an EMA-based normalization framework and a scalable Soft-Voting ensemble that outperformed published NCFM baselines on CIFAR-10.',
    highlights: [
      'Stabilized multi-objective loss scaling and reduced hyper-parameter sensitivity via an EMA-based normalization framework.',
      'Built a scalable Soft-Voting ensemble demonstrating strong synthetic-to-real transfer performance on CIFAR-10 across IPC benchmarks.',
      'Automated multi-GPU training and evaluation pipelines using Bash, tmux, and torchrun.',
    ],
    tech: ['PyTorch', 'Deep Learning', 'EMA Normalization', 'Soft-Voting Ensemble', 'Bash', 'tmux', 'torchrun'],
    github: null,
    live: null,
  },
  {
    id: 'marhaba-ai',
    index: '02',
    title: 'Marhaba AI — Flyer Data Pipeline',
    subtitle: 'Freelance Data Engineering & Cloud Extraction System',
    status: 'Shipped',
    year: '2025–2026',
    category: 'Data / Cloud',
    client: 'Marhaba AI (Dubai)',
    image:
      'https://images.pexels.com/photos/6476587/pexels-photo-6476587.jpeg?auto=compress&cs=tinysrgb&w=900',
    description:
      'Engineered multi-country retail flyer ETL workflows within a 3-member Agile team, extracting and transforming structured and unstructured flyer sources into normalized analytics-ready JSON.',
    highlights: [
      'Built automated Python preprocessing workflows on AWS S3 & EC2 to streamline manual extraction tasks.',
      'Designed normalized Supabase PostgreSQL schemas and data flows for downstream analytics dashboards.',
      'Integrated GPT-4o vision extraction to convert multi-format flyer content into validated, standardized JSON.',
    ],
    tech: ['Python', 'AWS S3', 'AWS EC2', 'Supabase PostgreSQL', 'GPT-4o', 'ETL', 'SQL'],
    github: null,
    live: null,
  },
  {
    id: 'smart-feedback-sentiment',
    index: '03',
    title: 'Smart Feedback Sentiment Analysis',
    subtitle: 'Real-Time NLP Feedback Processing Platform',
    status: 'Shipped',
    year: '2024',
    category: 'Full Stack',
    client: 'Full Stack & NLP Build',
    image:
      'https://images.pexels.com/photos/270404/pexels-photo-270404.jpeg?auto=compress&cs=tinysrgb&w=900',
    description:
      'Built a real-time feedback processing system combining Python NLP classification with a MongoDB, Node.js, and Express.js backend for collecting, validating, and analyzing customer responses.',
    highlights: [
      'Implemented automated text classification, sentiment scoring, and validation workflows via REST APIs.',
      'Strengthened text data capture verification through structured backend validation and database integrations.',
      'Includes a live deployed interface for seamless customer submissions and manager insights.',
    ],
    tech: ['Python', 'NLP', 'MongoDB', 'Node.js', 'Express.js', 'REST APIs'],
    github: 'https://github.com/Srikiran05/Feedback_Smart',
    live: 'https://smartcafefeedback.netlify.app/',
  },
  {
    id: 'voice-assistant-nlp',
    index: '04',
    title: 'Intelligent Voice Assistant & Chatbot',
    subtitle: 'Offline Local AI Assistant',
    status: 'Open Source',
    year: '2024',
    category: 'AI / Systems',
    client: 'Open Source Collaboration',
    image:
      'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=900',
    description:
      'Developed an end-to-end local AI voice assistant and NLP chatbot powered by Ollama, SpeechRecognition, TTS, and Asyncio — running completely offline with responsive asynchronous handling.',
    highlights: [
      'Designed asynchronous processing with Asyncio for noticeably faster, non-blocking voice and chat interactions.',
      'Improved response relevance through structured prompt design and NLP pipeline refinement.',
      'Zero-cloud local inference combining SpeechRecognition input with natural TTS playback.',
    ],
    tech: ['Python', 'Ollama', 'Asyncio', 'NLP', 'SpeechRecognition', 'TTS'],
    github: 'https://github.com/dhanush03122003/OllamaGenie.git',
    live: null,
  },
]

export const EXPERIENCE = [
  {
    role: 'Technology Intern',
    org: 'Vivriti Next Limited · Bengaluru',
    period: 'Dec 2026 – Present',
    type: 'Current',
    points: [
      'Currently completing a 6-month internship in the Technology Function, joining on 08 December 2026.',
      'Contributing to high-scale software engineering initiatives at the intersection of technology and enterprise finance.',
      'Collaborating as a builder and problem-solver to deliver scalable engineering systems for mid-market enterprise platforms.',
    ],
  },
  {
    role: 'Freelance Data Engineer',
    org: 'Marhaba AI',
    period: '2025 – 2026',
    type: 'Contract',
    points: [
      'Developed data processing workflows within a 3-member Agile team for extracting and transforming multi-country retail flyer data from structured and unstructured sources.',
      'Built automated Python preprocessing workflows using AWS S3/EC2 to streamline manual extraction operations.',
      'Designed normalized Supabase PostgreSQL data flows and integrated GPT-4o extraction to convert multi-format flyer content into standardized JSON for analytics and dashboards.',
    ],
  },
  {
    role: 'Full Stack Technical Intern',
    org: 'Edunet Foundation (IBM SkillsBuild)',
    period: 'Jun 2025 – Aug 2025',
    type: 'Internship',
    points: [
      'Developed modular architecture and algorithmic workflows for web data collection suites, improving repository integration and script execution through structured version control.',
      'Designed API specifications, translated schema objects between application layers, and implemented validation and error-tracing workflows to strengthen application stability.',
    ],
  },
]

export const EDUCATION = [
  {
    degree: 'B.Tech — Computer Science and Engineering',
    school: 'SRM University AP, Amaravati',
    period: '2023 – 2027',
    score: 'CGPA: 8.21 / 10.0',
  },
  {
    degree: 'Intermediate — MPC',
    school: 'Narayana Junior College',
    period: '2021 – 2023',
    score: '89%',
  },
  {
    degree: 'ICSE',
    school: 'Little Flower School',
    period: '2020 – 2021',
    score: '80%',
  },
]

export const CERTIFICATIONS = [
  {
    title: 'Red Hat Certified Developer in Cloud-native Applications (EX188)',
    issuer: 'Red Hat',
    date: 'April 2026',
  },
  {
    title: 'Red Hat Certified System Administrator (RHCSA) (EX200)',
    issuer: 'Red Hat',
    date: 'February 2026',
  },
  {
    title: 'Java SE Developer Certification',
    issuer: 'Oracle',
    date: 'Certified',
  },
]

export const ACHIEVEMENTS = [
  {
    label: 'Hackathon',
    text: 'Top 6 Finalist among 200+ teams at the BITS Pilani Hyderabad Hackathon.',
  },
  {
    label: 'AI Engineering',
    text: 'Outperformed published NCFM baselines on CIFAR-10 dataset condensation using an EMA-normalized Soft-Voting ensemble approach.',
  },
]

export const CAPABILITIES = [
  {
    index: '01',
    title: 'Data Engineering',
    summary: 'Reliable ETL workflows, cleaning, schema validation, and analytics-ready modeling.',
    items: ['ETL Pipelines', 'Data Cleaning', 'Data Validation', 'Data Modeling', 'Pandas', 'NumPy'],
  },
  {
    index: '02',
    title: 'Programming',
    summary: 'Strong systems, backend, and algorithmic foundations across core languages.',
    items: ['Python', 'SQL', 'C++', 'Java', 'Node.js', 'Express.js'],
  },
  {
    index: '03',
    title: 'Databases & AI',
    summary: 'Relational/NoSQL storage paired with PyTorch deep learning and applied NLP.',
    items: ['PostgreSQL', 'MySQL', 'MongoDB (NoSQL)', 'PyTorch', 'Deep Learning', 'Model Evaluation', 'NLP'],
  },
  {
    index: '04',
    title: 'Cloud, APIs & Tools',
    summary: 'Cloud-native deployment, REST integrations, and Linux/Unix automation.',
    items: ['AWS (S3 / EC2)', 'REST APIs', 'Supabase', 'Git & GitHub', 'Linux / Unix', 'Bash · tmux · torchrun'],
  },
]

export const MARQUEE_ITEMS = [
  'DATA ENGINEERING',
  'AI ENGINEERING',
  'AWS S3 & EC2',
  'RED HAT EX188 & RHCSA',
  'POSTGRESQL & MONGODB',
  'NLP & OLLAMA',
  'ORACLE JAVA SE',
  'FULL STACK APIS',
]
