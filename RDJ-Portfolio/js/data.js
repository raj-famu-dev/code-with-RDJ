/* ------------------------------------------------------------------
 * RDJ-Portfolio content. Edit THIS file to update the page; no build step.
 * Sources: Raj Patel's résumé (FAMU edition) and the READMEs of this repo.
 * Repo statuses mirror the folder READMEs. Nothing here claims more than they do.
 * ------------------------------------------------------------------ */
window.RDJ = {
  name: "Raj Patel",
  handle: "RDJ",
  email: "raj2.patel@famu.edu",
  location: "Tallahassee, FL",
  links: {
    linkedin: "https://www.linkedin.com/in/raj-patel-44a8a33b4",
    github: "https://github.com/raj-famu-dev",
    instagram: "https://instagram.com/rdj_369",
    instagramHandle: "@rdj_369",
    repo: "https://github.com/raj-famu-dev/code-with-RDJ"
  },
  repoTree: "https://github.com/raj-famu-dev/code-with-RDJ/tree/main/",
  projectsUrl: "https://github.com/raj-famu-dev/code-with-RDJ/tree/main/Projects-by-RDJ",
  roles: [
    "Computer Science student at Florida A&M University",
    "Java · Spring Boot · Microservices",
    "Python · React · AWS",
    "Building toward AI engineering, in public",
    "Looking for internships and co-op roles"
  ],
  summary:
    "Disciplined and driven computer systems technology student with a solid foundation in software development, databases, and cloud infrastructure. Currently working in retail at Walmart Canada while actively building hands-on technical skills through academic projects in Java, Spring Boot, React, and AWS. Eager to gain real-world IT experience through internships or collaborative development projects. A long-term goal includes pursuing a master's degree at a top-tier university while contributing to impactful software solutions in the industry.",

  stats: [
    { value: 3.9, decimals: 2, label: "FAMU cumulative GPA", sub: "Fall 2026 term 3.79 · Spring 2026 term 4.00" },
    { value: 3.12, decimals: 2, label: "Sheridan cumulative GPA", sub: "Computer Systems Technology diploma" },
    { value: 2, suffix: "+", label: "Years at Walmart Canada", sub: "Four roles, Oct 2022 to present" },
    { value: 6, label: "Résumé projects", sub: "Java, React, AWS, microservices" },
    { value: 349, label: "Code files in this repo", sub: "Java, Python, C, C++ (counted 2026-12-09)" },
    { value: 70, label: "Networking simulators", sub: "All run offline on loopback" }
  ],

  highlights: [
    { icon: "🎓", text: "Completed a 3-year diploma in Computer Programming with exposure to full-stack, mobile, and cloud-based systems" },
    { icon: "🛒", text: "Over 2 years of experience at Walmart Canada, demonstrating consistency, adaptability, and teamwork" },
    { icon: "🧱", text: "Built multiple real-world and academic projects using Java, Spring Boot, React, C# (.NET), and SQL" },
    { icon: "🔁", text: "Familiar with Agile development, software lifecycle principles, and Git-based collaboration" },
    { icon: "📚", text: "Passionate about continuous learning and planning for Master's studies in a top university" },
    { icon: "🤝", text: "Seeking opportunities for internships, entry-level IT roles, and collaborative tech projects" }
  ],

  skills: {
    categories: ["Languages", "Frameworks", "Cloud & DevOps", "Databases", "Tools & Others"],
    items: [
      { name: "Java", cat: "Languages", level: 3, levelLabel: "Expert", evidence: "Programming-by-RDJ/java-by-RDJ" },
      { name: "Python", cat: "Languages", level: 3, levelLabel: "Expert", evidence: "Programming-by-RDJ/python-by-RDJ" },
      { name: "JavaScript", cat: "Languages", level: 2, levelLabel: "Proficient" },
      { name: "C++", cat: "Languages", level: 2, levelLabel: "Proficient", evidence: "Programming-by-RDJ/cpp-by-RDJ" },
      { name: "Ruby", cat: "Languages", level: 1, levelLabel: "Familiar" },
      { name: "Spring Boot", cat: "Frameworks" },
      { name: "Django", cat: "Frameworks" },
      { name: "Node.js", cat: "Frameworks" },
      { name: "React.js", cat: "Frameworks" },
      { name: "Angular", cat: "Frameworks" },
      { name: "AWS (EC2, S3, Lambda)", cat: "Cloud & DevOps" },
      { name: "Docker", cat: "Cloud & DevOps" },
      { name: "Kubernetes", cat: "Cloud & DevOps" },
      { name: "Jenkins", cat: "Cloud & DevOps" },
      { name: "CI/CD", cat: "Cloud & DevOps" },
      { name: "MySQL", cat: "Databases" },
      { name: "MongoDB", cat: "Databases" },
      { name: "PostgreSQL", cat: "Databases" },
      { name: "Redis", cat: "Databases" },
      { name: "Git", cat: "Tools & Others" },
      { name: "JIRA", cat: "Tools & Others" },
      { name: "Confluence", cat: "Tools & Others" },
      { name: "Agile / Scrum", cat: "Tools & Others" },
      { name: "REST APIs", cat: "Tools & Others" },
      { name: "Microservices", cat: "Tools & Others" }
    ],
    levelNote: "Levels (Expert, Proficient, Familiar) are my own ratings, as stated on my résumé.",
    alsoPracticed: [
      { name: "C (C17)", note: "5 modules, 40 topics, ASan and UBSan clean", evidence: "Programming-by-RDJ/c-by-RDJ" },
      { name: "Computer networks", note: "OSI and TCP/IP, 70 runnable simulators", evidence: "computer-network-by-RDJ" },
      { name: "Data structures from scratch", note: "Checked against the JDK on seeded random operations", evidence: "Programming-by-RDJ/java-by-RDJ/concepts/14-dsa-in-java" },
      { name: "Testing with pytest", note: "Test suites across the Python projects", evidence: "Programming-by-RDJ/python-by-RDJ" },
      { name: "Sanitizers (ASan, UBSan)", note: "Memory-safety lab in C++", evidence: "Programming-by-RDJ/cpp-by-RDJ/projects/project-02-memory-safety-lab" },
      { name: "Concurrency", note: "Java threads and a C++ thread pool", evidence: "Programming-by-RDJ/cpp-by-RDJ/projects/project-03-thread-pool" }
    ]
  },

  experience: {
    company: "Walmart Canada",
    title: "Retail Associate",
    place: "Mississauga, ON",
    period: "Oct 2022 – Present",
    intro: "Over the course of 2 years, served in multiple departments with diverse roles and responsibilities.",
    transferable: ["Customer service", "Speed and accuracy", "Teamwork", "Adaptability", "Inventory systems", "Safety and SOP discipline"],
    roles: [
      {
        title: "Cashier", period: "Oct 2022 – Jan 2023",
        bullets: [
          "Handled customer checkouts efficiently, including price overrides and refunds",
          "Maintained excellent customer service during high-traffic periods",
          "Ensured accuracy in handling cash, credit, and gift card transactions",
          "Assisted with cart management and store cleanliness"
        ]
      },
      {
        title: "Unloading Team Associate", period: "Jan 2023 – Apr 2023",
        bullets: [
          "Received and sorted daily shipments in the backroom",
          "Scanned products using handheld terminal (PDT) for inventory logging",
          "Maintained speed and accuracy under time-sensitive unloading operations",
          "Coordinated with overnight team for efficient floor restocking"
        ]
      },
      {
        title: "General Merchandise Associate", period: "Apr 2023 – Nov 2023",
        bullets: [
          "Stocked and replenished shelves in health & beauty, electronics, toys, and housewares",
          "Maintained planogram compliance and aisle organization",
          "Assisted customers in finding specific products and recommended alternatives",
          "Conducted price label updates and inventory corrections using internal systems"
        ]
      },
      {
        title: "Overnight Associate", period: "Nov 2023 – Present",
        bullets: [
          "Handled large-volume restocking and inventory checks during non-operational hours",
          "Executed stock replenishment in multiple departments: grocery, apparel, hardware",
          "Ensured shelf tagging, date checks, and product rotations",
          "Maintained high standards of safety and cleanliness in accordance with SOP"
        ]
      }
    ]
  },

  /* Résumé projects. Their code is NOT in this repository yet; each links to its card in Projects-by-RDJ. */
  resumeProjects: [
    {
      title: "Spring Boot Microservices Suite", section: "project-6", tags: ["Java", "Spring Boot", "Microservices", "REST APIs"],
      stack: "Spring Boot · Eureka · Config Server · API Gateway · Feign",
      bullets: [
        "Developed CRUD and external API-based microservices using RestTemplate/WebClient",
        "Used Eureka, Config Server, API Gateway for distributed system communication",
        "Implemented Saga pattern and Feign client for order/payment coordination"
      ]
    },
    {
      title: "AWS VPC Architecture", section: "project-5", tags: ["AWS", "Cloud & DevOps", "Networking"],
      stack: "VPC · NAT Gateway · ALB · Auto Scaling · Bastion host",
      bullets: [
        "Designed public/private subnet-based infrastructure with NAT Gateway, ALB, Auto Scaling, and bastion host",
        "Ensured secure deployment using NACLs and security groups"
      ]
    },
    {
      title: "Student Management System", section: "project-3", tags: ["Java", "Spring Boot", "Databases"],
      stack: "Java · Spring Boot · Thymeleaf · H2 DB",
      bullets: [
        "Developed a CRUD-based web application for managing student records with filtering and validation",
        "Used Spring Boot, Thymeleaf, and H2 Database to simulate backend operations and MVC architecture",
        "Strengthened backend development concepts like dependency injection, DTOs, JPA, and form binding"
      ]
    },
    {
      title: "Movie Explorer", section: "project-4", tags: ["JavaScript", "React", "REST APIs"],
      stack: "React.js · React Router · Context API",
      bullets: [
        "Built a responsive web app with React Router and Context API",
        "Integrated external APIs for search and favorites features"
      ]
    },
    {
      title: "Calculator Application", section: "project-1", tags: ["Java", "OOP"],
      stack: "JavaFX · Object-Oriented Programming",
      bullets: [
        "Designed and developed a fully functional GUI-based calculator using JavaFX and Object-Oriented Programming principles",
        "Implemented event-driven logic for basic arithmetic operations and error handling",
        "Strengthened understanding of class structures, inheritance, exception handling, and Java UI development"
      ]
    },
    {
      title: "Facebook Login UI Clone", section: "project-2", tags: ["JavaScript", "Front-end"],
      stack: "HTML5 · CSS3 · Vanilla JavaScript",
      bullets: [
        "Created a responsive web interface mimicking Facebook's login page using HTML5, CSS3, and Vanilla JavaScript",
        "Implemented form validation logic and styled components to replicate a real-world login experience",
        "Enhanced front-end design skills and learned principles of responsive layout, DOM manipulation, and user input handling"
      ]
    }
  ],

  /* Repository labs. status: done | spec | concept | queued */
  repoProjects: [
    {
      title: "Java Mastery Lab", folder: "Programming-by-RDJ/java-by-RDJ", status: "done", statusLabel: "11 of 15 modules done",
      tags: ["Java", "OOP", "Concurrency", "Data structures"],
      blurb: "Predict the output, run it, break it, explain it, ship it. OOP, collections, exceptions, multithreading, generics, file I/O, streams, modern Java, design patterns, and eight data structures built from scratch.",
      facts: ["108 Java files, about 17,600 lines", "Data structures are checked against the JDK on seeded random operations", "Still ahead: JDBC, testing, build tools, Spring Boot", "7 of 8 planned projects are specs only"]
    },
    {
      title: "Student Grade Manager", folder: "Programming-by-RDJ/java-by-RDJ/projects/project-04-grade-manager", status: "done", statusLabel: "Completed",
      tags: ["Java", "OOP", "Console app"],
      blurb: "Console grades: add, average, report. The capstone of the Java basics module and the first Java project in the repo that is finished.",
      facts: ["Ported to Python in the Python lab; a C port is planned", "Capstone for 01-basics"]
    },
    {
      title: "Python Lab", folder: "Programming-by-RDJ/python-by-RDJ", status: "done", statusLabel: "Core completed",
      tags: ["Python", "pytest", "Sockets", "NumPy / Pandas"],
      blurb: "Five modules (basics, OOP and modules, file I/O and JSON, network sockets, data science core) and three projects, all run and tested.",
      facts: ["57 Python files, about 8,600 lines", "231 pytest tests passing (per repo README)", "FastAPI is next and not started"]
    },
    {
      title: "Network Scanner", folder: "Programming-by-RDJ/python-by-RDJ/projects/project-02-network-scanner", status: "done", statusLabel: "Completed",
      tags: ["Python", "Security", "Sockets", "Threads"],
      blurb: "A threaded scanner that refuses public hosts by design, so it can only ever be pointed at your own network.",
      facts: ["Safety rule enforced in code, with tests"]
    },
    {
      title: "Perceptron from Scratch", folder: "Programming-by-RDJ/python-by-RDJ/projects/project-03-perceptron-from-scratch", status: "done", statusLabel: "Completed",
      tags: ["Python", "ML", "AI"],
      blurb: "A neural unit in pure Python with no ML libraries: the first step on the road to AI engineering.",
      facts: ["No NumPy, no frameworks", "Covered by a pytest suite"]
    },
    {
      title: "Java Ports in Python", folder: "Programming-by-RDJ/python-by-RDJ/projects/project-01-java-ports", status: "done", statusLabel: "Completed",
      tags: ["Python", "pytest", "OOP"],
      blurb: "Grade manager, calculator, to-do and bank system ported from Java to Python, each with tests.",
      facts: ["Shows the same design in two languages"]
    },
    {
      title: "C++ Systems Lab", folder: "Programming-by-RDJ/cpp-by-RDJ", status: "done", statusLabel: "Core completed",
      tags: ["C++", "Systems", "Concurrency", "Memory safety"],
      blurb: "Six modules (basics, pointers and memory, OOP, templates and STL, modern C++, concurrency) and three projects, built clean under strict warnings and the sanitizers.",
      facts: ["72 files, about 8,200 lines", "159 project checks passing", "Clean under AddressSanitizer and UndefinedBehaviorSanitizer"]
    },
    {
      title: "Data Structures from Scratch (C++)", folder: "Programming-by-RDJ/cpp-by-RDJ/projects/project-01-data-structures-from-scratch", status: "done", statusLabel: "Completed",
      tags: ["C++", "Data structures"],
      blurb: "Array, list, hash map and heap, each checked against its std counterpart.",
      facts: []
    },
    {
      title: "Memory Safety Lab", folder: "Programming-by-RDJ/cpp-by-RDJ/projects/project-02-memory-safety-lab", status: "done", statusLabel: "Completed",
      tags: ["C++", "Memory safety", "Security"],
      blurb: "Toy bugs caught by sanitizers, then fixed: use-after-free, overflows and leaks made visible.",
      facts: []
    },
    {
      title: "Thread Pool", folder: "Programming-by-RDJ/cpp-by-RDJ/projects/project-03-thread-pool", status: "done", statusLabel: "Completed",
      tags: ["C++", "Concurrency"],
      blurb: "Futures, graceful shutdown, and speedups measured on this machine rather than assumed.",
      facts: []
    },
    {
      title: "Computer Networks Lab", folder: "computer-network-by-RDJ", status: "done", statusLabel: "7 of 7 modules done",
      tags: ["Networking", "Python", "Security", "TCP/IP"],
      blurb: "Seventy topics across a full course: physical layer to application layer, plus wireless, security and tools. Each has a runnable simulator and a detailed study note.",
      facts: ["70 simulators, about 14,400 lines", "All demos run clean, including in a loopback-only network namespace", "Subnetting, routing, TCP state machine and congestion control"]
    },
    {
      title: "C Programming Lab", folder: "Programming-by-RDJ/c-by-RDJ", status: "done", statusLabel: "Concepts complete",
      tags: ["C", "Memory safety", "Systems"],
      blurb: "Five modules and 40 topics: basics, pointers and memory, structs and modularity, files and systems, data structures. Both projects are still starters.",
      facts: ["Compiles warning-free under -std=c17 -Wall -Wextra -Wpedantic", "Pointer and data-structure modules are clean under ASan and UBSan"]
    },
    {
      title: "RAG Study Assistant", folder: "RAG-Study-Assistant-by-RDJ", status: "concept", statusLabel: "Concept only",
      tags: ["AI", "RAG", "Python"],
      blurb: "Cited question answering over my own notes, with an evaluation set. The plan is public before the work starts.",
      facts: ["Dated milestones and board cards"]
    },
    {
      title: "Hey-JARVIS", folder: "Hey-JARVIS-by-RDJ", status: "concept", statusLabel: "Concept only",
      tags: ["AI", "Voice", "Python"],
      blurb: "A voice-first personal assistant: say it, understand it, act on it, measure it. Documented from concept to evidence.",
      facts: ["Independent, fictional-inspired project, unaffiliated with Marvel or Disney"]
    },
    {
      title: "AI Engineering Track", folder: "ai-engineering-by-RDJ", status: "queued", statusLabel: "Queued",
      tags: ["AI", "FastAPI", "LLM evaluation"],
      blurb: "FastAPI services, RAG and agent systems, and LLM evaluation. This is the main career target of the whole repository.",
      facts: []
    },
    {
      title: "Cybersecurity Track", folder: "cybersecurity-by-RDJ", status: "queued", statusLabel: "Queued",
      tags: ["Security", "CTF", "Ethics"],
      blurb: "Own systems, legal training labs and CTF platforms only. The ethics are written before any tool is.",
      facts: []
    }
  ],

  education: {
    famu: {
      school: "Florida A&M University",
      place: "Tallahassee, FL",
      degree: "Bachelor of Science in Computer Science",
      period: "2026 – Present",
      college: "College of Science and Technology · Major: Computer Science",
      cumGpa: "3.90",
      cumTermLabel: "Through Fall 2026",
      creditsEarned: 48,
      creditsAttempted: 30,
      qualityPoints: 117,
      terms: [
        {
          label: "Transfer credit", kind: "transfer",
          note: "Foreign institution, applied toward the College of Science and Technology program. Grade T, not counted in GPA.",
          credits: 18, termGpa: null,
          courses: [
            { code: "CNT 2000", name: "Computer Systems & Network Fundamentals", grade: "T", credits: 3 },
            { code: "COP 3610", name: "Operating Systems", grade: "T", credits: 3 },
            { code: "COP 3330", name: "Intro to Object Oriented Programming", grade: "T", credits: 3 },
            { code: "COP 3828", name: "Web Programming & Design", grade: "T", credits: 3 },
            { code: "COP 3710", name: "Database Management Systems", grade: "T", credits: 3 },
            { code: "REL 2000", name: "Intro to Religion", grade: "T", credits: 3 }
          ]
        },
        {
          label: "Spring 2026", kind: "term",
          note: "Term GPA 4.00 · 16 credit hours · 64 quality points",
          credits: 16, termGpa: "4.00",
          courses: [
            { code: "AST 1002", name: "Astronomy", grade: "A", credits: 4 },
            { code: "ENC 1101", name: "Freshman Communication Skills I", grade: "A", credits: 3 },
            { code: "ISC 1058", name: "Scientist Life Skills Course", grade: "A", credits: 2 },
            { code: "MAC 1105C", name: "College Algebra", grade: "A", credits: 4 },
            { code: "SPC 2608", name: "Public Speaking", grade: "A", credits: 3 }
          ]
        },
        {
          label: "Fall 2026", kind: "term",
          note: "Term GPA 3.79 · 14 credit hours · 53 quality points",
          credits: 14, termGpa: "3.79",
          courses: [
            { code: "BSC 1005", name: "Biological Science", grade: "B", credits: 3 },
            { code: "COP 3014CE", name: "Fundamentals of Programming", grade: "A", credits: 4 },
            { code: "ENC 1102", name: "Freshman Communication Skills II", grade: "A", credits: 3 },
            { code: "MAC 1147", name: "Precalculus Mathematics", grade: "A", credits: 4 }
          ]
        }
      ]
    },
    sheridan: {
      school: "Sheridan College",
      place: "Mississauga, ON",
      degree: "Diploma in Computer Systems Technology – Information Systems Engineering",
      period: "2023 – 2025 · Apr 2022 – Apr 2025",
      gpa: "3.12",
      years: [
        {
          label: "Year 1 · Foundations", period: "2022 – 2023",
          bullets: [
            "Completed introductory courses in Productivity Software (MS Word/Excel), Web Design, and Spreadsheet Power Use",
            "Built strong programming fundamentals in Object-Oriented Programming (Java) and Computer Math",
            "Explored basics of Web Development and Data Communication",
            "Gained soft skills through Innovation and Technical Communication courses",
            "Term GPA consistently above 3.5, maintaining Good Academic Standing"
          ]
        },
        {
          label: "Year 2 · Core Development & Systems", period: "2023 – 2024",
          bullets: [
            "Advanced in Object-Oriented Programming II (Java) and Enterprise Java Development",
            "Gained exposure to .NET Technologies using C#, Linux/UNIX OS, and System Administration",
            "Developed UI/UX skills through Interactive User Design and Web Programming",
            "Strengthened backend expertise in Database Design & Implementation, MongoDB, and SQL",
            "Studied IT Project Management (PMP-based) and completed Cloud-Enabled Networks coursework",
            "Maintained Good Standing across all terms with growing technical proficiency"
          ]
        },
        {
          label: "Year 3 · Specialization & Capstone", period: "2024 – 2025",
          bullets: [
            "Focused on Mobile iOS Application Development and Hybrid Mobile Apps using industry tools",
            "Developed capstone project covering software lifecycle, from planning to delivery",
            "Enrolled in advanced subjects like Advanced Java Frameworks, Software Process Management, and Mobile Web App Development",
            "Continued to refine skills in full-stack architecture and software project coordination",
            "Achieved final diploma certification in Computer Programming (April 2025)"
          ]
        }
      ]
    },
    school: [
      { title: "Class 12 – Science Stream", place: "Anand Niketan School, India", note: "2017 · Passed" },
      { title: "Class 10 – Secondary Education", place: "Anand Niketan School, India", note: "2017 · Passed" }
    ]
  },

  certifications: [
    { title: "React", issuer: "Coursera", kind: "Course" },
    { title: "Server-side Development with NodeJS, Express & MongoDB", issuer: "Coursera", kind: "Course" },
    { title: "Building Influence on LinkedIn", issuer: "Sampark Sachdeva", kind: "Webinar" },
    { title: "Effective Business Communication", issuer: "Vinee Ajmera", kind: "Webinar" }
  ],

  additional: [
    "Participated in industry webinars on LinkedIn networking and business communication hosted by renowned professionals",
    "Strong interpersonal and communication skills developed through front-line retail experience",
    "Adaptable and quick learner, able to switch between technical, operational, and customer-facing environments",
    "Interested in Cybersecurity, Software Engineering, and Cloud Infrastructure as long-term career paths",
    "Open to relocation or remote roles for professional development opportunities",
    "Eligible to work in Canada and actively seeking internship or co-op roles in software development"
  ],

  roadmap: {
    note: "A target turns green only with proof. Nothing is checked off yet, and that is deliberate.",
    items: [
      { n: 1, target: "Fluent Python and FastAPI", proof: "A FastAPI service in a public repo, with tests", done: false },
      { n: 2, target: "3 deployed projects, at least 1 with real users", proof: "Live URLs plus repo links", done: false },
      { n: 3, target: "A RAG or agent project with an evaluation set", proof: "Repo plus eval method, metrics and failure cases", done: false },
      { n: 4, target: "A tool that tests LLM apps for prompt injection", proof: "Repo plus test cases, run only against apps I own", done: false },
      { n: 5, target: "Steady ranked activity on a legal lab or CTF platform", proof: "Public profile link, platform name, rank and date", done: false },
      { n: 6, target: "Internship applications sent", proof: "The count, logged in the repo", done: false },
      { n: 7, target: "2 public technical write-ups", proof: "Published URLs", done: false }
    ]
  }
};
