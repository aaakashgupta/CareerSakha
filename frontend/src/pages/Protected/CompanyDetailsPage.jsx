import { useState } from "react";
import { useParams } from "react-router-dom";

const CompanyDetailsPage = () => {
  const { companyName } = useParams();
  const [activeTab, setActiveTab] = useState("about");
 
  const companyData = {
    google: {
      name: "Google",
      logo: "https://logo.clearbit.com/google.com",
      difficulty: "Hard",
      package: "₹60+ LPA",
      location: "California, USA",
      rounds: 5,
      about:
        "Google is one of the world's largest technology companies. It develops search, cloud computing, AI, Android, YouTube and many other products used by billions of people.",

      eligibility: {
        cgpa: "7.0+",
        branches: ["CSE", "IT", "ECE"],
        skills: [
          "DSA",
          "OOPs",
          "DBMS",
          "Operating System",
          "Computer Networks",
          "JavaScript",
          "React",
          "Node.js",
        ],
      },

            hiring: [
        "Online Assessment",
        "Technical Interview 1",
        "Technical Interview 2",
        "HR Interview",
      ],
    syllabus: {
      aptitude: [
        "Quantitative Aptitude",
        "Logical Reasoning",
        "Verbal Ability",
        "Data Interpretation",
      ],
      dsa: [
        "Arrays",
        "Strings",
        "Linked List",
        "Stack",
        "Queue",
        "Trees",
        "Graphs",
        "Heap",
        "Dynamic Programming",
        "Recursion",
        "Greedy",
      ],
      fundamentals: ["DBMS", "Operating System", "Computer Networks", "OOP"],

      web: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST API",
        "JWT Authentication",
      ],
    
      projects: [
        "Authentication System",
        "CRUD Project",
        "API Integration",
        "Deployment",
        "Git & GitHub",
      ],
    },

 pyqs: {
  technical: [
    "Explain React Virtual DOM.",
    "Difference between var, let and const.",
    "How does JWT Authentication work?",
    "Explain Event Loop in JavaScript.",
    "Difference between SQL and NoSQL.",
  ],
  dsa: [
    "Two Sum",
    "Merge Intervals",
    "Valid Parentheses",
    "LRU Cache",
    "Binary Tree Level Order Traversal",
  ],

  hr: [
    "Tell me about yourself.",
    "Why Google?",
    "Why should we hire you?",
    "Describe a challenging project.",
    "Where do you see yourself in 5 years?",
     ],
   },
},

    microsoft: {
      name: "Microsoft",
      logo: "https://logo.clearbit.com/microsoft.com",
      difficulty: "Medium-Hard",
      package: "₹45+ LPA",
      location: "Washington, USA",
      rounds: 4,
      about:
        "Microsoft develops Windows, Azure, Office, GitHub and AI products. It hires students for Software Development Engineer roles.",

      eligibility: {
        cgpa: "7.0+",
        branches: ["CSE", "IT"],
        skills: ["DSA", "DBMS", "OS", "CN", "JavaScript", "React"],
      },

      hiring: [
        "Online Assessment",
        "Technical Interview",
        "Manager Round",
        "HR Round",
      ],
       syllabus: {
      aptitude: [
        "Quantitative Aptitude",
        "Logical Reasoning",
        "Verbal Ability",
        "Data Interpretation",
      ],
      dsa: [
        "Arrays",
        "Strings",
        "Linked List",
        "Stack",
        "Queue",
        "Trees",
        "Graphs",
        "Heap",
        "Dynamic Programming",
        "Recursion",
        "Greedy",
      ],
      fundamentals: ["DBMS", "Operating System", "Computer Networks", "OOP"],

      web: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST API",
        "JWT Authentication",
      ],
    
      projects: [
        "Authentication System",
        "CRUD Project",
        "API Integration",
        "Deployment",
        "Git & GitHub",
      ],
    },
  
    
 pyqs: {
  technical: [
    "Explain React Virtual DOM.",
    "Difference between var, let and const.",
    "How does JWT Authentication work?",
    "Explain Event Loop in JavaScript.",
    "Difference between SQL and NoSQL.",
  ],
  dsa: [
    "Two Sum",
    "Merge Intervals",
    "Valid Parentheses",
    "LRU Cache",
    "Binary Tree Level Order Traversal",
  ],

  hr: [
    "Tell me about yourself.",
    "Why Google?",
    "Why should we hire you?",
    "Describe a challenging project.",
    "Where do you see yourself in 5 years?",
     ],
   },
    },

    amazon: {
      name: "Amazon",
      logo: "https://logo.clearbit.com/amazon.com",
      difficulty: "Medium",
      package: "₹40+ LPA",
      location: "Seattle, USA",
      rounds: 4,
      about:
        "Amazon is one of the world's largest e-commerce and cloud computing companies. It hires SDEs through OA and interview rounds.",

      eligibility: {
        cgpa: "6.5+",
        branches: ["CSE", "IT"],
        skills: ["DSA", "OOPs", "DBMS", "OS", "JavaScript", "SQL"],
      },

      hiring: [
        "Online Assessment",
        "Coding Interview",
        "Technical Interview",
        "HR Interview",
      ],
     
       syllabus: {
      aptitude: [
        "Quantitative Aptitude",
        "Logical Reasoning",
        "Verbal Ability",
        "Data Interpretation",
      ],
      dsa: [
        "Arrays",
        "Strings",
        "Linked List",
        "Stack",
        "Queue",
        "Trees",
        "Graphs",
        "Heap",
        "Dynamic Programming",
        "Recursion",
        "Greedy",
      ],
      fundamentals: ["DBMS", "Operating System", "Computer Networks", "OOP"],

      web: [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST API",
        "JWT Authentication",
      ],
    
      projects: [
        "Authentication System",
        "CRUD Project",
        "API Integration",
        "Deployment",
        "Git & GitHub",
      ],
    },
    
 pyqs: {
  technical: [
    "Explain React Virtual DOM.",
    "Difference between var, let and const.",
    "How does JWT Authentication work?",
    "Explain Event Loop in JavaScript.",
    "Difference between SQL and NoSQL.",
  ],
  dsa: [
    "Two Sum",
    "Merge Intervals",
    "Valid Parentheses",
    "LRU Cache",
    "Binary Tree Level Order Traversal",
  ],

  hr: [
    "Tell me about yourself.",
    "Why amazon?",
    "Why should we hire you?",
    "Describe a challenging project.",
    "Where do you see yourself in 5 years?",
      ],
   },
  },
  
apple: {
  name: "Apple",
  logo: "https://logo.clearbit.com/apple.com",
  difficulty: "Hard",
  package: "₹50+ LPA",
  location: "Cupertino, USA",
  rounds: 5,
  about:
    "Apple is one of the world's leading technology companies, known for products like iPhone, Mac, iPad, Apple Watch and services like iCloud. Apple hires Software Engineers with strong problem-solving and development skills.",

  eligibility: {
    cgpa: "7.0+",
    branches: ["CSE", "IT", "ECE"],
    skills: [
      "DSA",
      "OOPs",
      "DBMS",
      "Operating System",
      "Computer Networks",
      "JavaScript",
      "React",
      "Node.js",
    ],
  },

  hiring: [
    "Online Assessment",
    "Technical Interview 1",
    "Technical Interview 2",
    "Hiring Manager Round",
    "HR Round",
  ],

  syllabus: {
    aptitude: [
      "Quantitative Aptitude",
      "Logical Reasoning",
      "Verbal Ability",
      "Data Interpretation",
    ],

    dsa: [
      "Arrays",
      "Strings",
      "Linked List",
      "Stack",
      "Queue",
      "Trees",
      "Graphs",
      "Heap",
      "Dynamic Programming",
      "Recursion",
      "Greedy",
    ],

    fundamentals: [
      "DBMS",
      "Operating System",
      "Computer Networks",
      "OOP",
    ],

    web: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "REST API",
      "JWT Authentication",
    ],

    projects: [
      "Authentication System",
      "CRUD Project",
      "API Integration",
      "Deployment",
      "Git & GitHub",
    ],
  },

  pyqs: {
    technical: [
      "Explain React Virtual DOM.",
      "Difference between let, var and const.",
      "Explain Closures in JavaScript.",
      "What is Event Loop?",
      "Difference between SQL and NoSQL.",
    ],

    dsa: [
      "Two Sum",
      "Reverse Linked List",
      "Merge Intervals",
      "LRU Cache",
      "Binary Tree Level Order Traversal",
    ],

    hr: [
      "Tell me about yourself.",
      "Why Apple?",
      "Why should we hire you?",
      "Describe a challenging project.",
      "Where do you see yourself in 5 years?",
    ],
  },
},
meta: {
  name: "Meta",
  logo: "https://logo.clearbit.com/meta.com",
  difficulty: "Hard",
  package: "₹55+ LPA",
  location: "Menlo Park, California, USA",
  rounds: 5,

  about:
    "Meta is the parent company of Facebook, Instagram, WhatsApp and Threads. It hires Software Engineers with strong DSA, System Design and Full Stack Development skills.",

  eligibility: {
    cgpa: "7.0+",
    branches: ["CSE", "IT", "ECE"],
    skills: [
      "DSA",
      "JavaScript",
      "React",
      "Node.js",
      "DBMS",
      "Operating System",
      "Computer Networks",
      "OOPs"
    ],
  },

  hiring: [
    "Online Assessment",
    "Coding Interview",
    "Technical Interview",
    "System Design",
    "HR Interview",
  ],

  syllabus: {
    aptitude: [
      "Quantitative Aptitude",
      "Logical Reasoning",
      "Verbal Ability",
      "Data Interpretation"
    ],

    dsa: [
      "Arrays",
      "Strings",
      "Linked List",
      "Stack",
      "Queue",
      "Trees",
      "Graphs",
      "Heap",
      "Trie",
      "Dynamic Programming"
    ],

    fundamentals: [
      "DBMS",
      "Operating System",
      "Computer Networks",
      "OOP"
    ],

    web: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "REST API",
      "JWT"
    ],

    projects: [
      "Authentication System",
      "E-Commerce Website",
      "Chat Application",
      "REST API Project",
      "Deployment"
    ],
  },

  pyqs: {
    technical: [
      "What is React Fiber?",
      "Difference between useEffect and useLayoutEffect.",
      "Explain Event Loop.",
      "Difference between SQL and NoSQL.",
      "Explain REST API."
    ],

    dsa: [
      "Two Sum",
      "Merge Intervals",
      "LRU Cache",
      "Clone Graph",
      "Word Ladder"
    ],

    hr: [
      "Tell me about yourself.",
      "Why Meta?",
      "Describe your best project.",
      "How do you handle pressure?",
      "Why should we hire you?"
    ],
  },
},
adobe: {
  name: "Adobe",
  logo: "https://logo.clearbit.com/adobe.com",
  difficulty: "Medium-Hard",
  package: "₹45+ LPA",
  location: "San Jose, California, USA",
  rounds: 4,

  about:
    "Adobe develops creative software like Photoshop, Illustrator, Premiere Pro and Acrobat. It hires Software Development Engineers through coding and technical interviews.",

  eligibility: {
    cgpa: "7.0+",
    branches: ["CSE", "IT"],
    skills: [
      "DSA",
      "JavaScript",
      "React",
      "Node.js",
      "DBMS",
      "Operating System",
      "OOPs"
    ],
  },

  hiring: [
    "Online Assessment",
    "Coding Round",
    "Technical Interview",
    "HR Interview"
  ],

  syllabus: {
    aptitude: [
      "Quantitative Aptitude",
      "Logical Reasoning",
      "Verbal Ability"
    ],

    dsa: [
      "Arrays",
      "Strings",
      "Linked List",
      "Trees",
      "Graphs",
      "Dynamic Programming"
    ],

    fundamentals: [
      "DBMS",
      "Operating System",
      "Computer Networks",
      "OOP"
    ],

    web: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB"
    ],

    projects: [
      "CRUD Project",
      "Authentication",
      "REST API",
      "Deployment"
    ],
  },

  pyqs: {
    technical: [
      "Difference between let, var and const.",
      "Explain Closures.",
      "What is Hoisting?",
      "Difference between React and Angular.",
      "Explain JWT."
    ],

    dsa: [
      "Two Sum",
      "Valid Parentheses",
      "Reverse Linked List",
      "Binary Tree Traversal",
      "Merge Intervals"
    ],

    hr: [
      "Tell me about yourself.",
      "Why Adobe?",
      "Strengths and Weaknesses?",
      "Describe a challenge.",
      "Where do you see yourself in 5 years?"
    ],
  },
},
oracle: {
  name: "Oracle",
  logo: "https://logo.clearbit.com/oracle.com",
  difficulty: "Medium",
  package: "₹30+ LPA",
  location: "Austin, Texas, USA",
  rounds: 4,

  about:
    "Oracle is a leading enterprise software and cloud technology company. It develops databases, cloud infrastructure and business applications.",

  eligibility: {
    cgpa: "6.5+",
    branches: ["CSE", "IT", "ECE"],
    skills: [
      "DSA",
      "SQL",
      "DBMS",
      "JavaScript",
      "React",
      "Node.js",
      "Operating System",
      "OOPs"
    ],
  },

  hiring: [
    "Online Assessment",
    "Technical Interview",
    "Manager Round",
    "HR Interview"
  ],

  syllabus: {
    aptitude: [
      "Quantitative Aptitude",
      "Logical Reasoning",
      "Verbal Ability",
      "Data Interpretation"
    ],

    dsa: [
      "Arrays",
      "Strings",
      "Linked List",
      "Trees",
      "Graphs",
      "Stack",
      "Queue",
      "Dynamic Programming"
    ],

    fundamentals: [
      "DBMS",
      "Operating System",
      "Computer Networks",
      "OOP"
    ],

    web: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "REST API"
    ],

    projects: [
      "CRUD Project",
      "Authentication",
      "REST API",
      "Deployment"
    ],
  },

  pyqs: {
    technical: [
      "Explain DBMS Normalization.",
      "Difference between SQL and NoSQL.",
      "Explain REST API.",
      "Difference between React State and Props.",
      "Explain Closures."
    ],

    dsa: [
      "Two Sum",
      "Binary Search",
      "Merge Intervals",
      "LRU Cache",
      "Top K Frequent Elements"
    ],

    hr: [
      "Tell me about yourself.",
      "Why Oracle?",
      "Describe your project.",
      "Why should we hire you?",
      "Career goals?"
    ],
  },
},
deloitte: {
  name: "Deloitte",
  logo: "https://logo.clearbit.com/deloitte.com",
  difficulty: "Medium",
  package: "₹8–18 LPA",
  location: "Hyderabad, India",
  rounds: 3,

  about:
    "Deloitte is one of the world's largest consulting and professional services companies. It hires technology analysts and software developers across multiple domains.",

  eligibility: {
    cgpa: "6.0+",
    branches: [
      "CSE",
      "IT",
      "ECE",
      "EEE"
    ],
    skills: [
      "JavaScript",
      "SQL",
      "DBMS",
      "OOPs",
      "React",
      "Node.js",
      "Communication Skills"
    ],
  },

  hiring: [
    "Online Assessment",
    "Technical Interview",
    "HR Interview"
  ],

  syllabus: {
    aptitude: [
      "Quantitative Aptitude",
      "Logical Reasoning",
      "Verbal Ability"
    ],

    dsa: [
      "Arrays",
      "Strings",
      "Linked List",
      "Stack",
      "Queue"
    ],

    fundamentals: [
      "DBMS",
      "Operating System",
      "Computer Networks",
      "OOP"
    ],

    web: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB"
    ],

    projects: [
      "Portfolio Website",
      "Authentication System",
      "CRUD Application",
      "API Project"
    ],
  },

  pyqs: {
    technical: [
      "Difference between let and var.",
      "Explain JavaScript Closures.",
      "Difference between SQL and NoSQL.",
      "Explain REST API.",
      "What is React?"
    ],

    dsa: [
      "Palindrome",
      "Two Sum",
      "Binary Search",
      "Reverse Linked List",
      "Valid Parentheses"
    ],

    hr: [
      "Tell me about yourself.",
      "Why Deloitte?",
      "Strengths and Weaknesses.",
      "Are you ready to relocate?",
      "Why should we hire you?"
    ],
  },
},
tcs: {
  name: "TCS",
  logo: "https://logo.clearbit.com/tcs.com",
  difficulty: "Easy",
  package: "₹3.5–9 LPA",
  location: "Mumbai, India",
  rounds: 3,

  about:
    "Tata Consultancy Services (TCS) is one of the largest IT services and consulting companies. It hires freshers through the TCS National Qualifier Test (NQT) and campus placements.",

  eligibility: {
    cgpa: "6.0+",
    branches: ["CSE", "IT", "ECE", "EEE", "Mechanical"],
    skills: [
      "Programming Basics",
      "JavaScript",
      "SQL",
      "DBMS",
      "OOPs",
      "Communication Skills"
    ],
  },

  hiring: [
    "TCS NQT",
    "Technical Interview",
    "HR Interview"
  ],

  syllabus: {
    aptitude: [
      "Quantitative Aptitude",
      "Logical Reasoning",
      "Verbal Ability"
    ],

    dsa: [
      "Arrays",
      "Strings",
      "Searching",
      "Sorting",
      "Basic Recursion"
    ],

    fundamentals: [
      "DBMS",
      "Operating System",
      "Computer Networks",
      "OOP"
    ],

    web: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js"
    ],

    projects: [
      "Portfolio Website",
      "CRUD Application",
      "Authentication",
      "API Project"
    ],
  },

  pyqs: {
    technical: [
      "Difference between var, let and const.",
      "Explain OOP concepts.",
      "Difference between SQL and NoSQL.",
      "What is React?",
      "Explain REST API."
    ],

    dsa: [
      "Palindrome",
      "Two Sum",
      "Reverse String",
      "Binary Search",
      "Valid Parentheses"
    ],

    hr: [
      "Tell me about yourself.",
      "Why TCS?",
      "Strengths and Weaknesses.",
      "Are you ready to relocate?",
      "Why should we hire you?"
    ],
  },
},
infosys: {
  name: "Infosys",
  logo: "https://logo.clearbit.com/infosys.com",
  difficulty: "Easy-Medium",
  package: "₹4–10 LPA",
  location: "Bengaluru, India",
  rounds: 3,

  about:
    "Infosys is a global IT services and consulting company. It recruits fresh graduates through campus drives and the Infosys hiring process.",

  eligibility: {
    cgpa: "6.0+",
    branches: ["CSE", "IT", "ECE", "EEE"],
    skills: [
      "Programming",
      "SQL",
      "DBMS",
      "OOPs",
      "JavaScript",
      "Problem Solving"
    ],
  },

  hiring: [
    "Online Assessment",
    "Technical Interview",
    "HR Interview"
  ],

  syllabus: {
    aptitude: [
      "Quantitative Aptitude",
      "Logical Reasoning",
      "Verbal Ability"
    ],

    dsa: [
      "Arrays",
      "Strings",
      "Linked List",
      "Searching",
      "Sorting"
    ],

    fundamentals: [
      "DBMS",
      "Operating System",
      "Computer Networks",
      "OOP"
    ],

    web: [
      "HTML",
      "CSS",
      "JavaScript",
      "React",
      "Node.js",
      "Express",
      "MongoDB"
    ],

    projects: [
      "Portfolio Website",
      "Authentication System",
      "CRUD Application",
      "REST API"
    ],
  },

  pyqs: {
    technical: [
      "Explain JavaScript Closures.",
      "Difference between == and ===.",
      "Difference between SQL and NoSQL.",
      "What is React Virtual DOM?",
      "Explain Event Loop."
    ],

    dsa: [
      "Two Sum",
      "Reverse Linked List",
      "Merge Intervals",
      "Binary Search",
      "Valid Parentheses"
    ],

    hr: [
      "Tell me about yourself.",
      "Why Infosys?",
      "Describe your project.",
      "Where do you see yourself in 5 years?",
      "Why should we hire you?"
    ],
  },
},
    };


  const currentCompany = companyData[companyName];

  if (!currentCompany) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">Company Not Found</h1>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      {/* Header */}

      <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <div className="flex flex-col lg:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-6">
            <img
              src={currentCompany.logo}
              alt={currentCompany.name}
              className="w-24 h-24 rounded-xl border p-2"
            />

            <div>
              <h1 className="text-4xl font-bold">{currentCompany.name}</h1>

              <p className="text-gray-600 mt-2">📍 {currentCompany.location}</p>

              <p className="text-gray-600">
                ⭐ Difficulty : {currentCompany.difficulty}
              </p>

              <p className="text-gray-600">
                💰 Package : {currentCompany.package}
              </p>

              <p className="text-gray-600">
                📝 Interview Rounds : {currentCompany.rounds}
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <button className="bg-blue-600 text-white px-6 py-3 rounded-xl hover:bg-blue-700">
              Apply Now
            </button>

            <button className="bg-green-600 text-white px-6 py-3 rounded-xl hover:bg-green-700">
              Mock Interview
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}

      <div className="max-w-6xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow p-6 text-center">
          <h3 className="text-gray-500">Package</h3>
          <p className="text-2xl font-bold mt-2">{currentCompany.package}</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 text-center">
          <h3 className="text-gray-500">Difficulty</h3>
          <p className="text-2xl font-bold mt-2">{currentCompany.difficulty}</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 text-center">
          <h3 className="text-gray-500">Rounds</h3>
          <p className="text-2xl font-bold mt-2">{currentCompany.rounds}</p>
        </div>

        <div className="bg-white rounded-xl shadow p-6 text-center">
          <h3 className="text-gray-500">Location</h3>
          <p className="text-xl font-bold mt-2">{currentCompany.location}</p>
        </div>
      </div>

      {/* Tabs */}

      <div className="max-w-6xl mx-auto mt-8 bg-white rounded-xl shadow p-4 flex flex-wrap gap-3">
        {[
          "about",
          "eligibility",
          "hiring",
          "syllabus",
          "pyqs",
          "resources",
          "mock",
        ].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-lg capitalize ${
              activeTab === tab ? "bg-blue-600 text-white" : "bg-gray-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>
      {/* Content */}

      <div className="max-w-6xl mx-auto mt-8 bg-white rounded-xl shadow-lg p-8">
        {activeTab === "about" && (
          <>
            <h2 className="text-2xl font-bold mb-4">About Company</h2>
            <p className="text-gray-700 leading-8">{currentCompany.about}</p>
          </>
        )}

        {activeTab === "eligibility" && (
          <>
            <h2 className="text-2xl font-bold mb-4">Eligibility</h2>

            <p className="mb-4">
              <strong>Minimum CGPA:</strong> {currentCompany.eligibility.cgpa}
            </p>

            <h3 className="font-semibold mb-2">Eligible Branches</h3>

            <ul className="list-disc ml-6 mb-6">
              {currentCompany.eligibility.branches.map((branch) => (
                <li key={branch}>{branch}</li>
              ))}
            </ul>

            <h3 className="font-semibold mb-2">Skills Required</h3>

            <div className="flex flex-wrap gap-3">
              {currentCompany.eligibility.skills.map((skill) => (
                <span
                  key={skill}
                  className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </>
        )}

        {activeTab === "hiring" && (
          <>
            <h2 className="text-2xl font-bold mb-4">Hiring Process</h2>

            <ol className="list-decimal ml-6 space-y-3">
              {currentCompany.hiring.map((round) => (
                <li key={round}>{round}</li>
              ))}
            </ol>
          </>
        )}

        {activeTab === "syllabus" && (
          <>
            <h2 className="text-3xl font-bold mb-8">Company Syllabus</h2>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-gray-50 rounded-xl p-6 shadow">
                <h3 className="text-xl font-bold mb-4">🧠 Aptitude</h3>

                <ul className="space-y-2">
                  {currentCompany.syllabus.aptitude.map((item) => (
                    <li key={item}>✅ {item}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 shadow">
                <h3 className="text-xl font-bold mb-4">💻 DSA</h3>

                <ul className="space-y-2">
                  {currentCompany.syllabus.dsa.map((item) => (
                    <li key={item}>✅ {item}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 shadow">
                <h3 className="text-xl font-bold mb-4">🖥 CS Fundamentals</h3>

                <ul className="space-y-2">
                  {currentCompany.syllabus.fundamentals.map((item) => (
                    <li key={item}>✅ {item}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 shadow">
                <h3 className="text-xl font-bold mb-4">🌐 Web Development</h3>

                <ul className="space-y-2">
                  {currentCompany.syllabus.web.map((item) => (
                    <li key={item}>✅ {item}</li>
                  ))}
                </ul>
              </div>

              <div className="bg-gray-50 rounded-xl p-6 shadow md:col-span-2">
                <h3 className="text-xl font-bold mb-4">🚀 Projects</h3>

                <ul className="grid md:grid-cols-2 gap-2">
                  {currentCompany.syllabus.projects.map((item) => (
                    <li key={item}>✅ {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}

        {activeTab === "pyqs" && (
  <>
    <h2 className="text-3xl font-bold mb-8">
      Previous Year Questions
    </h2>

    <div className="grid md:grid-cols-3 gap-6">

      <div className="bg-gray-50 rounded-xl p-6 shadow">
        <h3 className="text-xl font-bold mb-4">
          💻 Technical
        </h3>

        <ul className="space-y-2">
          {currentCompany.pyqs.technical.map((q) => (
            <li key={q}>• {q}</li>
          ))}
        </ul>
      </div>

      <div className="bg-gray-50 rounded-xl p-6 shadow">
        <h3 className="text-xl font-bold mb-4">
          🧠 DSA
        </h3>

        <ul className="space-y-2">
          {currentCompany.pyqs.dsa.map((q) => (
            <li key={q}>• {q}</li>
          ))}
        </ul>
      </div>

      <div className="bg-gray-50 rounded-xl p-6 shadow">
        <h3 className="text-xl font-bold mb-4">
          👨‍💼 HR
        </h3>

        <ul className="space-y-2">
          {currentCompany.pyqs.hr.map((q) => (
            <li key={q}>• {q}</li>
          ))}
        </ul>
      </div>

    </div>
  </>
)}

        {activeTab === "resources" && (
          <>
            <h2 className="text-2xl font-bold mb-4">Resources</h2>

            <p>Coming Soon...</p>
          </>
        )}

        {activeTab === "mock" && (
          <>
            <h2 className="text-2xl font-bold mb-4">Mock Interview</h2>

            <button className="bg-green-600 text-white px-6 py-3 rounded-lg">
              Start Mock Interview
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default CompanyDetailsPage;
