/**
 * India Hiring Edition Technology Cheat Sheet Data
 * Focuses on India salary scales, tier-based margins, GCC multipliers, and standard interview screening questions.
 */

export interface Technology {
  term: string;
  category: string;
  whatItIs: string;
  whatToAsk: string[];
  redFlags: string[];
  salaryBands?: {
    [key: string]: {
      junior: string;
      mid: string;
      senior: string;
    };
  };
  altTitles: string[];
  commonConfusions: string;
  stackContext: string;
  indiaNotes: string;
  moduleSource: string; // e.g. "m0", "m1" ... "m11"
}

export interface CheatSheetModule {
  id: string; // m0, m1...
  numId: number; // 0, 1...
  title: string;
  technologies: Technology[];
}

export const CHEAT_SHEETS: CheatSheetModule[] = [
  {
    id: "m0",
    numId: 0,
    title: "Mindset Shift",
    technologies: [
      {
        term: "Technical Recruiter",
        category: "Conceptual",
        whatItIs: "An administrative & technical bridge role matching technical talent with organizational architecture goals.",
        whatToAsk: [
          "How do you stay updated with software dev trends in Bangalore/Hyderabad hubs?",
          "Can you outline your strategy to engage passive tech leaders who ignore standard cold outreaches?",
          "How do you partner with engineering managers to calibrate key expectations?"
        ],
        redFlags: [
          "Relies purely on Boolean keyword searches without understanding developer profiles",
          "Confuses different programming platforms (e.g. Java and JavaScript) during intake discussions",
          "Unable to define basic technical parameters like frontend, backend, or cloud hosting"
        ],
        altTitles: ["Tech Sourcer", "Talent Acquisition Partner", "Engineering Recruiter"],
        commonConfusions: "Core Technical Recruiter (active intake, tech calibration) vs Generalist HR Operations (onboarding, payroll logistics).",
        stackContext: "Core recruiting tech support: ATS (Workday, Greenhouse), LinkedIn Recruiter, HackerRank.",
        indiaNotes: "Technical recruiting in India is highly competitive. Great recruiters command huge leverage by understanding differences between services organizations (like TCS), domestic startups, and GCC/MNC captiveness.",
        moduleSource: "m0"
      }
    ]
  },
  {
    id: "m1",
    numId: 1,
    title: "SDLC & Engineering Roles",
    technologies: [
      {
        term: "Software Engineer",
        category: "Backend / Frontend",
        whatItIs: "Core builders writing clean, maintainable code, implementing business logic, and deploying system components.",
        whatToAsk: [
          "Do you focus primarily on system design, service writing, or client-side UX?",
          "Explain how you handle concurrency or performance bottlenecks inside your system.",
          "What is your automated testing and CI/CD involvement during daily sprints?"
        ],
        redFlags: [
          "Struggles to outline basic code execution paths or how their platform integrates with databases",
          "Has zero familiarity with Git, branching models, or code reviews",
          "Only writes scripts without any architectural or scalable designs"
        ],
        salaryBands: {
          "Tier 1 Product": { junior: "₹6–12 LPA", mid: "₹14–28 LPA", senior: "₹30–52 LPA" },
          "Tier 1 IT Services": { junior: "₹5–10 LPA", mid: "₹12–22 LPA", senior: "₹24–40 LPA" },
          "GCC/MNC Captive": { junior: "₹10–18 LPA", mid: "₹28–45 LPA", senior: "₹50–75 LPA" }
        },
        altTitles: ["SDE (I/II/III)", "Full Stack Developer", "Application Engineer"],
        commonConfusions: "Software Engineer (writing custom robust applications) vs QA/Automation Tester (validating system constraints).",
        stackContext: "Pairs with: Java, Spring Boot, Python, Node.js, SQL, React, Git",
        indiaNotes: "Bangalore and Hyderabad product firms command maximum rates. SDE III with system architecture and cloud patterns earns massive premium over services counterparts.",
        moduleSource: "m1"
      },
      {
        term: "QA Engineer",
        category: "Testing & Quality",
        whatItIs: "Validates application specifications, builds test frameworks, and prevents code regression errors.",
        whatToAsk: [
          "Do you write manual test logs or automated scripts (using Python, Java, JS)?",
          "How do you design custom automation architectures from scratch?",
          "Explain the difference between functional testing, security scanning, and load performance."
        ],
        redFlags: [
          "States they do 'automation' but only runs pre-existing scripts without writing execution steps",
          "Doesn't write core scripting languages; relies completely on codeless recorder software tools",
          "Confuses test suites with code design methodologies like TDD"
        ],
        salaryBands: {
          "Tier 1 Product": { junior: "₹4–8 LPA", mid: "₹9–18 LPA", senior: "₹20–35 LPA" },
          "Tier 1 IT Services": { junior: "₹3.5–7 LPA", mid: "₹8–15 LPA", senior: "₹16–28 LPA" },
          "GCC/MNC Captive": { junior: "₹7–13 LPA", mid: "₹16–30 LPA", senior: "₹32–50 LPA" }
        },
        altTitles: ["Quality Assurance Analyst", "SDET (Software Development Engineer in Test)", "Automation Engineer"],
        commonConfusions: "Manual QA (clicking buttons, writing test case PDFs) vs SDET (writing custom program modules to auto-test product endpoints).",
        stackContext: "Pairs with: Selenium, Cypress, Playwright, Java, Python, Postman",
        indiaNotes: "Moving from Manual QA to SDET (requiring robust Java/Python coding) raises Indian salaries by 50-80%. Plain manual testers face huge commoditization trends.",
        moduleSource: "m1"
      },
      {
        term: "DevOps Engineer",
        category: "Infrastructure & Platform",
        whatItIs: "Orchestrates build cycles, structures container orchestration, manages cloud architecture, and keeps systems continuously integrated.",
        whatToAsk: [
          "Do you build custom infrastructure using Terraform or AWS Console clicks?",
          "Outline your setup of containerized environments using Docker and Kubernetes.",
          "Describe your continuous delivery structures inside Jenkins, Gitlab, or GitHub Actions."
        ],
        redFlags: [
          "Is simply a systems administrator manually logging into servers to tweak settings",
          "Has zero Python/Bash coding competence; unable to write automation tools",
          "Confuses automated deployment with standard copy-pasting of static assets"
        ],
        salaryBands: {
          "Tier 1 Product": { junior: "₹7–13 LPA", mid: "₹16–30 LPA", senior: "₹32–55 LPA" },
          "Tier 1 IT Services": { junior: "₹6–11 LPA", mid: "₹14–26 LPA", senior: "₹28–48 LPA" },
          "GCC/MNC Captive": { junior: "₹12–20 LPA", mid: "₹28–48 LPA", senior: "₹55–85 LPA" }
        },
        altTitles: ["Platform Engineer", "Site Reliability Engineer (SRE)", "Cloud Engineer"],
        commonConfusions: "DevOps Engineer (creating the deployment pipe and self-healing systems) vs SysAdmin (rebooting local machines and setting up IP tables).",
        stackContext: "Pairs with: Terraform, AWS, Docker, Kubernetes, Ansible, Jenkins",
        indiaNotes: "Kubernetes CKAD/CKA credentials and solid Infrastructure-as-Code (Terraform) capabilities trigger high conversion speeds for candidates in Pune, Mumbai, and NCR.",
        moduleSource: "m1"
      },
      {
        term: "Product Manager",
        category: "Management & Strategy",
        whatItIs: "Synthesizes customer needs, builds feature roadmaps, aligns stakeholders, and monitors telemetry metrics to guide product success.",
        whatToAsk: [
          "Describe how you prioritize a product feature backlog under highly constrained engineering capacity.",
          "What diagnostic metrics (MAU, CAC, LTV, churn) did you focus on inside your last product?",
          "How do you manage disputes between engineering leads, design specialists, and enterprise sales partners?"
        ],
        redFlags: [
          "Only compiles lists of tasks from customers without doing deep market analysis or strategy",
          "Acts simply as a Project Manager tracking ticket handoffs rather than defining the 'Why' of features",
          "Cannot interpret baseline user data, SQL tables, or customer feedback signals properly"
        ],
        salaryBands: {
          "Tier 1 Product": { junior: "₹15–30 LPA", mid: "₹35–70 LPA", senior: "₹70–120 LPA" },
          "Tier 1 IT Services": { junior: "₹10–20 LPA", mid: "₹25–50 LPA", senior: "₹50–90 LPA" },
          "GCC/MNC Captive": { junior: "₹20–40 LPA", mid: "₹50–95 LPA", senior: "₹100–180 LPA" }
        },
        altTitles: ["PM (I/II/III)", "Technical Product Manager", "Group Product Manager"],
        commonConfusions: "Product Manager (decides *what* and *why* to build) vs Project Manager (monitors *when* and *how* to coordinate resource logistics).",
        stackContext: "Pairs with: Jira, Amplitude, Mixpanel, Excel, SQL, Balsamiq",
        indiaNotes: "High-tier PM roles in Indian unicorns and top-tier MNC GCCs require elite degrees (IIT/IIM/ISB) and pay massive LPA rates. Technical PMs command the heaviest premiums.",
        moduleSource: "m1"
      }
    ]
  },
  {
    id: "m2",
    numId: 2,
    title: "Enterprise Software, ERP & CRM",
    technologies: [
      {
        term: "SAP ABAP Developer",
        category: "Enterprise ERP",
        whatItIs: "Customizes proprietary SAP ERP applications using SAP's own specialized Advanced Business Application Programming language.",
        whatToAsk: [
          "Are you experienced with legacy SAP R/3 architectures or modern Cloud-based S/4HANA setups?",
          "Explain how you design business workflows via OData services and custom ABAP Objects.",
          "Describe your handling of standard BAPIs and user-exits for transaction changes."
        ],
        redFlags: [
          "Only knows simple drag-drop layouts; can't diagnose core code performance problems",
          "Confuses database optimizations on Hana DB with classic ABAP scripting hacks",
          "Has zero familiarity with S/4HANA patterns during modern integrations"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹8–15 LPA", mid: "₹18–32 LPA", senior: "₹35–55 LPA" }
        },
        altTitles: ["ABAP S/4HANA Consultant", "SAP ERP Developer", "Technical ERP Engineer"],
        commonConfusions: "SAP ABAP (proprietary programmatic backend SDE) vs SAP Functional Consultant (configures business flows in screens without code).",
        stackContext: "Pairs with: S/4HANA, RFC, SAP Fiori, Java, SQL",
        indiaNotes: "Niche expertise. Notice periods in India for SAP consultants are notoriously long (90-day standard). Buyouts or early releases require smart negotiation.",
        moduleSource: "m2"
      },
      {
        term: "Salesforce Developer",
        category: "CRM Platforms",
        whatItIs: "Develops custom cloud Customer Relationship Management solutions using Apex language, Lightning Web Components (LWC), and platform APIs.",
        whatToAsk: [
          "Do you design in Apex and LWC or rely strictly on low-code flow builder options?",
          "Explain Salesforce Governor limits and how to prevent visual/trigger processing locks in high-volume transactions.",
          "How do you connect external enterprise endpoints into Salesforce systems?"
        ],
        redFlags: [
          "Claims developer status but only works inside configuration screens (clicks, no code)",
          "Cannot explain Apex trigger best-practices or governor limits",
          "Confuses old Visualforce pages with modern reactive Lightning Web Components"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹6–12 LPA", mid: "₹14–28 LPA", senior: "₹28–55 LPA" }
        },
        altTitles: ["SFDC Developer", "Salesforce CRM Engineer", "Salesforce Cloud Consultant"],
        commonConfusions: "Salesforce Developer (writes specialized Apex/JS code modules) vs Salesforce Administrator (manages user licenses, profiles, and basic fields).",
        stackContext: "Pairs with: Salesforce CRM, Apex, LWC, SOQL, Copado",
        indiaNotes: "Certification premium is massive here. Platform Developer (PDI or PDII) certifications trigger a 20-30% premium in SI partners to fulfill vendor compliance checks.",
        moduleSource: "m2"
      },
      {
        term: "Salesforce Architect",
        category: "CRM Platforms",
        whatItIs: "Oversees high-scale multi-cloud Salesforce rollouts, integration security models, and system roadmap patterns.",
        whatToAsk: [
          "Outline your structure for managing data sync across Salesforce and external transactional ERP engines.",
          "How do you design identity structures, SSO pathways, and secure role hierachies across 15,000+ active seats?",
          "Which Salesforce Certifications (e.g. CTA, System Architect) do you currently hold?"
        ],
        redFlags: [
          "Lacks experience with multi-org governance or large-scale integrations (only worked on isolated single teams)",
          "Cannot map system boundaries or explain technical trade-offs between middleware vs direct APIs",
          "Confuses standard schema definitions with programmatic scale solutions"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "N/A", mid: "N/A", senior: "₹28–55 LPA" }
        },
        altTitles: ["SFDC Architect", "Salesforce Technical Architect", "Enterprise CRM Architect"],
        commonConfusions: "Salesforce Architect (designs security scale, integrations, CTA level) vs Salesforce Lead (leads 3 SDEs doing coding tasks daily).",
        stackContext: "Pairs with: Mulesoft, Salesforce clouds, SAML SSO, CI/CD",
        indiaNotes: "An incredibly rare profile. Certified Technical Architects (CTAs) command extreme premiums and take 45-65 days to source inside major metro areas.",
        moduleSource: "m2"
      },
      {
        term: "ServiceNow Developer",
        category: "ITSM Platforms",
        whatItIs: "Configures, customizes, and supports IT Service Management digital workflows using specialized JavaScript scripts and platform APIs.",
        whatToAsk: [
          "Describe your experience utilizing Client Scripts, Business Rules, and UI Actions inside ServiceNow.",
          "How do you connect ServiceNow with external systems using custom IntegrationHub protocols?",
          "Which modules (ITSM, ITOM, HRSD, CSM) have you programmed in other systems?"
        ],
        redFlags: [
          "Doesn't understand modular separation of Business Rules vs Client Scripts (creates server query lag)",
          "Relies on standard out-of-the-box configurations without writing clean programmatic JS enhancements",
          "Confuses ServiceNow ticketing workflows with core server network infrastructure tasks"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹7–14 LPA", mid: "₹16–30 LPA", senior: "₹30–50 LPA" }
        },
        altTitles: ["ServiceNow Engineer", "ServiceNow Consultant", "ServiceNow Architect"],
        commonConfusions: "ServiceNow Developer (writes custom system JavaScript workflows) vs ServiceNow Administrator (processes daily tickets and adds operational categories).",
        stackContext: "Pairs with: JavaScript, ITSM, IntegrationHub, REST API",
        indiaNotes: "GCCs of large global banks in Bangalore, Hyderabad, and Chennai house massive ServiceNow teams and pay handsomely for deep platform customizers.",
        moduleSource: "m2"
      }
    ]
  },
  {
    id: "m3",
    numId: 3,
    title: "Core Software Engineering",
    technologies: [
      {
        term: "React",
        category: "Frontend",
        whatItIs: "A JavaScript library for building user interfaces, maintained by Meta.",
        whatToAsk: [
          "Have you worked with hooks (useState, useEffect)?",
          "Do you use class components or functional developments?",
          "What state management do you use — Redux, Zustand, Context API?",
          "Have you used Next.js for SSR/SSG? (High demand in Indian product companies)",
          "What is your TypeScript experience? (Now standard in Bangalore/Hyderabad GCCs)"
        ],
        redFlags: [
          "Claims 'React expert' but cannot describe standard Hooks, virtual DOM, or basic JSX patterns",
          "Confuses React (web library) with React Native (mobile framework)",
          "Has zero portfolio or structured GitHub repository showcasing core UI component practices",
          "Only knows legacy class components — suggests outdated skillset (2026 market)"
        ],
        salaryBands: {
          "Tier 1 Product": { junior: "₹5–11 LPA", mid: "₹12–24 LPA", senior: "₹26–42 LPA" },
          "Tier 1 IT Services": { junior: "₹4–8 LPA", mid: "₹9–18 LPA", senior: "₹20–32 LPA" },
          "Tier 2 Cities": { junior: "₹4–9 LPA", mid: "₹10–20 LPA", senior: "₹22–35 LPA" },
          "GCC/MNC Captive": { junior: "₹8–16 LPA", mid: "₹18–35 LPA", senior: "₹38–60 LPA" }
        },
        altTitles: ["Frontend Engineer", "UI Developer", "React Developer", "JavaScript Engineer"],
        commonConfusions: "React (web library) vs React Native (mobile framework). Angular (full framework) vs React (view library).",
        stackContext: "Usually paired with: TypeScript, Next.js, Redux/Zustand, Node.js, Tailwind CSS",
        indiaNotes: "React is the #1 requested frontend skill in India. Next.js + TypeScript combo commands 15-20% premium. Avoid candidates with only AngularJS (deprecated) experience.",
        moduleSource: "m3"
      },
      {
        term: "Java/Spring Boot",
        category: "Backend",
        whatItIs: "A class-based, object-oriented framework for robust backend development, widely used for high-availability enterprise applications.",
        whatToAsk: [
          "Describe Java memory models (JVM, Garbage Collection) and how you optimize performance bottlenecks.",
          "What Spring Boot annotations do you utilize for service setup, dependency injection, and REST mapping (e.g. @Autowired, @RestController)?",
          "How do you secure server endpoints using Spring Security configurations?"
        ],
        redFlags: [
          "Claims years of experience but doesn't understand simple OOP concepts, collections, or multithreading",
          "Writes raw SQL inside controllers instead of matching Repository patterns or Hibernate JPA integrations",
          "Lacks basic knowledge of Docker or deploying Spring applications to cloud runtimes"
        ],
        salaryBands: {
          "Tier 1 Product": { junior: "₹6–12 LPA", mid: "₹14–28 LPA", senior: "₹30–52 LPA" },
          "GCC/MNC Captive": { junior: "₹10–18 LPA", mid: "₹28–48 LPA", senior: "₹52–80 LPA" }
        },
        altTitles: ["Java Developer", "Backend Engineer", "Enterprise Java Architect"],
        commonConfusions: "Core Java (pure language) vs Spring Boot (highly tailored enterprise software framework that bootstraps Java backend services).",
        stackContext: "Pairs with: Spring Boot, Hibernate, MySQL, Jenkins, AWS, microservices",
        indiaNotes: "The absolute standard for enterprise services in India's financial sector (GCCs for Goldman Sachs, HSBC, JPMC). Modern Spring Boot SDEs command premium over old JSP-only developers.",
        moduleSource: "m3"
      },
      {
        term: "Python/Django",
        category: "Backend",
        whatItIs: "An elegant, batteries-included Python framework optimized for fast web app design and clean database-driven backend development.",
        whatToAsk: [
          "Describe the differences between Django's Monolithic MVC setups and rest-driven Django REST Framework (DRF) patterns.",
          "How do you manage complex data relationships and performance inside Django ORM configurations?",
          "How do you process asynchronous background actions using Celery and Redis with your Django instances?"
        ],
        redFlags: [
          "Only writes basic automation scripts but cannot structure modular Django applications",
          "Does not know Django REST Framework (DRF) parameters when building APIs",
          "Lacks understanding of multi-threading vs concurrency features in Python"
        ],
        salaryBands: {
          "Tier 1 Product": { junior: "₹6–12 LPA", mid: "₹14–28 LPA", senior: "₹30–50 LPA" },
          "GCC/MNC Captive": { junior: "₹10–18 LPA", mid: "₹28–45 LPA", senior: "₹50–78 LPA" }
        },
        altTitles: ["Python Developer", "Django SDE", "Backend SDE (Python)"],
        commonConfusions: "Python scripting SDE (automates CSV tasks, basic web parsing) vs django Backend Architect (coordinates transactional databases, caching layers, robust APIs).",
        stackContext: "Pairs with: Flask, DRF, PostgreSQL, Celery, Redis",
        indiaNotes: "Django is extremely popular inside product startups. Python SDEs who understand AI pipelines and LangChain integrations yield severe upward compensation margins in 2026.",
        moduleSource: "m3"
      },
      {
        term: "PostgreSQL",
        category: "Database",
        whatItIs: "An open-source, highly reliable relational Database Management System (DBMS) structured for SQL queries and robust transactions.",
        whatToAsk: [
          "Explain difference between relational database triggers, indexes, and materialized views.",
          "How do you diagnose and optimize slow-running SQL queries using EXPLAIN ANALYZE?",
          "How does PostgreSQL manage replication and ensure database high-availability?"
        ],
        redFlags: [
          "Doesn't understand database indexing concepts or ACID properties",
          "Hardcodes data structures with poor table schemas (violating simple Normalization rules)",
          "Cannot outline structural differences between PostgreSQL and NoSQL options"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹6–11 LPA", mid: "₹12–24 LPA", senior: "₹25–42 LPA" }
        },
        altTitles: ["Postgres Database Administrator", "DBA", "Relational Database Specialist"],
        commonConfusions: "Standalone Postgres DBA (focuses purely on query plan, server clusters, backups) vs Software Engineer (accesses Postgres using prebuilt tools).",
        stackContext: "Pairs with: SQL, Hibernate, Django ORM, AWS RDS",
        indiaNotes: "Dedicated DBA positions are decreasing: standard SDEs are expected to possess deep Postgres indexing capacities. Deep tuning abilities command high startup values.",
        moduleSource: "m3"
      },
      {
        term: "MongoDB",
        category: "Database",
        whatItIs: "A document-oriented NoSQL database that organizes transactional elements inside JSON-like flexible document structures.",
        whatToAsk: [
          "Describe index mechanisms inside MongoDB and how they vary from SQL indexes.",
          "What processes do you employ to format relations or references across NoSQL collections?",
          "How do you implement aggregation pipelines for complex reporting inside MongoDB?"
        ],
        redFlags: [
          "Uses MongoDB for highly complex, relational transactional banking ledger datasets without safeguards",
          "Cannot outline sharding or copy replication architecture profiles",
          "Cannot explain difference between structured SQL queries and schema-less NoSQL"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹6–11 LPA", mid: "₹12–24 LPA", senior: "₹25–40 LPA" }
        },
        altTitles: ["NoSQL SDE", "MongoDB Administrator", "Database Analyst"],
        commonConfusions: "MongoDB (schema-less, document NoSQL) vs MySQL (strongly-typed table schema relational SQL).",
        stackContext: "Pairs with: MERN stack (MongoDB, Express, React, Node.js), Redis",
        indiaNotes: "Highly sought after inside domestic e-commerce startups. Generally packaged within Full-stack Node JS/React positions rather than external stand-alone DBA posts.",
        moduleSource: "m3"
      }
    ]
  },
  {
    id: "m4",
    numId: 4,
    title: "Cloud, DevOps & SRE",
    technologies: [
      {
        term: "AWS Cloud Engineer",
        category: "Cloud SRE",
        whatItIs: "Designs, configures, and secures cloud computing infrastructures hosted inside Amazon Web Services platform.",
        whatToAsk: [
          "Which AWS IAM architectures have you drafted to restrict access securely across departments?",
          "Explain the difference between S3, EC2 instances, AWS Lambda functions, and RDS clusters.",
          "How do you automate resource creation using Infrastructure as Code (e.g. Terraform or CloudFormation)?"
        ],
        redFlags: [
          "Can only tweak options manually clicking in the browser UI (no automation script skills)",
          "Doesn't understand basic VPC networking, CIDR ranges, subnets, or security groups",
          "Confuses simple virtual hosting with auto-scaling server configurations"
        ],
        salaryBands: {
          "Tier 1 Product": { junior: "₹8–14 LPA", mid: "₹18–35 LPA", senior: "₹35–65 LPA" },
          "GCC/MNC Captive": { junior: "₹12–22 LPA", mid: "₹28–55 LPA", senior: "₹60–95 LPA" }
        },
        altTitles: ["AWS Administrator", "Cloud SDE", "Cloud Infrastructure SRE"],
        commonConfusions: "AWS Cloud SRE (direct config of complex cloud VPC, services, automation) vs Web Host (buys single domain and uploads files directly).",
        stackContext: "Pairs with: Terraform, AWS IAM, Lambda, VPC, Jenkins",
        indiaNotes: "High certification impacts here. Holders of AWS Solutions Architect Professional (SAP) or AWS DevOps Engineer Professional earn +25% higher wages.",
        moduleSource: "m4"
      },
      {
        term: "Docker",
        category: "DevOps Containers",
        whatItIs: "Packages software environments into isolated, standardized container systems for identical runtime execution properties.",
        whatToAsk: [
          "How do you optimize Docker image build performance and decrease image size (e.g., multi-stage builds)?",
          "What is the core difference between container environments and traditional Hypervisor Virtual Machines?",
          "How do you manage configuration sharing using Docker Compose across local environments?"
        ],
        redFlags: [
          "Only knows simple build commands but cannot write Dockerfile blueprints from scratch",
          "Saves secrets, credentials, or massive transactional files directly inside static Docker layers",
          "Confuses Docker containers with external hypervisor software"
        ],
        altTitles: ["Container Specialist", "DevOps Engineer (Core Containerization)"],
        commonConfusions: "Docker (packaging single isolated applications and dependencies) vs Kubernetes (orchestrates millions of Docker containers across servers).",
        stackContext: "Pairs with: Kubernetes, Dockerfiles, Docker Compose, Linux",
        indiaNotes: "Pure 'Docker SDEs' are virtually non-existent in hiring. This is standard required knowledge (table stakes) for cloud or backend developers in modern Indian startups.",
        moduleSource: "m4"
      },
      {
        term: "Kubernetes",
        category: "DevOps Orchestration",
        whatItIs: "An open-source container orchestration engine managing container deployment, scaling, and network communication routing across cloud fleets.",
        whatToAsk: [
          "Describe how you structure custom scaling rules using Horizontal Pod Autoscalers (HPA).",
          "What is the role of Custom Resource Definitions (CRDs) and operators inside Kubernetes clusters?",
          "How do you manage service routing, ingress controllers, and network policies across application pods?"
        ],
        redFlags: [
          "Thinks Kubernetes is just a cloud hosting provider like AWS instead of an orchestrator system",
          "Cannot explain the difference between Pods, Services, Deployments, and DaemonSets",
          "Only manages basic container triggers without any setup experience on multi-zone clusters"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹10–18 LPA", mid: "₹22–42 LPA", senior: "₹42–75 LPA" }
        },
        altTitles: ["Kubernetes SRE", "Platform Architect", "K8s Engineer"],
        commonConfusions: "Kubernetes (manages operational routing and high availability of containers) vs Docker (packages code to execute inside those containers).",
        stackContext: "Pairs with: Docker, Helm, ArgoCD, Prometheus, AWS EKS",
        indiaNotes: "Elite platform-building skill. CKA (Certified Kubernetes Administrator) credentials command up to 30% premium in Pune and Gurgaon captive engineering centres.",
        moduleSource: "m4"
      },
      {
        term: "Terraform",
        category: "Cloud Infrastructure as Code",
        whatItIs: "An open-source tool code-manifesting infrastructure across varied public cloud resources using a declarative scripting syntax.",
        whatToAsk: [
          "How do you handle Terraform state file locking and drift detection in multi-team workflows?",
          "Explain the difference between Terraform modules, providers, and state storage.",
          "Describe how you organize complex dev, staging, and production configs inside Terraform workspace runs."
        ],
        redFlags: [
          "Does not utilize state safety layers (saves tfstate files on local desktops instead of AWS S3)",
          "Overcomplicates simple infrastructure changes (manually copies blocks of text instead of modular designs)",
          "Cannot coordinate deployments safely when multiple teams push changes simultaneously"
        ],
        altTitles: ["IaC Specialist", "Cloud Platform DevOps", "Infrastructure SRE"],
        commonConfusions: "Terraform (declarative setup of physical cloud hardware, databases, VPCs) vs Ansible (configures software applications once hardware is ready).",
        stackContext: "Pairs with: AWS, Azure, Git, Vault, Terraform Cloud",
        indiaNotes: "Rarely hired standalone. Essential IaC asset for Cloud Engineers. Top MNC GCCs expect solid Terraform code samples during recruiter calibration sessions.",
        moduleSource: "m4"
      },
      {
        term: "Jenkins/GitHub Actions",
        category: "DevOps CI/CD",
        whatItIs: "Automates continuous integration and continuous deployment pipelines (CI/CD) to test and deploy software updates on every code change.",
        whatToAsk: [
          "Explain how you manage workflow steps, jobs, and runners dynamic scaling.",
          "Describe your implementation of security scanning (SAST/DAST) validation gates prior to deployment.",
          "Do you write declarative Jenkinsfiles or define steps manually inside UI panels?"
        ],
        redFlags: [
          "Only uses graphic tools without any capacity to write YAML or Groovy pipeline scripts",
          "Leaves API keys and configuration secrets hardcoded inside clear-text repository files",
          "Does not know how to roll back failed production deployments dynamically"
        ],
        altTitles: ["CI/CD Pipeline SDE", "Release Engineer", "DevOps Integrator"],
        commonConfusions: "Jenkins (highly-configurable server installation requiring custom upkeep) vs GitHub Actions (modern, cloud-hosted runner service built straight into repositories).",
        stackContext: "Pairs with: Git, SonarQube, Jfrog Artifactory, Docker",
        indiaNotes: "Bundled skill. Recruiters looking for 'CI/CD Developers' must screen for SDE profiles with solid scripting (Bash/Python) rather than UI operations backgrounds.",
        moduleSource: "m4"
      }
    ]
  },
  {
    id: "m5",
    numId: 5,
    title: "Data Engineering, AI & Analytics",
    technologies: [
      {
        term: "Snowflake",
        category: "Data Engineering",
        whatItIs: "A cloud-based transactional data warehousing platform engineered for instant storage scaling and lightning-fast SQL queries on massive datasets.",
        whatToAsk: [
          "Describe how Snowflake's unique multi-cluster shared-data structure decouples compute resources from storage costs.",
          "Explain features like Snowflake Time Travel, zero-copy cloning, and secure data sharing setups.",
          "How do you optimize Snowflake query performance and control cloud consumption credits?"
        ],
        redFlags: [
          "Leaves high-compute clusters running indefinitely, leading to massive cloud cost explosions",
          "Treats Snowflake as a standard row-by-row transactional production database (failing column-based design advantages)",
          "Lacks expertise in partitioning patterns or stream pipes"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹10–20 LPA", mid: "₹22–42 LPA", senior: "₹40–70 LPA" }
        },
        altTitles: ["Snowflake Data SDE", "Cloud Data Warehouse Architect", "Data Platform SRE"],
        commonConfusions: "Snowflake (analytical cloud architecture column storage) vs PostgreSQL (relational transactional row storage database).",
        stackContext: "Pairs with: dbt, PySpark, Airflow, AWS, BigQuery",
        indiaNotes: "Extremely high data architecture demand in Bengaluru and Hyderabad financial engineering complexes. Candidates with Snowflake certifications command high pricing premiums.",
        moduleSource: "m5"
      },
      {
        term: "TensorFlow/PyTorch",
        category: "AI & Machine Learning",
        whatItIs: "Leading open-source software libraries used primarily to research, build, and optimize neural networks and deep learning machine models.",
        whatToAsk: [
          "Have you designed custom neural architectures, or do you just apply prebuilt baseline templates?",
          "How do you scale model training across clusters and resolve gradients exploding errors?",
          "Explain the mechanical difference between training models and hosting low-latency live inferences."
        ],
        redFlags: [
          "Struggles to outline basic linear algebra or math behind deep neural layers",
          "Only knows simple library tutorials but cannot handle customized weights training runs",
          "Confuses simple analytical regression scripts with deep neural architectures"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹8–16 LPA", mid: "₹20–40 LPA", senior: "₹40–80 LPA" }
        },
        altTitles: ["Machine Learning SDE", "Deep Learning Scientist", "AI Engineer"],
        commonConfusions: "Core Machine Learning Researcher (creating deep customized neural algorithms) vs Python Software Developer (calls readymade libraries on basic files).",
        stackContext: "Pairs with: NumPy, Scikit-learn, GPU clusters, Pandas, Python",
        indiaNotes: "ML Engineer title. Recruiting must insist on solid, custom model training histories, avoiding general web developers who merely import basic packages.",
        moduleSource: "m5"
      },
      {
        term: "OpenAI API/LangChain",
        category: "Generative AI",
        whatItIs: "A specialized tech stack used to build Generative AI and LLM agents, incorporating custom prompt piping, chaining, and conversational context.",
        whatToAsk: [
          "Explain Retreival-Augmented Generation (RAG) and how you hook external proprietary databases into LLMs dynamically.",
          "How do you address issues like hallucinations, prompt injection vulnerabilities, and tokens consumption limits?",
          "What pattern (Vector indexes like Pinecone/Chroma, embeddings, fine-tuning) was selected for your GenAI system?"
        ],
        redFlags: [
          "Has zero project experience beyond calling generic endpoints with default system prompts",
          "Does not understand vector space search or embedding concepts",
          "Lacks awareness of enterprise GenAI guardrail requirements, exposing client data leaks"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹10–20 LPA", mid: "₹25–50 LPA", senior: "₹50–100 LPA" }
        },
        altTitles: ["Generative AI Engineer", "LLM Engineer", "RAG Systems Engineer"],
        commonConfusions: "GenAI/LangChain SDE (engineers vector integrations, semantic pipes, RAG search systems) vs User (types requests into chatbots).",
        stackContext: "Pairs with: Python, OpenAI services, Pinecone, Chroma, LlamaIndex",
        indiaNotes: "Fastest-growing engineering segment globally in 2026. Skilled developers command major market offers as organizations spin up custom AI initiatives.",
        moduleSource: "m5"
      },
      {
        term: "Power BI",
        category: "Analytics & Reporting",
        whatItIs: "Interactive data visualization and business intelligence tool developed by Microsoft to build executive dashboards and compile performance metrics.",
        whatToAsk: [
          "Describe how you structure complex formulas using Data Analysis Expressions (DAX) query language.",
          "What is the difference between direct database queries and custom scheduled in-memory data loads?",
          "How do you ensure secure, role-based database access permissions when publishing reports across company branches?"
        ],
        redFlags: [
          "Can only import simple CSVs and make basic charts without configuring any custom modeling",
          "Struggles to construct solid DAX calculations or resolve structural relationships between multi-source tables",
          "Confuses database analysis tools with raw graphic design software models"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹5–10 LPA", mid: "₹12–22 LPA", senior: "₹22–38 LPA" }
        },
        altTitles: ["BI Analyst", "BI Developer", "Data Visualization Specialist"],
        commonConfusions: "Power BI Analyst (handles modeling, DAX query logic, data sync pipelines) vs Graphic Designer (mocks layouts without functional database backend paths).",
        stackContext: "Pairs with: SQL Server, DAX, Excel, ETL tools, Tableau",
        indiaNotes: "Frequently bundled inside broader Data Analyst or Business Intelligence tracks. Pure visual developers earn marginally less than analytical engine designers.",
        moduleSource: "m5"
      }
    ]
  },
  {
    id: "m6",
    numId: 6,
    title: "Cyber Security & Governance",
    technologies: [
      {
        term: "SIEM Analyst",
        category: "Information Security",
        whatItIs: "Monitors, correlates, and aggregates structural logging across networks to identify and respond to system intrusion attempts in real time.",
        whatToAsk: [
          "How do you design SIEM ingestion rules and filter out persistent white-noise alerts?",
          "Outline your immediate response isolation steps during a confirmed active server intrusion event.",
          "Which SIEM platform (Splunk Enterprise Security, Microsoft Sentinel, IBM QRadar) is your specialty?"
        ],
        redFlags: [
          "Just stares at green boards and closes alerts without performing security forensics on packets",
          "Has zero networking knowledge (unable to explain ports, IP routing, or standard handshakes)",
          "Cannot interpret baseline web server payload logs or database query patterns"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹6–12 LPA", mid: "₹14–28 LPA", senior: "₹28–50 LPA" }
        },
        altTitles: ["SOC Analyst (L1/L2)", "Security Operations Engineer", "Splunk SDE"],
        commonConfusions: "SIEM Analyst (incident monitoring, correlation rule construction) vs Penetration Tester (actively hacks networks with offensive tools).",
        stackContext: "Pairs with: Splunk, Sentinel, Wireshark, Linux, Firewall",
        indiaNotes: "High demand inside India BFSI centers (Mumbai, Chennai BFSI captivity). Splunk-certified specialists yield better overall interview conversion rates.",
        moduleSource: "m6"
      },
      {
        term: "Penetration Tester",
        category: "Defensive & Offensive Security",
        whatItIs: "Performs authorized structural hacking assessments against client software applications and network pipes to uncover security vulnerabilities before attackers do.",
        whatToAsk: [
          "How do you identify vulnerability patterns like active Cross-Site Scripting (XSS) or SQL Injection?",
          "Outline your hacking methodology when testing private internal client network networks.",
          "Which professional security credentials (e.g., OSCP, GPEN, CEH) do you currently hold?"
        ],
        redFlags: [
          "Relies entirely on automated vulnerability scanner clicks, unable to manually verify vulnerabilities",
          "Cannot explain basic application safety layers or draft secure fixes for found bugs",
          "Doesn't understand web-facing APIs, relying entirely on simple local machine targets"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹7–14 LPA", mid: "₹16–32 LPA", senior: "₹30–55 LPA" }
        },
        altTitles: ["Ethical Hacker", "AppSec Tester", "Offensive Security Engineer"],
        commonConfusions: "Penetration Tester (acts offensively, writing exploit scripts) vs compliance Auditor (compares team checklists to governance rules).",
        stackContext: "Pairs with: Kali Linux, Burp Suite, Metasploit, Nmap",
        indiaNotes: "OSCP certification is highly valued in Chennai and Bangalore security boutiques. Practical manual hackers command heavily over standard checklist auditors.",
        moduleSource: "m6"
      },
      {
        term: "IAM/Okta Admin",
        category: "Identity & Access Management",
        whatItIs: "Oversees enterprise Single Sign-On (SSO) systems, user access provisioning, Multi-Factor Authentication (MFA), and directory structure boundaries.",
        whatToAsk: [
          "Describe how you coordinate identity federation across Active Directory, Azure, and Okta platforms.",
          "What security steps do you implement to restrict high-privilege access during user offboarding cycles?",
          "Tell us about SAML, OAuth 2.0, and OIDC protocol differences during system configurations."
        ],
        redFlags: [
          "Only handles manually clicking 'Reset Password' buttons for users, lacking system-level integration capabilities",
          "Doesn't understand API tokens, secure routing, or web directory synchronization concepts",
          "Confuses SSO credentials pass-through with direct, raw database user storage methods"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹8–15 LPA", mid: "₹18–35 LPA", senior: "₹35–60 LPA" }
        },
        altTitles: ["Identity Engineer", "Active Directory Architect", "Okta Specialist"],
        commonConfusions: "IAM Administrator (handles user identities, logins, access rules) vs Network SRE (oversees infrastructure bandwidth, routers, servers).",
        stackContext: "Pairs with: Okta, SAML 2.0, OAuth, Active Directory, Azure AD",
        indiaNotes: "Very popular role in multi-national GCC hubs (Deloitte, Microsoft, Cognizant offices in Hyderabad and Bengaluru) to coordinate employee global identities securely.",
        moduleSource: "m6"
      },
      {
        term: "CISSP Holder",
        category: "Information Security Governance",
        whatItIs: "An elite, senior cybersecurity certification certifying expertise in risk management, architecture safety, compliance, and asset operations.",
        whatToAsk: [
          "What risk calculation frameworks do you deploy when analyzing cloud vulnerabilities?",
          "Describe your setup for building enterprise network disaster recovery protocols.",
          "How do you coordinate business data compliance processes with global frameworks like ISO 27001?"
        ],
        redFlags: [
          "Passed the test academically but lacks core technical background or security operations experience",
          "Lacks any team management skills, treating security purely as rigid, negative blocking checklists",
          "Cannot explain direct business-side impacts of security and architecture trade-offs"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "N/A", mid: "N/A", senior: "Base + ₹5–10 LPA premium" }
        },
        altTitles: ["CISO", "Chief Information Security Officer", "Information Security Director"],
        commonConfusions: "CISSP (strategic, senior-level risk and defense governance certificate) vs CompTIA Security+ (baseline entry-level certificate for juniors).",
        stackContext: "Pairs with: Security strategy, SOC management, Compliance, ISO 27001",
        indiaNotes: "Extremely prestigious. There are fewer than 5,000 active CISSP holders in India. This credential commands an immediate, automated premium across all security tracks.",
        moduleSource: "m6"
      }
    ]
  },
  {
    id: "m7",
    numId: 7,
    title: "QA, Automation & Testing",
    technologies: [
      {
        term: "Selenium",
        category: "QA Automation",
        whatItIs: "A legacy, open-source web-browser automation framework used to test application user interface behaviors and flows.",
        whatToAsk: [
          "Do you construct page object frameworks using Java, C#, or Python scripting?",
          "How do you resolve dynamic loading web element sync hurdles and flaky tests inside your codebase?",
          "Have you configured test setups to execute inside remote Docker grids or cloud hubs?"
        ],
        redFlags: [
          "Only runs manual clicking tests (claims 'automation' experience but cannot show scripting skills)",
          "Hardcodes absolute sleep timers instead of writing smart wait statements in code",
          "Has zero familiarity with programming languages, relying fully on record-and-play browser extensions"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹4–8 LPA", mid: "₹9–18 LPA", senior: "₹20–35 LPA" }
        },
        altTitles: ["QA Automater", "Automation SDE (Selenium)", "MTS (Member of Technical Staff) Testing"],
        commonConfusions: "Selenium (legacy browser-only execution framework) vs Appium (specialized mobile testing automation wrapper).",
        stackContext: "Pairs with: Java, Maven, JUnit, TestNG, Jenkins",
        indiaNotes: "Commoditized skill. Many freshers in India possess basic Selenium certifications. Recruiters must verify candidates can code robust frameworks rather than just run tests.",
        moduleSource: "m7"
      },
      {
        term: "Cypress/Playwright",
        category: "QA Automation",
        whatItIs: "Modern, high-speed, JavaScript-native browser automation suites engineered for scalable, robust end-to-end user frontend tests.",
        whatToAsk: [
          "Why choose Playwright/Cypress over standard Selenium for modern Single-Page Applications (SPAs)?",
          "How do you utilize parallel thread configurations inside Playwright to slash build cycle times?",
          "Describe your setup to run tests headlessly inside Continuous Integration pipelines."
        ],
        redFlags: [
          "Cannot code basic JavaScript, TypeScript, or Node.js routines",
          "Struggles to outline the differences between shadow DOM elements and standard DOM setups",
          "Only uses localized desktop executions without linking results to automated build runners"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹5–10 LPA", mid: "₹12–24 LPA", senior: "₹24–42 LPA" }
        },
        altTitles: ["E2E Testing SDE", "Modern QA Dev", "Playwright Engineer"],
        commonConfusions: "Playwright (modern, fast multi-browser execution suite by Microsoft) vs Selenium (older, slower driver-based testing architecture).",
        stackContext: "Pairs with: Jest, React, TypeScript, GitHub Actions, Node.js",
        indiaNotes: "Very popular in modern Bangalore and Pune product teams. Cypress or Playwright capability commands a 15% salary premium over traditional Selenium.",
        moduleSource: "m7"
      },
      {
        term: "JMeter",
        category: "Performance Testing",
        whatItIs: "An open-source Java application structured to measure performance, load capabilities, and system stress responses on backend databases and APIs.",
        whatToAsk: [
          "Describe how you structure complex load tests simulating 10,000+ concurrent users.",
          "How do you process dynamic security tokens, cookie sessions, and HTTP header properties across thread runs?",
          "Explain server metrics (response times, error rates, throughput) that indicate scale bottlenecks."
        ],
        redFlags: [
          "Can only run a basic test script on a local machine, lacking server-level configurations",
          "Struggles to interpret reports, confusing average response lengths with aggregate network capacity",
          "Has zero networking knowledge (cannot explain proxy settings, HTTP codes, or SSL handshakes)"
        ],
        altTitles: ["Performance Test SDE", "Load Engineer", "System Stress Specialist"],
        commonConfusions: "JMeter (stress limits load testing of protocol/API backends) vs Selenium (clicks UI components for visual validation).",
        stackContext: "Pairs with: Java, Grafana, InfluxDB, REST API",
        indiaNotes: "Usually bundled within specialized 'Performance Testing' profiles. Pure-play performance testers are highly sought-after in e-commerce and banking systems.",
        moduleSource: "m7"
      },
      {
        term: "Postman",
        category: "API Testing",
        whatItIs: "A collaborative API development and testing tool used to construct, document, and test RESTful, SOAP, or GraphQL backend endpoints.",
        whatToAsk: [
          "Do you write automated verification scripts inside Postman using JavaScript?",
          "How do you pass environment variables dynamically across chained API request runs?",
          "Describe how you export collections for headless executions inside Continuous Integration runs."
        ],
        redFlags: [
          "Only inputs URLs and clicks 'Send' manually without knowing how to write test verification scripts",
          "Hardcodes dynamic authentication properties inside every distinct folder request, causing maintenance nightmares",
          "Does not understand basic API models, methods (GET, POST, PUT, DELETE), header params, or payloads"
        ],
        altTitles: ["API QA Specialist", "Backend Interface Tester"],
        commonConfusions: "Postman API client (sends REST/GraphQL queries to endpoints) vs Postman Mock Server (simulates fake APIs before code is finalized).",
        stackContext: "Pairs with: Node.js, REST API, JSON, Newman CLI",
        indiaNotes: "Table stakes. Essential validation tool for every modern API and backend software developer. Recruiters should not treat this as a rare standalone specialization.",
        moduleSource: "m7"
      }
    ]
  },
  {
    id: "m8",
    numId: 8,
    title: "IT Infrastructure & Networking",
    technologies: [
      {
        term: "Linux Admin",
        category: "IT Administration",
        whatItIs: "Installs, configures, and maintains enterprise Linux server systems, ensuring peak uptime and secure directory permissions.",
        whatToAsk: [
          "Which specialized scripting tools (Bash, Python, Ansible) do you write to automate daily maintenance chores?",
          "How do you debug server memory crashes, CPU lockups, or active file storage exhaustion parameters?",
          "Explain access file permissions, SSH keys management, and mounting secure volumes."
        ],
        redFlags: [
          "Relies on GUI dashboards, unable to execute standard administrative commands in raw shells",
          "Lacks expertise in network setups (unable to diagnose simple DNS, routing, or firewall issues)",
          "Overwrites core security measures permanently, risking security incidents"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹5–10 LPA", mid: "₹12–22 LPA", senior: "₹22–40 LPA" }
        },
        altTitles: ["Systems Administrator", "Linux Support Engineer", "SysOps Administrator"],
        commonConfusions: "Linux Systems Admin (administers local physical or cloud Linux environments) vs Cloud SRE (orchestrates complex self-scaling server-less structures on AWS).",
        stackContext: "Pairs with: RHEL, Ubuntu, Bash, VMware, Nagios",
        indiaNotes: "Red Hat credentials (RHCSA/RHCE) provide a strong baseline. Standard sysadmins earn significantly less than cloud platform architects.",
        moduleSource: "m8"
      },
      {
        term: "Cisco CCNA",
        category: "Networking Systems",
        whatItIs: "An entry-level technical routing certification validating foundational networking core concepts (routing protocols, VLAN setups, IP subnet math).",
        whatToAsk: [
          "How do you calculate subnets to split large corporate offices across independent VLAN routes?",
          "Describe differences between routing protocols like OSPF, BGP, and static configurations.",
          "Outline debugging steps when tracking failed packet delivery across network switches."
        ],
        redFlags: [
          "Has zero practical experience configuring actual physical switches and router setups",
          "Struggles to explain the OSI 7-layer model or basic network protocols",
          "Confuses physical fiber configurations with local device setup parameters"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹4–8 LPA", mid: "₹10–20 LPA", senior: "₹20–38 LPA" }
        },
        altTitles: ["Network Specialist", "Cisco Engineer", "L2 Network Analyst"],
        commonConfusions: "CCNA certified professional (foundational associate routing specialist) vs CCNP/CCIE (elite-tier expert network architect).",
        stackContext: "Pairs with: Cisco IOS, Routers, WAN, Switches, Firewalls",
        indiaNotes: "Foundational. Traditional hardware networking roles are declining as companies migrate IT architectures into AWS or Azure cloud spaces.",
        moduleSource: "m8"
      },
      {
        term: "Active Directory",
        category: "Enterprise Directory Systems",
        whatItIs: "Proprietary Microsoft directory service structured to coordinate identity networks, user group permissions, and domain safety rules across workspaces.",
        whatToAsk: [
          "How do you plan Active Directory forest architectures for large multi-office branches?",
          "What processes do you deploy to safeguard user credentials via Group Policy Objects (GPOs)?",
          "Describe your experience integrating on-premise Active Directory structures with cloud environments."
        ],
        redFlags: [
          "Only executes basic tasks like resetting passwords, lacking database/forest setup capabilities",
          "Fails to explain basic replication steps, risking domain network failures",
          "Concocts highly insecure custom scripts that store passwords in plain-text format"
        ],
        altTitles: ["AD Administrator", "Windows Systems Analyst", "Directory Specialist"],
        commonConfusions: "On-Premise Active Directory (legacy Windows server directory) vs Entra ID/Azure AD (modern cloud-native identity service).",
        stackContext: "Pairs with: Windows Server, GPO, PowerShell, DNS, LDAP",
        indiaNotes: "Essential asset for System Administrators handling large corporate IT hubs. Usually evaluated as part of a windows sysadmin profile rather than an independent title.",
        moduleSource: "m8"
      },
      {
        term: "Zendesk/Jira Service Desk",
        category: "IT Service desks",
        whatItIs: "Customer support ticketing and IT service desk engines structured to route workspace support cases and document IT requests.",
        whatToAsk: [
          "Describe how you coordinate rule triggers to automatically route priority security incidents to specific engineers.",
          "What metrics (SLA compliance, First Response, CSAT) do you use to evaluate performance?",
          "Have you configured custom API pipelines connecting Jira with Salesforce databases?"
        ],
        redFlags: [
          "Only replies manually to incoming tickets, lacking platform customization or trigger setup skills",
          "Confuses service manager coordinates with software engineering planning setups",
          "Struggles to outline standard ITIL request, change, and incident management cycles"
        ],
        salaryBands: {
          "IT Support Roles": { junior: "₹3–6 LPA", mid: "₹7–14 LPA", senior: "₹14–25 LPA" }
        },
        altTitles: ["Help Desk Supervisor", "ITSM Coordinator", "Jira Administrator"],
        commonConfusions: "Jira Service Desk (routes active support tickets for incoming customer issues) vs Jira Software (plans scrum sprints for developer tasks).",
        stackContext: "Pairs with: ITIL, Confluence, Slack, Email integration",
        indiaNotes: "Excellent entry-level IT operations bridge. Transitioning from plain ticket desks to full platform administrator (Jira Admin/Okta Admin) raises earnings sharply.",
        moduleSource: "m8"
      }
    ]
  },
  {
    id: "m9",
    numId: 9,
    title: "Embedded Systems & IoT",
    technologies: [
      {
        term: "C/C++ Embedded",
        category: "Hardware Programming",
        whatItIs: "Programming low-resource silicon microcontrollers and hardware components using optimized, compact C and C++ compiler routines.",
        whatToAsk: [
          "How do you optimize memory and structure pointers when programming devices with only 40KB RAM allocation?",
          "What debug systems (JTAG, Oscilloscopes, Logic Analyzers) do you use to diagnose signal noise?",
          "Compare custom bare-metal micro-programming against RTOS kernel executions."
        ],
        redFlags: [
          "Cannot handle manual pointer configurations safely, causing frequent system crashes (segmentation faults)",
          "Only writes high-level software code, lacking basic electronic socket understanding",
          "Has zero familiarity with compiler instructions or memory mapping"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹5–10 LPA", mid: "₹12–24 LPA", senior: "₹24–45 LPA" }
        },
        altTitles: ["Firmware SDE", "Embedded Software Engineer", "Microcontroller Programmer"],
        commonConfusions: "Embedded C (tailored low-level hardware registers SDE) vs standard C++ (high-level desktop softwares).",
        stackContext: "Pairs with: ARM Cortex, Microcontrollers, SPI, I2C, Bare-metal",
        indiaNotes: "Automotive (Tata, Mahindra teams in Pune) and medical engineering firms pay strong premiums for developers with solid electronics-firmware expertise.",
        moduleSource: "m9"
      },
      {
        term: "RTOS (FreeRTOS)",
        category: "Hardware Programming",
        whatItIs: "A Real-Time Operating System designed specifically for microcontrollers, enabling predictable task prioritization scheduling.",
        whatToAsk: [
          "Explain how you manage multitask task scheduling priorities to guarantee real-time executions.",
          "How do you resolve threading deadlock locks using semaphores, mutexes, or queues?",
          "Have you ported FreeRTOS architectures to ARM processors?"
        ],
        redFlags: [
          "Struggles to explain the difference between real-time scheduling and standard desktop multitasking",
          "Relies on dangerous resource hacks, failing classic safety patterns",
          "Does not know how task stack sizes are calibrated, leading to silent hardware failures"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹6–12 LPA", mid: "₹14–28 LPA", senior: "₹28–50 LPA" }
        },
        altTitles: ["RTOS Specialist", "Real-Time Embedded SDE", "Firmware Architect"],
        commonConfusions: "Real-Time OS FreeRTOS (strict system scheduler guaranteeing immediate clock cycles) vs Linux (general OS prioritizing overall data throughout).",
        stackContext: "Pairs with: Embedded C, ARM Cortex, JTAG, Mutex",
        indiaNotes: "High-value specialty. Core medical device SDEs, drone flight managers, and aerospace centers (ISRO/HAL vendor partners in Bangalore) compete for these qualifications.",
        moduleSource: "m9"
      },
      {
        term: "Arduino/Raspberry Pi",
        category: "IoT Hobbies",
        whatItIs: "Prototyping boards and modular microcomputers structured to build and test hardware integrations.",
        whatToAsk: [
          "What production scale limits did you bypass when moving from developmental prototypes to custom enterprise hardware?",
          "How do you manage power consumption budgets for battery-hosted remote devices?",
          "Describe your setup connecting external sensors via standard communication interfaces."
        ],
        redFlags: [
          "Claims 'embedded engineer' title but only copy-pastes simple, prebuilt Arduino scripts",
          "Has zero capacity designing custom circuits or micro schemas from scratch",
          "Relies entirely on general computer setups, unable to program bare chips"
        ],
        altTitles: ["IoT Prototyper", "Hardware Maker"],
        commonConfusions: "Arduino (pure microcontroller executing one single loop of code) vs Raspberry Pi (full, tiny Linux computer capable of multiple complex programs).",
        stackContext: "Pairs with: Sensors, Python, I2C, Breadboards",
        indiaNotes: "Excellent playground. However, look out for candidates claiming enterprise status using ONLY hobbyist boards; commercial components require bare-metal or industrial engineering design (like ARM/STM32).",
        moduleSource: "m9"
      },
      {
        term: "AWS IoT",
        category: "IoT Cloud Integrations",
        whatItIs: "A cloud-hosted suite designed to securely connect, register, and sync millions of physical IoT devices with Amazon Web Services databases.",
        whatToAsk: [
          "How do you implement secure client certificates and TLS protocols to authenticate IoT devices at scale?",
          "What is the role of AWS IoT Device Shadows in managing offline device states?",
          "Describe how you route high-volume telemetry datasets into Lambda or DynamoDB partitions."
        ],
        redFlags: [
          "Triggers unencrypted HTTP traffic across device networks, exposing systems to packet interception",
          "Struggles to configure secure identity rules on AWS, leaving devices vulnerable to compromise",
          "Cannot handle high-scale messaging limits, risking data loss during telemetry bursts"
        ],
        altTitles: ["IoT Solution SDE", "Cloud IoT SRE"],
        commonConfusions: "AWS IoT Core (cloud messaging layer routing signals from devices) vs Embedded SDE (wires up sensors in actual physical field modules).",
        stackContext: "Pairs with: MQTT, AWS Lambda, GreenGrass, TLS, JSON",
        indiaNotes: "Usually evaluated as a hybrid cloud/embedded specialty. SDEs with solid AWS IoT portfolio examples are highly sought-after by smart home and energy startups.",
        moduleSource: "m9"
      }
    ]
  },
  {
    id: "m10",
    numId: 10,
    title: "Emerging & Niche Tech",
    technologies: [
      {
        term: "Solidity",
        category: "Web3 Blockchain",
        whatItIs: "An object-oriented programming language designed for writing smart contracts executed on the Ethereum Virtual Machine.",
        whatToAsk: [
          "Describe how you safeguard smart contracts against well-known security exploits like reentrancy attacks.",
          "Describe how you analyze code paths to decrease transaction calculation fees (Gas fees) on mainnets.",
          "Compare the deployment differences between Ethereum and Layer 2 rollup scaling solutions."
        ],
        redFlags: [
          "Only modifies basic templates without understanding underlying cryptography, hashing, or memory states",
          "Deploys code containing serious security flaws that risk permanent loss of digital assets on public ledgers",
          "Fails to explain standard unit testing procedures using secure sandbox libraries"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹8–16 LPA", mid: "₹20–40 LPA", senior: "₹40–70 LPA" }
        },
        altTitles: ["Smart Contract SDE", "Web3 Engineer", "Blockchain Developer"],
        commonConfusions: "Solidity Code (writes programs to execute on blockchain ledgers) vs Crypto Trading (buying digital tokens).",
        stackContext: "Pairs with: Ethereum, Hardhat, Ethers.js, Go, Rust",
        indiaNotes: "Highly volatile market segment. Many candidates are self-taught without enterprise development experience; emphasize verified GitHub portfolios and successful smart contract deployments.",
        moduleSource: "m10"
      },
      {
        term: "Unity/Unreal",
        category: "Gaming Systems",
        whatItIs: "Leading game mechanics software suites engineered to code real-time 3D, virtual simulations, and video games.",
        whatToAsk: [
          "How do you profile rendering performance and optimize frame rates inside your scenes?",
          "What are the structural scaling differences between Unity (C#) and Unreal Engine (C++) code architectures?",
          "How do you manage complex multi-mesh animations and dynamic lighting setups?"
        ],
        redFlags: [
          "Relies entirely on prebuilt store assets without writing functional game mechanics or rendering optimizations",
          "Does not understand core mathematics (quaternions, coordinate vectors, physics math)",
          "Overloads basic scenes with massive elements, causing severe runtime frame rate lag"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹5–10 LPA", mid: "₹12–24 LPA", senior: "₹24–45 LPA" }
        },
        altTitles: ["Game Developer", "3D Interactive SDE", "Unity SDE"],
        commonConfusions: "Game Engine Programmer (writes algorithmic loops, physics logic, memory managers) vs Game Designer (focuses on game narrative and artistic style).",
        stackContext: "Pairs with: C#, C++, Shader code, Blender, WebGL",
        indiaNotes: "Small domestic product development segment. Much of the local industry is structured as outsourced art production or mobile game customization boutiques.",
        moduleSource: "m10"
      },
      {
        term: "UiPath/Blue Prism",
        category: "RPA Automation",
        whatItIs: "Enterprise Robotic Process Automation tools structured to automate repetitive desktop chores and scrap layouts.",
        whatToAsk: [
          "Review your strategy handling dynamically updated application elements without failing your scraping rules.",
          "How do you coordinate robot fleet orchestrations using specialized administrator consoles?",
          "Have you implemented custom JavaScript, VB.Net, or Python blocks to bypass UI selector limitations?"
        ],
        redFlags: [
          "Lacks any core programming capacities, relying fully on simple, fragile screen recording macros",
          "Constructs automations that break permanently if simple desktop margins adapt by 2 pixels",
          "Cannot handle security standards, writing credentials in cleartext"
        ],
        salaryBands: {
          "Tier 1 Standard": { junior: "₹5–10 LPA", mid: "₹12–22 LPA", senior: "₹22–40 LPA" }
        },
        altTitles: ["RPA SDE", "Automation Specialist (RPA)", "UiPath Architect"],
        commonConfusions: "RPA Automation (coordinates drag-drop bots mimicking mouse pointer events on UI screens) vs Core API automation (uses background web protocols).",
        stackContext: "Pairs with: VB.NET, OCR, SQL, Orchestrator, Jenkins",
        indiaNotes: "Very popular inside IT systems integrators (TCS, Infosys, Wipro). Transitioning out of basic RPA into core software coding tracks raises earning margins significantly.",
        moduleSource: "m10"
      }
    ]
  },
  {
    id: "m11",
    numId: 11,
    title: "Recruiting Tools",
    technologies: [
      {
        term: "GitHub",
        category: "Source Code Management",
        whatItIs: "Cloud-hosted platform for Git-based version control, repository sharing, tracking pull requests, and automating CI/CD pipelines.",
        whatToAsk: [
          "Can you interpret developer commit history, contributions, and branching patterns to calibrate skill levels?",
          "Explain the difference between a Git repository fork, clone effort, and standard branching.",
          "How can you utilize GitHub search rules to source niche engineers with public repositories?"
        ],
        redFlags: [
          "Does not know how code history is stored or managed",
          "Thinks GitHub is just a file hosting drive like Google Drive rather than cooperative version control",
          "Treats public contribution green dots as absolute metrics of productivity"
        ],
        altTitles: ["Git Cloud platform", "Git Repository Engine"],
        commonConfusions: "Git (the local, raw command-line version tracking tool) vs GitHub (the cloud-hosted browser platform displaying Git projects).",
        stackContext: "Pairs with: Git, Gitlab, Bitbucket, DevOps, Jenkins",
        indiaNotes: "Essential workspace portal. Good technical recruiters actively inspect candidates' GitHub profiles to evaluate public code quality, avoiding candidates with plagiarized projects.",
        moduleSource: "m11"
      },
      {
        term: "HackerRank/Codility",
        category: "Technical Assessment",
        whatItIs: "Cloud-hosted assessment platforms used to formulate coding challenges and evaluate candidates' algorithmic skills during early recruitment stages.",
        whatToAsk: [
          "How do you adapt challenge difficulty levels to prevent candidate drop-offs while maintaining screening standards?",
          "How does the platform detect plagiarized answers or AI-generated completions?",
          "How do you partner with engineering heads to align assessment questions with daily tasks?"
        ],
        redFlags: [
          "Employs highly theoretical problems that bear zero relevance to daily engineering tasks, frustrating candidates",
          "Evaluates outcomes blindly via standard scoring boards, ignoring candidates with creative code designs",
          "Sets unrealistic assessment deadlines, triggering candidate drop-off rates"
        ],
        altTitles: ["Assessment Platform", "Coding Interview Tool"],
        commonConfusions: "HackerRank Assessment (automated test screening tool) vs HackerRank Community (sandbox environment for developer coding practice).",
        stackContext: "Pairs with: ATS databases, Webex/Zoom, CodePair",
        indiaNotes: "Extremely popular in India to manage massive applicant volumes. Recruiters should balance test difficulties; overly strict tests can drive up drop-offs.",
        moduleSource: "m11"
      },
      {
        term: "Jira",
        category: "Agile Project Tracking",
        whatItIs: "Corporate bug tracking, workflow management, and agile project monitoring platform designed by Atlassian for digital engineering teams.",
        whatToAsk: [
          "Describe your experience customizing workflow steps, custom fields, and ticket automations.",
          "What is the difference between Kanban dashboards and specialized Sprint-based Scrum configurations?",
          "How do you monitor agile productivity metrics like sprint velocity and backlog burn-down charts?"
        ],
        redFlags: [
          "Utilizes Jira purely as a static spreadsheet, lacking understanding of agile workflow triggers and updates",
          "Fails to maintain tickets accurately, leaving project details stale",
          "Confuses bug tickets with raw codebase lines or cloud operations"
        ],
        altTitles: ["Jira Software", "Atlassian Administrator", "Agile Roadmap Tool"],
        commonConfusions: "Jira Software (tracks and monitors agile developer tickets) vs Jira Service Desk (handles external customer support cases).",
        stackContext: "Pairs with: Confluence, Slack, GitHub, Bitbucket",
        indiaNotes: "Standard workspace tool across Indian engineering hubs. Experience administering Jira workflows is highly valued inside Agile Coach or Scrum Master tracks.",
        moduleSource: "m11"
      }
    ]
  }
];
