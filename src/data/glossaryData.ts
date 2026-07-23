/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface GlossaryEntry {
  id: string;
  term: string;
  category: "Frontend" | "Backend" | "Mobile" | "Database" | "Cloud/DevOps" | "Data/AI" | "Security" | "QA/Testing" | "IT/Infrastructure" | "Embedded/IoT" | "ERP/CRM" | "Emerging Tech" | "Recruiting";
  shortDefinition: string;
  whyItMatters: string;
  relatedTerms: string[];
  moduleSource: string; // "m0" - "m11"
  difficulty: "Beginner" | "Intermediate" | "Advanced";
}

export const GLOSSARY_TERMS: GlossaryEntry[] = [
  // --- MODULE 0: Mindset Shift ---
  {
    id: "stack-coherence",
    term: "Stack Coherence Test",
    category: "Recruiting",
    shortDefinition: "Evaluating if a candidate's listed technologies appear together in real-world production setups rather than being random 'keyword stuffing'.",
    whyItMatters: "Using Java with Swift and Cobol on a single project is highly improbable; verifying coherence reveals candidate honesty.",
    relatedTerms: ["keyword-stuffing", "unicorn-developer"],
    moduleSource: "m0",
    difficulty: "Beginner"
  },
  {
    id: "unicorn-developer",
    term: "Unicorn Developer",
    category: "Recruiting",
    shortDefinition: "A mythical candidate profile with expert-level mastery in frontend, backend, UX design, and cloud infrastructure.",
    whyItMatters: "Managers asking for a 'unicorn' need counseling to break down the role into realistic hires.",
    relatedTerms: ["purple-squirrel", "stack-coherence"],
    moduleSource: "m0",
    difficulty: "Beginner"
  },
  {
    id: "purple-squirrel",
    term: "Purple Squirrel",
    category: "Recruiting",
    shortDefinition: "An industry term for a candidate with an incredibly rare, hyper-specific combination of skills and low salary requirements.",
    whyItMatters: "These candidates are almost impossible to source; a recruiter's job is to negotiate realistic requirements.",
    relatedTerms: ["unicorn-developer", "stack-coherence"],
    moduleSource: "m0",
    difficulty: "Beginner"
  },
  {
    id: "keyword-stuffing",
    term: "Keyword Stuffing",
    category: "Recruiting",
    shortDefinition: "The practice of packing a resume with dozens of technology names without having any substantial deployment experience in them.",
    whyItMatters: "Sifting out keyword stuffers ensures you submit candidates with true hands-on capability, preserving your credibility.",
    relatedTerms: ["stack-coherence", "purple-squirrel"],
    moduleSource: "m0",
    difficulty: "Beginner"
  },
  {
    id: "active-sourcing",
    term: "Active Sourcing",
    category: "Recruiting",
    shortDefinition: "Proactively reaching out to qualified candidates who are not actively seeking jobs, instead of waiting for passive applications.",
    whyItMatters: "The strongest technical talent is rarely active on job boards; active sourcing is essential for top engineering roles.",
    relatedTerms: ["boolean-search", "recruiter-intake"],
    moduleSource: "m0",
    difficulty: "Beginner"
  },
  {
    id: "recruiter-intake",
    term: "Intake Call",
    category: "Recruiting",
    shortDefinition: "The alignment call between a recruiter and a hiring manager to define target stacks, salary, culture, and absolute dealbreakers.",
    whyItMatters: "Getting the intake right saves weeks of wasted sourcing and candidates being rejected at the final stage.",
    relatedTerms: ["purple-squirrel", "unicorn-developer"],
    moduleSource: "m0",
    difficulty: "Beginner"
  },
  {
    id: "salary-anchoring",
    term: "Salary Anchoring",
    category: "Recruiting",
    shortDefinition: "The psychological bias of adhering to the initial salary figure mentioned in negotiations rather than market-driven values.",
    whyItMatters: "Recruiters must provide market compensation data to prevent candidates from rejecting offers due to low anchoring.",
    relatedTerms: ["purple-squirrel"],
    moduleSource: "m0",
    difficulty: "Intermediate"
  },

  // --- MODULE 1: How Software Gets Built ---
  {
    id: "agile",
    term: "Agile",
    category: "Recruiting",
    shortDefinition: "An iterative software development methodology focusing on continuous feedback, small releases, and flexible planning.",
    whyItMatters: "Agile environments need developers who collaborate well, communicate frequently, and handle changing requirements.",
    relatedTerms: ["scrum", "sdlc"],
    moduleSource: "m1",
    difficulty: "Beginner"
  },
  {
    id: "scrum",
    term: "Scrum",
    category: "Recruiting",
    shortDefinition: "A specific Agile framework where cross-functional teams work in fixed-length, 1-to-4 week iterations called Sprints.",
    whyItMatters: "Sourcing for Scrum masters or engineers means looking for strong teamwork and agile cycle experiences.",
    relatedTerms: ["agile", "sdlc"],
    moduleSource: "m1",
    difficulty: "Beginner"
  },
  {
    id: "sdlc",
    term: "SDLC (Software Development Life Cycle)",
    category: "Recruiting",
    shortDefinition: "The structured multi-phase process used by engineering teams to design, develop, test, and deploy high-quality software.",
    whyItMatters: "Understanding SDLC helps recruiters map out where product managers, developers, and QA engineers fit into the lifecycle.",
    relatedTerms: ["agile", "scrum", "devops-methodology"],
    moduleSource: "m1",
    difficulty: "Beginner"
  },
  {
    id: "devops-methodology",
    term: "DevOps",
    category: "Cloud/DevOps",
    shortDefinition: "A cultural and engineering practice combining software development (Dev) and IT system operations (Ops) for faster delivery.",
    whyItMatters: "DevOps is not just a job title but a set of practices emphasizing automation and continuous feedback loops.",
    relatedTerms: ["cicd", "docker", "kubernetes"],
    moduleSource: "m1",
    difficulty: "Beginner"
  },
  {
    id: "sprint",
    term: "Sprint",
    category: "Recruiting",
    shortDefinition: "A time-boxed period of development, usually 2 weeks, during which a software team completes a specific set of backlog items.",
    whyItMatters: "Sprints dictate the heartbeat of most product teams; engineers must be comfortable working under structured, short deadlines.",
    relatedTerms: ["scrum", "agile"],
    moduleSource: "m1",
    difficulty: "Beginner"
  },
  {
    id: "kanban",
    term: "Kanban",
    category: "Recruiting",
    shortDefinition: "A visual workflow management method that tracks task progress in real time across columns such as To Do, Doing, and Done.",
    whyItMatters: "Kanban places strong emphasis on continuous delivery without fixed-length sprints, requiring self-motivated developers.",
    relatedTerms: ["agile", "scrum"],
    moduleSource: "m1",
    difficulty: "Beginner"
  },
  {
    id: "monolith",
    term: "Monolith Architecture",
    category: "Backend",
    shortDefinition: "A software layout where the entire front-to-back system is built and deployed as a single unified service program.",
    whyItMatters: "Hiring managers migrating to microservices often prefer candidates who have done modern decomposition from monoliths.",
    relatedTerms: ["microservices", "spring-boot"],
    moduleSource: "m1",
    difficulty: "Intermediate"
  },
  {
    id: "microservices",
    term: "Microservices",
    category: "Backend",
    shortDefinition: "An architectural style that structures an application as a collection of small, autonomously deployable, loosely coupled services.",
    whyItMatters: "Microservice environments require developers to have solid experience in network protocols, API contracts, and message brokers.",
    relatedTerms: ["monolith", "grpc", "go"],
    moduleSource: "m1",
    difficulty: "Intermediate"
  },

  // --- MODULE 2: ERP & CRM ---
  {
    id: "sap",
    term: "SAP",
    category: "ERP/CRM",
    shortDefinition: "The world's leading enterprise resource planning (ERP) software suite helping businesses manage finance, logistics, and HR processes.",
    whyItMatters: "SAP roles are highly specialized and command premium rates, split strictly between functional consultants and technical coders.",
    relatedTerms: ["abap", "fico", "workday"],
    moduleSource: "m2",
    difficulty: "Beginner"
  },
  {
    id: "abap",
    term: "ABAP",
    category: "ERP/CRM",
    shortDefinition: "Advanced Business Application Programming, SAP's proprietary high-level programming language used to customize SAP environments.",
    whyItMatters: "If a client wants SAP customization, they need a technical developer who codes in ABAP, not just a functional configurer.",
    relatedTerms: ["sap", "fico"],
    moduleSource: "m2",
    difficulty: "Intermediate"
  },
  {
    id: "salesforce",
    term: "Salesforce",
    category: "ERP/CRM",
    shortDefinition: "A leading cloud-based Customer Relationship Management (CRM) platform used for sales, service, marketing, and commercial tracking.",
    whyItMatters: "Recruiters must check if the client needs customized Apex/LWC development or generic declarative admin configuration.",
    relatedTerms: ["apex", "lwc"],
    moduleSource: "m2",
    difficulty: "Beginner"
  },
  {
    id: "apex",
    term: "Apex",
    category: "ERP/CRM",
    shortDefinition: "Salesforce's strongly typed, object-oriented programming language designed for writing backend custom services on the Force.com platform.",
    whyItMatters: "Java and C# developers often pick up Apex very quickly due to syntactic and structural similarities.",
    relatedTerms: ["salesforce", "lwc"],
    moduleSource: "m2",
    difficulty: "Intermediate"
  },
  {
    id: "lwc",
    term: "LWC (Lightning Web Components)",
    category: "ERP/CRM",
    shortDefinition: "The modern programming framework used to build highly responsive user interfaces on the Salesforce platform using standard web APIs.",
    whyItMatters: "Candidates with LWC experience are much more valuable than those who only know the legacy Aura or Visualforce frameworks.",
    relatedTerms: ["salesforce", "apex"],
    moduleSource: "m2",
    difficulty: "Intermediate"
  },
  {
    id: "fico",
    term: "SAP FICO",
    category: "ERP/CRM",
    shortDefinition: "A core functional module in SAP comprising Financial Accounting (FI) and Controlling (CO) for corporate financial reporting.",
    whyItMatters: "Sourcing for FICO requires functional experts who understand corporate bookkeeping rules, accounting laws, and business auditing.",
    relatedTerms: ["sap", "abap"],
    moduleSource: "m2",
    difficulty: "Intermediate"
  },
  {
    id: "workday",
    term: "Workday",
    category: "ERP/CRM",
    shortDefinition: "A cloud-based enterprise software suite specializing in human capital management (HCM), financial tracking, and talent recruitment.",
    whyItMatters: "Workday clients highly value hybrid consultants who have both functional HR business knowledge and Workday integration experience.",
    relatedTerms: ["eib", "sap"],
    moduleSource: "m2",
    difficulty: "Beginner"
  },
  {
    id: "eib",
    term: "Workday EIB (Enterprise Interface Builder)",
    category: "ERP/CRM",
    shortDefinition: "An easy-to-use data transfer tool in Workday that allows imports and exports of large data sets via spreadsheets and system XML transfers.",
    whyItMatters: "Identifying active EIB experience is a key technical indicator for Workday integration developers.",
    relatedTerms: ["workday", "sap"],
    moduleSource: "m2",
    difficulty: "Advanced"
  },
  {
    id: "sap-basis",
    term: "SAP Basis",
    category: "ERP/CRM",
    shortDefinition: "The system administration and operating layer for SAP applications, maintaining databases, servers, and configuration transport streams.",
    whyItMatters: "Basis specialists are essentially the system administrators or DevOps engineers of the SAP ecosystem - they don't configure business logic.",
    relatedTerms: ["sap", "abap"],
    moduleSource: "m2",
    difficulty: "Advanced"
  },
  {
    id: "dynamics-365",
    term: "Microsoft Dynamics 365",
    category: "ERP/CRM",
    shortDefinition: "Microsoft's portfolio of intelligent business management applications combining ERP and CRM tools inside the Office system domain.",
    whyItMatters: "Strong candidates often have .NET or C# backend backgrounds alongside Dynamics customizing, making them highly flexible.",
    relatedTerms: ["salesforce", "sap"],
    moduleSource: "m2",
    difficulty: "Intermediate"
  },

  // --- MODULE 3: Core Engineering ---
  {
    id: "react",
    term: "React",
    category: "Frontend",
    shortDefinition: "An open-source, component-based JavaScript library maintained by Meta, used for building fast, single-page web user interfaces.",
    whyItMatters: "It dominates the frontend ecosystem; hiring a React developer usually yields the widest candidate pool.",
    relatedTerms: ["typescript", "angular", "vue"],
    moduleSource: "m3",
    difficulty: "Beginner"
  },
  {
    id: "angular",
    term: "Angular",
    category: "Frontend",
    shortDefinition: "Google's open-source web application framework written in TypeScript, widely used for enterprise-grade, highly structured web apps.",
    whyItMatters: "Angular developers are used to highly opinionated structures; they are common in banking and enterprise spaces.",
    relatedTerms: ["react", "vue", "typescript"],
    moduleSource: "m3",
    difficulty: "Intermediate"
  },
  {
    id: "vue",
    term: "Vue.js",
    category: "Frontend",
    shortDefinition: "A progressive, developer-friendly open-source JavaScript framework for building user interfaces and complex web apps.",
    whyItMatters: "Its lightweight nature makes it popular in startups; it requires a shorter learning curve than Angular or React.",
    relatedTerms: ["react", "angular", "typescript"],
    moduleSource: "m3",
    difficulty: "Beginner"
  },
  {
    id: "typescript",
    term: "TypeScript",
    category: "Frontend",
    shortDefinition: "An open-source programming language developed by Microsoft that acts as a strict, strongly typed syntactical superset of JavaScript.",
    whyItMatters: "Enterprise frontend teams increasingly demand TypeScript experience to catch structural runtime bugs during development compilation.",
    relatedTerms: ["react", "javascript", "angular"],
    moduleSource: "m3",
    difficulty: "Beginner"
  },
  {
    id: "java",
    term: "Java",
    category: "Backend",
    shortDefinition: "A class-based, object-oriented, highly robust programming language designed to run cross-platform on any device with a JVM.",
    whyItMatters: "Its enterprise and banking footprint remains colossal; Java developers often transition well into C# or Scala roles.",
    relatedTerms: ["spring-boot", "c-sharp", "jvm"],
    moduleSource: "m3",
    difficulty: "Beginner"
  },
  {
    id: "spring-boot",
    term: "Spring Boot",
    category: "Backend",
    shortDefinition: "An open-source Java-based framework used to create stand-alone, production-grade microservices and backend web environments.",
    whyItMatters: "90% of modern enterprise Java jobs require Spring Boot; familiarity with it indicates modern backend design understanding.",
    relatedTerms: ["java", "django", "nodejs"],
    moduleSource: "m3",
    difficulty: "Intermediate"
  },
  {
    id: "python",
    term: "Python",
    category: "Backend",
    shortDefinition: "A high-level, interpreted programming language known for its simple, readable syntax, versatility, and extensive scientific libraries.",
    whyItMatters: "Highly sought after for backends, big data pipeline scripting, machine learning engines, and quantitative trading.",
    relatedTerms: ["django", "tensorflow", "pytorch"],
    moduleSource: "m3",
    difficulty: "Beginner"
  },
  {
    id: "django",
    term: "Django",
    category: "Backend",
    shortDefinition: "A high-level, batteries-included Python web framework that encourages rapid, secure backend development.",
    whyItMatters: "Django is standard in Python-based web startups; its built-in admin panel and ORM reduce developer ramp-up time.",
    relatedTerms: ["python", "spring-boot", "nodejs"],
    moduleSource: "m3",
    difficulty: "Intermediate"
  },
  {
    id: "go",
    term: "Go (Golang)",
    category: "Backend",
    shortDefinition: "An open-source programming language developed by Google, tailored for concurrency, extreme network scale, and fast build speeds.",
    whyItMatters: "Extremely popular for microservices and cloud infrastructures (Docker and K8s are in Go); commands very premium salaries.",
    relatedTerms: ["grpc", "kubernetes", "microservices"],
    moduleSource: "m3",
    difficulty: "Intermediate"
  },
  {
    id: "c-sharp",
    term: "C#",
    category: "Backend",
    shortDefinition: "Microsoft's modern, strongly typed, object-oriented programming language that powers the cross-platform .NET development ecosystem.",
    whyItMatters: "Modern C# operates on .NET Core for cloud applications; make sure modern candidates aren't stuck on legacy Windows-only Frameworks.",
    relatedTerms: ["dotnet-core", "java"],
    moduleSource: "m3",
    difficulty: "Beginner"
  },
  {
    id: "nodejs",
    term: "Node.js",
    category: "Backend",
    shortDefinition: "An open-source, cross-platform JavaScript runtime environment that executes JavaScript code server-side outside a web browser.",
    whyItMatters: "Enables full-stack developers to use JavaScript for both browser UIs and database backends, streamlining team coordination.",
    relatedTerms: ["react", "typescript", "express"],
    moduleSource: "m3",
    difficulty: "Intermediate"
  },
  {
    id: "swift",
    term: "Swift",
    category: "Mobile",
    shortDefinition: "Apple's proprietary, lightning-fast programming language used to build native software for iOS, macOS, watchOS, and tvOS.",
    whyItMatters: "Native iOS developers must know Swift; avoid sourcing hybrid JavaScript developers if your client demands raw native performance.",
    relatedTerms: ["kotlin", "react-native"],
    moduleSource: "m3",
    difficulty: "Intermediate"
  },
  {
    id: "kotlin",
    term: "Kotlin",
    category: "Mobile",
    shortDefinition: "Google's preferred modern, cross-platform programming language for native Android application engineering, replacing traditional Java.",
    whyItMatters: "Most modern Android development is in Kotlin; it delivers significantly cleaner code and fewer null-pointer app crashes.",
    relatedTerms: ["java", "swift", "flutter"],
    moduleSource: "m3",
    difficulty: "Intermediate"
  },
  {
    id: "flutter",
    term: "Flutter",
    category: "Mobile",
    shortDefinition: "Google's open-source UI software development kit used to build cross-platform compiled applications for mobile, web, and desktop from a single codebase.",
    whyItMatters: "Uses the Dart programming language; great for startups wanting to deploy fast on both iOS and Android simultaneously.",
    relatedTerms: ["react-native", "kotlin", "swift"],
    moduleSource: "m3",
    difficulty: "Intermediate"
  },
  {
    id: "react-native",
    term: "React Native",
    category: "Mobile",
    shortDefinition: "An open-source mobile application framework created by Meta, allowing developers to write native-like iOS and Android apps using React.",
    whyItMatters: "Allows web teams with React skills to build highly functional mobile apps without learning native Swift or Android Kotlin.",
    relatedTerms: ["react", "flutter"],
    moduleSource: "m3",
    difficulty: "Intermediate"
  },

  // --- MODULE 4: Cloud/DevOps ---
  {
    id: "kubernetes",
    term: "Kubernetes (K8s)",
    category: "Cloud/DevOps",
    shortDefinition: "An open-source container orchestration system for automating application deployment, horizontal scaling, and service networks.",
    whyItMatters: "K8s is the golden standard of modern container management; certified practitioners command substantial recruitment premiums.",
    relatedTerms: ["docker", "terraform"],
    moduleSource: "m4",
    difficulty: "Advanced"
  },
  {
    id: "docker",
    term: "Docker",
    category: "Cloud/DevOps",
    shortDefinition: "An open-source platform that enables developers to package applications and all their dependencies into a standardized virtual container.",
    whyItMatters: "Containers guarantee code environments run identically from a developer's private laptop to public cloud servers.",
    relatedTerms: ["kubernetes", "ansible"],
    moduleSource: "m4",
    difficulty: "Intermediate"
  },
  {
    id: "terraform",
    term: "Terraform",
    category: "Cloud/DevOps",
    shortDefinition: "An open-source Infrastructure as Code (IaC) software tool that lets developers write code configurations to provide cloud data resources.",
    whyItMatters: "Allows teams to duplicate entire enterprise cloud setups in minutes using code files, eliminating manual cloud-console mistakes.",
    relatedTerms: ["kubernetes", "ansible", "aws"],
    moduleSource: "m4",
    difficulty: "Advanced"
  },
  {
    id: "aws",
    term: "AWS (Amazon Web Services)",
    category: "Cloud/DevOps",
    shortDefinition: "The globally dominant, secure cloud services platform offering computing power, storage, database servers, and smart content delivery.",
    whyItMatters: "AWS is the absolute market leader; look for certified AWS Solutions Architects for senior infrastructure roles.",
    relatedTerms: ["azure", "gcp", "terraform"],
    moduleSource: "m4",
    difficulty: "Beginner"
  },
  {
    id: "azure",
    term: "Microsoft Azure",
    category: "Cloud/DevOps",
    shortDefinition: "Microsoft's cloud computing service designed for building, testing, deploying, and managing applications through globally managed data centers.",
    whyItMatters: "Azure is highly popular among large corporations using existing Microsoft business contracts and .NET frameworks.",
    relatedTerms: ["aws", "gcp"],
    moduleSource: "m4",
    difficulty: "Beginner"
  },
  {
    id: "gcp",
    term: "Google Cloud Platform (GCP)",
    category: "Cloud/DevOps",
    shortDefinition: "A suite of cloud computing services offered by Google that runs on the same infrastructure Google uses internally for its consumer tools.",
    whyItMatters: "GCP is renowned for superior container setups, BigQuery data warehouses, and high-performance machine learning platforms.",
    relatedTerms: ["aws", "azure", "kubernetes"],
    moduleSource: "m4",
    difficulty: "Beginner"
  },
  {
    id: "cicd",
    term: "CI/CD (Continuous Integration / Continuous Deployment)",
    category: "Cloud/DevOps",
    shortDefinition: "A pipeline method that automatically tests every small code update and instantly deploys stable changes to web servers.",
    whyItMatters: "Drastically cuts down release times from months to minutes; key tool chain examples include GitHub Actions and Jenkins.",
    relatedTerms: ["jenkins", "devops-methodology"],
    moduleSource: "m4",
    difficulty: "Intermediate"
  },
  {
    id: "jenkins",
    term: "Jenkins",
    category: "Cloud/DevOps",
    shortDefinition: "An open-source Java-based automation server used to easily configure automated continuous integration and construction pathways.",
    whyItMatters: "A legacy but extremely powerful and reliable tool found in many enterprise continuous deployment environments.",
    relatedTerms: ["cicd"],
    moduleSource: "m4",
    difficulty: "Intermediate"
  },
  {
    id: "ansible",
    term: "Ansible",
    category: "Cloud/DevOps",
    shortDefinition: "An open-source IT automation engine that automates system configuration, software provisioning, and application deployments.",
    whyItMatters: "Uses simple, readable YAML human configuration plans without requiring agent software installed on the remote servers.",
    relatedTerms: ["terraform", "docker"],
    moduleSource: "m4",
    difficulty: "Intermediate"
  },
  {
    id: "helm",
    term: "Helm",
    category: "Cloud/DevOps",
    shortDefinition: "The application package manager for Kubernetes, helping developers define, install, and upgrade complex container configurations.",
    whyItMatters: "Familiarity with Helm charts signals an engineer has moved past basic container builds and understands production deployment.",
    relatedTerms: ["kubernetes", "docker"],
    moduleSource: "m4",
    difficulty: "Advanced"
  },

  // --- MODULE 5: Data/AI ---
  {
    id: "postgresql",
    term: "PostgreSQL",
    category: "Database",
    shortDefinition: "An advanced, enterprise-class, open-source relational database supporting SQL queries and data-safety integrity laws.",
    whyItMatters: "The most popular, highly stable database choice for major software applications today.",
    relatedTerms: ["mongodb", "redis", "sql"],
    moduleSource: "m5",
    difficulty: "Beginner"
  },
  {
    id: "mongodb",
    term: "MongoDB",
    category: "Database",
    shortDefinition: "A source-available NoSQL document database designed for ease of construction and flexible JSON-like data scaling.",
    whyItMatters: "Perfect for fast data structures where requirements change frequently, such as in agile startups or chat logs.",
    relatedTerms: ["postgresql", "redis", "nosql"],
    moduleSource: "m5",
    difficulty: "Intermediate"
  },
  {
    id: "redis",
    term: "Redis",
    category: "Database",
    shortDefinition: "An open-source, ultra-fast, in-memory key-value data store used primarily as a database cache and session supervisor.",
    whyItMatters: "Used to speed up systems by serving cached database results in microseconds, reducing backend system load.",
    relatedTerms: ["postgresql", "mongodb"],
    moduleSource: "m5",
    difficulty: "Intermediate"
  },
  {
    id: "snowflake",
    term: "Snowflake",
    category: "Database",
    shortDefinition: "A cloud-native data warehousing platform that scales processing power separately from data storage, perfect for analytics work.",
    whyItMatters: "Allows analytical teams to query massive datasets rapidly without slowing down the active transactional system database.",
    relatedTerms: ["pyspark", "kafka"],
    moduleSource: "m5",
    difficulty: "Intermediate"
  },
  {
    id: "pyspark",
    term: "PySpark",
    category: "Data/AI",
    shortDefinition: "The Python API interface for Apache Spark, used for coordinate processing of massive big data sets across computer grids.",
    whyItMatters: "A staple skill for senior data engineering candidates working with terabyte-to-petabyte corporate data flows.",
    relatedTerms: ["snowflake", "kafka", "airflow"],
    moduleSource: "m5",
    difficulty: "Advanced"
  },
  {
    id: "kafka",
    term: "Apache Kafka",
    category: "Data/AI",
    shortDefinition: "An open-source, highly distributed event-streaming platform designed to handle real-time data inputs at high-velocity throughput.",
    whyItMatters: "Allows modern payment systems, stock markets, and IoT devices to parse and process data millions of times per second.",
    relatedTerms: ["pyspark", "snowflake"],
    moduleSource: "m5",
    difficulty: "Advanced"
  },
  {
    id: "airflow",
    term: "Apache Airflow",
    category: "Data/AI",
    shortDefinition: "An open-source workflow management platform used to author, schedule, monitor, and coordinate complex multi-stage database processes.",
    whyItMatters: "Perfect for data engineers who need to assemble automatic 'ETL pipelines' that gather and prepare data overnight.",
    relatedTerms: ["pyspark", "kafka"],
    moduleSource: "m5",
    difficulty: "Intermediate"
  },
  {
    id: "tensorflow",
    term: "TensorFlow",
    category: "Data/AI",
    shortDefinition: "Google's open-source machine learning framework used for designing, training, and running complex deep neural network structures.",
    whyItMatters: "Look for TensorFlow or PyTorch experience when hiring true Machine Learning researchers and senior AI architects.",
    relatedTerms: ["pytorch", "llm", "python"],
    moduleSource: "m5",
    difficulty: "Advanced"
  },
  {
    id: "pytorch",
    term: "PyTorch",
    category: "Data/AI",
    shortDefinition: "Meta's highly popular, open-source deep learning framework based on Python, featuring dynamic mathematical execution graphs.",
    whyItMatters: "PyTorch is highly favored in research academies and tech startups for its friendly, Pythonic design workflow.",
    relatedTerms: ["tensorflow", "llm"],
    moduleSource: "m5",
    difficulty: "Advanced"
  },
  {
    id: "llm",
    term: "LLM (Large Language Model)",
    category: "Data/AI",
    shortDefinition: "A heavyweight deep learning algorithm trained on massive amounts of written text, capable of understanding and generating human languages.",
    whyItMatters: "Generative AI applications have caused a massive surge in demand for developers who can configure and refine LLM prompts and API calls.",
    relatedTerms: ["vectordb", "pytorch"],
    moduleSource: "m5",
    difficulty: "Intermediate"
  },
  {
    id: "vectordb",
    term: "Vector DB",
    category: "Database",
    shortDefinition: "A specialized data warehouse that stores records as mathematical vector lists (embeddings) to enable rapid AI pattern matching.",
    whyItMatters: "Essential for building custom AI chatbots that can search internal company folders and search indexes accurately in milliseconds.",
    relatedTerms: ["llm", "postgresql"],
    moduleSource: "m5",
    difficulty: "Advanced"
  },
  {
    id: "sql",
    term: "SQL",
    category: "Database",
    shortDefinition: "Structured Query Language, the standardized programming language used to structure, manage, and extract data from relational databases.",
    whyItMatters: "A baseline literacy requirement for analysts, developers, data scientists, and QA engineers alike.",
    relatedTerms: ["postgresql", "nosql"],
    moduleSource: "m5",
    difficulty: "Beginner"
  },
  {
    id: "nosql",
    term: "NoSQL",
    category: "Database",
    shortDefinition: "A broad class of database management systems that store data in non-relational formats such as documents, graphs, or key-value pairs.",
    whyItMatters: "Essential for scale or high-velocity applications where table consistency and strict schematization are less vital.",
    relatedTerms: ["mongodb", "sql"],
    moduleSource: "m5",
    difficulty: "Intermediate"
  },

  // --- MODULE 6: Security ---
  {
    id: "siem",
    term: "SIEM",
    category: "Security",
    shortDefinition: "Security Information and Event Management, system tools that aggregate and analyze system security logs in real-time.",
    whyItMatters: "SIEM allows SOC analysts to detect active server breaches by scanning millions of network signals simultaneously.",
    relatedTerms: ["soc", "edr"],
    moduleSource: "m6",
    difficulty: "Advanced"
  },
  {
    id: "edr",
    term: "EDR (Endpoint Detection and Response)",
    category: "Security",
    shortDefinition: "Security software designed to continuously monitor individual user machines (endpoints) and record anomalous behaviors.",
    whyItMatters: "Critical for modern network defenses; prevents Ransomware attacks from locking down personal corporate laptops.",
    relatedTerms: ["siem", "soc"],
    moduleSource: "m6",
    difficulty: "Advanced"
  },
  {
    id: "soc",
    term: "SOC (Security Operations Center)",
    category: "Security",
    shortDefinition: "A centralized, highly structured group of security professionals that monitors, analyzes, and defends an organization's network systems.",
    whyItMatters: "SOC is the first line of enterprise defense; SOC Analyst roles are divided clearly into Tier 1 (Alert triagers) up to Tier 3 (Breach containment).",
    relatedTerms: ["siem", "edr"],
    moduleSource: "m6",
    difficulty: "Beginner"
  },
  {
    id: "iam",
    term: "IAM (Identity and Access Management)",
    category: "Security",
    shortDefinition: "A framework of IT policies and technology layers that ensures only authorized company users can access designated network files.",
    whyItMatters: "Poor IAM configuration is a direct cause of modern cloud breaches; crucial for administrative and user setups.",
    relatedTerms: ["zero-trust"],
    moduleSource: "m6",
    difficulty: "Intermediate"
  },
  {
    id: "zero-trust",
    term: "Zero Trust",
    category: "Security",
    shortDefinition: "An IT security approach where no user or device is trusted by default, regardless of whether they are logged in inside or outside the company office.",
    whyItMatters: "The prevailing security design paradigm that requires continuous identity validation at every network file request step.",
    relatedTerms: ["iam"],
    moduleSource: "m6",
    difficulty: "Intermediate"
  },
  {
    id: "oscp",
    term: "OSCP",
    category: "Security",
    shortDefinition: "Offensive Security Certified Professional, an intensely hands-on, 24-hour practical penetration testing examination.",
    whyItMatters: "This is the gold standard certification for active ethical hackers; indicates true hands-on exploit capability.",
    relatedTerms: ["ceh"],
    moduleSource: "m6",
    difficulty: "Advanced"
  },
  {
    id: "ceh",
    term: "CEH (Certified Ethical Hacker)",
    category: "Security",
    shortDefinition: "A computer security course and certification covering base entry-level penetration testing methods and cyber defenses.",
    whyItMatters: "Mainly multiple-choice theoretical knowledge; look for OSCP if you need high-level active combat testers.",
    relatedTerms: ["oscp"],
    moduleSource: "m6",
    difficulty: "Intermediate"
  },
  {
    id: "penetration-testing",
    term: "Penetration Testing",
    category: "Security",
    shortDefinition: "The practice of simulating active adversarial attacks against a computer system to identify exploitable structural weaknesses.",
    whyItMatters: "Sourcing experienced 'pentesters' requires identifying hands-on exploit scripting capability, not just governance auditors.",
    relatedTerms: ["oscp", "ceh"],
    moduleSource: "m6",
    difficulty: "Intermediate"
  },
  {
    id: "grc",
    term: "GRC (Governance, Risk, and Compliance)",
    category: "Security",
    shortDefinition: "The non-technical branch of security handling legal audits, regulatory standards compliance (ISO27001, SOC2, HIPAA), and risk analysis policies.",
    whyItMatters: "GRC specialists focus on paperwork and guidelines; they are completely distinct from security engineers who code and configure networks.",
    relatedTerms: ["zero-trust"],
    moduleSource: "m6",
    difficulty: "Beginner"
  },

  // --- MODULE 7: QA/Testing ---
  {
    id: "selenium",
    term: "Selenium",
    category: "QA/Testing",
    shortDefinition: "A highly customizable open-source web framework used to automate native actions across typical browser applications.",
    whyItMatters: "The standard tool of QA automation for fifteen years; every automation candidate must have it or its modern successor in their toolset.",
    relatedTerms: ["cypress", "jmeter"],
    moduleSource: "m7",
    difficulty: "Beginner"
  },
  {
    id: "cypress",
    term: "Cypress",
    category: "QA/Testing",
    shortDefinition: "A modern, developer-friendly, JavaScript-based testing engine designed specifically to bypass the structural limitations of Selenium.",
    whyItMatters: "Cypress runs directly inside the browser, offering much faster testing executions and easier configuration.",
    relatedTerms: ["selenium", "jmeter"],
    moduleSource: "m7",
    difficulty: "Intermediate"
  },
  {
    id: "jmeter",
    term: "Apache JMeter",
    category: "QA/Testing",
    shortDefinition: "An open-source Java-based application designed to test load balancer performances and measure page speeds under high stress user volumes.",
    whyItMatters: "QA load testing ensures a retail store's web application won't completely crash under millions of shoppers during Black Friday.",
    relatedTerms: ["selenium", "cypress"],
    moduleSource: "m7",
    difficulty: "Intermediate"
  },
  {
    id: "tdd",
    term: "TDD (Test-Driven Development)",
    category: "QA/Testing",
    shortDefinition: "An engineering software technique where programmers write the test cases first before writing the actual code to fulfill them.",
    whyItMatters: "Ensures code is robust, highly modular, and contains significantly fewer bugs from the very start.",
    relatedTerms: ["unit-testing"],
    moduleSource: "m7",
    difficulty: "Intermediate"
  },
  {
    id: "unit-testing",
    term: "Unit Testing",
    category: "QA/Testing",
    shortDefinition: "Testing individual modules, helper functions, or isolated blocks of developer code to prove execution correctness.",
    whyItMatters: "Allows developers to rewrite underlying app logic safely without worry of breaking dependent parts of the app.",
    relatedTerms: ["integration-testing", "tdd"],
    moduleSource: "m7",
    difficulty: "Beginner"
  },
  {
    id: "integration-testing",
    term: "Integration Testing",
    category: "QA/Testing",
    shortDefinition: "Testing several modules of an application collectively to ensure separate subsystems integrate and pass data correctly.",
    whyItMatters: "Prevents scenarios where the database works and the UI works, but they cannot talk to each other.",
    relatedTerms: ["unit-testing", "selenium"],
    moduleSource: "m7",
    difficulty: "Beginner"
  },
  {
    id: "playwright-testing",
    term: "Playwright",
    category: "QA/Testing",
    shortDefinition: "A high-performance modern open-source browser automation framework developed by Microsoft that supports chromium, webkit, and firefox.",
    whyItMatters: "Rapidly replacing Selenium in modern browser-based testing suites due to superior speed, reliability, and built-in auto-waiting.",
    relatedTerms: ["selenium", "cypress"],
    moduleSource: "m7",
    difficulty: "Intermediate"
  },
  {
    id: "ci-testing",
    term: "Continuous Testing",
    category: "QA/Testing",
    shortDefinition: "The practice of running automated test suites continuously at every stage of the CI/CD deployment pipeline.",
    whyItMatters: "Guards against code regressions by alerting the developer team instantly before broken updates reach live consumers.",
    relatedTerms: ["cicd", "tdd"],
    moduleSource: "m7",
    difficulty: "Intermediate"
  },

  // --- MODULE 8: IT Infrastructure ---
  {
    id: "tcpip",
    term: "TCP/IP",
    category: "IT/Infrastructure",
    shortDefinition: "Transmission Control Protocol / Internet Protocol, the basic communication connection standard of the global internet network.",
    whyItMatters: "A necessary baseline knowledge skill for system engineers and networking administrative architects.",
    relatedTerms: ["dns", "vpn"],
    moduleSource: "m8",
    difficulty: "Intermediate"
  },
  {
    id: "dns",
    term: "DNS (Domain Name System)",
    category: "IT/Infrastructure",
    shortDefinition: "The phonebook of the Internet, translating user domain names (e.g. google.com) directly into virtual router IP coordinates.",
    whyItMatters: "DNS configuration failure is the most common reason websites suddenly go offline for several hours.",
    relatedTerms: ["tcpip", "vpn"],
    moduleSource: "m8",
    difficulty: "Beginner"
  },
  {
    id: "vpn",
    term: "VPN (Virtual Private Network)",
    category: "IT/Infrastructure",
    shortDefinition: "Creating an encrypted network tunnel over the public internet to protect private company data dataflows.",
    whyItMatters: "Ensures working-from-home remote employees can access secure corporate server databases safely without cyber threat exposure.",
    relatedTerms: ["tcpip", "dns"],
    moduleSource: "m8",
    difficulty: "Beginner"
  },
  {
    id: "active-directory",
    term: "Active Directory (AD)",
    category: "IT/Infrastructure",
    shortDefinition: "Microsoft's centralized corporate network system service that organizes computer logins, corporate user groups, and print lists.",
    whyItMatters: "Standard corporate IT enterprise skill required for managing computer privileges across massive company workforces.",
    relatedTerms: ["iam"],
    moduleSource: "m8",
    difficulty: "Beginner"
  },
  {
    id: "ccna",
    term: "CCNA",
    category: "IT/Infrastructure",
    shortDefinition: "Cisco Certified Network Associate, verifying corporate knowledge of Cisco ethernet equipment routing, security, and IP addressing laws.",
    whyItMatters: "Strong entry-level industry proof point for corporate network administrators setting up offices.",
    relatedTerms: ["tcpip"],
    moduleSource: "m8",
    difficulty: "Intermediate"
  },
  {
    id: "virtualization",
    term: "Virtualization",
    category: "IT/Infrastructure",
    shortDefinition: "The software technique of creating virtual computers inside a single physical server machine to optimize physical CPU hardware use.",
    whyItMatters: "The foundational tech that enabled modern cloud environments; key providers include VMware and Microsoft Hyper-V.",
    relatedTerms: ["aws", "azure", "docker"],
    moduleSource: "m8",
    difficulty: "Intermediate"
  },
  {
    id: "dhcp",
    term: "DHCP",
    category: "IT/Infrastructure",
    shortDefinition: "Dynamic Host Configuration Protocol, a network protocol that automatically assigns an IP address and other configs to devices joining a network.",
    whyItMatters: "Core fundamental networking process that ensures offices don't experience computer coordinate collisions.",
    relatedTerms: ["tcpip", "dns"],
    moduleSource: "m8",
    difficulty: "Beginner"
  },
  {
    id: "vlan",
    term: "VLAN (Virtual Local Area Network)",
    category: "IT/Infrastructure",
    shortDefinition: "A custom division of network devices logically grouped together, regardless of their physical cabling layouts.",
    whyItMatters: "Critical for corporate network security - keeping public guest Wi-Fi separate from private payroll databases, for instance.",
    relatedTerms: ["tcpip", "ccna"],
    moduleSource: "m8",
    difficulty: "Intermediate"
  },

  // --- MODULE 9: Embedded/IoT ---
  {
    id: "rtos",
    term: "RTOS",
    category: "Embedded/IoT",
    shortDefinition: "Real-Time Operating System, specialized microchip software where tasks are finalized in precise, deterministic microsecond deadlines.",
    whyItMatters: "Used in pacemakers, anti-lock car brakes, and spaceships where a microsecond processing delay could lead to critical failure.",
    relatedTerms: ["firmware", "arm-architecture"],
    moduleSource: "m9",
    difficulty: "Advanced"
  },
  {
    id: "firmware",
    term: "Firmware",
    category: "Embedded/IoT",
    shortDefinition: "Permanent operating instruction code programmed directly into hardware microchips to manage hardware parts directly.",
    whyItMatters: "Firmware developers code in C or C++; they are much closer to physical electrical components than typical web developers.",
    relatedTerms: ["rtos", "arm-architecture"],
    moduleSource: "m9",
    difficulty: "Intermediate"
  },
  {
    id: "arm-architecture",
    term: "ARM Architecture",
    category: "Embedded/IoT",
    shortDefinition: "Advanced RISC Machine, an energy-efficient chip processing architecture designed to control mobile phones, microcomputers, and IoT nodes.",
    whyItMatters: "ARM architectures power almost all smart devices; require microchip processor level experience for low-level system designs.",
    relatedTerms: ["firmware", "rtos"],
    moduleSource: "m9",
    difficulty: "Advanced"
  },
  {
    id: "lorawan",
    term: "LoRaWAN",
    category: "Embedded/IoT",
    shortDefinition: "Long Range Wide Area Network, a low-power, wide-area networking system protocol designed to wirelessly connect smart battery sensors to web databases.",
    whyItMatters: "Typically used in connected farm systems or long-lasting water meter monitoring devices; niche but valuable skill.",
    relatedTerms: ["rtos"],
    moduleSource: "m9",
    difficulty: "Advanced"
  },
  {
    id: "raspberry-pi",
    term: "Raspberry Pi",
    category: "Embedded/IoT",
    shortDefinition: "A cheap, credit-card sized single-board computer that plugs into computer screens and functions as a standard PC.",
    whyItMatters: "Popular for prototyping IoT products and smart home servers due to its accessible GPIO pins and cheap cost.",
    relatedTerms: ["arduino"],
    moduleSource: "m9",
    difficulty: "Beginner"
  },
  {
    id: "arduino",
    term: "Arduino",
    category: "Embedded/IoT",
    shortDefinition: "An open-source electronics platform based on easy-to-use microchips and a friendly programming syntax for hardware hacking.",
    whyItMatters: "Frequently used by students and electronics hobbyists to learn basic input/output hardware control logic.",
    relatedTerms: ["raspberry-pi"],
    moduleSource: "m9",
    difficulty: "Beginner"
  },
  {
    id: "plc",
    term: "PLC (Programmable Logic Controller)",
    category: "Embedded/IoT",
    shortDefinition: "An industrial solid-state mini-computer designed to withstand rugged conditions to automate high-power factory machinery operations.",
    whyItMatters: "PLCs are critical in manufacturing and energy utilities; their programmers use specialized formats like Ladder Logic, not typical Python.",
    relatedTerms: ["firmware"],
    moduleSource: "m9",
    difficulty: "Intermediate"
  },
  {
    id: "can-bus",
    term: "CAN Bus",
    category: "Embedded/IoT",
    shortDefinition: "Controller Area Network, a robust vehicle network communication protocol allowing various electronic control units to communicate without a central computer.",
    whyItMatters: "The universal networking standard for automotive engineering, medical devices, and factory automation setups.",
    relatedTerms: ["firmware", "rtos"],
    moduleSource: "m9",
    difficulty: "Advanced"
  },

  // --- MODULE 10: Niche Tech ---
  {
    id: "solidity",
    term: "Solidity",
    category: "Emerging Tech",
    shortDefinition: "An object-oriented, high-level programming language used to build smart contract applications running on the Ethereum Blockchain network.",
    whyItMatters: "Highly niche and hyper-sought; command high rates during blockchain expansions. Syntax has patterns matching C++ and JavaScript.",
    relatedTerms: ["cryptocurrency"],
    moduleSource: "m10",
    difficulty: "Advanced"
  },
  {
    id: "unity",
    term: "Unity",
    category: "Emerging Tech",
    shortDefinition: "A cross-platform 2D and 3D games compilation engine, also used in architectural design, VR simulations, and movie production.",
    whyItMatters: "Using standard C# scripting makes it highly robust; standard recruitment target for game developers, AR/VR engineers.",
    relatedTerms: ["c-sharp"],
    moduleSource: "m10",
    difficulty: "Beginner"
  },
  {
    id: "rpa",
    term: "RPA",
    category: "Emerging Tech",
    shortDefinition: "Robotic Process Automation, using software bots to copy repetitive human clicking actions on spreadsheets and old computers.",
    whyItMatters: "Look for RPA tool skills like UiPath or Automation Anywhere to automate old business paperwork setups without expensive custom integrations.",
    relatedTerms: ["agile"],
    moduleSource: "m10",
    difficulty: "Intermediate"
  },
  {
    id: "cobol",
    term: "COBOL",
    category: "Emerging Tech",
    shortDefinition: "Common Business-Oriented Language, a legendary programming language dating to 1959, used extensively in mainframe databases.",
    whyItMatters: "Niche, retiring developers maintain the fundamental transaction databases of banks, airline services, and state systems; commands high premiums.",
    relatedTerms: ["mainframes"],
    moduleSource: "m10",
    difficulty: "Advanced"
  },
  {
    id: "computervision",
    term: "Computer Vision",
    category: "Data/AI",
    shortDefinition: "A branch of artificial intelligence that trains computers to interpret and understand visual information from camera feeds and images.",
    whyItMatters: "Critical skill for self-driving cars, industrial quality control sensors, and security monitoring startups.",
    relatedTerms: ["pytorch", "tensorflow"],
    moduleSource: "m10",
    difficulty: "Advanced"
  },
  {
    id: "nlp",
    term: "NLP (Natural Language Processing)",
    category: "Data/AI",
    shortDefinition: "The field of machine learning focused on enabling systems to read, translate, dissect, and derive meaning from human text and vocal structures.",
    whyItMatters: "Foundational branch of intelligence behind search engines, customer support bots, and translation services.",
    relatedTerms: ["llm", "tensorflow"],
    moduleSource: "m10",
    difficulty: "Advanced"
  },
  {
    id: "quantumcomputing",
    term: "Quantum Computing",
    category: "Emerging Tech",
    shortDefinition: "A developing branch of computer science that utilizes subatomic physics rules to process intricate data tables at mind-bending speeds.",
    whyItMatters: "Mainly researchers and academic scholars currently; commands massive long-term speculative funding in advanced security systems.",
    relatedTerms: ["cryptocurrency"],
    moduleSource: "m10",
    difficulty: "Advanced"
  },
  {
    id: "computergraphics",
    term: "Unreal Engine",
    category: "Emerging Tech",
    shortDefinition: "A highly advanced real-time 3D creation and graphics rendering engine developed by Epic Games, primarily scripted in C++.",
    whyItMatters: "Powers top-tier video games and CGI movie backgrounds; developers need high spatial math skills alongside C++ coding.",
    relatedTerms: ["unity"],
    moduleSource: "m10",
    difficulty: "Advanced"
  },

  // --- MODULE 11: Recruiter Toolkit ---
  {
    id: "hackerrank",
    term: "HackerRank",
    category: "Recruiting",
    shortDefinition: "An online test site helping companies evaluate software programming candidates in visual interactive challenges.",
    whyItMatters: "Provides metrics to screen developers, but some engineers dislike automated pre-screens; evaluate candidate drop-out rates.",
    relatedTerms: ["github", "stack-overflow"],
    moduleSource: "m11",
    difficulty: "Beginner"
  },
  {
    id: "github",
    term: "GitHub",
    category: "Recruiting",
    shortDefinition: "A massive online cloud vault for developers to store, deploy, and collaborate on code projects using Git revision tracing.",
    whyItMatters: "Reviewing a programmer's GitHub is the best way to verify true active coding histories via visual green commit graphs.",
    relatedTerms: ["hackerrank", "stack-overflow"],
    moduleSource: "m11",
    difficulty: "Beginner"
  },
  {
    id: "stack-overflow",
    term: "Stack Overflow",
    category: "Recruiting",
    shortDefinition: "The dominant online network workspace for developers to ask questions and share answers on computer bugs and configurations.",
    whyItMatters: "Sourcing Stack Overflow allows companies to contact developers who actively solve specific high-difficulty programming bugs online.",
    relatedTerms: ["github"],
    moduleSource: "m11",
    difficulty: "Beginner"
  },
  {
    id: "boolean-search",
    term: "Boolean Search",
    category: "Recruiting",
    shortDefinition: "A searching method using specific logic words (AND, OR, NOT) to construct highly targeted search queries in sourcing directories.",
    whyItMatters: "Saves hours in candidate directories; e.g. '(\"React\" OR \"Angular\") AND \"TypeScript\" NOT \"Recruiter\"' yields accurate pools.",
    relatedTerms: ["keyword-stuffing"],
    moduleSource: "m11",
    difficulty: "Beginner"
  },
  {
    id: "ats",
    term: "ATS (Applicant Tracking System)",
    category: "Recruiting",
    shortDefinition: "Software that manages a company's complete hiring pipeline, from posting listings to filtering resumes and extending offers.",
    whyItMatters: "A primary recruiter work station; popular examples include Greenhouse, Lever, and Workday recruiting modules.",
    relatedTerms: ["recruiter-intake"],
    moduleSource: "m11",
    difficulty: "Beginner"
  },
  {
    id: "sourced-engagement",
    term: "Sourced Engagement Rate",
    category: "Recruiting",
    shortDefinition: "The percentage of sourced cold candidates who respond positively or agree to an initial technical screen call.",
    whyItMatters: "Key recruiter metric indicating whether your subject lines, personalizations, and stack relevancy checks are landing effectively.",
    relatedTerms: ["active-sourcing", "boolean-search"],
    moduleSource: "m11",
    difficulty: "Intermediate"
  },
  {
    id: "technical-screening",
    term: "Technical Screen",
    category: "Recruiting",
    shortDefinition: "The introductory screening conversation, usually 30 minutes, to gauge a candidate's high-level architectural ideas, stack choices, and communications.",
    whyItMatters: "A master recruiter screens for tech enthusiasm and core concept comprehension, keeping candidates excited about the role.",
    relatedTerms: ["recruiter-intake", "stack-coherence"],
    moduleSource: "m11",
    difficulty: "Beginner"
  }
];
