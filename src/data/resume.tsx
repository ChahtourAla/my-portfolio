import { Icons } from "@/components/icons";
import {
  Atom,
  AppWindow,
  Braces,
  Server,
  Layers,
  Route,
  Terminal,
  Database,
  FileCode2,
  Blocks,
  Globe,
  Link2,
  Hammer,
  Wrench,
  Brain,
  Cpu,
  HomeIcon,
  Network,
  NotebookIcon,
  Workflow,
  Zap,
} from "lucide-react";

export const DATA = {
  name: "Ala Chahtour",
  initials: "AC",
  url: "https://ala.dev",
  location: "Montreal, Quebec, CANADA",
  locationLink: "https://www.google.com/maps/place/montreal",
  description:
    "Full-Stack Web3 & Blockchain Engineer passionate about building decentralized applications, modern software solutions, and exploring Agentic AI.",
  summary:
    "I'm a Full-Stack Web3 & Blockchain Engineer with a passion for building innovative and practical solutions. I specialize in smart contract development, blockchain integration, and creating complete applications, from frontend interfaces to backend services. I'm also exploring Agentic AI and how intelligent agents can be integrated with blockchain and modern applications. I enjoy solving real-world problems, learning new technologies, and turning ideas into scalable solutions.",
  avatarUrl: "/Portfolio.jpg",

  skills: [
    // Frontend
    { name: "React", icon: Atom },
    { name: "Next.js", icon: AppWindow },
    { name: "TypeScript", icon: Braces },

    // Backend
    { name: "Node.js", icon: Server },
    { name: "NestJS", icon: Layers },
    { name: "Express.js", icon: Route },
    { name: "Python", icon: Terminal },
    { name: "FastAPI", icon: Zap },

    // AI & LLM
    { name: "LangChain", icon: Brain },
    { name: "LangGraph", icon: Workflow },
    { name: "Ollama", icon: Cpu },

    // Databases
    { name: "PostgreSQL", icon: Database },
    { name: "MongoDB", icon: Database },

    // Blockchain & Web3
    { name: "Solidity", icon: FileCode2 },
    { name: "EVMs", icon: Blocks },
    { name: "Web3.js", icon: Globe },
    { name: "Ethers.js", icon: Link2 },
    { name: "Hardhat", icon: Hammer },
    { name: "Foundry", icon: Wrench },
    { name: "IPFS", icon: Network },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    // { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "alachahtour99@gmail.com",
    tel: "+12633829127",
    social: {
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/alachahtour/",
        icon: Icons.linkedin,

        navbar: true,
      },
      GitHub: {
        name: "GitHub",
        url: "https://github.com/ChahtourAla",
        icon: Icons.github,
        navbar: true,
      },
      X: {
        name: "X",
        url: "https://dub.sh/dillion-twitter",
        icon: Icons.x,

        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "https://mail.google.com/mail/?view=cm&fs=1&to=alachahtour99%40gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Dar Blockchain",
      href: "https://www.darblockchain.io/",
      badges: [],
      location: "Remote",
      title: "Full-Stack Blockchain Developer",
      logoUrl: "/Dar.jpg",
      start: "September 2023",
      end: "November 2026",
      description:
        "Developed full-stack decentralized applications, integrating frontend interfaces with smart contracts and blockchain services. Implemented smart contract interactions, blockchain transaction workflows, and application functionality across multiple blockchain networks, connecting traditional web applications with decentralized infrastructure.",
    },
    {
      company: " Quintes",
      badges: [],
      href: "https://www.quintes.org/",
      location: "Remote",
      title: "Smart Contract Development & Integration",
      logoUrl: "/quintes.png",
      start: "June 2025",
      end: "January 2026",
      description:
        "Developed and tested Solidity smart contracts for token management and DeFi protocol operations using Foundry. Built backend APIs with NestJS and integrated smart contracts with backend services, contributing to the development and architecture of decentralized finance applications.",
    },
    {
      company: "Lightency",
      href: "https://lightency.io/",
      badges: [],
      location: "Tunis, Tunisia",
      title: "Software Blockchain Developer Intern",
      logoUrl: "/lightency.png",
      start: "January 2023",
      end: "September 2023",
      description:
        "Developed smart contracts on NEAR Protocol for token management, vesting, staking, and bonding-curve mechanisms. Contributed to a peer-to-peer energy trading platform by implementing automated matching and pricing algorithms, as well as supporting energy management and blockchain transaction workflows.",
    },
  ],
  education: [
    {
      school: "École de technologie supérieure (ETS)",
      href: "https://www.etsmtl.ca/",
      degree: "Master's degree in information technology",
      logoUrl: "/ets.png",
      start: "2025",
      end: "2027",
    },
    {
      school:
        "École Nationale d'Electronique et des Télécommunications Sfax (ENET’COM)",
      href: "https://enetcom.rnu.tn/fr",
      degree: "Industrial Computer Engineering Degree",
      logoUrl: "/enetcom.png",
      start: "2020",
      end: "2023",
    },
    {
      school: "Institut Préparatoire aux Etudes d’Ingénieur de Sfax (IPEIS)",
      href: "https://ipeis.rnu.tn/fr",
      degree: "Preparatory Engineering Studies",
      logoUrl: "/ipeis.png",
      start: "2018",
      end: "2020",
    },
  ],
  projects: [
    {
      title: "KnowledgeAI",
      href: "https://github.com/ChahtourAla/knowledgeai",
      dates: "Nov 2026 – Present",
      active: true,
      description:
        "The application enables users to interact with a locally hosted AI agent, upload and analyze documents, retrieve relevant information through semantic search, and receive context-aware responses supported by source citations.",
      technologies: [
        "LangGraph",
        "LangChain",
        "Ollama",
        "Qwen3",
        "ChromaDB",
        "EmbeddingGemma",
        "pypdf",
        "Python",
        "FastAPI",
        "Next.js",
        "React",
        "Typescript",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://magicui.design",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ChahtourAla/knowledgeai",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image:
        "https://res.cloudinary.com/amu0wrhi/image/upload/f_auto,q_auto/KnowledgeAI",
      video: "",
    },
    {
      title: "P2P Energy Trading Platform",
      href: "https://github.com/ChahtourAla/MGL850-energy-trading-platform",
      dates: "Sep 2026 - Dec 2026",
      active: true,
      description:
        "The platform integrates energy production and consumption simulation, an intelligent energy matching algorithm, blockchain wallet management, and automated payment settlement through smart contracts deployed on Hedera. It also provides an interactive dashboard for monitoring energy data, trading activities, token balances, and verified blockchain transactions.",
      technologies: [
        "Hedera",
        "Solidity",
        "Python",
        "TypeScript",
        "Next.js",
        "React",
        "NestJS",
        "Node.js",
        "PostgreSQL",
        "Prisma",
        "Ethers.js",
        "Hardhat",
        "Tailwind CSS",
        "Docker",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/ChahtourAla/MGL850-energy-trading-platform",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image:
        "https://res.cloudinary.com/amu0wrhi/image/upload/v1796348559/P2P_Energy_Trading_Platform_Hero_Banner.png",
      video: "",
    },
    {
      title: "Menzel",
      href: "https://menzel-gamma.vercel.app/",
      dates: "June 2026 – Aug 2026",
      active: true,
      description:
        "Menzel is a blockchain-based real estate tokenization platform designed to make real estate investment more accessible, transparent, and efficient through fractional investment opportunities.",
      technologies: [
        "Canton Network",
        "Daml",
        "Next.js",
        "React",
        "TypeScript",
        "NestJS",
        "Node.js",
        "PostgreSQL",
        "Prisma",
        "TailwindCSS",
      ],
      links: [
        {
          type: "Website",
          href: "https://menzel-gamma.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/ChahtourAla/Menzel",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image:
        "https://res.cloudinary.com/amu0wrhi/image/upload/v1796350379/Menzel_Real_Estate_Tokenization_Dashboard.png",
      video: "",
    },
    {
      title: "PayTrust",
      href: "https://chahtourala.github.io/PayTrust-Freelance-Hub/",
      dates: "Dec 2023 – Jan 2024",
      active: true,
      description:
        "PayTrust is a decentralized freelance escrow platform built on the NEAR blockchain, designed to address payment delays, trust issues, and disagreements between freelancers and their clients, particularly in underserved markets such as Tunisia.",
      technologies: [
        "NEAR Protocol",
        "Rust",
        "React",
        "JavaScript",
        "NEAR SDK",
        "near-api-js",
        "WebAssembly",
        "CSS3",
        "Node.js",
      ],
      links: [
        {
          type: "Website",
          href: "https://chahtourala.github.io/PayTrust-Freelance-Hub/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/chahtourala/PayTrust-Freelance-Hub",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image:
        "https://res.cloudinary.com/amu0wrhi/image/upload/v1796351495/PayTrust_Decentralized_Escrow_Platform.png",
      video: "",
    },
  ],

  leadership: {
    title: "Blockchain Instructor & Mentor",

    description:
      "I've led blockchain workshops across Canada, Senegal, and Tunisia, including at ÉTS in Montréal, and provided one-on-one mentoring to individuals interested in blockchain technology and decentralized application development.",

    images: [
      {
        src: "/workshops/Ets1.jpeg",
        alt: "Blockchain workshop at ÉTS in Montréal",
        caption: "Blockchain Workshop — ÉTS, Montréal, Canada",
      },
      {
        src: "/workshops/Ets2.jpeg",
        alt: "Blockchain workshop at ÉTS in Montréal",
        caption: "Blockchain Workshop — ÉTS, Montréal, Canada",
      },
      {
        src: "/workshops/Ets3.jpeg",
        alt: "Blockchain workshop at ÉTS in Montréal",
        caption: "Blockchain Workshop — ÉTS, Montréal, Canada",
      },
      {
        src: "/workshops/Senegal1.jpeg",
        alt: "Blockchain training workshop in Senegal",
        caption: "Blockchain Training — Senegal",
      },
      {
        src: "/workshops/Senegal2.jpeg",
        alt: "Blockchain training workshop in Senegal",
        caption: "Blockchain Training — Senegal",
      },
      {
        src: "/workshops/Senegal3.jpeg",
        alt: "Blockchain training workshop in Senegal",
        caption: "Blockchain Training — Senegal",
      },
      {
        src: "/workshops/Senegal4.jpeg",
        alt: "Blockchain training workshop in Senegal",
        caption: "Blockchain Training — Senegal",
      },
      {
        src: "/workshops/Senegal5.jpeg",
        alt: "Blockchain training workshop in Senegal",
        caption: "Blockchain Training — Senegal",
      },
      {
        src: "/workshops/Tunisia1.jpeg",
        alt: "Blockchain workshop in Tunisia",
        caption: "Blockchain Workshop — Tunisia",
      },
      {
        src: "/workshops/Tunisia2.jpeg",
        alt: "Blockchain workshop in Tunisia",
        caption: "Blockchain Workshop — Tunisia",
      },
      {
        src: "/workshops/Tunisia3.jpeg",
        alt: "Blockchain workshop in Tunisia",
        caption: "Blockchain Workshop — Tunisia",
      },
      {
        src: "/workshops/Tunisia4.jpeg",
        alt: "Blockchain workshop in Tunisia",
        caption: "Blockchain Workshop — Tunisia",
      },
      {
        src: "/workshops/Tunisia5.jpeg",
        alt: "Blockchain workshop in Tunisia",
        caption: "Blockchain Workshop — Tunisia",
      },
    ],

    achievements: [
      {
        title: "Sustainability Track Winner",
        event: "NEARCON IRL Hackathon",
        year: "2022",
        description:
          "Recognized as a winner of the Sustainability Track at NEARCON 2022 for a blockchain-based project focused on sustainability and green technology.",
        evidenceUrl: "https://devpost.com/software/lightency",
      },
    ],
  },

  research: {
    title: "Federated Learning for Carbon Credit Rating",
    period: "September 2025 – Present",
    institution: "École de technologie supérieure (ÉTS)",
    collaborator: "T-RIZE Fusée Laboratory",
    collaboratorUrl: "https://fuseelab.github.io/",
    supervisor: "Prof. Kaiwen Zhang",
    supervisorUrl: "https://www.etsmtl.ca/en/study-at-ets/professors/kzhang",

    overview:
      "As part of my Master's research at ÉTS, in collaboration with the T-RIZE research team, I am investigating how federated machine learning can support carbon-credit rating across organizations with different datasets. My work combines machine learning, distributed systems, data analysis, and blockchain-based incentive research.",

    challenge:
      "Carbon-credit rating agencies use different scoring systems and evaluate different projects. This creates challenges when combining data and training reliable prediction models. My research explores how these ratings can be harmonized, how organizations can collaboratively train models, and how their contributions can be measured and rewarded.",

    methodology: [
      {
        title: "Data Collection & Preparation",
        description:
          "Collected and processed carbon-credit rating data from Calyx, BeZero, and Sylvera. Resolved overlapping project identities, harmonized agency ratings into three tiers, and prepared project metadata for machine learning.",
      },
      {
        title: "Machine Learning & Federated Training",
        description:
          "Developed XGBoost models and evaluated centralized, local, and federated learning approaches. Simulated multiple agencies training collaboratively through model updates and studied the impact of heterogeneous data distributions.",
      },
      {
        title: "Data Augmentation & Model Evaluation",
        description:
          "Investigated the use of 16,462 additional Climate Action Data Trust records through pseudo-labeling, confidence filtering, and reliability-aware weighting. Compared model performance using Macro-F1, accuracy, and class-level metrics.",
      },
      {
        title: "Contribution Analysis & Reward Distribution",
        description:
          "Developed and evaluated an offline adaptive reward framework using Shapley values and the Gini index. The framework combines basic participation rewards with contribution-based bonuses and measures how participant updates affect model performance.",
      },
    ],

    metrics: [
      {
        value: "2,995",
        label: "Human-Rated Projects",
      },
      {
        value: "16,462",
        label: "Auxiliary CADT Records",
      },
      {
        value: "0.7036",
        label: "Centralized Macro-F1",
      },
      {
        value: "0.5542",
        label: "Federated Macro-F1",
      },
    ],

    results:
      "The experiments showed that centralized XGBoost achieved stronger average predictive performance than agency-based federated training. Reliability-aware filtering recovered much of the performance lost when raw pseudo-labeled CADT records were introduced, reaching a Macro-F1 of 0.5844 compared with 0.5839 for the matched human-only baseline.",

    technologies: [
      "Python",
      "XGBoost",
      "Federated Learning",
      "Flower-compatible Components",
      "Pandas",
      "Scikit-learn",
      "Pseudo-labeling",
      "Shapley Values",
      "Gini Index",
      "Blockchain",
    ],
  },
  hackathons: [
    {
      title: "Hack Western 5",
      dates: "November 23rd - 25th, 2018",
      location: "London, Ontario",
      description:
        "Developed a mobile application which delivered bedtime stories to children using augmented reality.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-western.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [],
    },
    {
      title: "Hack The North",
      dates: "September 14th - 16th, 2018",
      location: "Waterloo, Ontario",
      description:
        "Developed a mobile application which delivers university campus wide events in real time to all students.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-north.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2019/mlh-trust-badge-2019-white.svg",
      links: [],
    },
    {
      title: "FirstNet Public Safety Hackathon",
      dates: "March 23rd - 24th, 2018",
      location: "San Francisco, California",
      description:
        "Developed a mobile application which communcicates a victims medical data from inside an ambulance to doctors at hospital.",
      icon: "public",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/firstnet.png",
      links: [],
    },
    {
      title: "DeveloperWeek Hackathon",
      dates: "February 3rd - 4th, 2018",
      location: "San Francisco, California",
      description:
        "Developed a web application which aggregates social media data regarding cryptocurrencies and predicts future prices.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/developer-week.jpg",
      links: [
        {
          title: "Github",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/cryptotrends/cryptotrends",
        },
      ],
    },
    {
      title: "HackDavis",
      dates: "January 20th - 21st, 2018",
      location: "Davis, California",
      description:
        "Developed a mobile application which allocates a daily carbon emission allowance to users to move towards a sustainable environment.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-davis.png",
      win: "Best Data Hack",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2018/white.svg",
      links: [
        {
          title: "Devpost",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devpost.com/software/my6footprint",
        },
        {
          title: "ML",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Wallet6/my6footprint-machine-learning",
        },
        {
          title: "iOS",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Wallet6/CarbonWallet",
        },
        {
          title: "Server",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Wallet6/wallet6-server",
        },
      ],
    },
    {
      title: "ETH Waterloo",
      dates: "October 13th - 15th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed a blockchain application for doctors and pharmacists to perform trustless transactions and prevent overdosage in patients.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/eth-waterloo.png",
      links: [
        {
          title: "Organization",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/ethdocnet",
        },
      ],
    },
    {
      title: "Hack The North",
      dates: "September 15th - 17th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed a virtual reality application allowing users to see themselves in third person.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-north.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Streamer Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/justinmichaud/htn2017",
        },
        {
          title: "Client Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/RTSPClient",
        },
      ],
    },
    {
      title: "Hack The 6ix",
      dates: "August 26th - 27th, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed an open platform for people shipping items to same place to combine shipping costs and save money.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-the-6ix.jpg",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/ShareShip/ShareShip",
        },
        {
          title: "Site",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://share-ship.herokuapp.com/",
        },
      ],
    },
    {
      title: "Stupid Hack Toronto",
      dates: "July 23rd, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed a chrome extension which tracks which facebook profiles you have visited and immediately texts your girlfriend if you visited another girls page.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/stupid-hackathon.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/nsagirlfriend/nsagirlfriend",
        },
      ],
    },
    {
      title: "Global AI Hackathon - Toronto",
      dates: "June 23rd - 25th, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed a python library which can be imported to any python game and change difficulty of the game based on real time emotion of player. Uses OpenCV and webcam for facial recognition, and a custom Machine Learning Model trained on a [Kaggle Emotion Dataset](https://www.kaggle.com/c/challenges-in-representation-learning-facial-expression-recognition-challenge/leaderboard) using [Tensorflow](https://www.tensorflow.org/Tensorflow) and [Keras](https://keras.io/). This project recieved 1st place prize at the Global AI Hackathon - Toronto and was also invited to demo at [NextAI Canada](https://www.nextcanada.com/next-ai).",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/global-ai-hackathon.jpg",
      win: "1st Place Winner",
      links: [
        {
          title: "Article",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://syncedreview.com/2017/06/26/global-ai-hackathon-in-toronto/",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/TinySamosas/",
        },
      ],
    },
    {
      title: "McGill AI for Social Innovation Hackathon",
      dates: "June 17th - 18th, 2017",
      location: "Montreal, Quebec",
      description:
        "Developed realtime facial microexpression analyzer using AI",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/ai-for-social-good.jpg",
      links: [],
    },
    {
      title: "Open Source Circular Economy Days Hackathon",
      dates: "June 10th, 2017",
      location: "Toronto, Ontario",
      description:
        "Developed a custom admin interface for food waste startup <a href='http://genecis.co/'>Genecis</a> to manage their data and provide analytics.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/open-source-circular-economy-days.jpg",
      win: "1st Place Winner",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/genecis",
        },
      ],
    },
    {
      title: "Make School's Student App Competition 2017",
      dates: "May 19th - 21st, 2017",
      location: "International",
      description: "Improved PocketDoc and submitted to online competition",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/make-school-hackathon.png",
      win: "Top 10 Finalist | Honourable Mention",
      links: [
        {
          title: "Medium Article",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://medium.com/make-school/the-winners-of-make-schools-student-app-competition-2017-a6b0e72f190a",
        },
        {
          title: "Devpost",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devpost.com/software/pocketdoc-react-native",
        },
        {
          title: "YouTube",
          icon: <Icons.youtube className="h-4 w-4" />,
          href: "https://www.youtube.com/watch?v=XwFdn5Rmx68",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
    {
      title: "HackMining",
      dates: "May 12th - 14th, 2017",
      location: "Toronto, Ontario",
      description: "Developed neural network to optimize a mining process",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/hack-mining.png",
      links: [],
    },
    {
      title: "Waterloo Equithon",
      dates: "May 5th - 7th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed Pocketdoc, an app in which you take a picture of a physical wound, and the app returns common solutions or cures to the injuries or diseases.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/waterloo-equithon.png",
      links: [
        {
          title: "Devpost",
          icon: <Icons.globe className="h-4 w-4" />,
          href: "https://devpost.com/software/pocketdoc-react-native",
        },
        {
          title: "YouTube",
          icon: <Icons.youtube className="h-4 w-4" />,
          href: "https://www.youtube.com/watch?v=XwFdn5Rmx68",
        },
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/pocketdoc-react-native",
        },
      ],
    },
    {
      title: "SpaceApps Waterloo",
      dates: "April 28th - 30th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed Earthwatch, a web application which allows users in a plane to virtually see important points of interest about the world below them. They can even choose to fly away from their route and then fly back if they choose. Special thanks to CesiumJS for providing open source world and plane models.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/space-apps.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/earthwatch",
        },
      ],
    },
    {
      title: "MHacks 9",
      dates: "March 24th - 26th, 2017",
      location: "Ann Arbor, Michigan",
      description:
        "Developed Super Graphic Air Traffic, a VR website made to introduce people to the world of air traffic controlling. This project was built completely using THREE.js as well as a node backend server.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/mhacks-9.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/threejs-planes",
        },
      ],
    },
    {
      title: "StartHacks I",
      dates: "March 4th - 5th, 2017",
      location: "Waterloo, Ontario",
      description:
        "Developed at StartHacks 2017, Recipic is a mobile app which allows you to take pictures of ingredients around your house, and it will recognize those ingredients using ClarifAI image recognition API and return possible recipes to make. Recipic recieved 1st place at the hackathon for best pitch and hack.",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/starthacks.png",
      win: "1st Place Winner",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source (Mobile)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/mattBlackDesign/recipic-ionic",
        },
        {
          title: "Source (Server)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/mattBlackDesign/recipic-rails",
        },
      ],
    },
    {
      title: "QHacks II",
      dates: "February 3rd - 5th, 2017",
      location: "Kingston, Ontario",
      description:
        "Developed a mobile game which enables city-wide manhunt with random lobbies",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/qhacks.png",
      mlh: "https://s3.amazonaws.com/logged-assets/trust-badge/2017/white.svg",
      links: [
        {
          title: "Source (Mobile)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/dillionverma/human-huntr-react-native",
        },
        {
          title: "Source (API)",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/mattBlackDesign/human-huntr-rails",
        },
      ],
    },
    {
      title: "Terrible Hacks V",
      dates: "November 26th, 2016",
      location: "Waterloo, Ontario",
      description:
        "Developed a mock of Windows 11 with interesting notifications and functionality",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/terrible-hacks-v.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/justinmichaud/TerribleHacks2016-Windows11",
        },
      ],
    },
    {
      title: "Portal Hackathon",
      dates: "October 29, 2016",
      location: "Kingston, Ontario",
      description:
        "Developed an internal widget for uploading assignments using Waterloo's portal app",
      image:
        "https://pub-83c5db439b40468498f97946200806f7.r2.dev/hackline/portal-hackathon.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/UWPortalSDK/crowmark",
        },
      ],
    },
  ],
} as const;
