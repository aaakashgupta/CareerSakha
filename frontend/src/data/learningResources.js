
const createYouTubeSearch = (query) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;

const makeResource = (subject, hindiChannel, englishChannel) => ({
  hindi: {
    title: `${subject} - Hindi Learning`,
    channel: hindiChannel,
    language: "Hindi",
    url: createYouTubeSearch(
      `${hindiChannel} ${subject} complete course Hindi playlist`
    ),
    resourceType: "playlist-search",
    verificationStatus: "pending",
  },
  english: {
    title: `${subject} - English Learning`,
    channel: englishChannel,
    language: "English",
    url: createYouTubeSearch(
      `${englishChannel} ${subject} complete course English playlist`
    ),
    resourceType: "playlist-search",
    verificationStatus: "pending",
  },
});

/*
 * Priority learning resources.
 * These are targeted YouTube searches, not verified playlist URLs.
 * A resource is marked verified only after its exact playlist is checked.
 */
const priorityResources = {
  "Frontend Development": {
    hindi: "CodeWithHarry HTML CSS JavaScript React complete course Hindi",
    english: "freeCodeCamp frontend development HTML CSS JavaScript React full course",
  },
  "Backend Development": {
    hindi: "Hitesh Choudhary Node.js Express backend development Hindi",
    english: "Traversy Media Node.js Express backend development full course",
  },
  "Full Stack Development": {
    hindi: "Chai aur Code MERN stack full course Hindi",
    english: "The Net Ninja MERN stack full course",
  },
  "Software Development Engineer": {
    hindi: "Apna College DSA placement preparation Hindi",
    english: "NeetCode data structures algorithms interview preparation",
  },
  "Java Development": {
    hindi: "Telusko Java complete course Hindi",
    english: "Java Brains Java programming complete course",
  },
  "Python Development": {
    hindi: "CodeWithHarry Python complete course Hindi",
    english: "Corey Schafer Python programming complete course",
  },
  "C / C++ Programming": {
    hindi: "Jenny's Lectures C C++ programming complete course Hindi",
    english: "freeCodeCamp C C++ programming full course",
  },
  "Data Analytics": {
    hindi: "Codebasics Excel SQL Power BI data analytics Hindi",
    english: "Alex The Analyst data analytics bootcamp",
  },
  "Data Science": {
    hindi: "CampusX data science Python machine learning Hindi",
    english: "freeCodeCamp data science Python full course",
  },
  "AI Engineer": {
    hindi: "Krish Naik artificial intelligence generative AI Hindi",
    english: "DeepLearning.AI AI engineering courses",
  },
  "Machine Learning Engineer": {
    hindi: "CampusX machine learning complete course Hindi",
    english: "StatQuest machine learning complete course",
  },
  "Cyber Security Analyst": {
    hindi: "Gate Smashers cyber security networking Hindi",
    english: "Professor Messer Security Plus training",
  },
  "Cloud Engineer": {
    hindi: "Technical Guftgu cloud computing AWS Hindi",
    english: "freeCodeCamp cloud computing full course",
  },
  "DevOps Engineer": {
    hindi: "Abhishek Veeramalla DevOps complete course Hindi",
    english: "TechWorld with Nana DevOps complete course",
  },
  "Git & GitHub": {
    hindi: "CodeWithHarry Git GitHub complete course Hindi",
    english: "freeCodeCamp Git and GitHub full course",
  },
};

const makeDomainResource = (domainName, language, channel) => {
  const priorityQuery = priorityResources[domainName]?.[language.toLowerCase()];

  return {
    title: `${domainName} Complete ${language} Learning`,
    channel,
    language,
    url: createYouTubeSearch(
      priorityQuery ||
        `${channel} ${domainName} complete course ${language} playlist`
    ),
    resourceType: "playlist-search",
    verificationStatus: "pending",
  };
};

const domainDefinitions = [
  {
    name: "Frontend Development",
    category: "Software Development",
    icon: "Monitor",
    topics: ["HTML", "CSS", "JavaScript", "React"],
    hindi: "CodeWithHarry",
    english: "freeCodeCamp",
  },
  {
    name: "Backend Development",
    category: "Software Development",
    icon: "Server",
    topics: ["Node.js", "Express.js", "Python", "Java", "REST APIs"],
    hindi: "Hitesh Choudhary",
    english: "Traversy Media",
  },
  {
    name: "Full Stack Development",
    category: "Software Development",
    icon: "Layers",
    topics: ["MERN Stack", "Databases", "Authentication", "Deployment"],
    hindi: "Chai aur Code",
    english: "The Net Ninja",
  },
  {
    name: "Software Development Engineer",
    category: "Software Development",
    icon: "Code",
    topics: ["DSA", "OOP", "System Design", "Problem Solving"],
    hindi: "Apna College",
    english: "NeetCode",
  },
  {
    name: "Java Development",
    category: "Software Development",
    icon: "Coffee",
    topics: ["Core Java", "OOP", "Collections", "Spring Boot"],
    hindi: "Telusko",
    english: "Java Brains",
  },
  {
    name: "Python Development",
    category: "Software Development",
    icon: "Code2",
    topics: ["Python", "OOP", "Django", "FastAPI"],
    hindi: "CodeWithHarry",
    english: "Corey Schafer",
  },
  {
    name: "C / C++ Programming",
    category: "Software Development",
    icon: "Code",
    topics: ["C Programming", "C++", "Pointers", "OOP"],
    hindi: "Jenny's Lectures",
    english: "freeCodeCamp",
  },
  {
    name: ".NET Development",
    category: "Software Development",
    icon: "Boxes",
    topics: ["C#", ".NET", "ASP.NET Core", "Entity Framework"],
    hindi: "Harsha Vardhan",
    english: "dotNET",
  },
  {
    name: "PHP Development",
    category: "Software Development",
    icon: "Code",
    topics: ["PHP", "MySQL", "Laravel", "APIs"],
    hindi: "WsCube Tech",
    english: "Traversy Media",
  },
  {
    name: "WordPress Development",
    category: "Software Development",
    icon: "Globe",
    topics: ["WordPress", "Themes", "Plugins", "WooCommerce"],
    hindi: "WsCube Tech",
    english: "Ferdy Korpershoek",
  },
  {
    name: "API Development",
    category: "Software Development",
    icon: "Network",
    topics: ["REST APIs", "JSON", "Authentication", "Postman"],
    hindi: "Hitesh Choudhary",
    english: "Traversy Media",
  },
  {
    name: "Data Analytics",
    category: "Data & Analytics",
    icon: "ChartNoAxesCombined",
    topics: ["Excel", "SQL", "Power BI", "Tableau"],
    hindi: "Codebasics",
    english: "Alex The Analyst",
  },
  {
    name: "Data Science",
    category: "Data & Analytics",
    icon: "Database",
    topics: ["Python", "Statistics", "Pandas", "Machine Learning"],
    hindi: "CampusX",
    english: "freeCodeCamp",
  },
  {
    name: "Data Engineering",
    category: "Data & Analytics",
    icon: "Database",
    topics: ["Python", "SQL", "ETL", "Apache Spark"],
    hindi: "Codebasics",
    english: "Seattle Data Guy",
  },
  {
    name: "Business Analytics",
    category: "Data & Analytics",
    icon: "Briefcase",
    topics: ["Excel", "SQL", "Statistics", "Business Intelligence"],
    hindi: "WsCube Tech",
    english: "Alex The Analyst",
  },
  {
    name: "Business Intelligence",
    category: "Data & Analytics",
    icon: "ChartBar",
    topics: ["Power BI", "Tableau", "SQL", "Dashboards"],
    hindi: "Codebasics",
    english: "Guy in a Cube",
  },
  {
    name: "Database Administration",
    category: "Data & Analytics",
    icon: "Database",
    topics: ["DBMS", "MySQL", "PostgreSQL", "Database Security"],
    hindi: "Gate Smashers",
    english: "freeCodeCamp",
  },
  {
    name: "SQL Development",
    category: "Data & Analytics",
    icon: "Database",
    topics: ["SQL", "Joins", "Subqueries", "Stored Procedures"],
    hindi: "CodeWithHarry",
    english: "Alex The Analyst",
  },
  {
    name: "Big Data Engineering",
    category: "Data & Analytics",
    icon: "Database",
    topics: ["Hadoop", "Spark", "Kafka", "Big Data"],
    hindi: "Gate Smashers",
    english: "freeCodeCamp",
  },
  {
    name: "AI Engineer",
    category: "Artificial Intelligence",
    icon: "Brain",
    topics: ["Python", "Deep Learning", "LLMs", "Generative AI"],
    hindi: "Krish Naik",
    english: "DeepLearning.AI",
  },
  {
    name: "Machine Learning Engineer",
    category: "Artificial Intelligence",
    icon: "BrainCircuit",
    topics: ["ML Algorithms", "Model Training", "Evaluation", "Deployment"],
    hindi: "CampusX",
    english: "StatQuest",
  },
  {
    name: "Deep Learning Engineer",
    category: "Artificial Intelligence",
    icon: "Network",
    topics: ["Neural Networks", "CNN", "RNN", "Transformers"],
    hindi: "Krish Naik",
    english: "3Blue1Brown",
  },
  {
    name: "Prompt Engineer",
    category: "Artificial Intelligence",
    icon: "MessageSquareText",
    topics: ["Prompt Design", "Prompt Patterns", "LLM Evaluation", "AI Workflows"],
    hindi: "Krish Naik",
    english: "DeepLearning.AI",
  },
  {
    name: "Generative AI Engineer",
    category: "Artificial Intelligence",
    icon: "Sparkles",
    topics: ["Generative AI", "RAG", "LLMs", "AI Applications"],
    hindi: "CampusX",
    english: "freeCodeCamp",
  },
  {
    name: "NLP Engineer",
    category: "Artificial Intelligence",
    icon: "Languages",
    topics: ["NLP", "Text Processing", "Transformers", "Tokenization"],
    hindi: "Krish Naik",
    english: "Hugging Face",
  },
  {
    name: "Computer Vision Engineer",
    category: "Artificial Intelligence",
    icon: "Eye",
    topics: ["OpenCV", "Image Processing", "CNN", "Object Detection"],
    hindi: "CampusX",
    english: "freeCodeCamp",
  },
  {
    name: "LLM Engineer",
    category: "Artificial Intelligence",
    icon: "Bot",
    topics: ["LLMs", "Fine Tuning", "RAG", "Vector Databases"],
    hindi: "Krish Naik",
    english: "DeepLearning.AI",
  },
  {
    name: "MLOps Engineer",
    category: "Artificial Intelligence",
    icon: "Workflow",
    topics: ["ML Pipelines", "MLflow", "Model Deployment", "Monitoring"],
    hindi: "CampusX",
    english: "DataTalksClub",
  },
  {
    name: "AI Automation Specialist",
    category: "Artificial Intelligence",
    icon: "Workflow",
    topics: ["AI Automation", "APIs", "n8n", "Workflow Design"],
    hindi: "WsCube Tech",
    english: "freeCodeCamp",
  },
  {
    name: "Cyber Security Analyst",
    category: "Cyber Security",
    icon: "Shield",
    topics: ["Networking", "Linux", "Security Fundamentals", "SOC"],
    hindi: "Gate Smashers",
    english: "Professor Messer",
  },
  {
    name: "Ethical Hacker",
    category: "Cyber Security",
    icon: "ShieldCheck",
    topics: ["Linux", "Networking", "Ethical Hacking", "Lab Practice"],
    hindi: "Technical Guftgu",
    english: "NetworkChuck",
  },
  {
    name: "Penetration Tester",
    category: "Cyber Security",
    icon: "Bug",
    topics: ["Web Security", "Burp Suite", "OWASP", "Penetration Testing"],
    hindi: "Technical Guftgu",
    english: "The Cyber Mentor",
  },
  {
    name: "Security Engineer",
    category: "Cyber Security",
    icon: "Shield",
    topics: ["Network Security", "Cloud Security", "Security Architecture"],
    hindi: "Gate Smashers",
    english: "Professor Messer",
  },
  {
    name: "Network Security",
    category: "Cyber Security",
    icon: "Network",
    topics: ["Networking", "Firewalls", "VPN", "Network Monitoring"],
    hindi: "Gate Smashers",
    english: "Practical Networking",
  },
  {
    name: "SOC Analyst",
    category: "Cyber Security",
    icon: "Activity",
    topics: ["SIEM", "Log Analysis", "Incident Response", "Threat Detection"],
    hindi: "Technical Guftgu",
    english: "Security Blue Team",
  },
  {
    name: "Digital Forensics",
    category: "Cyber Security",
    icon: "Search",
    topics: ["Forensics", "Evidence Handling", "Incident Investigation"],
    hindi: "Gate Smashers",
    english: "13Cubed",
  },
  {
    name: "Cloud Engineer",
    category: "Cloud & DevOps",
    icon: "Cloud",
    topics: ["Cloud Fundamentals", "Networking", "Storage", "Deployment"],
    hindi: "Technical Guftgu",
    english: "freeCodeCamp",
  },
  {
    name: "AWS Engineer",
    category: "Cloud & DevOps",
    icon: "Cloud",
    topics: ["AWS EC2", "S3", "IAM", "Lambda"],
    hindi: "Technical Guftgu",
    english: "Amazon Web Services",
  },
  {
    name: "Azure Engineer",
    category: "Cloud & DevOps",
    icon: "Cloud",
    topics: ["Azure Fundamentals", "Virtual Machines", "Networking"],
    hindi: "Technical Guftgu",
    english: "Microsoft Azure",
  },
  {
    name: "Google Cloud Engineer",
    category: "Cloud & DevOps",
    icon: "Cloud",
    topics: ["GCP", "Compute Engine", "Cloud Storage", "Kubernetes"],
    hindi: "Technical Guftgu",
    english: "Google Cloud Tech",
  },
  {
    name: "DevOps Engineer",
    category: "Cloud & DevOps",
    icon: "Workflow",
    topics: ["Git", "Docker", "Kubernetes", "CI/CD"],
    hindi: "Abhishek Veeramalla",
    english: "TechWorld with Nana",
  },
  {
    name: "Site Reliability Engineer",
    category: "Cloud & DevOps",
    icon: "Activity",
    topics: ["Linux", "Monitoring", "Incident Management", "Automation"],
    hindi: "Abhishek Veeramalla",
    english: "Google Cloud Tech",
  },
  {
    name: "Kubernetes Engineer",
    category: "Cloud & DevOps",
    icon: "Boxes",
    topics: ["Containers", "Kubernetes", "Helm", "Cluster Management"],
    hindi: "Abhishek Veeramalla",
    english: "TechWorld with Nana",
  },
  {
    name: "Infrastructure Engineer",
    category: "Cloud & DevOps",
    icon: "Server",
    topics: ["Linux", "Networking", "Virtualization", "Infrastructure as Code"],
    hindi: "Technical Guftgu",
    english: "freeCodeCamp",
  },
  {
    name: "Android Development",
    category: "App Development",
    icon: "Smartphone",
    topics: ["Kotlin", "Android Studio", "Jetpack Compose", "APIs"],
    hindi: "Philipp Lackner",
    english: "Philipp Lackner",
  },
  {
    name: "iOS Development",
    category: "App Development",
    icon: "Smartphone",
    topics: ["Swift", "SwiftUI", "Xcode", "iOS Apps"],
    hindi: "CodeWithChris",
    english: "CodeWithChris",
  },
  {
    name: "Flutter Development",
    category: "App Development",
    icon: "Smartphone",
    topics: ["Dart", "Flutter Widgets", "Firebase", "App Deployment"],
    hindi: "WsCube Tech",
    english: "Flutter",
  },
  {
    name: "React Native Development",
    category: "App Development",
    icon: "Smartphone",
    topics: ["React Native", "Expo", "Navigation", "Mobile APIs"],
    hindi: "Hitesh Choudhary",
    english: "The Net Ninja",
  },
  {
    name: "Desktop Application Development",
    category: "App Development",
    icon: "Monitor",
    topics: ["Electron", "JavaFX", "Desktop UI", "Application Packaging"],
    hindi: "CodeWithHarry",
    english: "freeCodeCamp",
  },
  {
    name: "Game Development",
    category: "App Development",
    icon: "Gamepad2",
    topics: ["Unity", "C#", "Game Physics", "Game Design"],
    hindi: "CodeWithHarry",
    english: "Brackeys",
  },
  {
    name: "Blockchain Development",
    category: "App Development",
    icon: "Blocks",
    topics: ["Blockchain", "Solidity", "Smart Contracts", "Web3"],
    hindi: "Code Eater",
    english: "Patrick Collins",
  },
  {
    name: "Web3 Development",
    category: "App Development",
    icon: "Globe",
    topics: ["Ethereum", "Solidity", "Smart Contracts", "DApps"],
    hindi: "Code Eater",
    english: "Patrick Collins",
  },
  {
    name: "UI/UX Design",
    category: "Design & Testing",
    icon: "Palette",
    topics: ["Figma", "Wireframing", "Prototyping", "Design Systems"],
    hindi: "Design Pilot",
    english: "Mizko",
  },
  {
    name: "Product Design",
    category: "Design & Testing",
    icon: "PenTool",
    topics: ["Product Thinking", "UX Research", "Design Systems", "Prototyping"],
    hindi: "Design Pilot",
    english: "Mizko",
  },
  {
    name: "Software Testing",
    category: "Design & Testing",
    icon: "TestTube",
    topics: ["Testing Fundamentals", "Test Cases", "Bug Reporting", "API Testing"],
    hindi: "Testing Shastra",
    english: "Automation Step by Step",
  },
  {
    name: "Automation Testing",
    category: "Design & Testing",
    icon: "Bot",
    topics: ["Selenium", "Playwright", "Cypress", "Automation Frameworks"],
    hindi: "SDET-QA",
    english: "Automation Step by Step",
  },
  {
    name: "QA Engineer",
    category: "Design & Testing",
    icon: "ClipboardCheck",
    topics: ["Manual Testing", "Automation", "API Testing", "QA Process"],
    hindi: "Testing Shastra",
    english: "freeCodeCamp",
  },
  {
    name: "Performance Testing",
    category: "Design & Testing",
    icon: "Gauge",
    topics: ["Load Testing", "JMeter", "Performance Monitoring", "Stress Testing"],
    hindi: "Testing Shastra",
    english: "freeCodeCamp",
  },
  {
    name: "Data Structures & Algorithms",
    category: "Core Computer Science",
    icon: "Binary",
    topics: ["Arrays", "Linked Lists", "Trees", "Graphs", "Dynamic Programming"],
    hindi: "CodeHelp",
    english: "NeetCode",
  },
  {
    name: "Operating Systems",
    category: "Core Computer Science",
    icon: "MonitorCog",
    topics: ["Processes", "Threads", "Memory Management", "Scheduling"],
    hindi: "Gate Smashers",
    english: "Neso Academy",
  },
  {
    name: "Computer Networks",
    category: "Core Computer Science",
    icon: "Network",
    topics: ["OSI Model", "TCP/IP", "Routing", "Network Protocols"],
    hindi: "Gate Smashers",
    english: "Neso Academy",
  },
  {
    name: "DBMS",
    category: "Core Computer Science",
    icon: "Database",
    topics: ["ER Model", "Normalization", "Transactions", "SQL"],
    hindi: "Gate Smashers",
    english: "Neso Academy",
  },
  {
    name: "Computer Architecture",
    category: "Core Computer Science",
    icon: "Cpu",
    topics: ["CPU", "Memory", "Instruction Sets", "Pipelining"],
    hindi: "Gate Smashers",
    english: "Neso Academy",
  },
  {
    name: "Compiler Design",
    category: "Core Computer Science",
    icon: "Code",
    topics: ["Lexical Analysis", "Parsing", "Syntax Trees", "Code Generation"],
    hindi: "Gate Smashers",
    english: "Neso Academy",
  },
  {
    name: "Software Engineering",
    category: "Core Computer Science",
    icon: "Workflow",
    topics: ["SDLC", "Agile", "Design Patterns", "Software Architecture"],
    hindi: "Gate Smashers",
    english: "freeCodeCamp",
  },
  {
    name: "Git & GitHub",
    category: "Core Computer Science",
    icon: "GitBranch",
    topics: ["Git Basics", "Branches", "GitHub", "Pull Requests", "Collaboration"],
    hindi: "CodeWithHarry",
    english: "freeCodeCamp",
  },
  {
    name: "IT Support Engineer",
    category: "IT Operations",
    icon: "Headset",
    topics: ["Computer Hardware", "Windows", "Troubleshooting", "Networking"],
    hindi: "MySirG",
    english: "Professor Messer",
  },
  {
    name: "System Administrator",
    category: "IT Operations",
    icon: "Server",
    topics: ["Linux", "Windows Server", "User Management", "System Monitoring"],
    hindi: "Technical Guftgu",
    english: "Learn Linux TV",
  },
  {
    name: "Network Engineer",
    category: "IT Operations",
    icon: "Network",
    topics: ["Networking", "Routing", "Switching", "Cisco Fundamentals"],
    hindi: "Gate Smashers",
    english: "Jeremy's IT Lab",
  },
  {
    name: "Technical Support Engineer",
    category: "IT Operations",
    icon: "Headset",
    topics: ["Troubleshooting", "Networking", "Operating Systems", "Communication"],
    hindi: "MySirG",
    english: "Professor Messer",
  },
  {
    name: "Technical Business Analyst",
    category: "IT Operations",
    icon: "BriefcaseBusiness",
    topics: ["Requirement Analysis", "SQL", "Documentation", "Agile"],
    hindi: "WsCube Tech",
    english: "freeCodeCamp",
  },
  {
    name: "IT Project Management",
    category: "IT Operations",
    icon: "ClipboardList",
    topics: ["Project Planning", "Agile", "Scrum", "Risk Management"],
    hindi: "WsCube Tech",
    english: "Project Management Institute",
  },
  {
    name: "Government IT Jobs",
    category: "IT Operations",
    icon: "Landmark",
    topics: ["DSA", "DBMS", "Operating Systems", "Networks", "Aptitude"],
    hindi: "Gate Smashers",
    english: "Neso Academy",
  },
];

const domainCatalog = domainDefinitions.map((domain, index) => ({
  id: `domain-${index + 1}`,
  name: domain.name,
  category: domain.category,
  icon: domain.icon,
  description: `Learn ${domain.name} from beginner to advanced level.`,
  topics: domain.topics,
  levels: ["Beginner", "Intermediate", "Advanced"],

  hindi: makeResource(domain.name, domain.hindi, domain.hindi),
  english: makeResource(domain.name, domain.english, domain.english),

  resources: {
    hindi: makeDomainResource(domain.name, "Hindi", domain.hindi),
    english: makeDomainResource(domain.name, "English", domain.english),
  },
}));

// Existing roadmap subjects remain supported.
const legacyResourceCatalog = {
  HTML: makeResource("HTML", "CodeWithHarry", "freeCodeCamp"),
  CSS: makeResource("CSS", "CodeWithHarry", "freeCodeCamp"),
  JavaScript: makeResource("JavaScript", "CodeWithHarry", "freeCodeCamp"),
  "Responsive Web Design": makeResource("Responsive Web Design", "Thapa Technical", "freeCodeCamp"),
  "Git & GitHub": makeResource("Git and GitHub", "CodeWithHarry", "freeCodeCamp"),
  "React Fundamentals": makeResource("React", "Thapa Technical", "Net Ninja"),
  "Components & Props": makeResource("React Components and Props", "Thapa Technical", "Net Ninja"),
  "React Hooks": makeResource("React Hooks", "CodeWithHarry", "Net Ninja"),
  "React Router": makeResource("React Router", "Thapa Technical", "Net Ninja"),
  "Tailwind CSS": makeResource("Tailwind CSS", "CodeWithHarry", "Net Ninja"),
  "API Integration": makeResource("API Integration", "Thapa Technical", "Traversy Media"),
  "Node.js": makeResource("Node.js", "CodeWithHarry", "freeCodeCamp"),
  "Express.js": makeResource("Express.js", "CodeWithHarry", "Traversy Media"),
  "REST APIs": makeResource("REST API Development", "CodeWithHarry", "Traversy Media"),
  "Authentication & JWT": makeResource("JWT Authentication", "CodeWithHarry", "Traversy Media"),
  Middleware: makeResource("Express Middleware", "CodeWithHarry", "Net Ninja"),
  MongoDB: makeResource("MongoDB", "CodeWithHarry", "freeCodeCamp"),
  Mongoose: makeResource("Mongoose", "CodeWithHarry", "Net Ninja"),
  "CRUD Operations": makeResource("MongoDB CRUD Operations", "CodeWithHarry", "Traversy Media"),
  "Database Relationships": makeResource("Database Relationships", "Gate Smashers", "freeCodeCamp"),
  "Database Security": makeResource("Database Security", "Gate Smashers", "freeCodeCamp"),
  DSA: makeResource("Data Structures and Algorithms", "Apna College", "freeCodeCamp"),
  "DSA Fundamentals": makeResource("Data Structures and Algorithms", "Apna College", "freeCodeCamp"),
  "Aptitude & Logical Reasoning": makeResource("Aptitude and Logical Reasoning", "CareerRide", "CareerVidz"),
  "SQL Queries": makeResource("SQL Queries", "CodeWithHarry", "freeCodeCamp"),
  "Operating Systems": makeResource("Operating System", "Gate Smashers", "Neso Academy"),
  "Computer Networks": makeResource("Computer Networks", "Gate Smashers", "Neso Academy"),
  "DBMS Fundamentals": makeResource("DBMS", "Gate Smashers", "Neso Academy"),
  Python: makeResource("Python Programming", "CodeWithHarry", "freeCodeCamp"),
  "Python Programming": makeResource("Python Programming", "CodeWithHarry", "freeCodeCamp"),
  "Machine Learning": makeResource("Machine Learning", "CampusX", "freeCodeCamp"),
  "Deep Learning": makeResource("Deep Learning", "CampusX", "freeCodeCamp"),
  "Artificial Intelligence": makeResource("Artificial Intelligence", "CampusX", "freeCodeCamp"),
  "Neural Networks": makeResource("Neural Networks", "CampusX", "freeCodeCamp"),
  "Natural Language Processing": makeResource("Natural Language Processing", "CampusX", "freeCodeCamp"),
  Statistics: makeResource("Statistics for Data Science", "CampusX", "freeCodeCamp"),
  "Data Analysis": makeResource("Data Analysis", "CampusX", "Alex The Analyst"),
  NumPy: makeResource("NumPy Python", "CampusX", "freeCodeCamp"),
  Pandas: makeResource("Pandas Python", "CampusX", "freeCodeCamp"),
  "Data Visualization": makeResource("Data Visualization", "CampusX", "freeCodeCamp"),
  "Cyber Security Fundamentals": makeResource("Cyber Security Fundamentals", "Gate Smashers", "Professor Messer"),
  Networking: makeResource("Computer Networking", "Gate Smashers", "Neso Academy"),
  Linux: makeResource("Linux Commands", "CodeWithHarry", "Learn Linux TV"),
  "Ethical Hacking": makeResource("Ethical Hacking Basics", "Technical Guftgu", "NetworkChuck"),
  "Web Security": makeResource("Web Application Security", "Gate Smashers", "freeCodeCamp"),
  Cryptography: makeResource("Cryptography Basics", "Gate Smashers", "Neso Academy"),
  "Cloud Computing": makeResource("Cloud Computing", "Gate Smashers", "freeCodeCamp"),
  AWS: makeResource("AWS Cloud Computing", "Technical Guftgu", "Amazon Web Services"),
  Azure: makeResource("Microsoft Azure Fundamentals", "Technical Guftgu", "Microsoft Azure"),
  "Cloud Deployment": makeResource("Cloud Deployment", "Technical Guftgu", "freeCodeCamp"),
  "DevOps Fundamentals": makeResource("DevOps Fundamentals", "Abhishek Veeramalla", "TechWorld with Nana"),
  "Computer Fundamentals": makeResource("Computer Fundamentals", "MySirG", "Neso Academy"),
  "Programming Fundamentals": makeResource("Programming Fundamentals", "CodeWithHarry", "freeCodeCamp"),
  "Computer Awareness": makeResource("Computer Awareness", "MySirG", "Neso Academy"),
  "General Aptitude": makeResource("General Aptitude", "CareerRide", "CareerVidz"),
  "Technical Interview Practice": makeResource("Technical Interview Questions", "Gate Smashers", "freeCodeCamp"),
  "Resume Building": makeResource("Resume Building for Freshers", "Apna College", "Indeed"),
  "LinkedIn Profile": makeResource("LinkedIn Profile for Students", "Apna College", "Indeed"),
  "Technical Interview": makeResource("Technical Interview Preparation", "Gate Smashers", "freeCodeCamp"),
  "HR Interview Questions": makeResource("HR Interview Questions", "CareerRide", "Indeed"),
  "Mock Interview": makeResource("Mock Interview for Freshers", "CareerRide", "Indeed"),
  "Communication Skills": makeResource("Communication Skills", "Skillopedia", "Oxford Online English"),
  "English Speaking": makeResource("English Speaking Practice", "English Connection", "BBC Learning English"),
};

const careerSubjects = {
  "Frontend Development": [
    "HTML", "CSS", "JavaScript", "Responsive Web Design", "Git & GitHub",
    "React Fundamentals", "Components & Props", "React Hooks", "React Router",
    "Tailwind CSS", "API Integration", "Personal Portfolio",
  ],
  "Backend Development": [
    "Programming Fundamentals", "JavaScript", "Node.js", "Express.js",
    "REST APIs", "Authentication & JWT", "Middleware", "MongoDB",
    "Mongoose", "CRUD Operations", "Database Relationships", "Database Security",
  ],
  "Full Stack Development": [
    "HTML", "CSS", "JavaScript", "React Fundamentals", "React Hooks",
    "React Router", "Tailwind CSS", "Node.js", "Express.js", "REST APIs",
    "Authentication & JWT", "MongoDB", "Mongoose", "Git & GitHub",
    "Deploy a Full-Stack Project",
  ],
  "AI / Machine Learning": [
    "Python", "Programming Fundamentals", "Statistics", "NumPy", "Pandas",
    "Machine Learning", "Deep Learning", "Artificial Intelligence",
    "Neural Networks", "Natural Language Processing",
  ],
  "Data Science": [
    "Python", "Statistics", "NumPy", "Pandas", "SQL Queries",
    "Data Analysis", "Data Visualization", "Machine Learning",
  ],
  "Cyber Security": [
    "Computer Networks", "Networking", "Linux", "Cyber Security Fundamentals",
    "Ethical Hacking", "Web Security", "Cryptography", "Programming Fundamentals",
  ],
  "Cloud Computing": [
    "Computer Networks", "Linux", "Cloud Computing", "AWS", "Azure",
    "Cloud Deployment", "DevOps Fundamentals", "Git & GitHub",
  ],
  "Government IT Jobs": [
    "Computer Fundamentals", "Programming Fundamentals", "DSA Fundamentals",
    "SQL Queries", "DBMS Fundamentals", "Operating Systems", "Computer Networks",
    "General Aptitude", "Aptitude & Logical Reasoning", "Communication Skills",
    "English Speaking",
  ],
};

export const learningResources = Object.fromEntries(
  Object.entries(careerSubjects).map(([career, subjects]) => [
    career,
    Object.fromEntries(
      subjects.map((subject) => [
        subject,
        legacyResourceCatalog[subject] || null,
      ])
    ),
  ])
);

// All career domains.
export const allCareerDomains = domainCatalog;

// Category list for Learning Hub filters.
export const domainCategories = [
  ...new Set(domainCatalog.map((domain) => domain.category)),
];

// Get complete domain details by name.
export const getDomainByName = (domainName) =>
  domainCatalog.find(
    (domain) => domain.name.toLowerCase() === domainName?.toLowerCase()
  ) || null;

// Get resources for a particular domain.
export const getDomainResources = (domainName) =>
  getDomainByName(domainName)?.resources || null;

// Existing Learning Roadmap helper – preserved.
export const getLearningResources = (career, subject) =>
  learningResources[career]?.[subject] ||
  legacyResourceCatalog[subject] ||
  null;

export default learningResources;
