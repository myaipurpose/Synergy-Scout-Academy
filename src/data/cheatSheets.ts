import { CheatSheetData } from '../types';

export const CHEAT_SHEETS: Record<number, CheatSheetData> = {
  0: {
    title: "The Recruiter's Mindset Shift",
    summary: "Switching from 'keyword matcher' to 'technical detective'.",
    bottomLine: [
      "You are a TRANSLATOR, not an engineer — your job is to bridge hiring managers and candidates",
      "You only need to UNDERSTAND technology, not BUILD it — recognition beats production every time",
      "Your competitive advantage is ASKING BETTER QUESTIONS, not knowing more answers"
    ],
    atAGlance: [
      { term: "Technical Recruiting", category: "Practice", description: "Matching people to roles by understanding technology signals, not just keywords" },
      { term: "General Recruiting", category: "Practice", description: "Matching resumes to job descriptions by keyword overlap" },
      { term: "Curiosity Loop", category: "Method", description: "Your 4-question habit: What is it? What problem does it solve? What role uses it? What would I search for?" },
      { term: "Java", category: "Programming Language", description: "Backend enterprise language — NOT the same as JavaScript" },
      { term: "JavaScript", category: "Programming Language", description: "Frontend web language — NOT the same as Java" },
      { term: "Python", category: "Programming Language", description: "Versatile language for backend, data science, and AI" },
      { term: "React", category: "Frontend Framework", description: "JavaScript library for building user interfaces" },
      { term: "AWS", category: "Cloud Platform", description: "Amazon's cloud computing service" },
      { term: "SQL", category: "Database Language", description: "Language for querying organized data tables" },
      { term: "Docker", category: "Container Tool", description: "Packages applications to run consistently anywhere" }
    ],
    quickRules: [
      "NEVER treat Java and JavaScript as the same thing — they are completely different languages for different purposes",
      "NEVER ask candidates to rate themselves 1-10 on technologies — this is meaningless and annoys engineers",
      "NEVER pretend you know something you don't — engineers respect honest curiosity, not fake expertise",
      "ALWAYS use the Curiosity Loop when you encounter unfamiliar technology — write it down, build your glossary",
      "ALWAYS ask 'why is this skill listed?' before copy-pasting job descriptions",
      "ALWAYS check the 'Tools' section of resumes — Git, Jira, Jenkins reveal work environment, not just coding skills"
    ],
    intakeQuestions: [
      "What problem is this role solving — new product, scaling, maintenance, or replacement?",
      "What does 'technical' mean here — hands-on coding, architecture, or team leadership?",
      "Who does this person work with day-to-day — engineers, product managers, or executives?"
    ],
    searchKeywords: "(\"software engineer\" OR \"developer\") AND (\"Java\" OR \"Python\" OR \"JavaScript\") AND (\"Bangalore\" OR \"Hyderabad\" OR \"Pune\" OR \"Chennai\" OR \"remote\")",
    salarySignals: [
      "Junior: Lists languages only, no frameworks, no cloud, no scale metrics",
      "Mid: Specific frameworks, some cloud, mentions team size or project scope",
      "Senior: Architecture decisions, mentoring, scalability, business impact quantified, cross-team leadership"
    ],
    redFlags: [
      "Confusing Java and JavaScript in job requirements or candidate assessment",
      "Copy-pasting job descriptions without understanding why each skill is listed",
      "Ignoring tools/environment sections of resumes — they tell you about team maturity and work style"
    ]
  },
  1: {
    title: "How Software Gets Built",
    summary: "Software is built in 5 predictable stages — know who does what at each stage.",
    bottomLine: [
      "Software is built in 5 predictable stages — know who does what at each stage",
      "Agile teams work in 2-week SPRINTS — understand the rhythm to time your recruiting",
      "Each engineering role has distinct skills and red flags — never confuse them in job postings"
    ],
    atAGlance: [
      { term: "Product Manager (PM)", category: "Planning", description: "Decides WHAT to build and WHY. Skills: Roadmapping, user stories, Jira. (NOT Project Manager who tracks budget/timing)." },
      { term: "System Architect", category: "Design", description: "Designs the BLUEPRINT. Skills: System design, microservices, scalability. (NOT Software Engineer who builds)." },
      { term: "Software Engineer", category: "Development", description: "Writes the CODE. Skills: Java, Python, JavaScript, React, SQL, Git. (NOT 'Coder' - disrespectful term)." },
      { term: "QA Engineer", category: "Testing", description: "Finds bugs before users do. Skills: Selenium, Cypress, test automation. (NOT 'Just a tester' - QA designs strategy)." },
      { term: "DevOps Engineer", category: "Deployment", description: "Deploys and keep systems running. Skills: AWS, K8s, Terraform. (NOT IT Support/Laptops)." }
    ],
    quickRules: [
      "NEVER post 'Software Engineer' jobs requiring architecture skills — that's an Architect or Senior Engineer role",
      "NEVER look for 'Agile experience' without understanding what Agile means at that company",
      "NEVER confuse Scrum Master with Project Manager — Scrum Masters facilitate process, they don't manage people or deadlines",
      "ALWAYS ask 'what stage of the SDLC does this role focus on?' in intake meetings",
      "ALWAYS check if QA is manual-only or automation — automation QA earns significantly more",
      "ALWAYS verify if DevOps is greenfield (building new) or legacy maintenance (different skills, different pay)"
    ],
    intakeQuestions: [
      "What stage of the SDLC does this role focus on — development, testing, deployment, or full cycle?",
      "Is this team Agile, Waterfall, or hybrid? What does a sprint look like?",
      "Who does this person report to — a PM, a tech lead, or an engineering manager?",
      "Is this replacing someone or a new role? If replacement, what did the previous person do?",
      "What's the team size and composition?"
    ],
    searchKeywords: "(\"Product Manager\" AND \"roadmap\" AND \"user stories\") OR (\"Software Architect\" AND \"microservices\") OR (\"DevOps Engineer\" AND \"Kubernetes\")",
    salarySignals: [
      "Junior Engineer: Basic language + framework, follows existing patterns, no architecture",
      "Senior Engineer: Designs features, mentors juniors, makes technology choices, handles scale",
      "Staff/Principal Engineer: Cross-team architecture, business strategy input, organizational impact",
      "Architect: System-wide design, technology evaluation, 5+ years of progressive complexity"
    ],
    redFlags: [
      "Job posting lists 'architect' responsibilities but 'engineer' title and junior salary",
      "Hiring manager cannot explain what the team does in a sprint",
      "'Full-stack' requirement without specifying which frontend/backend/database combination"
    ]
  },
  2: {
    title: "ERP & CRM",
    summary: "ERP runs the INSIDE of a company (finance, inventory, people) — CRM manages the OUTSIDE (customers, sales, conversations).",
    bottomLine: [
      "ERP runs the INSIDE of a company (finance, inventory, people) — CRM manages the OUTSIDE (customers, sales, conversations)",
      "SAP, Salesforce, and Workday are completely different ecosystems — skills do NOT transfer",
      "Certifications are MANDATORY in Indian market — always verify specific cert names and levels"
    ],
    atAGlance: [
      { term: "SAP", category: "ERP", description: "Runs company operations. Modules: FICO, MM, SD, ABAP, Basis, S/4HANA, BTP." },
      { term: "Salesforce", category: "CRM", description: "Manages customer relationships. Skills: Admin, Developer (Apex, LWC), Architect." },
      { term: "Workday", category: "Cloud ERP", description: "HR and finance in cloud. Modules: HCM, Compensation, EIB, Security." },
      { term: "ServiceNow", category: "IT Platform", description: "Internal IT request management. Modules: ITSM, CSM, HRSD, Flow Designer." },
      { term: "Oracle Cloud", category: "ERP", description: "Enterprise finance and operations. Focus: Financials, SCM, HCM, Database." },
      { term: "Dynamics 365", category: "ERP/CRM", description: "Mid-market integrated apps. Focus: Finance, Supply Chain, Sales, Power Platform." }
    ],
    quickRules: [
      "NEVER send a Salesforce Developer to a Salesforce Admin role — different jobs, different salaries",
      "NEVER treat 'SAP' as one skill — FICO (finance consultant) and ABAP (programmer) are different careers",
      "NEVER accept 'Salesforce certified' without asking WHICH cert — Admin vs Developer vs Architect",
      "ALWAYS check SAP version — S/4HANA (modern) vs ECC (legacy) — retraining needed",
      "ALWAYS verify Workday modules — HCM Core (common) vs Compensation (rare, premium) vs Integration",
      "ALWAYS ask 'admin or developer?' for Salesforce — this single question eliminates 50% of wrong candidates"
    ],
    intakeQuestions: [
      "ERP or CRM? Which specific platform — SAP, Salesforce, Workday, ServiceNow, Oracle, Dynamics?",
      "Which module or skill — FICO, MM, SD, ABAP, Apex, LWC, HCM, Compensation, ITSM?",
      "Admin/configurator or developer/coder?",
      "Are you migrating to a new version, or maintaining current?",
      "Any specific certifications required? Which level?"
    ],
    searchKeywords: "(\"SAP FICO\" OR \"SAP MM\" OR \"SAP SD\") OR (\"Salesforce Developer\" AND (\"Apex\" OR \"LWC\")) OR (\"Workday\" AND \"HCM\")",
    salarySignals: [
      "Junior: Single module, no certification, implementation only",
      "Mid: Multiple modules, certified (Associate/Professional), some customization",
      "Senior: Cross-module integration, certified (Professional), client-facing, leadership",
      "Premium: S/4HANA migration, BTP cloud, rare modules (Treasury, PLM), architect certs"
    ],
    redFlags: [
      "SAP consultant without specific module — FICO and ABAP are different planets",
      "Salesforce certified without cert name — could be entry-level or expert level",
      "Workday without module — HCM Core is common; Compensation is rare and premium",
      "Sending SAP FICO (finance) candidate to SAP ABAP (coding) role — immediate rejection"
    ]
  },
  3: {
    title: "Core Software Engineering",
    summary: "Languages, frameworks, and architecture — the building blocks of the modern web.",
    bottomLine: [
      "Frontend = what users see and click (React, Angular, Vue)",
      "Backend = what runs behind the scenes (Java, Python, Node.js, Go, C#)",
      "Mobile = pocket apps (iOS/Swift, Android/Kotlin, cross-platform Flutter/React Native)",
      "Database = where data lives (SQL: PostgreSQL, MySQL; NoSQL: MongoDB, Redis)",
      "Never confuse Java and JavaScript — different languages, different worlds"
    ],
    atAGlance: [
      { term: "Frontend", category: "React/Angular/Vue", description: "What users interact with. Roles: Frontend Engineer, UI Developer." },
      { term: "Backend", category: "Java/Python/Node", description: "Business logic and security. Roles: Backend Engineer, API Developer." },
      { term: "Mobile", category: "Swift/Kotlin/Flutter", description: "Apps on phones. Roles: iOS/Android Developer, Mobile Engineer." },
      { term: "Database", category: "Postgres/MongoDB", description: "Data storage/retrieval. Roles: DBA, Data Engineer." },
      { term: "Full-Stack", category: "MERN/Java+React", description: "Frontend + Backend + Database. Roles: Full-Stack Developer." }
    ],
    quickRules: [
      "NEVER confuse Java (backend, enterprise) with JavaScript (frontend, web) — they share a name by historical accident",
      "NEVER assume 'full-stack' without specifics — MERN is different from Spring+Angular+Oracle",
      "NEVER ignore framework versions — AngularJS (old) vs Angular 15 (modern), React 15 vs React 18",
      "ALWAYS check if mobile is native (Swift/Kotlin) or cross-platform (Flutter/React Native) — native earns more",
      "ALWAYS verify if backend includes cloud (AWS/Azure/GCP) and containers (Docker/Kubernetes) — these are senior signals",
      "ALWAYS ask 'which frontend, which backend, which database?' when you see 'full-stack'"
    ],
    intakeQuestions: [
      "Which layer — frontend, backend, mobile, database, or full-stack?",
      "Which specific technologies — React or Angular? Java or Python? iOS or cross-platform?",
      "Is this new product development or legacy maintenance?",
      "What does 'senior' mean — years, specific skills, or team leadership?",
      "Any specific versions or cloud requirements?"
    ],
    searchKeywords: "(\"React\" OR \"Angular\" OR \"Vue\") AND (\"Java\" OR \"Python\" OR \"Node.js\") AND (\"frontend\" OR \"backend\" OR \"mobile\")",
    salarySignals: [
      "Junior: Basic language + one framework, no cloud, no scale",
      "Mid: Multiple frameworks, some cloud, mentions performance or team size",
      "Senior: Architecture decisions, microservices, cloud-native, mentoring, scale metrics",
      "Premium: Multi-cloud, Kubernetes, performance optimization, conference talks"
    ],
    redFlags: [
      "Java and JavaScript treated as interchangeable in job requirements",
      "\"Full-stack\" without specific technology stack listed",
      "Outdated framework versions presented as current skills",
      "Mobile developer without platform specificity (iOS vs Android vs cross-platform)"
    ]
  },
  4: {
    title: "Cloud, DevOps & SRE",
    summary: "Cloud is renting computing power; DevOps is automation; SRE is reliability.",
    bottomLine: [
      "Cloud = renting computing power (AWS, Azure, GCP) instead of buying servers",
      "DevOps = building automation pipelines (CI/CD) that deploy code fast and safely",
      "SRE = keeping production systems reliable, available, and performant",
      "These are DIFFERENT roles — DevOps builds pipelines, SRE keeps systems alive, Platform Engineers build internal tools"
    ],
    atAGlance: [
      { term: "Cloud Engineer", category: "Role", description: "Manage cloud infrastructure and services. Skills: AWS/Azure/GCP, EC2, S3, Lambda, networking." },
      { term: "DevOps Engineer", category: "Role", description: "Automate deployments and infrastructure. Skills: Docker, Kubernetes, Terraform, Jenkins, CI/CD." },
      { term: "SRE", category: "Role", description: "Ensure systems stay up and performant. Skills: Monitoring, incident response, SLOs, error budgets, on-call." },
      { term: "Platform Engineer", category: "Role", description: "Build internal tools for other engineers. Skills: Developer platforms, Backstage, developer productivity." },
      { term: "AWS/Azure/GCP", category: "Cloud Platforms", description: "The dominant cloud providers. AWS is leader in startups; Azure is strong in enterprise/banks." }
    ],
    quickRules: [
      "NEVER send an Azure DevOps engineer to an AWS role without verifying multi-cloud experience — ecosystems differ",
      "NEVER confuse DevOps with SRE — DevOps builds pipelines; SRE responds to incidents and sets reliability standards",
      "NEVER accept 'AWS certified' without asking WHICH cert — Cloud Practitioner vs Solutions Architect Professional",
      "ALWAYS check if Kubernetes is managed cloud (EKS/AKS/GKE) or self-managed — self-managed needs deeper expertise",
      "ALWAYS verify on-call experience for SRE roles — 24/7 rotation is a lifestyle factor",
      "ALWAYS ask 'which cloud?' first — it determines the entire candidate pool"
    ],
    intakeQuestions: [
      "Which cloud provider — AWS, Azure, GCP, or multi-cloud?",
      "DevOps (pipeline automation), SRE (reliability/incident response), or Platform (internal tools)?",
      "Do they need Kubernetes experience, or is Docker enough?",
      "Any on-call requirement? 24/7 rotation? Compensation for on-call?"
    ],
    searchKeywords: "(\"AWS\" OR \"Azure\" OR \"GCP\") AND (\"DevOps\" OR \"Terraform\" OR \"Kubernetes\") AND (\"Jenkins\" OR \"CI/CD\")",
    salarySignals: [
      "Junior: Single cloud basics, Docker, basic CI/CD, no Kubernetes",
      "Mid: Multi-service cloud, Kubernetes, Terraform, full CI/CD pipeline, some monitoring",
      "Senior: Multi-cloud, K8s at scale, IaC, security, cost optimization, mentoring",
      "Premium: Cloud architecture, platform engineering, chaos engineering, custom tooling"
    ],
    redFlags: [
      "'DevOps' and 'SRE' used interchangeably in job postings — they are different disciplines",
      "'Cloud' without provider specificity — AWS and Azure skills are not automatically transferable",
      "'Kubernetes' without clarifying managed vs. self-managed — vastly different complexity",
      "Ignoring on-call requirements for SRE roles — major lifestyle and compensation factor"
    ]
  },
  5: {
    title: "Data Engineering, AI & Advanced Analytics",
    summary: "Data Engineer is the plumber; Data Scientist is the chef; Data Analyst is the manager.",
    bottomLine: [
      "Data Engineer = plumber (builds pipelines that move and store data)",
      "Data Scientist = chef (experiments with data to build predictive models)",
      "Data Analyst = restaurant manager (creates reports and dashboards for decisions)",
      "ML Engineer = delivery driver (takes models from scientists and makes them work in production)",
      "These are DIFFERENT careers — never mix them up in job requirements"
    ],
    atAGlance: [
      { term: "Data Engineer", category: "Infrastructure", description: "Build and maintain data pipelines. Skills: Python, SQL, Spark, Kafka, ETL/ELT. (NOT Data Scientist)." },
      { term: "Data Scientist", category: "Science", description: "Analyze data and build statistical/ML models. Skills: Python, R, statistics, TensorFlow. (NOT Data Analyst)." },
      { term: "Data Analyst", category: "Analytics", description: "Create reports and dashboards. Skills: SQL, Power BI, Tableau, BI. (NOT Data Engineer)." },
      { term: "ML Engineer", category: "Production", description: "Deploy and scale ML models. Skills: MLOps, Kubeflow, model monitoring. (NOT Data Scientist)." },
      { term: "AI / LLM Engineer", category: "Generative AI", description: "Build apps with LLMs. Skills: LangChain, vector DBs, RAG. (NOT Data Scientist)." }
    ],
    quickRules: [
      "NEVER send a Data Analyst to a Data Engineer role — Analysts create dashboards; Engineers build pipelines",
      "NEVER accept 'AI experience' without specifics — 'I used ChatGPT' is not AI engineering",
      "NEVER ignore the 'scale' signal — 'ETL scripts' (junior) vs 'Spark pipelines' (senior)",
      "ALWAYS clarify 'research vs. production' — academic scientists differ from production ML engineers",
      "ALWAYS check if 'Python data' means pandas (analyst), Spark (engineer), or PyTorch (AI/ML)",
      "ALWAYS ask 'which cloud?' for data roles — Snowflake, Databricks, BigQuery, Redshift are cloud-specific"
    ],
    intakeQuestions: [
      "Data Engineer, Data Scientist, ML Engineer, AI Engineer, or Data Analyst?",
      "What type of AI — predictive analytics, computer vision, NLP, or generative AI/LLMs?",
      "What data scale — GB, TB, or PB? Real-time or batch?",
      "Do they build models, put models into production, or both?",
      "Which cloud and tools — Snowflake, Databricks, AWS, Azure, GCP?",
      "Research/experimentation or production engineering?"
    ],
    searchKeywords: "(\"Python\" OR \"SQL\") AND (\"Spark\" OR \"Kafka\" OR \"Airflow\") AND (\"data pipeline\" OR \"ETL\") AND (\"Snowflake\" OR \"Databricks\")",
    salarySignals: [
      "Junior: Basic SQL/Python, one tool, no cloud, no scale",
      "Mid: Pipeline automation, cloud data warehouse, some ML, team collaboration",
      "Senior: Architecture, scale, multi-cloud, MLOps, mentoring, business impact",
      "Premium: LLMs, vector databases, production AI, research-to-production"
    ],
    redFlags: [
      "\"Data\" used as generic term without role specificity — Engineer, Scientist, Analyst, and ML Engineer are different",
      "\"AI\" without specifics — predictive, vision, NLP, and generative AI need different candidates",
      "Ignoring scale — 'built ETL scripts' vs 'architected petabyte-scale pipelines' are different levels",
      "Research PhD presented as production engineer — academic and industry ML are different cultures"
    ]
  },
  6: {
    title: "Cyber Security & Governance",
    summary: "Defensive security (SOC) vs Offensive security (Pentesting) vs Engineering vs GRC.",
    bottomLine: [
      "Defensive Security (SOC) = guards watching cameras and responding to alarms",
      "Offensive Security (Pentesting) = ethical burglars testing defenses",
      "Security Engineering = vault architects designing protection systems",
      "GRC = auditors checking compliance with laws and standards",
      "These are COMPLETELY DIFFERENT careers — never mix them up"
    ],
    atAGlance: [
      { term: "Defensive (SOC)", category: "Defense", description: "Monitor alerts and incidents. Skills: SIEM (Splunk), EDR. (NOT Security Engineer)." },
      { term: "Incident Responder", category: "Defense", description: "Deep forensics and containment. Skills: MITRE ATT&CK, forensics. (NOT SOC Analyst)." },
      { term: "Pentester", category: "Offense", description: "Ethical hacking. Skills: OSCP, Metasploit, Burp Suite. (NOT Red Team)." },
      { term: "Red Team", category: "Offense", description: "Simulate real adversaries. Skills: Cobalt Strike, evasion. (NOT Pentester)." },
      { term: "Security Engineer", category: "Engineering", description: "Design security systems. Skills: Cloud security, IAM, DevSecOps. (NOT Network Engineer)." },
      { term: "GRC Analyst", category: "Compliance", description: "Ensure regulatory compliance. Skills: ISO 27001, SOC 2, GDPR. (NOT technical roles)." }
    ],
    quickRules: [
      "NEVER send a GRC professional to a technical security role — auditors cannot configure firewalls",
      "NEVER treat 'security' as one category — 5 years in SOC vs pentesting vs compliance are different",
      "NEVER accept CEH as equivalent to OSCP — CEH is theoretical; OSCP is hands-on 24-hour hacking",
      "ALWAYS check certification specificity — CISSP is management, OSCP is hands-on",
      "ALWAYS clarify cloud vs. on-premise — Palo Alto (network) vs AWS Security Groups (cloud) are different",
      "ALWAYS ask about on-call and shift work for SOC roles — 24/7 rotation is standard"
    ],
    intakeQuestions: [
      "Defensive (SOC), offensive (pentesting), engineering (architecture), or GRC? ",
      "What tools — Splunk, CrowdStrike, Palo Alto, Metasploit, Burp Suite?",
      "Any specific certifications required — CISSP, OSCP, CISA, cloud security?",
      "Hands-on technical work, or strategy/management?",
      "Cloud security or on-premise/traditional network security?",
      "Any regulatory requirements — ISO 27001, SOC 2, PCI DSS, GDPR?",
      "On-call or shift work required?"
    ],
    searchKeywords: "(\"SOC\" OR \"Security\") AND (\"SIEM\" OR \"Splunk\") OR (\"penetration testing\" OR \"OSCP\") OR (\"security engineer\" AND \"cloud\")",
    salarySignals: [
      "Junior: Security+, basic SIEM, alert triage, no incident response",
      "Mid: GIAC certs, incident response, malware analysis, tool specialization",
      "Senior: CISSP, architecture, cross-domain expertise, team leadership",
      "Premium: OSCP/OSWE, red team, zero-day research, CISO-track"
    ],
    redFlags: [
      "GRC professional submitted to technical security role — completely different skill set",
      "'Security' treated as one category without domain specificity",
      "CEH presented as equivalent to OSCP — vastly different credibility with hiring managers",
      "Cloud security role filled with on-premise firewall engineer — different ecosystems",
      "SOC role without disclosing shift work — candidate attrition risk"
    ]
  },
  7: {
    title: "QA, Automation & Testing",
    summary: "Manual QA is the food critic; Automation QA is the kitchen robot; SDET is the robot designer.",
    bottomLine: [
      "Manual QA = food critic tasting dishes (finds problems machines cannot — UX, edge cases)",
      "Automation QA = kitchen robot measuring ingredients (catches problems at scale, fast, repeatable)",
      "SDET = robot designer (builds the testing frameworks and tools that automation QA uses)",
      "These are different jobs with different skills and salaries — never confuse them"
    ],
    atAGlance: [
      { term: "Manual QA", category: "Role", description: "Test software by hand. Skills: Test case design, exploratory testing, Jira. (NOT Automation)." },
      { term: "Automation QA", category: "Role", description: "Write code to test software automatically. Skills: Selenium, Cypress, Playwright, CI/CD. (NOT Developer)." },
      { term: "SDET", category: "Role", description: "Build testing frameworks and infrastructure. Skills: Framework dev, custom tools. (NOT Automation QA)." },
      { term: "Performance Eng", category: "Role", description: "Optimize speed and scalability. Skills: JMeter, LoadRunner, bottleneck analysis. (NOT Tester)." },
      { term: "Selenium/Cypress", category: "Tools", description: "Leading browser automation tools. Selenium is enterprise standard; Cypress is modern JS." }
    ],
    quickRules: [
      "NEVER send a manual QA to an automation role — automation requires programming (Java, Python, JS)",
      "NEVER ignore the tool stack mismatch — Selenium/Java engineer cannot switch to Cypress/TS",
      "NEVER assume 'testing' includes performance or security — these are specialized domains",
      "NEVER sell an automation QA as an SDET — SDET commands 30-50% higher salary",
      "ALWAYS check if mobile is native (Swift/Kotlin) or cross-platform (Flutter/React Native)",
      "ALWAYS verify CI/CD integration as a senior signal — senior QA integrates with pipelines"
    ],
    intakeQuestions: [
      "Manual testing, automation testing, or both?",
      "What platforms — web, mobile (iOS/Android), API, desktop?",
      "What automation stack — Selenium/Java, Cypress/JS, Playwright, Appium?",
      "Automation maturity — starting from scratch or maintaining existing frameworks?",
      "Any CI/CD integration required?"
    ],
    searchKeywords: "(\"manual testing\" OR \"Jira\") OR (\"Selenium\" OR \"Cypress\" OR \"Playwright\") OR (\"SDET\") OR (\"JMeter\" OR \"LoadRunner\")",
    salarySignals: [
      "Junior: Manual testing only, no programming, no automation",
      "Mid: Automation framework, one platform (web or mobile), basic CI/CD",
      "Senior: Multi-platform, CI/CD integration, performance testing, mentoring",
      "Premium: SDET (custom frameworks), performance engineering, test architecture"
    ],
    redFlags: [
      "Manual QA submitted to automation role — skill gap is too large",
      "Tool stack mismatch not verified — Selenium and Cypress are not interchangeable",
      "\"Testing\" assumed to cover performance/security — these need specialists",
      "Automation QA sold as SDET — different levels, different salaries",
      "Mobile platform not specified — native and cross-platform are different skills"
    ]
  },
  8: {
    title: "Core IT Infrastructure, Networking & Helpdesk",
    summary: "System Administration is the power plant; Networking is the highway system; Helpdesk is the emergency responder.",
    bottomLine: [
      "System Administration = power plant engineers (keep servers and systems running)",
      "Networking = highway department (design and maintain communication pathways)",
      "Helpdesk = emergency responders (answer calls, fix user problems, keep people productive)",
      "These are different careers — never promote a helpdesk tech to sysadmin without verifying depth"
    ],
    atAGlance: [
      { term: "Windows Admin", category: "Systems", description: "Manage servers, Active Directory, Group Policy. (NOT Desktop Support)." },
      { term: "Linux Admin", category: "Systems", description: "Manage servers, automation, RHEL, Ubuntu. (NOT Windows Admin)." },
      { term: "Network Engineer", category: "Networking", description: "Design network infra, Cisco, routing, VLANs. (NOT SysAdmin)." },
      { term: "Helpdesk L1/L2", category: "Support", description: "First contact, troubleshooting, password resets. (L1 cannot admin servers)." },
      { term: "ITSM/ServiceNow", category: "Process", description: "Manage IT service platform and ITIL processes. (NOT hands-on fixing)." }
    ],
    quickRules: [
      "NEVER send a helpdesk technician to a system administrator role — different technical depths",
      "NEVER confuse 'network engineer' with 'network administrator' — engineer designs, administrator maintains",
      "NEVER ignore the Windows vs. Linux divide — skills are not automatically transferable",
      "NEVER miss the 'legacy vs. modern' signal — Windows Server 2008 vs 2022",
      "ALWAYS check certification level — CCNA (entry) vs CCNP (advanced) vs CCIE (expert)",
      "ALWAYS verify if cloud (Azure AD, Intune) or on-premise (AD, SCCM) — different skill sets"
    ],
    intakeQuestions: [
      "Hands-on technical work, or process/management work?",
      "On-premise, cloud, or hybrid?",
      "Which operating systems — Windows Server, Linux, or both?",
      "Specific networking hardware — Cisco, Palo Alto, Fortinet? Certifications?",
      "L1, L2, or L3 support? Any on-call or shift work?",
      "ITIL processes required? ServiceNow or other ITSM platform?"
    ],
    searchKeywords: "(\"Windows Server\" OR \"Active Directory\") OR (\"Linux\" OR \"RHCE\") OR (\"Cisco\" OR \"CCNA\") OR (\"ServiceNow\" OR \"ITSM\")",
    salarySignals: [
      "Junior: Basic support, single technology, no certification",
      "Mid: Multi-platform support, professional certification, some automation",
      "Senior: Architecture, multi-site, cloud integration, team leadership",
      "Premium: CCIE, multi-cloud networking, security specialization, ServiceNow architect"
    ],
    redFlags: [
      "Helpdesk tech submitted to sysadmin role — skill gap too large",
      "Network engineer vs administrator scope not verified",
      "Windows admin assumed to know Linux (or vice versa)",
      "Legacy skills presented as current without version clarification",
      "CCNA presented as senior networking credential — it's entry-level",
      "\"ServiceNow user\" confused with \"ServiceNow administrator\" — different jobs"
    ]
  },
  9: {
    title: "Embedded Systems, IoT & Hardware Engineering",
    summary: "Hardware Engineer is the architect; Embedded Software Engineer is the programmer; IoT Engineer is the bridge builder.",
    bottomLine: [
      "Hardware Engineer = architect who designs electrical blueprints (circuit boards, components)",
      "Embedded Software Engineer = programmer who writes code for tiny computers with no operating system",
      "IoT Engineer = bridge builder who connects embedded devices to the cloud",
      "These are different careers — a hardware engineer cannot write firmware without retraining"
    ],
    atAGlance: [
      { term: "Hardware Engineer", category: "Hardware", description: "Design circuit boards. Skills: PCB design (Altium, Cadence), FPGA, RF. (NOT technician)." },
      { term: "Embedded Software", category: "Firmware", description: "Write code for microcontrollers. Skills: C, C++, RTOS (FreeRTOS), device drivers. (NOT Software Dev)." },
      { term: "Embedded Linux", category: "OS", description: "Custom Linux for devices. Skills: Yocto, Buildroot, kernel programming, ARM. (NOT Standard Admin)." },
      { term: "IoT Engineer", category: "Connectivity", description: "Connect devices to cloud. Skills: MQTT, AWS IoT, Bluetooth, LoRa, WiFi. (NOT Embedded focus)." }
    ],
    quickRules: [
      "NEVER send a hobbyist Arduino maker to production embedded role — production uses professional toolchains",
      "NEVER confuse hardware engineer with embedded software engineer — one designs boards, one writes code",
      "NEVER ignore safety-critical certifications — ISO 26262, IEC 62304, DO-178C are often MANDATORY",
      "NEVER treat all 'C programming' as the same — C for web backend vs kernel are different worlds",
      "ALWAYS check if embedded is legacy (8051, PIC16) or modern (ARM Cortex-M, FreeRTOS)",
      "ALWAYS clarify IoT layer — device firmware, connectivity, cloud platform, or mobile app"
    ],
    intakeQuestions: [
      "Hardware design, embedded software, IoT/cloud integration, or combination?",
      "What industry — consumer, automotive, medical, industrial, aerospace?",
      "Any safety certifications required — ISO 26262, IEC 62304, DO-178C?",
      "RTOS or bare metal — FreeRTOS, Zephyr, QNX, VxWorks, Embedded Linux, or no OS?",
      "Connectivity — WiFi, Bluetooth, cellular, LoRa, satellite?"
    ],
    searchKeywords: "(\"Embedded C\" OR \"firmware\") AND (\"microcontroller\" OR \"ARM\") OR (\"PCB design\" AND \"Altium\") OR (\"IoT\" AND \"MQTT\")",
    salarySignals: [
      "Junior: Arduino/ESP32, basic C, simple sensors, no production experience",
      "Mid: STM32, FreeRTOS, professional toolchain, production shipping experience",
      "Senior: Complex RTOS (QNX, VxWorks), safety-critical, automotive, leadership",
      "Premium: ASIC/FPGA, custom silicon, RF/mmWave, medical device Class III"
    ],
    redFlags: [
      "Hobbyist projects presented as professional embedded experience",
      "Hardware engineer assumed to know firmware, or vice versa",
      "Safety-critical role filled without certification verification",
      "\"C programmer\" assumed to mean embedded",
      "Legacy embedded (8051, Assembly-only) presented as modern",
      "IoT \"full-stack\" claimed without clarifying which layer (device, cloud, app)"
    ]
  },
  10: {
    title: "Specialized Tech Domains",
    summary: "Blockchain/Web3 = city with no banks — decentralized, speculative, high-risk/high-reward.",
    bottomLine: [
      "Blockchain/Web3 = city with no banks — decentralized, speculative, high-risk/high-reward",
      "Game Development = film studio — different roles (designer, programmer, artist, producer), engine specificity",
      "Low-Code/No-Code = prefab housing — fast to build, limited customization, platform-specific",
      "RPA = software robots copying human computer actions — brittle but useful for legacy systems",
      "These are niche markets — candidates are fewer, salaries vary wildly, and hype often exceeds reality"
    ],
    atAGlance: [
      { term: "Blockchain", category: "Web3/DeFi", description: "Ethereum (Solidity), Solana (Rust), Hyperledger. (NOT just crypto)." },
      { term: "Game Dev", category: "Engine/Graphics", description: "Unity (C#), Unreal (C++), Technical Art. (NOT Software Dev)." },
      { term: "Low-Code", category: "Rapid Dev", description: "Power Platform, OutSystems, Mendix. (NOT 'anyone can do it')." },
      { term: "RPA", category: "Automation", description: "UiPath, Automation Anywhere, Blue Prism. (NOT traditional API automation)." }
    ],
    quickRules: [
      "NEVER treat 'blockchain developer' as one category — Solidity vs Rust vs Hyperledger are different",
      "NEVER confuse game designers with game programmers — designers create mechanics; programmers code",
      "NEVER assume low-code means 'anyone can do it' — professional devs need deep platform knowledge",
      "NEVER ignore platform lock-in — UiPath skills do not transfer to Blue Prism; OutSystems not to Mendix",
      "ALWAYS verify blockchain hype vs. reality — startups are speculative; enterprise is stable but smaller",
      "ALWAYS check game developer's engine specificity — Unity C# and Unreal C++ are not transferable"
    ],
    intakeQuestions: [
      "Which platform — Solidity, Rust, Unity, Unreal, Power Platform, UiPath?",
      "Public blockchain or enterprise/permissioned? DeFi, NFT, gaming, or supply chain?",
      "Game role — gameplay programmer, engine, technical artist, designer, or producer?",
      "Citizen developer enablement or professional developer delivery?",
      "Simple automation or complex enterprise integration with SAP/Salesforce?"
    ],
    searchKeywords: "(\"Solidity\" OR \"Web3\") OR (\"Unity\" OR \"Unreal Engine\") OR (\"UiPath\" OR \"RPA\") OR (\"Power Platform\" OR \"OutSystems\")",
    salarySignals: [
      "Blockchain: Highly variable — speculative startups (tokens) vs enterprise standard vs premium protocol",
      "Game Dev: Mobile/Indian studios (medium) vs AAA international remote (high) vs indie (variable)",
      "Low-Code: Junior citizen (low) vs professional certified (medium) vs architect (medium-high)",
      "RPA: Junior bot (low-medium) vs multi-platform senior (medium) vs architect/CoE lead (high)"
    ],
    redFlags: [
      "Blockchain 'certifications' from unknown bootcamps — GitHub and mainnet deployments matter more",
      "Game developer without engine specificity — Unity and Unreal are not interchangeable",
      "Low-code 'developer' without platform specificity — skills are deeply platform-locked",
      "RPA presented as 'AI' — RPA mimics human actions; AI learns and adapts",
      "Speculative blockchain roles with equity-only compensation — high risk of non-payment"
    ]
  },
  11: {
    title: "The Recruiter's Toolkit",
    summary: "Refine your detection skills — read resumes like a detective and manage clients like a consultant.",
    bottomLine: [
      "Read resumes like a detective — look for evidence, not stories",
      "Source candidates where they actually hang out — GitHub, Kaggle, Stack Overflow",
      "Ask depth-testing questions that reveal seniority — reveal HOW they think",
      "Manage client expectations with market reality — educate, don't just execute",
      "Build your personal glossary — technology changes weekly; stagnation is the only risk"
    ],
    atAGlance: [
      { term: "Stack Coherence", category: "Analysis", description: "Do technologies logically work together, or is it random keyword stuffing?" },
      { term: "Seniority Signals", category: "Analysis", description: "Mentoring, architecture, business impact quantified vs. just 'developed'." },
      { term: "GitHub/Portfolio", category: "Sourcing", description: "Consistent commits, original repos, language diversity. (Critical for juniors)." },
      { term: "Intake Framework", category: "Management", description: "Role definition, technical stack, team context, and market reality." },
      { term: "Depth-Testing", category: "Assessment", description: "Questions like 'most complex problem' reveal true level vs. years of experience." }
    ],
    quickRules: [
      "NEVER submit a candidate without the Stack Coherence Test — 30 random technologies is a red flag",
      "NEVER take job titles at face value — 'Senior' at a startup ≠ 'Senior' at Google",
      "NEVER ignore version numbers — 'Java' (no version) or 'AngularJS' (2024) are mismatches",
      "NEVER skip the GitHub check for junior candidates — it's their only evidence of ability",
      "NEVER sell unicorns without managing expectations — educate clients on market reality",
      "ALWAYS ask 'which 3-5 technologies form your daily production stack?'"
    ],
    intakeQuestions: [
      "What will they do day-to-day for first 3 months? First year?",
      "New role or backfill? If backfill, why did previous person leave?",
      "Specific technologies, versions, and tools? Must-have vs. nice-to-have?",
      "What has blocked this hire so far?",
      "Why would top candidate choose you over competitor?"
    ],
    searchKeywords: "(\"Technical Recruiter\") AND (\"Sourcing\" OR \"GitHub\") AND (\"Boolean Search\")",
    salarySignals: [
      "Junior: Lists technologies only, no frameworks, no scale, no impact",
      "Mid: Specific frameworks, some cloud, mentions team size or scope",
      "Senior: Architecture decisions, mentoring, scalability, business impact quantified",
      "Premium: Multi-cloud, open-source, conference talks, custom tooling"
    ],
    redFlags: [
      "Submitting candidates without Stack Coherence Test",
      "Ignoring version numbers and dates on resumes",
      "Taking job titles at face value without probing real scope",
      "Selling unicorns (Full-stack + DevOps + AI) without pushback",
      "Treatment of certifications as binary guarantees of ability"
    ]
  },
  12: {
    title: "Salary Benchmarking",
    summary: "Understand the structures of tech offers and navigate candidate expectations across the Indian tech hiring landscape.",
    bottomLine: [
      "The same job title can pay up to 5x more depending on the company type (IT Services vs Product vs GCC vs Startup)",
      "Always evaluate CTC based on Fixed Component (Base Salary) first — paper wealth can be highly deceptive",
      "Understand city multipliers to calibrate salaries accurately across primary and secondary hiring hubs in India"
    ],
    atAGlance: [
      { term: "Fixed Component (Base)", category: "Offer Anatomy", description: "The annual base salary paid monthly. This is the foundation of candidate expectation and real wealth." },
      { term: "Variable Pay", category: "Offer Anatomy", description: "Performance or company-linked bonuses. Often capped or paid out partially based on performance." },
      { term: "ESOPs (Equity)", category: "Offer Anatomy", description: "Employee Stock Ownership Plans. High-reward but paper money with a 1-year cliff and 4-year vesting." },
      { term: "Retirals (PF/Gratuity)", category: "Offer Anatomy", description: "Mandatory employer contributions to retirement. Deducted from CTC but locked away." },
      { term: "Joining Bonus", category: "Offer Anatomy", description: "One-time sign-on cash with a standard 1-year clawback window if the candidate resigns early." }
    ],
    quickRules: [
      "NEVER accept a CTC at face value — decode the fixed vs. variable vs. equity splits immediately",
      "NEVER quote Bangalore/Hyderabad market rates for tier-2 or tier-3 remote-based positions",
      "NEVER ignore notice period buy-back clauses — standard in IT services is 90 days; startups rarely wait",
      "ALWAYS confirm if a candidate's variable pay is guaranteed or linked to individual performance",
      "ALWAYS cross-check a client's budget against the 4 Company Types before committing to source",
      "ALWAYS advise candidates to beware of 'Unlimited CTC' structures with tiny fixed bases"
    ],
    intakeQuestions: [
      "What is the approved fixed base budget range for this position?",
      "Can we offer joining or sign-on bonuses to offset buyouts or competing offers?",
      "Is the variable pay structure company-funded or based strictly on individual KPIs?",
      "Are ESOP allocations benchmarked in absolute rupee value or as a percentage of company shareholding?"
    ],
    searchKeywords: "(\"Technical Recruiter\" OR \"Talent Acquisition\") AND (\"compensation\" OR \"benchmarking\" OR \"C&B\")",
    salarySignals: [
      "IT Services (Low range): Standardized, rigid bands (e.g. ₹3.5L-5.5L for freshers), low volatility",
      "Startups (Medium-high range): Highly flexible, lower fixed base but high equity/ESOP stakes",
      "Indian Product (High range): Very competitive, high fixed base + variable, moderate equity",
      "GCC/MNC Captives (Premium range): Pure global standards, highest cash base + premium stock grants (RSUs)"
    ],
    redFlags: [
      "Variable pay component exceeding 25% of the total CTC structure",
      "Equity grants with pre-existing cliffs of 2+ years (standard is 1 year)",
      "Notice periods scaling beyond 90 days without buyback clauses",
      "Unusually high CTC with standard retirals missing or neglected",
      "Hiring managers offering junior-level budget for senior scale roles"
    ]
  }
};
