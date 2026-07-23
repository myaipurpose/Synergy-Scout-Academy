/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { MODULES } from '../constants.ts';
import { QuizQuestion } from '../types.ts';
import { CheckCircle2, XCircle, AlertCircle, Bookmark } from 'lucide-react';
import CheatSheet from './CheatSheet';
import ProcessDiagram from './ProcessDiagram';
import CollapsibleSection from './CollapsibleSection';
import MasterCheatSheet from './MasterCheatSheet';
import Assessment from './Assessment';
import SalaryBenchmarkModule from './SalaryBenchmarkModule';
import { CHEAT_SHEETS } from '../data/cheatSheets';
import { ASSESSMENT_QUESTIONS } from '../data/assessment';
import { AssessmentStats } from '../types';

interface ModuleContentProps {
  moduleId: number;
  onUpdateScore: (moduleId: number, score: number) => void;
  savedScore?: number;
  onNavigateNext: () => void;
  assessmentStats?: AssessmentStats;
  onUpdateAssessmentStats?: (stats: AssessmentStats) => void;
}

const MODULE_0_QUIZ: QuizQuestion[] = [
  {
    question: "What is the main difference between general recruiting and technical recruiting?",
    options: [
      "Technical recruiting pays more money",
      "Technical recruiting requires understanding what technologies mean, not just matching words",
      "Technical recruiting only works with senior candidates",
      "Technical recruiting uses different job boards"
    ],
    correctIndex: 1,
    explanation: "General recruiting matches keywords. Technical recruiting understands the MEANING behind the keywords so you can have real conversations."
  },
  {
    question: "When you see a technology you don't recognize, what should you do?",
    options: [
      "Skip it and hope it's not important",
      "Pretend you know what it is",
      "Use the 4-Question Rule: What is it? What problem does it solve? What role uses it? What would I search for?",
      "Ask the candidate to explain it in an interview"
    ],
    correctIndex: 2,
    explanation: "The Curiosity Loop trains you to investigate systematically. Do this 50 times and it becomes automatic."
  },
  {
    question: "Which of these is TRUE about talking to engineers?",
    options: [
      "You should pretend to know more than you do",
      "Asking \"What does that do?\" makes you look weak",
      "Engineers respect recruiters who ask clarifying questions",
      "You need to know as much as they do to earn respect"
    ],
    correctIndex: 2,
    explanation: "Engineers can spot fake knowledge instantly. Genuine curiosity and good questions build trust."
  },
  {
    question: "\"Java\" and \"JavaScript\" are:",
    options: [
      "Different versions of the same language",
      "Completely different languages used for completely different things",
      "Both used for making websites look pretty",
      "Both used for building mobile apps"
    ],
    correctIndex: 1,
    explanation: "Java builds big backend systems. JavaScript makes websites interactive. The names are similar by historical accident."
  },
  {
    question: "The \"4-Question Rule\" does NOT include:",
    options: [
      "What is this technology?",
      "What problem does it solve?",
      "How do I write code using it?",
      "What role uses it?"
    ],
    correctIndex: 2,
    explanation: "You never need to write code. You need to understand, categorize, and search. Writing code is the engineer's job."
  }
];


const MODULE_11_QUIZ: QuizQuestion[] = [
  {
    question: "What is the primary difference between a Junior (L3) and a Senior (L5) engineer?",
    options: ["Years of experience", "Autonomy and scope of impact", "The programming language they use", "Seniors write less code"],
    correctIndex: 1,
    explanation: "Titles are about autonomy and ability to handle ambiguity. Seniors can take a vague problem, design a solution, and lead others to build it."
  },
  {
    question: "A candidate says 'I lead the entire frontend architecture for our core product.' What level does this usually map to?",
    options: ["Junior (L3)", "Mid-level (L4)", "Staff/Principal (L6+)", "Intern"],
    correctIndex: 2,
    explanation: "Leading architecture and cross-team impact are classic signals of Staff or Principal engineers."
  },
  {
    question: "Why should you care about engineering levels when sourcing?",
    options: ["So you know how much to pay them", "To avoid pitching a Staff role to a Junior, or vice-versa, which wastes everyone's time", "Because resumes always list the true level", "It doesn't matter, an engineer is an engineer"],
    correctIndex: 1,
    explanation: "Pitching the wrong level destroys your credibility. You must calibrate the candidate's actual scope to the role's requirements."
  },
  {
    question: "Which of these is a typical Mid-level (L4) signal?",
    options: ["Needs step-by-step guidance", "Can independently execute given features and tasks", "Defines the company's technical vision", "Manages a team of 50 developers"],
    correctIndex: 1,
    explanation: "Mid-level engineers are independent executors. They don't need hand-holding, but they might not be designing the entire system architecture yet."
  },
  {
    question: "Are titles (e.g., 'Vice President') standardized across all tech companies?",
    options: ["Yes, a VP is a VP everywhere", "No, a 'VP' at a bank might just be a senior engineer, while a 'VP' at a startup might run the whole engineering team", "Yes, levels are legally defined", "No, titles don't exist in tech"],
    correctIndex: 1,
    explanation: "Title inflation is real. Always look at the SCOPE of work, not just the title."
  }
];

const MODULE_13_QUIZ: QuizQuestion[] = [
  {
    question: "What is the number one reason developers ignore recruiter messages?",
    options: ["The salary is too low", "The message is generic, irrelevant, and shows no understanding of their profile", "They hate recruiters", "The message is too short"],
    correctIndex: 1,
    explanation: "Engineers get spammed constantly. A generic 'I have a great opportunity for a Java dev' sent to a React frontend engineer will be instantly deleted."
  },
  {
    question: "How should you personalize an outreach message?",
    options: ["Mention a specific project or technology from their GitHub/LinkedIn that relates to the job", "Put their first name in all caps", "Send them a meme", "Offer completely flexible working hours"],
    correctIndex: 0,
    explanation: "Specific technical personalization proves you actually read their profile and understand why they are a fit."
  },
  {
    question: "What is a good subject line for a cold outreach?",
    options: ["URGENT OPPORTUNITY!!!", "Are you looking for a job?", "Frontend Architecture at [Company] (React/Next.js)", "Hello"],
    correctIndex: 2,
    explanation: "A clear, specific subject line that mentions the core role and tech stack respects the developer's time and gets higher open rates."
  },
  {
    question: "If a developer replies 'Not interested right now', what is the best approach?",
    options: ["Keep emailing them every week until they reply", "Ask for a referral and leave the door open for the future ('Keep me in mind')", "Ignore them forever", "Tell them they are making a mistake"],
    correctIndex: 1,
    explanation: "A polite 'No problem, please keep me in mind if things change' can turn a rejection into a future placement or a referral source."
  },
  {
    question: "Why should you include salary ranges in your outreach if possible?",
    options: ["It proves you have money", "It saves time and shows transparency, which developers highly value", "It is legally required everywhere", "It makes them negotiate less"],
    correctIndex: 1,
    explanation: "Transparency builds immediate trust. Even a rough range proves you aren't wasting their time."
  }
];

const MODULE_1_QUIZ: QuizQuestion[] = [
  {
    question: "In the software building process, who writes the actual code?",
    options: ["Product Manager", "System Architect", "Software Engineer", "QA Engineer"],
    correctIndex: 2,
    explanation: "Software Engineers write the code. PMs decide what to build, Architects design how, QA tests it."
  },
  {
    question: "What is a \"sprint\" in modern software teams?",
    options: ["A race to finish code", "A 2-week cycle where the team builds and delivers a small piece of work", "A type of software bug", "A meeting where engineers argue"],
    correctIndex: 1,
    explanation: "Sprints are short, repeatable cycles. Teams plan, build, test, and review every 2 weeks."
  },
  {
    question: "A resume says \"Designed the cloud infrastructure for a video streaming platform.\"",
    options: ["Software Engineer", "System Architect or Senior Engineer", "QA Engineer", "Product Manager"],
    correctIndex: 1,
    explanation: "\"Designed infrastructure\" means blueprint work — that's an Architect or very senior engineer."
  },
  {
    question: "Which is a GOOD question to ask a hiring manager in an intake meeting?",
    options: [
      "\"Can we pay less than market rate?\"",
      "\"What will this person actually build, and what stage of the process will they work in?\"",
      "\"Do they need a college degree?\"",
      "\"Can they start tomorrow?\""
    ],
    correctIndex: 1,
    explanation: "Understanding the work and the stage tells you exactly who to look for."
  },
  {
    question: "What is the difference between a Product Manager and a Project Manager?",
    options: [
      "They are the same thing",
      "A Product Manager decides WHAT to build; a Project Manager tracks WHEN and HOW MUCH it costs",
      "A Product Manager writes code; a Project Manager does not",
      "A Project Manager is more senior"
    ],
    correctIndex: 1,
    explanation: "PMs own the product vision. Project Managers own timelines and budgets. Different jobs entirely."
  }
];

const MODULE_2_QUIZ: QuizQuestion[] = [
  {
    question: "What is the main difference between ERP and CRM?",
    options: [
      "ERP is for small companies, CRM is for big companies",
      "ERP runs internal company operations; CRM manages external customer relationships",
      "ERP is cheaper than CRM",
      "ERP and CRM are the same thing with different names"
    ],
    correctIndex: 1,
    explanation: "ERP handles finance, inventory, payroll, and HR inside the company. CRM handles sales conversations, customer data, and marketing outside the company."
  },
  {
    question: "A resume says \"Salesforce Developer, Apex, LWC, Platform Developer I certified.\" What type of role is this?",
    options: [
      "A non-technical admin who configures settings",
      "A programmer who writes custom code for Salesforce",
      "A salesperson who uses Salesforce",
      "A customer service representative"
    ],
    correctIndex: 1,
    explanation: "Apex and LWC are coding languages. Platform Developer I is Salesforce's developer certification. This person writes code. Do NOT send them to an admin role."
  },
  {
    question: "A client says they need someone to \"manage our SAP system.\" What is the FIRST question you should ask?",
    options: [
      "\"What is your budget?\"",
      "\"Which SAP module or skill — FICO, MM, ABAP, Fiori, or something else?\"",
      "\"Do they need a college degree?\"",
      "\"Can they start tomorrow?\""
    ],
    correctIndex: 1,
    explanation: "SAP roles are hyper-specialized. FICO is finance. ABAP is programming. Fiori is frontend. You cannot source effectively without knowing which one."
  },
  {
    question: "\"SAP FICO\" and \"SAP ABAP\" are:",
    options: [
      "Different versions of the same SAP system",
      "The same job with different titles",
      "Completely different careers — one is finance, one is programming",
      "Both customer-facing roles"
    ],
    correctIndex: 2,
    explanation: "FICO is a finance module for functional consultants. ABAP is a programming language for technical developers. Never mix them up."
  },
  {
    question: "A resume says \"Workday HCM, Compensation, Advanced Reporting, EIB.\" What makes this profile valuable?",
    options: [
      "They know basic HR setup",
      "They have a rare combination of functional and technical Workday skills",
      "They are a beginner",
      "They only know one thing"
    ],
    correctIndex: 1,
    explanation: "HCM and Compensation are functional. Advanced Reporting and EIB are technical. Having both sides is rare and commands a higher salary."
  }
];

const MODULE_3_QUIZ: QuizQuestion[] = [
  {
    question: "A resume says \"React, TypeScript, Next.js, performance optimization.\" What level is this engineer likely at?",
    options: [
      "Junior — just learning the basics",
      "Mid-level — knows modern tools but not advanced topics",
      "Senior — has production experience with advanced React patterns",
      "Not a frontend engineer"
    ],
    correctIndex: 2,
    explanation: "TypeScript + Next.js + performance optimization are senior-level signals. A junior would list \"React, JavaScript, HTML/CSS\" only."
  },
  {
    question: "\"Java\" and \"JavaScript\" are:",
    options: [
      "Different versions of the same language",
      "Similar languages for similar purposes",
      "Completely different languages used for completely different layers of software",
      "Both used for mobile app development"
    ],
    correctIndex: 2,
    explanation: "Java is backend (enterprise systems). JavaScript is frontend (websites) and sometimes backend (Node.js). They share a name by accident. Never confuse them in job requirements."
  },
  {
    question: "A resume says \".NET Framework, Windows Forms, SQL Server 2008.\" What should you immediately check?",
    options: [
      "If they have a Microsoft certification",
      "If they also know modern .NET (Core/6/7/8), cloud, and microservices",
      "If they are willing to relocate",
      "If they know Java as well"
    ],
    correctIndex: 1,
    explanation: ".NET Framework + Windows Forms + SQL Server 2008 is a legacy stack. If the client needs modern cloud development, this candidate needs retraining. Always check for version numbers."
  },
  {
    question: "A hiring manager says \"I need a full-stack developer.\" What is your FIRST clarifying question?",
    options: [
      "\"What is your budget?\"",
      "\"Which specific technologies — React or Angular? Java or Python? Which database?\"",
      "\"Do they need to manage a team?\"",
      "\"Is this remote or onsite?\""
    ],
    correctIndex: 1,
    explanation: "\"Full-stack\" is meaningless without specifics. MERN (React + Node + MongoDB) is different from Spring + Angular + Oracle. The technologies determine everything."
  },
  {
    question: "A resume says \"Go, Kubernetes, gRPC, Redis, microservices.\" What makes this profile rare and valuable?",
    options: [
      "They know many buzzwords",
      "This combination is for high-performance distributed systems — few engineers have it",
      "They are a frontend engineer",
      "They are a database administrator"
    ],
    correctIndex: 1,
    explanation: "Go + Kubernetes + gRPC + microservices is a high-performance backend/platform engineering stack. This is rare in India and commands top-tier salaries. Do NOT send this to a standard web app role."
  }
];

const MODULE_4_QUIZ: QuizQuestion[] = [
  {
    question: "A resume says \"AWS Solutions Architect Professional, Terraform, Kubernetes, EKS, GitHub Actions.\" What level is this engineer?",
    options: [
      "Junior — just learning the basics",
      "Mid-level — knows some cloud tools",
      "Senior — has enterprise architecture, containers, IaC, and modern CI/CD",
      "Not a technical role"
    ],
    correctIndex: 2,
    explanation: "AWS Solutions Architect Professional is the highest AWS architecture certification. Combined with Terraform (IaC), Kubernetes + EKS (container orchestration), and GitHub Actions (modern CI/CD), this is a senior cloud/DevOps profile. Do not send to junior roles."
  },
  {
    question: "\"DevOps Engineer\" and \"Site Reliability Engineer (SRE)\" are:",
    options: [
      "The exact same job with different titles",
      "Completely different — DevOps builds pipelines, SRE keeps systems running and reliable",
      "SRE is junior to DevOps",
      "DevOps is only for startups, SRE is only for Google"
    ],
    correctIndex: 1,
    explanation: "DevOps focuses on automation, CI/CD, and deployment speed. SRE focuses on uptime, incident response, and reliability engineering. Some overlap exists, but they are distinct disciplines. Never treat them as interchangeable without checking specifics."
  },
  {
    question: "A resume says \"Jenkins, Docker, basic shell scripting, some AWS.\" What should you check before submitting to a senior DevOps role?",
    options: [
      "If they have a college degree",
      "If they know Kubernetes, Terraform, advanced cloud services, and have production-scale experience",
      "If they are willing to work weekends",
      "If they know Java programming"
    ],
    correctIndex: 1,
    explanation: "Jenkins + Docker + basic scripting is junior-mid. Senior DevOps requires Kubernetes (orchestration), Terraform (IaC), and production-scale cloud experience. Always verify depth before selling as senior."
  },
  {
    question: "A hiring manager says \"We need someone to keep our systems running 24/7.\" What role are they actually describing?",
    options: [
      "Frontend Developer",
      "Product Manager",
      "Site Reliability Engineer (SRE) or Senior DevOps with on-call experience",
      "Database Administrator"
    ],
    correctIndex: 2,
    explanation: "\"Keep systems running 24/7\" is the core mission of SRE. Senior DevOps engineers also do this. Both require on-call experience, monitoring tools (Datadog, Prometheus), and incident management. This is NOT a development or product role."
  },
  {
    question: "A candidate has \"Azure Administrator Associate\" and \"Azure DevOps\" experience. A client needs an AWS DevOps engineer. What should you do?",
    options: [
      "Submit them anyway — cloud is cloud",
      "Check if they also have AWS experience or Terraform multi-cloud skills; if not, look for a different candidate",
      "Tell the client to switch to Azure",
      "Ask the candidate to get AWS certified before interviewing"
    ],
    correctIndex: 1,
    explanation: "Azure and AWS are different ecosystems. An Azure expert cannot seamlessly switch to AWS without retraining. Terraform helps bridge clouds, but daily tools and mindset differ. Only submit if they have explicit AWS or strong multi-cloud experience."
  }
];

const MODULE_5_QUIZ: QuizQuestion[] = [
  {
    question: "A resume says \"Python, PySpark, Kafka, Airflow, Snowflake, built real-time pipelines processing 10TB daily.\" What role is this?",
    options: [
      "Data Analyst who creates dashboards",
      "Junior Data Scientist building simple models",
      "Senior Data Engineer handling massive scale and real-time data",
      "BI Developer using Power BI"
    ],
    correctIndex: 2,
    explanation: "PySpark (distributed processing), Kafka (real-time streaming), Airflow (orchestration), and Snowflake (cloud warehouse) at 10TB scale are senior data engineering signals. This is NOT an analyst or BI role."
  },
  {
    question: "\"Data Engineer,\" \"Data Scientist,\" and \"Data Analyst\" are:",
    options: [
      "The same job with different titles",
      "Completely different roles — Engineer builds pipelines, Scientist builds models, Analyst creates reports",
      "Levels of the same career path — Analyst becomes Scientist becomes Engineer",
      "All focused on creating dashboards"
    ],
    correctIndex: 1,
    explanation: "These are distinct disciplines. Engineers build data infrastructure. Scientists build predictive models. Analysts create business reports and dashboards. Never treat them as interchangeable."
  },
  {
    question: "A resume says \"PyTorch, fine-tuned Llama 2, built RAG system with Pinecone, deployed on AWS.\" What makes this profile rare and valuable?",
    options: [
      "They know a programming language",
      "They work with cutting-edge open-source LLMs, vector databases, and production deployment — extremely rare combination",
      "They are a Data Analyst",
      "They use Excel"
    ],
    correctIndex: 1,
    explanation: "Fine-tuning open-source LLMs (Llama 2), building RAG (retrieval-augmented generation), using vector databases (Pinecone), and production deployment is a premium AI/LLM engineering stack. This commands top-tier salaries."
  },
  {
    question: "A hiring manager says \"We need someone to build AI into our product.\" What is your FIRST clarifying question?",
    options: [
      "\"What is your budget?\"",
      "\"What type of AI — predictive analytics, computer vision, NLP, or generative AI/LLMs?\"",
      "\"Do they need a college degree?\"",
      "\"Can they start tomorrow?\""
    ],
    correctIndex: 1,
    explanation: "\"AI\" is a meaningless buzzword without specifics. Predictive analytics needs scikit-learn. Computer vision needs PyTorch/CNNs. LLMs need LangChain/vector DBs. Each requires completely different candidates."
  },
  {
    question: "A candidate has \"SQL, Excel, Power BI, created sales dashboards for marketing.\" A client needs a \"data engineer to build real-time streaming pipelines.\" What should you do?",
    options: [
      "Submit them — they know data tools",
      "Look for a different candidate — this is a Data Analyst/BI profile, not a Data Engineer",
      "Ask them to learn Python over the weekend",
      "Tell the client to hire for BI instead"
    ],
    correctIndex: 1,
    explanation: "SQL + Excel + Power BI = Data Analyst/BI. Real-time streaming pipelines need Python/Spark/Kafka/cloud infrastructure. These are different careers with different skill sets and salary expectations. Do not submit."
  }
];

const MODULE_6_QUIZ: QuizQuestion[] = [
  {
    question: "A resume says \"OSCP, Burp Suite, Metasploit, web app pentesting, red team exercises, Cobalt Strike.\" What role is this?",
    options: [
      "SOC Analyst who monitors security alerts",
      "Junior compliance auditor",
      "Experienced offensive security professional — penetration tester or red team operator",
      "Network administrator"
    ],
    correctIndex: 2,
    explanation: "OSCP is the gold standard hands-on penetration testing certification. Cobalt Strike indicates advanced red team (adversary simulation) experience. Burp Suite and Metasploit are core offensive tools. This is a premium offensive security profile — completely different from defensive SOC work or GRC audit."
  },
  {
    question: "\"CISA,\" \"CISM,\" and \"CISSP\" are primarily associated with which security domain?",
    options: [
      "Offensive security and penetration testing",
      "Governance, risk, compliance, and security management",
      "Software development and coding",
      "Database administration"
    ],
    correctIndex: 1,
    explanation: "CISA (auditing), CISM (management), and CISSP (broad senior management) are governance and management certifications. They do NOT indicate hands-on hacking, SOC monitoring, or coding skills. Always verify if a role needs technical implementation or management/policy work."
  },
  {
    question: "A hiring manager says \"We need someone to monitor our security alerts and respond to incidents.\" What role are they describing?",
    options: [
      "Penetration Tester",
      "SOC Analyst or Incident Responder",
      "Security Architect",
      "GRC Compliance Manager"
    ],
    correctIndex: 1,
    explanation: "Monitoring alerts and responding to incidents is the core mission of a SOC (Security Operations Center) Analyst or Incident Responder. Penetration Testers attack systems. Architects design systems. GRC professionals audit and write policies. These are completely different careers."
  },
  {
    question: "A resume says \"CISSP, Palo Alto firewalls, Zero Trust architecture, AWS Security, DevSecOps, container security.\" What makes this profile rare and valuable?",
    options: [
      "They have a certification",
      "They combine senior management certification (CISSP) with modern hands-on skills (cloud, DevSecOps, containers) — rare architect-level combination",
      "They are a junior analyst",
      "They only know one tool"
    ],
    correctIndex: 1,
    explanation: "CISSP alone often indicates management track. But combined with Palo Alto (network security), Zero Trust (architecture), AWS Security (cloud), DevSecOps (automation), and container security (modern infrastructure), this is a hands-on senior security engineer or architect. This hybrid of management breadth and technical depth is rare and commands top salary."
  },
  {
    question: "A candidate has \"ISO 27001 Lead Auditor, SOC 2 Type II experience, policy development, risk assessments.\" A client needs a \"security engineer to configure firewalls and deploy EDR.\" What should you do?",
    options: [
      "Submit them — they have security experience",
      "Look for a different candidate — this is GRC/compliance, not technical security engineering",
      "Ask them to learn firewall configuration over the weekend",
      "Tell the client to hire for compliance instead"
    ],
    correctIndex: 1,
    explanation: "ISO 27001 auditing, SOC 2 assessments, and policy writing are GRC (Governance, Risk, Compliance) skills. Configuring firewalls and deploying EDR are hands-on security engineering skills. These are different careers with different training. Do not submit GRC professionals to technical engineering roles."
  }
];

const MODULE_7_QUIZ: QuizQuestion[] = [
  {
    question: "A resume says \"Manual testing, test case execution, bug reporting in Jira, UAT, 2 years experience.\" What role is this?",
    options: [
      "Senior Automation QA Engineer who writes code",
      "Junior Manual QA Engineer who executes tests by hand",
      "SDET who builds testing frameworks",
      "Performance Engineer who analyzes bottlenecks"
    ],
    correctIndex: 1,
    explanation: "This resume shows no programming languages, no automation tools (Selenium, Cypress, Playwright), and no CI/CD integration. \"Manual testing,\" \"test case execution,\" and \"UAT\" are manual QA signals. This is an entry-level manual QA profile — not suitable for automation, SDET, or performance roles."
  },
  {
    question: "\"Selenium WebDriver, Java, TestNG, Page Object Model, Cucumber BDD, Jenkins CI/CD integration\" indicates:",
    options: [
      "A manual tester who clicks buttons",
      "A mid-senior automation QA engineer with full Java-Selenium stack and CI/CD integration",
      "A frontend developer who builds user interfaces",
      "A database administrator"
    ],
    correctIndex: 1,
    explanation: "Selenium + Java + TestNG + Page Object Model is the classic enterprise automation stack. Cucumber BDD adds business-readable test design. Jenkins CI/CD integration means tests run automatically on code changes — a senior signal. This is a solid mid-to-senior automation QA profile, not manual testing or development."
  },
  {
    question: "What is the key difference between an \"Automation QA Engineer\" and an \"SDET\"?",
    options: [
      "They are the same job with different titles",
      "Automation QA writes test scripts using existing frameworks; SDET builds the frameworks and testing infrastructure from scratch",
      "SDET is junior to Automation QA",
      "Automation QA does manual testing; SDET does automation"
    ],
    correctIndex: 1,
    explanation: "Automation QA engineers use tools like Selenium or Cypress to write tests. SDETs (Software Development Engineers in Test) are developers who build the custom frameworks, mocking tools, and infrastructure that automation QA engineers use. SDETs write production-quality code and command significantly higher salaries. Never sell an automation QA as an SDET."
  },
  {
    question: "A resume says \"Appium, Espresso, XCUITest, mobile CI/CD, real device testing, 5 years mobile automation.\" What makes this profile rare and valuable?",
    options: [
      "They know how to use a smartphone",
      "Mobile automation is harder than web automation due to device fragmentation and native frameworks — knowing both cross-platform (Appium) and native (Espresso/XCUITest) is rare",
      "They are a web developer",
      "They are a manual tester"
    ],
    correctIndex: 1,
    explanation: "Mobile testing requires handling iOS and Android fragmentation, OS versions, real device labs, and native frameworks (Espresso for Android, XCUITest for iOS). Cross-platform tools (Appium) plus native expertise is a rare combination that commands premium salary. This is NOT web development or manual testing."
  },
  {
    question: "A hiring manager says \"We need a QA who can test our website, mobile app, and APIs, and also do load testing.\" What should you immediately clarify?",
    options: [
      "Their budget",
      "Whether they need three different specialists (web QA, mobile QA, performance engineer) or expect one unicorn — and what their real priorities are",
      "The candidate's location",
      "The office parking situation"
    ],
    correctIndex: 1,
    explanation: "Web automation, mobile automation, API testing, and performance testing are four distinct specializations. Expecting one person to master all four is unrealistic unless they are a very senior unicorn (and very expensive). Clarify which is the true priority, or propose a team structure. This prevents sending underqualified candidates or mismanaging salary expectations."
  }
];

const MODULE_8_QUIZ: QuizQuestion[] = [
  {
    question: "A resume says \"Windows Server 2016/2019, Active Directory, Group Policy, PowerShell, Hyper-V, 4 years.\" What level and trajectory is this?",
    options: [
      "Senior cloud architect with modern automation skills",
      "Mid-level Windows system administrator with traditional on-premise skills — lacks cloud and modern automation",
      "Junior helpdesk technician doing password resets",
      "Network engineer designing WAN architectures"
    ],
    correctIndex: 1,
    explanation: "Windows Server, Active Directory, Group Policy, and Hyper-V are solid traditional enterprise skills. But there is no cloud (Azure/Entra ID), no automation (Ansible/Terraform), and no modern security (Zero Trust, conditional access). This is a reliable mid-level Windows admin for on-premise environments, but not ready for cloud-first or DevOps roles without significant upskilling."
  },
  {
    question: "\"CCNA,\" \"CCNP,\" and \"CCIE\" are:",
    options: [
      "Different versions of the same certification",
      "Entry, advanced, and expert-level Cisco networking certifications — completely different depths of knowledge and salary expectations",
      "Certifications for system administration",
      "Linux certifications"
    ],
    correctIndex: 1,
    explanation: "CCNA is entry-level routing and switching. CCNP is advanced enterprise networking design and troubleshooting. CCIE is expert-level, involving a brutal 8-hour lab exam. A CCNA cannot do a CCNP's job. A CCNP is not a CCIE. These represent progressive career levels with massive salary gaps. Never treat them as interchangeable."
  },
  {
    question: "A resume says \"RHEL 8/9, RHCE, Ansible, Bash scripting, Nagios, AWS EC2, basic Kubernetes.\" What makes this profile modern and valuable?",
    options: [
      "They know one operating system",
      "They combine enterprise Linux certification (RHCE) with automation (Ansible), cloud (AWS), and containerization (Kubernetes) — a rare hybrid moving toward DevOps",
      "They are a helpdesk technician",
      "They only do manual tasks"
    ],
    correctIndex: 1,
    explanation: "RHCE is hands-on advanced Linux administration. Ansible is infrastructure automation. AWS EC2 is cloud compute. Kubernetes is container orchestration. This combination shows a Linux administrator evolving toward modern cloud-native infrastructure engineering — exactly what companies want as they move from on-premise to cloud. This is rare in India and commands premium salary over traditional Linux admins."
  },
  {
    question: "A hiring manager says \"We need someone to manage our IT support team and improve our incident response process.\" What role is this?",
    options: [
      "Network engineer who configures routers",
      "IT service management professional — likely needs ServiceNow, ITIL, and process improvement experience, not hands-on technical troubleshooting",
      "System administrator who manages servers",
      "Penetration tester who attacks systems"
    ],
    correctIndex: 1,
    explanation: "\"Manage support team\" and \"improve incident response process\" are management and process improvement tasks. This needs ITIL knowledge, ServiceNow (or similar ITSM platform) expertise, and team leadership — not router configuration, server administration, or security testing. Look for ITSM Manager, Service Desk Manager, or ServiceNow Administrator profiles. Sending a technical network engineer or sysadmin would be a mismatch."
  },
  {
    question: "A candidate has \"L1 helpdesk, password resets, ticket logging, basic Windows support, ITIL Foundation, 1 year.\" A client needs a \"Linux system administrator with Ansible and cloud experience.\" What should you do?",
    options: [
      "Submit them — they have IT experience",
      "Look for a different candidate — this is entry-level helpdesk with no Linux, automation, or server administration experience",
      "Ask them to learn Linux over the weekend",
      "Tell the client to hire for helpdesk instead"
    ],
    correctIndex: 1,
    explanation: "L1 helpdesk and Linux system administration are different careers with different technical depths. One year of password resets and ticket logging does not prepare someone for RHEL administration, Ansible automation, and cloud infrastructure. The gap is too large for quick training. Find a candidate with Linux, scripting, and server management experience — or a junior Linux admin willing to grow into cloud and automation."
  }
];

const MODULE_9_QUIZ: QuizQuestion[] = [
  {
    question: "A resume says \"Embedded C++, QNX, ISO 26262 ASIL-B, CAN, LIN, automotive ECU development, 7 years, infotainment and ADAS.\" What makes this profile rare and valuable?",
    options: [
      "They know how to drive a car",
      "QNX is a premium automotive RTOS, ISO 26262 ASIL-B is safety certification, CAN/LIN are automotive-specific protocols, and ADAS is cutting-edge autonomous driving technology — this is a senior automotive embedded specialist",
      "They are a web developer",
      "They are a helpdesk technician"
    ],
    correctIndex: 1,
    explanation: "This is a highly specialized automotive embedded profile. QNX is the dominant commercial RTOS in automotive. ISO 26262 ASIL-B proves they understand functional safety processes. CAN and LIN are vehicle-specific communication protocols not used in general computing. ADAS (Advanced Driver Assistance Systems) represents the cutting edge of automotive software. This combination is extremely rare in India."
  },
  {
    question: "'Hardware Engineer,' 'Embedded Software Engineer,' and 'IoT Engineer' are:",
    options: [
      "The same job with different titles",
      "Completely different careers — Hardware designs circuit boards, Embedded writes code for microcontrollers, IoT connects devices to cloud",
      "Levels of the same career path",
      "All focused on web development"
    ],
    correctIndex: 1,
    explanation: "Hardware Engineers design physical electronics. Embedded Software Engineers write C/C++ code for microcontrollers. IoT Engineers bridge embedded devices to the internet. While some span two areas, these are distinct disciplines with different education, tools, and career paths."
  },
  {
    question: "A resume says \"Raspberry Pi, Arduino, Python, basic MQTT, Node-RED, hobby IoT projects, AWS IoT Core tutorials.\" A client needs a \"senior IoT engineer to design and deploy a fleet of 10,000 connected industrial sensors.\" What should you do?",
    options: [
      "Submit them — they have IoT experience",
      "Look for a different candidate — this is hobbyist/prototype-level experience, not production-scale industrial IoT engineering",
      "Ask them to learn more over the weekend",
      "Tell the client to hire for hardware design instead"
    ],
    correctIndex: 1,
    explanation: "Raspberry Pi and Arduino are prototyping platforms. Managing 10,000 industrial sensors requires production-grade embedded development, enterprise security, fleet management, and cloud platform expertise at scale."
  },
  {
    question: "'Embedded Linux, Yocto, device drivers, kernel programming, ARM SoC bring-up, BSP development' indicates:",
    options: [
      "A web developer who builds websites",
      "A senior embedded Linux engineer with deep, rare skills for complex systems like IoT gateways and medical devices",
      "A helpdesk technician who resets passwords",
      "A network administrator who manages routers"
    ],
    correctIndex: 1,
    explanation: "Embedded Linux requires specialized tools like Yocto and deep knowledge of kernel programming and device drivers. These skills are rare and command high salaries in industrial IoT, medical devices, and automotive."
  },
  {
    question: "A hiring manager says \"We need someone to design the circuit board for our new wearable fitness tracker.\" What role are they describing?",
    options: [
      "A software developer who writes mobile apps",
      "A Hardware Engineer who designs PCBs — clarify power constraints, wireless requirements (BLE), and size constraints",
      "A network engineer who configures WiFi",
      "A database administrator who manages data"
    ],
    correctIndex: 1,
    explanation: "Designing a circuit board is Hardware Engineering. Wearables add constraints like extreme power efficiency, miniaturization, and wireless connectivity (BLE)."
  }
];

const MODULE_10_QUIZ: QuizQuestion[] = [
  {
    question: "A resume says 'Rust, Solana, Anchor framework, zero-knowledge circuits (Circom), Layer 2 development (StarkNet), cross-chain bridges, 5 years, previously senior backend engineer.' What makes this profile rare and valuable?",
    options: [
      "They know a programming language",
      "Rust + Solana is advanced blockchain development, zero-knowledge circuits and Layer 2 are cutting-edge research-level skills, and cross-chain bridges are high-risk infrastructure — combined with solid backend engineering foundations, this is extremely rare and commands premium salary",
      "They are a web designer",
      "They are a helpdesk technician"
    ],
    correctIndex: 1,
    explanation: "This is a senior blockchain/Web3 engineer with cutting-edge specialization. Rust, Solana, ZK-circuits, and Layer 2 development are research-level cryptography and scaling skills. This combination is extremely rare and commands top-tier compensation."
  },
  {
    question: "'Unity Developer' and 'Unreal Engine Developer' are:",
    options: [
      "The same job — game engines are interchangeable",
      "Completely different specializations — Unity uses C# and targets mobile/indie; Unreal uses C++ and targets AAA/console/PC — skills do not transfer without significant retraining",
      "Levels of the same career path",
      "Both focused on web development"
    ],
    correctIndex: 1,
    explanation: "Unity and Unreal Engine are fundamentally different ecosystems. Unity primarily uses C# and dominates mobile and indie markets. Unreal Engine uses C++ and dominates AAA console/PC games. A Unity developer cannot seamlessly switch to Unreal without months of retraining."
  },
  {
    question: "A resume says 'UiPath, Automation Anywhere, process analysis, bot development, Orchestrator administration, attended and unattended bots, IQ Bot for document processing, 4 years, previously operations analyst.' What role is this?",
    options: [
      "A blockchain developer",
      "A professional RPA developer/analyst with multi-platform experience, process analysis background, and AI-enhanced automation capabilities",
      "A game designer",
      "A hardware engineer"
    ],
    correctIndex: 1,
    explanation: "This is a professional RPA (Robotic Process Automation) profile. Multi-platform experience, process analysis, Orchestrator administration, and AI-enhanced bots (IQ Bot) are solid RPA signals."
  },
  {
    question: "A hiring manager says 'We need someone to build apps quickly without traditional coding, integrated with our Microsoft 365 and SharePoint environment.' What platform and role are they describing?",
    options: [
      "A blockchain developer using Solidity",
      "A Microsoft Power Platform developer who builds Canvas apps, automates workflows with Power Automate, and integrates with Dataverse and SharePoint",
      "A game developer using Unreal Engine",
      "A network engineer configuring Cisco routers"
    ],
    correctIndex: 1,
    explanation: "'Microsoft 365 and SharePoint environment' specifically points to Microsoft Power Platform (Power Apps, Power Automate, etc.). The candidate needs Power Platform expertise, not C++, Solidity, or routing protocols."
  },
  {
    question: "A candidate has 'Solidity, Hardhat, basic ERC-20 tokens, Remix IDE, testnet experience, 1 year, self-taught.' A client needs a 'senior blockchain engineer to architect and audit a DeFi protocol handling millions in user funds.' What should you do?",
    options: [
      "Submit them — they have blockchain experience",
      "Look for a different candidate — this is junior-level self-taught experience with no production mainnet, no security audit, and no architecture experience",
      "Ask them to learn more over the weekend",
      "Tell the client to hire for game development instead"
    ],
    correctIndex: 1,
    explanation: "This is a junior, self-taught blockchain developer profile. DeFi protocols handling millions require production mainnet experience, security audit knowledge, and architecture expertise. The gap is too large for quick training."
  }
];

const MODULE_12_QUIZ: QuizQuestion[] = [
  {
    question: "A resume lists 'Java, Python, React, Angular, Vue, SAP ABAP, Solidity, TensorFlow, Kubernetes, Tableau, Unity, Cisco CCNA, 3 years experience.' What should you immediately do?",
    options: [
      "Submit them as a senior full-stack architect",
      "Apply the Stack Coherence Test — ask which 3-5 technologies they used in production 8+ hours daily for 6+ months",
      "Ignore the resume entirely",
      "Ask them to get more certifications"
    ],
    correctIndex: 1,
    explanation: "This is a classic keyword-stuffed resume. 3 years is insufficient to master 12 deeply different technologies. The Stack Coherence Test reveals the real production stack. Good candidates will confidently name 3-5 core technologies."
  },
  {
    question: "A client says 'We need a senior full-stack developer with 10 years of React, 10 years of Node.js, and 10 years of Kubernetes.' What is the problem?",
    options: [
      "They are asking for reasonable experience levels",
      "This is unrealistic — React (2013), Node.js modern era (2015), and Kubernetes 1.0 (2015) make '10 years' mean 'since near inception' for all three; also, equal depth in frontend, backend, and infrastructure is a unicorn profile",
      "They need to hire three people",
      "They should lower their standards to 2 years each"
    ],
    correctIndex: 1,
    explanation: "React, Node.js (modern), and Kubernetes were all released or gained traction around 2013-2015. 10 years indicates near-inception experience. Also, true equal depth in all three is a 'unicorn' profile. The best response is to educate the client and prioritize."
  },
  {
    question: "A GitHub profile shows: consistent commits for 2 years, 8 original repositories, 3 detailed READMEs, 1 repo with 150 stars, active issue responses, code reviews on others' repos, languages: Python, TypeScript, Go. What does this indicate?",
    options: [
      "The person is a beginner",
      "Strong open-source presence — consistency, original work, community engagement, and genuine multi-language breadth",
      "They spend too much time on side projects",
      "They only know three languages"
    ],
    correctIndex: 1,
    explanation: "Consistency, original work, stars (validation), and code reviews (senior/lead signal) indicate a high-quality engineer with strong communication and collaboration skills."
  },
  {
    question: "In an intake meeting, a client requires 5 years Solidity + 5 years Hyperledger + CISSP + finance degree + equity-only compensation. What is your best response?",
    options: [
      "Keep searching — the right candidate exists",
      "Educate them that this profile does not exist at their compensation, recommend splitting the role, and dropping irrelevant requirements",
      "Lower the requirements without telling them",
      "Tell them blockchain is a fad"
    ],
    correctIndex: 1,
    explanation: "This is a 'Broken Process' or 'Unrealistic Expectations' scenario. The combination is extremely rare, the compensation is non-competitive for that level, and some requirements (CISSP, finance degree) may be irrelevant. Education is the recruiter's most valuable tool here."
  },
  {
    question: "A candidate interview answer describes migrating 200 microservices from self-managed Kubernetes to EKS, reducing incidents by 60%, and mentoring 4 engineers. What level is this?",
    options: [
      "Junior developer who follows instructions",
      "Mid-level developer who implements features",
      "Senior+ signal — architecture-level thinking, quantified business impact, and people leadership",
      "Helpdesk technician who resets passwords"
    ],
    correctIndex: 2,
    explanation: "Architecture-level thinking (200 microservices), quantified impact (60% reduction), and people leadership (mentoring 4) are classic Staff/Principal-level signals. These candidates need appropriate scope and autonomy."
  }
];

const MODULE_14_QUIZ: QuizQuestion[] = [
  {
    question: "What is the key driver of the vast difference in compensation for two software engineers with identical credentials in India?",
    options: [
      "The college degree they completed",
      "The company type (Services vs Product vs GCC vs Startup) and their associated business margins",
      "The gender or nationality of the interviewer",
      "The age or physical location of the company headquarters"
    ],
    correctIndex: 1,
    explanation: "Business models determine hiring budgets. IT Services operate on 10-15% margins and standardise pay. GCCs operate on premium global funding and pay highly competitive top-tier scales."
  },
  {
    question: "If an offered startup CTC is ₹30 Lakhs, but the Fixed Base component is only ₹16 Lakhs, what represents the primary risk for the candidate?",
    options: [
      "They will pay too much income tax",
      "They aren't getting standard retirement benefits",
      "Almost half of their compensation (~47%) is unliquid or volatile, loaded in performance bonuses or unvested equity options",
      "Corporate insurance won't cover them"
    ],
    correctIndex: 2,
    explanation: "Fixed Base is what governs regular monthly cash flow. If a huge portion of CTC is locked in variable bonus or long-vesting ESOPs, the candidate is taking massive compensation volatility risks."
  },
  {
    question: "Which of the following components in an Indian tech offer is typically standard and HIGHLY NEGOTIABLE?",
    options: [
      "The absolute base billing allowance multiplier",
      "A standard one-time Joining / Sign-on Bonus",
      "The corporate Employee Provident Fund (PF) contribution rate",
      "The pre-authorized vesting cliff period of ESOP shares"
    ],
    correctIndex: 1,
    explanation: "Signing bonuses are highly flexible because they are one-time cash payments, unlike fixed base increases which lock in forever or equity cliff schedules which require board approvals."
  },
  {
    question: "A client offers a candidate a ₹3 Lakhs Joining Bonus structure, but specifies a 24-month clawback window. How should a recruiter advise the candidate?",
    options: [
      "Accept it immediately; 24 months is short-term",
      "Decline the entire offer; clawbacks are illegal",
      "Negotiate to reduce the clawback window to 12 months, as a 24-month lock-in traps them if workplace dynamics change",
      "Ask for the bonus to be paid in stock option units instead"
    ],
    correctIndex: 2,
    explanation: "Standard market practice for sign-on bonus clawback periods in India is 12 months. A 24-month clawback trapping liability is predatory and exposes the candidate to negative workspace leverage."
  },
  {
    question: "Why do fast-growing startups and product firms struggle to hire candidates currently serving a standard/rigid 90-day notice period at an IT Services giant?",
    options: [
      "Candidates will forget their coding skills over 90 days",
      "The long transition window leads to extreme drop-off rates, counter-offers, or buyout rejections from the current employer",
      "Startups are not allowed to hire candidates with IT Services backgrounds",
      "Notice periods in Indian IT services do not count as real tenure"
    ],
    correctIndex: 1,
    explanation: "A candidate with a 90-day notice period is highly vulnerable to being bought out by competing offers, being retained by their current employer via a counter-offer, or simply dropping off because fast startups can't wait."
  }
];

export default function ModuleContent({ 
  moduleId, 
  onUpdateScore, 
  savedScore, 
  onNavigateNext,
  assessmentStats,
  onUpdateAssessmentStats
}: ModuleContentProps) {
  const [isQuizStarted, setIsQuizStarted] = useState(false);
  const [isCheatSheetOpen, setIsCheatSheetOpen] = useState(false);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>([]);
  const [score, setScore] = useState(0);

  const getQuiz = () => {
    if (moduleId === 0) return MODULE_0_QUIZ;
    if (moduleId === 1) return MODULE_1_QUIZ;
    if (moduleId === 2) return MODULE_2_QUIZ;
    if (moduleId === 3) return MODULE_3_QUIZ;
    if (moduleId === 4) return MODULE_4_QUIZ;
    if (moduleId === 5) return MODULE_5_QUIZ;
    if (moduleId === 6) return MODULE_6_QUIZ;
    if (moduleId === 7) return MODULE_7_QUIZ;
    if (moduleId === 8) return MODULE_8_QUIZ;
    if (moduleId === 9) return MODULE_9_QUIZ;
    if (moduleId === 10) return MODULE_10_QUIZ;
    if (moduleId === 11) return MODULE_11_QUIZ;
    if (moduleId === 12) return MODULE_12_QUIZ;
    return [];
  };

  const currentQuiz = getQuiz();
  
  // Reset quiz state when module changes
  useEffect(() => {
    if (moduleId < 0) return;
    setIsQuizStarted(false);
    setIsQuizFinished(false);
    setSelectedAnswers(new Array(currentQuiz.length).fill(-1));
    setScore(0);
  }, [moduleId, currentQuiz.length]);

  if (moduleId === -1) {
    return <MasterCheatSheet />;
  }

  if (moduleId === -2) {
    return (
      <Assessment 
        savedStats={assessmentStats} 
        onPass={onUpdateAssessmentStats || (() => {})} 
      />
    );
  }

  const module = MODULES.find((m) => m.id === moduleId);

  if (!module) return <div className="p-8 text-slate-600 dark:text-slate-300">Module not found</div>;

  const handleStartQuiz = () => {
    setIsQuizStarted(true);
    window.scrollTo(0, 0);
  };

  const handleAnswerSelect = (questionIndex: number, optionIndex: number) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[questionIndex] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleSubmitQuiz = () => {
    let newScore = 0;
    selectedAnswers.forEach((answer, index) => {
      if (answer === currentQuiz[index].correctIndex) {
        newScore++;
      }
    });
    setScore(newScore);
    setIsQuizFinished(true);
    onUpdateScore(moduleId, newScore);
  };

  const handleRetakeQuiz = () => {
    setIsQuizFinished(false);
    setSelectedAnswers(new Array(currentQuiz.length).fill(-1));
    setScore(0);
  };

  if (isQuizStarted && currentQuiz.length > 0) {
    return (
      <div id="quiz-container" className="max-w-3xl mx-auto py-12 px-6 md:px-8 dark:text-slate-200">
        <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white">Module {moduleId} Quiz</h2>
            <p className="text-slate-600 dark:text-slate-200">Test your knowledge of {module.topic}</p>
          </div>
          {isQuizFinished && (
            <div className={`px-4 py-2 rounded-full font-bold self-start ${score >= 4 ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700 dark:text-red-300'}`}>
              Score: {score}/{currentQuiz.length}
            </div>
          )}
        </div>

        <div className="space-y-12">
          {currentQuiz.map((q, qIndex) => (
            <div key={qIndex} className="space-y-4">
              <h3 className="text-lg font-medium text-slate-900 dark:text-white leading-snug">{qIndex + 1}. {q.question}</h3>
              <div className="space-y-2">
                {q.options.map((option, oIndex) => {
                  const isSelected = selectedAnswers[qIndex] === oIndex;
                  const isCorrect = q.correctIndex === oIndex;
                  let optionClass = "flex items-center p-4 border rounded-lg transition-colors cursor-pointer min-h-[56px] ";
                  
                  if (isQuizFinished) {
                    if (isCorrect) optionClass += "bg-green-50 dark:bg-green-900/20 border-green-500 text-green-700 dark:text-green-400";
                    else if (isSelected && !isCorrect) optionClass += "bg-red-50 dark:bg-red-900/20 border-red-500 text-red-700 dark:text-red-400";
                    else optionClass += "border-slate-200 dark:border-white/10 opacity-50";
                  } else {
                    optionClass += isSelected 
                      ? "bg-blue-700/10 dark:bg-blue-400/10 border-blue-700 dark:border-blue-400 text-blue-700 dark:text-blue-400" 
                      : "border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/20";
                  }

                  return (
                    <label key={oIndex} className={optionClass}>
                      <input
                        type="radio"
                        name={`q-${qIndex}`}
                        className="w-5 h-5 mr-3 accent-[#1a237e] dark:accent-[#bb86fc]"
                        checked={isSelected}
                        onChange={() => !isQuizFinished && handleAnswerSelect(qIndex, oIndex)}
                        disabled={isQuizFinished}
                      />
                      <span className="flex-1">{option}</span>
                    </label>
                  );
                })}
              </div>
              {isQuizFinished && (
                <div className={`mt-2 p-4 rounded-lg text-sm ${selectedAnswers[qIndex] === q.correctIndex ? 'bg-green-50 dark:bg-green-900/10 text-green-800 dark:text-green-300' : 'bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-200'}`}>
                  <span className="font-bold">Explanation:</span> {q.explanation}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200 dark:border-white/10 flex flex-col items-center gap-6">
          {!isQuizFinished ? (
            <button
              onClick={handleSubmitQuiz}
              disabled={selectedAnswers.includes(-1)}
              className={`w-full md:w-auto px-12 py-4 rounded-xl font-bold text-white transition-all ${
                selectedAnswers.includes(-1) ? 'bg-slate-300 dark:bg-white/10 cursor-not-allowed text-slate-600' : 'bg-blue-700 dark:bg-blue-400 dark:text-black hover:scale-105 active:scale-95'
              }`}
            >
              Submit Quiz
            </button>
          ) : (
            <div className="text-center space-y-6 w-full">
              <div className={`p-6 rounded-xl border ${score >= 4 ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800' : 'bg-slate-50 dark:bg-white/10 border-slate-200 dark:border-white/10'}`}>
                <h3 className={`text-2xl font-bold mb-2 ${score >= 4 ? 'text-green-800 dark:text-green-300' : 'text-slate-800 dark:text-slate-200'}`}>
                  {score >= 4 ? `Module ${moduleId} Complete!` : 'Quiz Finished'}
                </h3>
                <p className={`mb-4 ${score >= 4 ? 'text-green-700 dark:text-green-400' : 'text-slate-600 dark:text-slate-200'}`}>
                  {score >= 4 ? `You've mastered ${module.topic}!` : `You scored ${score}/${currentQuiz.length}. Review the explanations above to strengthen your knowledge.`}
                </p>
                {moduleId < MODULES.length - 1 && (
                  <button
                    onClick={onNavigateNext}
                    className="bg-blue-700 dark:bg-blue-400 text-white dark:text-black px-8 py-3 rounded-lg font-bold hover:shadow-lg shadow-[#1a237e]/20"
                  >
                    Continue to Module {moduleId + 1}
                  </button>
                )}
              </div>
              <div className="flex flex-col md:flex-row justify-center gap-4">
                <button
                  onClick={handleRetakeQuiz}
                  className="px-6 py-2 border-2 border-blue-700 dark:border-blue-400 text-blue-700 dark:text-blue-400 font-bold rounded-lg hover:bg-slate-50 dark:hover:bg-white/5 active:scale-95"
                >
                  Retake Quiz
                </button>
                <button
                  onClick={() => setIsQuizStarted(false)}
                  className="px-6 py-2 bg-slate-100 dark:bg-white/10 text-slate-700 dark:text-slate-200 font-bold rounded-lg hover:bg-slate-200 dark:hover:bg-white/10 active:scale-95"
                >
                  Return to Content
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <article id="module-content" className="max-w-4xl mx-auto py-12 px-6 md:px-8 dark:text-slate-200">
      <header className="mb-12 flex flex-col md:flex-row md:items-start justify-between gap-6">
        <div className="flex-1">
          <span className="text-base font-bold text-blue-700 dark:text-blue-400 uppercase tracking-widest block mb-1">
            {module.title}
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight mb-4">
            {moduleId === 0 ? "The Recruiter's Mindset Shift" : moduleId === 1 ? "How Software Gets Built" : moduleId === 2 ? "ERP & CRM" : moduleId === 3 ? "Core Software Engineering" : moduleId === 4 ? "Cloud, DevOps & SRE" : moduleId === 5 ? "Data Engineering, AI & Analytics" : moduleId === 6 ? "Cyber Security & Governance" : moduleId === 7 ? "QA, Automation & Testing" : moduleId === 8 ? "Core IT Infrastructure, Networking & Helpdesk" : moduleId === 9 ? "Embedded Systems, IoT & Hardware Engineering" : moduleId === 10 ? "Specialized Tech Domains" : moduleId === 12 ? "The Recruiter's Toolkit" : module.topic}
          </h1>
        {moduleId === 0 && (
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 italic">"Before you learn the tech, you need to think like a technical recruiter."</p>
        )}
        {moduleId === 1 && (
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 italic">"Every application you use was built through a predictable process."</p>
        )}
        {moduleId === 2 && (
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 italic">"The digital backbone and memory of every modern enterprise."</p>
        )}
        {moduleId === 3 && (
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 italic">"Different kitchens, different recipes — understanding the specialties of software teams."</p>
        )}
        {moduleId === 4 && (
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 italic">"Renting the kitchen and making sure it never burns down — the world of Cloud and DevOps."</p>
        )}
        {moduleId === 5 && (
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 italic">"The plumbing and the architects — how information becomes insight and intelligence."</p>
        )}
        {moduleId === 6 && (
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 italic">"The guards, the burglars, and the auditors — the world of Cyber Security and Compliance."</p>
        )}
        {moduleId === 7 && (
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 italic">"The taste-testers and the robot kitchen — how quality becomes a competitive advantage."</p>
        )}
        {moduleId === 8 && (
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 italic">"The roads, power, and emergency services of the digital city — keeping the world connected."</p>
        )}
        {moduleId === 9 && (
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 italic">"From anti-lock brakes to smart cities — how software takes physical form."</p>
        )}
        {moduleId === 10 && (
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 italic">"Blockchain, Game Dev, and RPA — navigating the high-skill specialized districts."</p>
        )}
        {moduleId === 11 && (
          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-200 italic">"The detective's tools: how to read a resume like a fingerprint and talk to a client like a prosecutor."</p>
        )}
        </div>
        <div className="shrink-0 pt-2 no-print">
          <button
            onClick={() => setIsCheatSheetOpen(true)}
            className="flex items-center gap-2 bg-white dark:bg-white/10 border border-slate-200 dark:border-white/10 px-4 py-2 rounded-xl text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:bg-slate-50 dark:hover:bg-white/10 transition-all shadow-sm"
          >
            <Bookmark className="w-4 h-4" />
            Cheat Sheet
          </button>
        </div>
      </header>

      <CheatSheet 
        isOpen={isCheatSheetOpen} 
        onClose={() => setIsCheatSheetOpen(false)} 
        data={CHEAT_SHEETS[moduleId]} 
      />

      {moduleId === 0 ? (
        <div id="module-0-content" className="space-y-12 pb-20">
          <section className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/10 p-8 rounded-3xl border-l-4 border-blue-600 shadow-sm relative overflow-hidden">
            <p className="text-xl md:text-2xl text-blue-900 dark:text-blue-50 font-semibold md:leading-relaxed italic tracking-tight">
              "Imagine walking into a hospital and trying to hire a doctor — but you don't know the difference between a surgeon, a pediatrician, and a radiologist. You would struggle to ask the right questions, read resumes, or talk to department heads. Technical recruiting is the same. You don't need to BE the doctor. You need to know enough to hire the right one."
            </p>
          </section>

          <CollapsibleSection title="Keyword Matching vs. Understanding">
            <div className="space-y-6 text-slate-700 dark:text-slate-200 leading-relaxed pt-2">
              <div className="flex flex-col md:flex-row gap-6">
                 <motion.div 
                   initial={{ opacity: 0, x: -10 }} 
                   whileInView={{ opacity: 1, x: 0 }} 
                   viewport={{ once: true }} 
                   className="flex-1 bg-white dark:bg-slate-800/60 p-6 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm relative overflow-hidden"
                 >
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                       <span className="text-6xl">🧩</span>
                    </div>
                    <h3 className="font-bold text-slate-900 dark:text-white mb-2 text-lg">General Recruiting</h3>
                    <p className="text-[15px] text-slate-600 dark:text-slate-300">
                      Like matching puzzle pieces by color. You see "sales" on a resume and "sales" in a job description. Match. Done.
                    </p>
                 </motion.div>
                 <motion.div 
                   initial={{ opacity: 0, x: 10 }} 
                   whileInView={{ opacity: 1, x: 0 }} 
                   viewport={{ once: true }} 
                   className="flex-1 bg-blue-50 dark:bg-blue-900/20 p-6 rounded-2xl border border-blue-200 dark:border-blue-500/20 shadow-sm relative overflow-hidden ring-1 ring-blue-500/10"
                 >
                    <div className="absolute top-0 right-0 p-4 opacity-10">
                       <span className="text-6xl">🧠</span>
                    </div>
                    <div className="absolute top-0 left-0 w-full h-1 bg-blue-500"></div>
                    <h3 className="font-bold text-blue-700 dark:text-blue-400 mb-2 text-lg">Technical Recruiting</h3>
                    <p className="text-[15px] text-blue-800/80 dark:text-blue-200/80">
                      Like being a translator at a medical conference. You need to understand what the words MEAN, not just that they match.
                    </p>
                 </motion.div>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 15 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true }} 
                transition={{ delay: 0.2 }}
                className="bg-slate-50 dark:bg-slate-800/40 p-6 md:p-8 rounded-[1.5rem] border border-slate-200/60 dark:border-white/5 mt-8 shadow-[inset_0px_2px_10px_rgba(0,0,0,0.02)]"
              >
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 flex items-center justify-center font-bold text-slate-500">?</div>
                   <h3 className="font-bold text-slate-900 dark:text-white text-base tracking-wide uppercase opacity-80">Real-World Case Study</h3>
                </div>
                
                <div className="bg-white dark:bg-[#1e293b] p-4 md:p-5 rounded-xl border border-slate-100 dark:border-slate-700/50 mb-6 font-mono text-sm shadow-sm md:text-base">
                   <span className="text-blue-600 dark:text-blue-400 font-bold mr-2">CANDIDATE SIGNAL:</span>
                   "Built REST APIs using Node.js and MongoDB"
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[2px] h-full bg-slate-200 dark:bg-slate-700 hidden md:block"></div>
                  
                  <div className="pr-4 md:pr-8">
                    <div className="flex items-center gap-2 mb-3">
                       <span className="w-3 h-3 rounded-full bg-red-400"></span>
                       <div className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">General Recruiter Sees</div>
                    </div>
                    <div className="bg-red-50 dark:bg-red-900/10 p-4 rounded-lg text-red-800 dark:text-red-200 border-l-4 border-red-400 leading-relaxed italic">
                      "API was in the job description... API is in the resume... match!"
                    </div>
                  </div>
                  
                  <div className="pl-4 md:pl-8">
                    <div className="flex items-center gap-2 mb-3">
                       <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
                       <div className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Technical Recruiter Sees</div>
                    </div>
                    <div className="bg-emerald-50 dark:bg-emerald-900/10 p-4 rounded-lg text-emerald-800 dark:text-emerald-200 border-l-4 border-emerald-400 leading-relaxed italic">
                      "This person builds backend logic using JavaScript (Node.js) and a flexible database (MongoDB). They are a definitive Backend Software Engineer."
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="You Are a Translator, Not an Engineer">
            <div className="space-y-8 text-slate-700 dark:text-slate-200">
              <p className="text-lg leading-relaxed text-slate-600 dark:text-slate-300">Your job is to bridge two worlds. Think of it like this:</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                
                {/* 1. The Chef */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className="bg-white dark:bg-slate-800/60 p-6 md:p-8 rounded-2xl md:rounded-[2rem] border border-slate-200 dark:border-white/10 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow relative overflow-hidden"
                >
                  <div className="w-12 h-12 bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 rounded-2xl flex items-center justify-center mb-6 shadow-inner tracking-tighter">
                    <span className="text-2xl">👨‍🍳</span>
                  </div>
                  <div className="font-bold text-slate-900 dark:text-white text-xl mb-3 font-heading">The Chef <span className="text-slate-400 text-base font-normal tracking-wide">(Engineer)</span></div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-[15px]">Knows how to combine specific ingredients and precisely control heat to plate intricate dishes. They spend years learning the engineering craft.</p>
                </motion.div>

                {/* 2. The Critic */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="bg-blue-50/50 dark:bg-blue-900/10 p-6 md:p-8 rounded-2xl md:rounded-[2rem] border border-blue-200 dark:border-blue-500/20 shadow-[0px_4px_20px_rgba(43,92,230,0.05)] hover:shadow-md transition-shadow relative overflow-hidden ring-1 ring-blue-500/10"
                >
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-400 to-indigo-500"></div>
                  <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                    <span className="text-2xl">🧐</span>
                  </div>
                  <div className="font-bold text-blue-700 dark:text-blue-400 text-xl mb-3 font-heading">The Critic <span className="text-blue-400/70 text-base font-normal tracking-wide">(You)</span></div>
                  <p className="text-blue-800/80 dark:text-blue-200/80 leading-relaxed text-[15px] italic">Doesn't need to cook, but must uniquely know what makes a good dish, the nuanced differences in computational cuisines, and what critical questions to ask.</p>
                </motion.div>

                {/* 3. The Bridge */}
                <motion.div 
                  initial={{ opacity: 0, y: 15 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true }} 
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="bg-white dark:bg-slate-800/60 p-6 md:p-8 rounded-2xl md:rounded-[2rem] border border-slate-200 dark:border-white/10 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] hover:shadow-md transition-shadow relative overflow-hidden"
                >
                  <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
                    <span className="text-2xl">🌉</span>
                  </div>
                  <div className="font-bold text-slate-900 dark:text-white text-xl mb-3 font-heading">The Bridge</div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed text-[15px]">You actively translate the Hiring Manager's overarching technical goals down to the candidate's exact technical achievements.</p>
                </motion.div>

              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Your New Habit: The 4-Question Rule">
            <ProcessDiagram 
              title="The Curiosity Loop"
              description="Every time you see a technology you don't recognize, run through this systematic loop."
              steps={[
                { id: "what", label: "WHAT", subtext: "Identify tool type" },
                { id: "why", label: "WHY", subtext: "What problem is solved" },
                { id: "who", label: "WHO", subtext: "Which role uses it" },
                { id: "how", label: "HOW", subtext: "Search keywords to use" }
              ]}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-slate-50 dark:bg-white/10 rounded-xl border dark:border-white/5">
                <div className="text-3xl font-black text-slate-200 dark:text-white/10 mb-2">01</div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">What is it?</h3>
                <p className="text-base text-slate-600 dark:text-slate-300">Language? Tool? Cloud service? Database?</p>
              </div>
              <div className="p-5 bg-slate-50 dark:bg-white/10 rounded-xl border dark:border-white/5">
                <div className="text-3xl font-black text-slate-200 dark:text-white/10 mb-2">02</div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">What problem does it solve?</h3>
                <p className="text-base text-slate-600 dark:text-slate-300">Why use this instead of something else?</p>
              </div>
              <div className="p-5 bg-slate-50 dark:bg-white/10 rounded-xl border dark:border-white/5">
                <div className="text-3xl font-black text-slate-200 dark:text-white/10 mb-2">03</div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">What role uses it?</h3>
                <p className="text-base text-slate-600 dark:text-slate-300">Frontend? DevOps? Data Science?</p>
              </div>
              <div className="p-5 bg-slate-50 dark:bg-white/10 rounded-xl border dark:border-white/5">
                <div className="text-3xl font-black text-slate-200 dark:text-white/10 mb-2">04</div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">What would I search for?</h3>
                <p className="text-base text-slate-600 dark:text-slate-300">What keywords would find this talent?</p>
              </div>
            </div>
            <div className="mt-6 bg-blue-50 dark:bg-blue-900/10 p-6 rounded-xl border-l-4 border-blue-400">
              <h4 className="font-bold text-blue-800 dark:text-blue-300 mb-2 text-sm">Practice Exercise</h4>
              <p className="text-base text-blue-700 dark:text-blue-400/80">Pick any app on your phone right now. Ask yourself: "What technologies might have been used to build this?" You don't need to know the answer yet — just start asking.</p>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Lies You Might Tell Yourself">
            <div className="space-y-4">
              <div className="bg-slate-50 dark:bg-white/10 p-6 rounded-xl border dark:border-white/10">
                <div className="flex gap-4">
                  <div className="text-red-500 font-black uppercase text-sm pt-1">Myth</div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white mb-1 italic">"I need to learn how to code."</h3>
                    <p className="text-base text-slate-600 dark:text-slate-300">TRUTH: You need to learn how to READ about code. You recognize patterns; you don't produce them.</p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-white/10 p-6 rounded-xl border dark:border-white/10">
                <div className="flex gap-4">
                  <div className="text-red-500 font-black uppercase text-sm pt-1">Myth</div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white mb-1 italic">"Engineers will judge me for not knowing everything."</h3>
                    <p className="text-base text-slate-600 dark:text-slate-300">TRUTH: Engineers judge recruiters who PRETEND. They respect those who ask genuine questions like "What does that do?"</p>
                  </div>
                </div>
              </div>
              <div className="bg-slate-50 dark:bg-white/10 p-6 rounded-xl border dark:border-white/10">
                <div className="flex gap-4">
                  <div className="text-red-500 font-black uppercase text-sm pt-1">Myth</div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white mb-1 italic">"Memorizing a list of tech is enough."</h3>
                    <p className="text-base text-slate-600 dark:text-slate-300">TRUTH: Memorization without context is useless. Understanding WHY a tech matters is what makes you valuable.</p>
                  </div>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="What You Will Do Differently Tomorrow">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="opacity-60">
                <div className="text-xs font-black text-slate-400 uppercase mb-4 tracking-widest">Before This Training</div>
                <ul className="space-y-3 text-sm list-disc pl-5">
                  <li className="line-through">Treating Java and JavaScript as the same thing</li>
                  <li className="line-through">Nodding at "DevOps" without knowing what to ask</li>
                  <li className="line-through">Copy-pasting job descriptions you don't understand</li>
                </ul>
              </div>
              <div>
                <div className="text-xs font-black text-blue-700 dark:text-blue-400 uppercase mb-4 tracking-widest">After This Training</div>
                <ul className="space-y-3 text-sm list-disc pl-5 text-slate-900 dark:text-white">
                  <li>Knowing Java is for enterprise and JS is for websites</li>
                  <li>Asking: "Are you on AWS, Azure, or Google Cloud?"</li>
                  <li>Understanding the "WHY" behind every skill on a JD</li>
                </ul>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Mistakes That Make Engineers Ignore You">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 bg-red-50 dark:bg-red-900/10 border-l-4 border-red-400 rounded-r-xl group transition-all hover:bg-red-100/50 dark:hover:bg-red-900/20">
                <h4 className="font-bold text-red-700 dark:text-red-400 text-sm mb-1 uppercase tracking-tight">Red Flag 1: Java vs JavaScript</h4>
                <p className="text-base text-red-600 dark:text-red-300/80 leading-relaxed">They shared a name by accident. Java = Backend Systems. JavaScript = Interactive Web. Never confuse them.</p>
              </div>
              <div className="p-5 bg-red-50 dark:bg-red-900/10 border-l-4 border-red-400 rounded-r-xl group transition-all hover:bg-red-100/50 dark:hover:bg-red-900/20">
                <h4 className="font-bold text-red-700 dark:text-red-400 text-sm mb-1 uppercase tracking-tight">Red Flag 2: Rating Skills 1-10</h4>
                <p className="text-base text-red-600 dark:text-red-300/80 leading-relaxed">This is meaningless. Ask instead about years, projects, and specific builds.</p>
              </div>
              <div className="p-5 bg-red-50 dark:bg-red-900/10 border-l-4 border-red-400 rounded-r-xl group transition-all hover:bg-red-100/50 dark:hover:bg-red-900/20">
                <h4 className="font-bold text-red-700 dark:text-red-400 text-sm mb-1 uppercase tracking-tight">Red Flag 3: Copy-pasting JDs</h4>
                <p className="text-base text-red-600 dark:text-red-300/80 leading-relaxed">If you don't know what Kubernetes, Docker, and AWS are, you can't source effectively.</p>
              </div>
              <div className="p-5 bg-red-50 dark:bg-red-900/10 border-l-4 border-red-400 rounded-r-xl group transition-all hover:bg-red-100/50 dark:hover:bg-red-900/20">
                <h4 className="font-bold text-red-700 dark:text-red-400 text-sm mb-1 uppercase tracking-tight">Red Flag 4: Ignoring the "Tools"</h4>
                <p className="text-base text-red-600 dark:text-red-300/80 leading-relaxed">Git, Jira, Jenkins — these tell you about the Work Environment and culture.</p>
              </div>
              <div className="p-5 bg-red-50 dark:bg-red-900/10 border-l-4 border-red-400 rounded-r-xl group transition-all hover:bg-red-100/50 dark:hover:bg-red-900/20 md:col-span-2">
                <h4 className="font-bold text-red-700 dark:text-red-400 text-sm mb-1 uppercase tracking-tight">Red Flag 5: "Coder" vs "Engineer"</h4>
                <p className="text-base text-red-600 dark:text-red-300/80 leading-relaxed">"Software Engineer" or "Developer" is always safe. "Coder" can sound diminishing.</p>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Build Your Personal Tech Dictionary">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-200 uppercase text-xs font-bold">
                  <tr>
                    <th className="px-4 py-4">Term</th>
                    <th className="px-4 py-4">Category</th>
                    <th className="px-4 py-4">Definition (One Sentence)</th>
                    <th className="px-4 py-4">Role it Maps To</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                  <tr className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-700 dark:text-blue-400">React</td>
                    <td className="px-4 py-3">Frontend Library</td>
                    <td className="px-4 py-3">Builds what users see and click</td>
                    <td className="px-4 py-3">Frontend Engineer</td>
                  </tr>
                  <tr className="bg-slate-50/30 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-700 dark:text-blue-400">Python</td>
                    <td className="px-4 py-3">Language</td>
                    <td className="px-4 py-3">Versatile language for web, data, and AI</td>
                    <td className="px-4 py-3">Backend, Data Scientist</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-700 dark:text-blue-400">AWS</td>
                    <td className="px-4 py-3">Cloud Platform</td>
                    <td className="px-4 py-3">Renting computers and storage over internet</td>
                    <td className="px-4 py-3">Cloud/DevOps Engineer</td>
                  </tr>
                  <tr className="bg-slate-50/30 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-700 dark:text-blue-400">SQL</td>
                    <td className="px-4 py-3">Database Language</td>
                    <td className="px-4 py-3">Asking questions to organized data tables</td>
                    <td className="px-4 py-3">Data, Backend Engineer</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-700 dark:text-blue-400">Docker</td>
                    <td className="px-4 py-3">Packaging Tool</td>
                    <td className="px-4 py-3">Puts software in a box so it runs everywhere</td>
                    <td className="px-4 py-3">DevOps Engineer</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-slate-600 dark:text-slate-300 italic">ACTION: Add one new term to your glossary every day.</p>
          </CollapsibleSection>

          <footer className="pt-12 mt-12 border-t dark:border-white/10 flex flex-col items-center no-print">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white mb-2">Ready to test your knowledge?</h3>
              <p className="text-slate-600 dark:text-slate-200">Take the Module 0 quiz to see how well you've grasped the mindset shift.</p>
            </div>
            <button 
              id="quiz-section-btn"
              onClick={handleStartQuiz}
              className="w-full md:w-auto bg-blue-700 dark:bg-blue-400 text-white dark:text-black px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 shadow-xl hover:shadow-[#1a237e]/20 dark:hover:shadow-[#bb86fc]/20"
            >
              Start Module 0 Quiz
            </button>
          </footer>
        </div>
      ) : moduleId === 1 ? (
        <div id="module-1-content" className="space-y-12 pb-20">
          <section className="bg-amber-50 dark:bg-amber-900/10 p-8 rounded-2xl border-l-4 border-amber-500">
            <p className="text-xl md:text-2xl text-blue-900 dark:text-blue-50 font-semibold md:leading-relaxed italic tracking-tight">
              "Imagine you want to build a house. You don't just start laying bricks. You talk to the client, draw blueprints, build the structure, inspect it, and then hand over the keys. Software is built the same way — just with code instead of concrete. If you understand this process, you will know exactly who to look for at each stage."
            </p>
          </section>

          <CollapsibleSection title="The 5 Stages of Building Software">
            <p className="mb-6 text-slate-700 dark:text-slate-200 text-lg">Think of software like building a restaurant. Here is how it happens:</p>
            
            <div className="space-y-10">
              <div className="relative pl-12 border-l-2 border-slate-100 dark:border-white/5 pb-10">
                <div className="absolute left-[-13px] top-1 w-6 h-6 rounded-full bg-blue-700 dark:bg-blue-400 border-4 border-white dark:border-[#121212]"></div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 uppercase tracking-wide text-sm opacity-60">Stage 1: Figuring out what to build</h3>
                <p className="text-slate-600 dark:text-slate-200 leading-relaxed max-w-2xl mb-4">
                  Just like a restaurant owner decides the menu before hiring chefs, someone has to figure out what the software should do.
                </p>
                <div className="bg-slate-50 dark:bg-white/10 p-4 rounded-xl border dark:border-white/5">
                  <div className="flex flex-col sm:flex-row gap-4 text-sm">
                    <div><span className="font-bold text-blue-700 dark:text-blue-400">Who:</span> Product Managers (PMs)</div>
                    <div><span className="font-bold text-blue-700 dark:text-blue-400">Example:</span> A PM at Uber figures out riders need to see drivers on a map.</div>
                  </div>
                </div>
              </div>

              <div className="relative pl-12 border-l-2 border-slate-100 dark:border-white/5 pb-10">
                <div className="absolute left-[-13px] top-1 w-6 h-6 rounded-full bg-blue-700 dark:bg-blue-400 border-4 border-white dark:border-[#121212]"></div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 uppercase tracking-wide text-sm opacity-60">Stage 2: Drawing the blueprints</h3>
                <p className="text-slate-600 dark:text-slate-200 leading-relaxed max-w-2xl mb-4">
                  Before construction starts, architects draw detailed plans. In software, someone designs how all the pieces fit together.
                </p>
                <div className="bg-slate-50 dark:bg-white/10 p-4 rounded-xl border dark:border-white/5">
                  <div className="flex flex-col sm:flex-row gap-4 text-sm">
                    <div><span className="font-bold text-blue-700 dark:text-blue-400">Who:</span> System Architects</div>
                    <div><span className="font-bold text-blue-700 dark:text-blue-400">Example:</span> An architect at Netflix decides how video streams reach your phone.</div>
                  </div>
                </div>
              </div>

              <div className="relative pl-12 border-l-2 border-slate-100 dark:border-white/5 pb-10">
                <div className="absolute left-[-13px] top-1 w-6 h-6 rounded-full bg-blue-700 dark:bg-blue-400 border-4 border-white dark:border-[#121212]"></div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 uppercase tracking-wide text-sm opacity-60">Stage 3: Writing the code</h3>
                <p className="text-slate-600 dark:text-slate-200 leading-relaxed max-w-2xl mb-4">
                  This is where the actual building happens. Engineers write lines of code that make the software work.
                </p>
                <div className="bg-slate-50 dark:bg-white/10 p-4 rounded-xl border dark:border-white/5">
                  <div className="flex flex-col sm:flex-row gap-4 text-sm">
                    <div><span className="font-bold text-blue-700 dark:text-blue-400">Who:</span> Software Engineers</div>
                    <div><span className="font-bold text-blue-700 dark:text-blue-400">Example:</span> An engineer at Instagram makes Stories disappear after 24 hours.</div>
                  </div>
                </div>
              </div>

              <div className="relative pl-12 border-l-2 border-slate-100 dark:border-white/5 pb-10">
                <div className="absolute left-[-13px] top-1 w-6 h-6 rounded-full bg-blue-700 dark:bg-blue-400 border-4 border-white dark:border-[#121212]"></div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 uppercase tracking-wide text-sm opacity-60">Stage 4: Checking for mistakes</h3>
                <p className="text-slate-600 dark:text-slate-200 leading-relaxed max-w-2xl mb-4">
                  Before a restaurant opens, inspectors check everything. In software, testers make sure nothing is broken.
                </p>
                <div className="bg-slate-50 dark:bg-white/10 p-4 rounded-xl border dark:border-white/5">
                  <div className="flex flex-col sm:flex-row gap-4 text-sm">
                    <div><span className="font-bold text-blue-700 dark:text-blue-400">Who:</span> QA Engineers</div>
                    <div><span className="font-bold text-blue-700 dark:text-blue-400">Example:</span> A QA engineer tests what happens if you add 999 items to a cart.</div>
                  </div>
                </div>
              </div>

              <div className="relative pl-12 pb-2">
                <div className="absolute left-[-13px] top-1 w-6 h-6 rounded-full bg-blue-700 dark:bg-blue-400 border-4 border-white dark:border-[#121212]"></div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2 uppercase tracking-wide text-sm opacity-60">Stage 5: Putting it live</h3>
                <p className="text-slate-600 dark:text-slate-200 leading-relaxed max-w-2xl mb-4">
                  Once the restaurant is ready, it opens. In software, the code is pushed to servers so real users can access it.
                </p>
                <div className="bg-slate-50 dark:bg-white/10 p-4 rounded-xl border dark:border-white/5">
                  <div className="flex flex-col sm:flex-row gap-4 text-sm">
                    <div><span className="font-bold text-blue-700 dark:text-blue-400">Who:</span> DevOps Engineers</div>
                    <div><span className="font-bold text-blue-700 dark:text-blue-400">Example:</span> A DevOps engineer at Spotify makes sure music keeps playing during updates.</div>
                  </div>
                </div>
              </div>
            </div>

            <ProcessDiagram 
              title="Visual Mental Model (SDLC)"
              description="This is called the SDLC — Software Development Life Cycle. Remember this pipeline; it defines the ecosystem."
              steps={[
                { id: "idea", label: "IDEA", subtext: "PM" },
                { id: "plan", label: "BLUEPRINT", subtext: "Architect" },
                { id: "build", label: "BUILD", subtext: "Engineer" },
                { id: "test", label: "TEST", subtext: "QA" },
                { id: "live", label: "LIVE", subtext: "DevOps" }
              ]} 
            />
          </CollapsibleSection>

          <CollapsibleSection title="The 2-Week Sprint">
            <div className="space-y-6 text-slate-700 dark:text-slate-200">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-4">The Old Way (Waterfall)</h3>
                  <p className="bg-red-50 dark:bg-red-900/10 p-4 border-l-4 border-red-500 rounded-r-xl">
                    Teams tried to build everything at once, like constructing an entire skyscraper before showing it to anyone. This took months or years.
                  </p>
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white mb-4">The New Way (Agile)</h3>
                  <p className="bg-green-50 dark:bg-green-900/10 p-4 border-l-4 border-green-500 rounded-r-xl">
                    Teams build small pieces every 2 weeks. Like a food truck trying a new menu item, getting feedback, and improving.
                  </p>
                </div>
              </div>

              <div className="bg-slate-50 dark:bg-white/10 p-8 rounded-2xl border dark:border-white/5">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">What happens in a 2-week sprint?</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-3">
                    <div className="uppercase text-xs font-black text-slate-400">Week 1</div>
                    <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed">
                      <li><strong>Monday Planning:</strong> Pick what to build</li>
                      <li><strong>Daily Standup:</strong> 15-min "yesterday, today, blockers" update</li>
                      <li><strong>Build & Review:</strong> Writing code and peer reviews</li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <div className="uppercase text-xs font-black text-slate-400">Week 2</div>
                    <ul className="list-disc pl-5 space-y-2 text-sm leading-relaxed">
                      <li><strong>QA Testing:</strong> Early week tests of new builds</li>
                      <li><strong>Bug Fixing:</strong> Mid-week fixes of QA find</li>
                      <li><strong>Friday Demo:</strong> Showing working features</li>
                      <li><strong>Retrospective:</strong> "What went well? How do we improve?"</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Meet the Team">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-white/10 p-6 rounded-2xl border dark:border-white/10 shadow-sm">
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/40 rounded-lg flex items-center justify-center mb-4 text-indigo-600 dark:text-indigo-400 font-bold">PM</div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">Product Manager</h3>
                <p className="text-base text-slate-600 dark:text-slate-200 mb-4">Decide WHAT to build and WHY</p>
                <div className="space-y-4">
                  <div>
                    <div className="text-xs uppercase font-bold text-slate-400 mb-1">Resume words</div>
                    <div className="text-base text-slate-600 dark:text-slate-200">Roadmap, User Stories, Jira, Prioritization</div>
                  </div>
                  <div className="pt-3 border-t dark:border-white/5">
                    <div className="text-xs uppercase font-bold text-red-400 mb-1">Do NOT confuse with</div>
                    <div className="text-base text-red-500/80 italic">Project Manager (Tracks deadines/budgets)</div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-white/10 p-6 rounded-2xl border dark:border-white/10 shadow-sm">
                <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/40 rounded-lg flex items-center justify-center mb-4 text-purple-600 dark:text-purple-400 font-bold">ARCH</div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">System Architect</h3>
                <p className="text-base text-slate-600 dark:text-slate-200 mb-4">Design the BLUEPRINT for the app</p>
                <div className="space-y-4">
                  <div>
                    <div className="text-xs uppercase font-bold text-slate-400 mb-1">Resume words</div>
                    <div className="text-base text-slate-600 dark:text-slate-200">System Design, Microservices, Scalability, AWS</div>
                  </div>
                  <div className="pt-3 border-t dark:border-white/5">
                    <div className="text-xs uppercase font-bold text-red-400 mb-1">Do NOT confuse with</div>
                    <div className="text-base text-red-500/80 italic">Software Engineer (Architects draw, Engineers build)</div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-white/10 p-6 rounded-2xl border dark:border-white/10 shadow-sm">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400 font-bold">ENG</div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">Software Engineer</h3>
                <p className="text-base text-slate-600 dark:text-slate-200 mb-4">Write the actual CODE</p>
                <div className="space-y-4">
                  <div>
                    <div className="text-xs uppercase font-bold text-slate-400 mb-1">Resume words</div>
                    <div className="text-base text-slate-600 dark:text-slate-200">Python, Java, React, SQL, Git, API</div>
                  </div>
                  <div className="pt-3 border-t dark:border-white/5">
                    <div className="text-xs uppercase font-bold text-red-400 mb-1">Do NOT confuse with</div>
                    <div className="text-base text-red-500/80 italic">"Coder" or "Code monkey" (Disrespectful terms)</div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-white/10 p-6 rounded-2xl border dark:border-white/10 shadow-sm">
                <div className="w-10 h-10 bg-green-100 dark:bg-green-900/40 rounded-lg flex items-center justify-center mb-4 text-green-600 dark:text-green-400 font-bold">QA</div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">QA Engineer</h3>
                <p className="text-base text-slate-600 dark:text-slate-200 mb-4">Find bugs and check quality</p>
                <div className="space-y-4">
                  <div>
                    <div className="text-xs uppercase font-bold text-slate-400 mb-1">Resume words</div>
                    <div className="text-base text-slate-600 dark:text-slate-200">Selenium, Cypress, Test Automation, Bug Tracking</div>
                  </div>
                  <div className="pt-3 border-t dark:border-white/5">
                    <div className="text-xs uppercase font-bold text-red-400 mb-1">Do NOT confuse with</div>
                    <div className="text-base text-red-500/80 italic">"Tester" (QA Engineers design the strategy)</div>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-white/10 p-6 rounded-2xl border dark:border-white/10 shadow-sm sm:col-span-2 lg:col-span-1">
                <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/40 rounded-lg flex items-center justify-center mb-4 text-orange-600 dark:text-orange-400 font-bold">OPS</div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-1">DevOps Engineer</h3>
                <p className="text-base text-slate-600 dark:text-slate-200 mb-4">Keep software running and deploy</p>
                <div className="space-y-4">
                  <div>
                    <div className="text-xs uppercase font-bold text-slate-400 mb-1">Resume words</div>
                    <div className="text-base text-slate-600 dark:text-slate-200">Docker, Kubernetes, CI/CD, Terraform, Cloud</div>
                  </div>
                  <div className="pt-3 border-t dark:border-white/5">
                    <div className="text-xs uppercase font-bold text-red-400 mb-1">Do NOT confuse with</div>
                    <div className="text-base text-red-500/80 italic">IT Support (DevOps handles the app infra)</div>
                  </div>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="The Recruiter Lens">
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h3 className="font-bold text-blue-700 dark:text-blue-400">Deciphering Profiles</h3>
                  <div className="space-y-3">
                    <div className="p-3 bg-slate-50 dark:bg-white/10 rounded-lg border dark:border-white/5">
                      <div className="text-xs font-bold text-slate-400 uppercase mb-1">Resume signal</div>
                      <p className="text-base text-slate-700 dark:text-slate-200">"Built REST APIs using Python"</p>
                      <div className="text-xs text-green-500 font-bold mt-1 uppercase">Implies</div>
                      <p className="text-base italic text-slate-400">Software Engineer - Writes actual feature code</p>
                    </div>
                    <div className="p-3 bg-slate-50 dark:bg-white/10 rounded-lg border dark:border-white/5">
                      <div className="text-xs font-bold text-slate-400 uppercase mb-1">Resume signal</div>
                      <p className="text-base text-slate-700 dark:text-slate-200">"Managed Kubernetes clusters"</p>
                      <div className="text-xs text-green-500 font-bold mt-1 uppercase">Implies</div>
                      <p className="text-base italic text-slate-400">DevOps Engineer - Handles deployment & infra</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="font-bold text-blue-700 dark:text-blue-400">Intake Meeting Questions</h3>
                  <ol className="space-y-3 list-decimal pl-5">
                    <li className="text-base">
                      <span className="font-bold">"What will they build?"</span>
                      <p className="text-base text-slate-600 dark:text-slate-300">New feature? Fix bugs? Maintenance?</p>
                    </li>
                    <li className="text-base">
                      <span className="font-bold">"What stage are they in?"</span>
                      <p className="text-base text-slate-600 dark:text-slate-300">Building new things or keeping things running?</p>
                    </li>
                    <li className="text-base">
                      <span className="font-bold">"Role origin?"</span>
                      <p className="text-base text-slate-600 dark:text-slate-300">Replacement (ask what was missing) or growth?</p>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Mistakes That Make You Look Like a Beginner">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 bg-red-50 dark:bg-red-900/10 border-l-4 border-red-400 rounded-r-xl">
                <h4 className="font-bold text-red-700 dark:text-red-400 text-sm mb-2">Confusing Java & JS</h4>
                <p className="text-base text-red-600 dark:text-red-300/80">Completely different. Java = Enterprise/Backend. JavaScript = Web/Frontend. Never treat them as the same.</p>
              </div>
              <div className="p-5 bg-red-50 dark:bg-red-900/10 border-l-4 border-red-400 rounded-r-xl">
                <h4 className="font-bold text-red-700 dark:text-red-400 text-sm mb-2">Diminishing Titles</h4>
                <p className="text-base text-red-600 dark:text-red-300/80">"Software Engineer" is safer than "Coder". Many find "Coder" diminishing.</p>
              </div>
              <div className="p-5 bg-red-50 dark:bg-red-900/10 border-l-4 border-red-400 rounded-r-xl">
                <h4 className="font-bold text-red-700 dark:text-red-400 text-sm mb-2">Mismatched Seniorities</h4>
                <p className="text-base text-red-600 dark:text-red-300/80">Don't expect junior engineers to design blueprints (Architect work).</p>
              </div>
              <div className="p-5 bg-red-50 dark:bg-red-900/10 border-l-4 border-red-400 rounded-r-xl">
                <h4 className="font-bold text-red-700 dark:text-red-400 text-sm mb-2">QA Coding Inflation</h4>
                <p className="text-base text-red-600 dark:text-red-300/80">Understand if they are "Manual QA" or "Automation QA" before assuming coding skills.</p>
              </div>
              <div className="p-5 bg-red-50 dark:bg-red-900/10 border-l-4 border-red-400 rounded-r-xl md:col-span-2">
                <h4 className="font-bold text-red-700 dark:text-red-400 text-sm mb-2">DevOps vs IT Support</h4>
                <p className="text-base text-red-600 dark:text-red-300/80">Don't hire "DevOps" for printer fixing. DevOps is about automation and cloud infrastructure.</p>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Quick Reference Card">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-200 uppercase text-xs font-bold">
                  <tr>
                    <th className="px-4 py-4">Term</th>
                    <th className="px-4 py-4">Simple Definition</th>
                    <th className="px-4 py-4">Who Uses It</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                  <tr className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-700 dark:text-blue-400">SDLC</td>
                    <td className="px-4 py-3">5-step build process</td>
                    <td className="px-4 py-3">Everyone</td>
                  </tr>
                  <tr className="bg-slate-50/30 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-700 dark:text-blue-400">Sprint</td>
                    <td className="px-4 py-3">2-week work cycle</td>
                    <td className="px-4 py-3">Agile teams</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-700 dark:text-blue-400">Standup</td>
                    <td className="px-4 py-3">Daily 15-minute team meeting</td>
                    <td className="px-4 py-3">Agile teams</td>
                  </tr>
                  <tr className="bg-slate-50/30 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-700 dark:text-blue-400">User Story</td>
                    <td className="px-4 py-3">Feature described from user view</td>
                    <td className="px-4 py-3">PMs, Engineers</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-700 dark:text-blue-400">Microservices</td>
                    <td className="px-4 py-3">Breaking app into small pieces</td>
                    <td className="px-4 py-3">Architects</td>
                  </tr>
                  <tr className="bg-slate-50/30 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-700 dark:text-blue-400">CI/CD</td>
                    <td className="px-4 py-3">Automatic testing and deployment</td>
                    <td className="px-4 py-3">DevOps Engineers</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-700 dark:text-blue-400">Technical Debt</td>
                    <td className="px-4 py-3">Shortcuts needing fixes later</td>
                    <td className="px-4 py-3">Engineers</td>
                  </tr>
                  <tr className="bg-slate-50/30 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-700 dark:text-blue-400">Code Review</td>
                    <td className="px-4 py-3">Engineers checking each other's work</td>
                    <td className="px-4 py-3">Engineers</td>
                  </tr>
                  <tr className="hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-700 dark:text-blue-400">API</td>
                    <td className="px-4 py-3">How systems talk to each other</td>
                    <td className="px-4 py-3">Engineers</td>
                  </tr>
                  <tr className="bg-slate-50/30 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 font-bold text-blue-700 dark:text-blue-400">Bug</td>
                    <td className="px-4 py-3">A mistake in the code</td>
                    <td className="px-4 py-3">QA / Engineers</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <footer className="pt-12 mt-12 border-t dark:border-white/10 flex flex-col items-center no-print">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white mb-2">Ready for the Module 1 Quiz?</h3>
              <p className="text-slate-600 dark:text-slate-200">Validate your understanding of how software gets built.</p>
            </div>
            <button 
              onClick={handleStartQuiz}
              className="w-full md:w-auto bg-blue-700 dark:bg-blue-400 text-white dark:text-black px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl"
            >
              Start Module 1 Quiz
              {savedScore !== undefined && (
                <span className="text-base bg-black/10 dark:bg-black/5 px-2 py-0.5 rounded-full ml-2">Last: {savedScore}/5</span>
              )}
            </button>
          </footer>
        </div>
      ) : moduleId === 2 ? (
        <div id="module-2-content" className="space-y-12 pb-20">
          <section className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/10 p-8 rounded-3xl border-l-4 border-blue-600 shadow-sm relative overflow-hidden">
            <p className="text-xl md:text-2xl text-blue-900 dark:text-blue-50 font-semibold md:leading-relaxed italic tracking-tight">
              "Imagine running a hospital with ten thousand patients. You need to know who they are, what treatment they got, what medicine they need, and how much to bill insurance. Now imagine doing all of that with paper files in a basement. That is what companies faced before ERP software. CRM is the address book that remembers every conversation with every customer — so salespeople never forget a follow-up."
            </p>
          </section>

          <CollapsibleSection title="ERP: The Company's Digital Brain">
            <div className="space-y-6 text-slate-700 dark:text-slate-200">
              <p>ERP stands for <strong>Enterprise Resource Planning</strong>. Think of it as the central nervous system of a large company.</p>
              <div className="bg-slate-50 dark:bg-white/10 p-6 rounded-xl border dark:border-white/5">
                <h3 className="font-bold text-slate-900 dark:text-white mb-3 text-sm uppercase tracking-wider opacity-60">Analogy: A Restaurant Chain</h3>
                <p className="text-base italic mb-4 text-slate-600 dark:text-slate-200">Imagine you own 500 McDonald's locations. You need to know how many burgers each location sold today, when to reorder beef, how much to pay employees, and whether Location 47 is profitable or losing money.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t dark:border-white/5">
                  <div className="bg-red-50/50 dark:bg-red-900/10 p-4 rounded-lg">
                    <div className="text-xs font-bold text-red-500 uppercase mb-1">Without ERP</div>
                    <p className="text-base italic text-red-800 dark:text-red-300">Someone calls each location, writes numbers in a spreadsheet, and prays the math is right.</p>
                  </div>
                  <div className="bg-green-50/50 dark:bg-green-900/10 p-4 rounded-lg">
                    <div className="text-xs font-bold text-green-500 uppercase mb-1">With ERP</div>
                    <p className="text-base italic text-green-800 dark:text-green-300">One system tracks sales, inventory, payroll, and finance across all 500 locations in real time.</p>
                  </div>
                </div>
              </div>
              <p className="text-base border-l-4 border-blue-700 dark:border-blue-400 pl-4 py-2 bg-slate-50 dark:bg-white/10 italic">
                <strong>WHO USES IT:</strong> Large companies with complex operations — manufacturers, retailers, hospitals, universities.<br />
                <strong>WHAT YOU WILL SEE ON RESUMES:</strong> SAP, Oracle, Workday, Microsoft Dynamics, NetSuite.
              </p>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="CRM: The Company's Relationship Memory">
            <div className="space-y-6 text-slate-700 dark:text-slate-200">
              <p>CRM stands for <strong>Customer Relationship Management</strong>. Think of it as a super-powered address book that never forgets.</p>
              <div className="bg-slate-50 dark:bg-white/10 p-6 rounded-xl border dark:border-white/5">
                <h3 className="font-bold text-slate-900 dark:text-white mb-3 text-sm uppercase tracking-wider opacity-60">Analogy: A Real Estate Agent</h3>
                <p className="text-base italic mb-4 text-slate-600 dark:text-slate-200">A great agent remembers you want a 3-bedroom house near good schools, your budget is ₹1,50,00,000, and you hated the kitchen on Maple Street.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t dark:border-white/5">
                  <div className="bg-red-50/50 dark:bg-red-900/10 p-4 rounded-lg">
                    <div className="text-xs font-bold text-red-500 uppercase mb-1">Without CRM</div>
                    <p className="text-base italic text-red-800 dark:text-red-300">The agent scribbles notes on napkins and loses them.</p>
                  </div>
                  <div className="bg-green-50/50 dark:bg-green-900/10 p-4 rounded-lg">
                    <div className="text-xs font-bold text-green-500 uppercase mb-1">With CRM</div>
                    <p className="text-base italic text-green-800 dark:text-green-300">Every conversation, preference, and follow-up is logged. When you call back three months later, they pick up exactly where you left off.</p>
                  </div>
                </div>
              </div>
              <p className="text-base border-l-4 border-blue-700 dark:border-blue-400 pl-4 py-2 bg-slate-50 dark:bg-white/10 italic">
                <strong>WHO USES IT:</strong> Sales teams, customer service teams, marketing teams — any company that talks to customers.<br />
                <strong>WHAT YOU WILL SEE ON RESUMES:</strong> Salesforce, HubSpot, Microsoft Dynamics CRM, Zoho, Pipedrive.
              </p>
            </div>
          </CollapsibleSection>

          <section className="bg-blue-50 dark:bg-blue-900/10 p-6 rounded-2xl border-l-4 border-blue-500">
            <h3 className="font-bold text-blue-900 dark:text-blue-200 text-lg mb-2">The Difference in One Sentence</h3>
            <p className="text-slate-800 dark:text-slate-200 leading-relaxed italic">
              <strong>ERP</strong> runs the INSIDE of the company (operations, money, people).<br />
              <strong>CRM</strong> manages the OUTSIDE of the company (customers, sales, conversations).
            </p>
          </section>

          <CollapsibleSection title="The Big Players: SAP, Oracle, and Workday">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "SAP",
                  desc: "The oldest and biggest ERP system, used by Fortune 500 companies worldwide.",
                  words: "SAP S/4HANA, SAP FICO, SAP MM, SAP SD, SAP ABAP, SAP Basis, SAP SuccessFactors",
                  note: "Do NOT confuse: SAP with 'sap' from a tree — it is always capitalized and refers to the German software company."
                },
                {
                  title: "ORACLE CLOUD",
                  desc: "Oracle's cloud-based ERP system, strong in finance and database management.",
                  words: "Oracle Cloud ERP, Oracle Fusion, Oracle Financials, Oracle E-Business Suite (older version)",
                  note: "Do NOT confuse: Oracle the ERP with Oracle the database — they are related but different products."
                },
                {
                  title: "MICROSOFT DYNAMICS",
                  desc: "Microsoft's ERP + CRM combined, popular with mid-sized companies already using Office 365.",
                  words: "Dynamics 365, Dynamics Finance, Dynamics Supply Chain, Power Platform",
                  note: "Do NOT confuse: Dynamics ERP with Dynamics CRM — they are separate modules."
                },
                {
                  title: "WORKDAY",
                  desc: "A newer, cloud-only ERP focused on HR and finance.",
                  words: "Workday HCM, Workday Financials, Workday Reporting, Workday Integration",
                  note: "Do NOT confuse: Workday with 'workday' — it is a specific product name."
                }
              ].map((card, idx) => (
                <div key={idx} className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="font-black text-2xl text-blue-700 dark:text-blue-400 mb-3">{card.title}</h3>
                  <p className="text-base text-slate-600 dark:text-slate-200 mb-6 flex-grow">{card.desc}</p>
                  <div className="space-y-4">
                    <div className="bg-slate-50 dark:bg-black/20 p-3 rounded-lg">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Resume Words</div>
                      <div className="text-base font-medium text-blue-700 dark:text-slate-200">{card.words}</div>
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 italic opacity-80 border-t dark:border-white/5 pt-2">{card.note}</div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-8 bg-slate-50 dark:bg-white/10 p-8 rounded-2xl border dark:border-white/10">
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 underline decoration-[#1a237e] dark:decoration-[#bb86fc] underline-offset-8">Deep Dive: The Two Sides of SAP</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
                    <span className="w-8 h-8 rounded-full bg-blue-700 dark:bg-blue-400 text-white dark:text-black flex items-center justify-center font-bold">1</span>
                    <h4 className="font-bold uppercase tracking-wide">FUNCTIONAL MODULES</h4>
                  </div>
                  <p className="text-base text-slate-600 dark:text-slate-200 font-medium">The business parts (like departments in a company).</p>
                  <ul className="space-y-3">
                    <li className="flex flex-col">
                      <span className="text-base font-bold text-slate-900 dark:text-white">FICO</span>
                      <span className="text-base text-slate-600 dark:text-slate-300">Finance and Controlling (accounting, budgets, reporting)</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-base font-bold text-slate-900 dark:text-white">MM</span>
                      <span className="text-base text-slate-600 dark:text-slate-300">Materials Management (buying stuff, inventory, suppliers)</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-base font-bold text-slate-900 dark:text-white">SD</span>
                      <span className="text-base text-slate-600 dark:text-slate-300">Sales and Distribution (selling stuff, orders, shipping)</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-base font-bold text-slate-900 dark:text-white">HCM/SuccessFactors</span>
                      <span className="text-base text-slate-600 dark:text-slate-300">Human Resources (hiring, payroll, employee records)</span>
                    </li>
                  </ul>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400">
                    <span className="w-8 h-8 rounded-full bg-blue-700 dark:bg-blue-400 text-white dark:text-black flex items-center justify-center font-bold">2</span>
                    <h4 className="font-bold uppercase tracking-wide">TECHNICAL TRACKS</h4>
                  </div>
                  <p className="text-base text-slate-600 dark:text-slate-200 font-medium">The coding and infrastructure parts.</p>
                  <ul className="space-y-3">
                    <li className="flex flex-col">
                      <span className="text-base font-bold text-slate-900 dark:text-white">ABAP</span>
                      <span className="text-base text-slate-600 dark:text-slate-300">The programming language SAP speaks (Native Tongue)</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="text-base font-bold text-slate-900 dark:text-white">Basis</span>
                      <span className="text-base text-slate-600 dark:text-slate-300">The infrastructure that keeps SAP running (servers, security)</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="The Big Players: Salesforce and HubSpot">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  title: "SALESFORCE",
                  desc: "The biggest CRM in the world, used by companies from startups to Fortune 100.",
                  words: "Salesforce Admin, Salesforce Developer, Apex, Lightning, LWC, Visualforce, Flow",
                  note: "Do NOT confuse: Salesforce with 'sales force' — it is a product name."
                },
                {
                  title: "HUBSPOT",
                  desc: "A simpler, cheaper CRM popular with small and mid-sized businesses.",
                  words: "HubSpot CRM, HubSpot Marketing Hub, HubSpot Sales Hub, Inbound Marketing",
                  note: "Do NOT confuse: HubSpot with a 'hub' — it is a specific product."
                }
              ].map((card, idx) => (
                <div key={idx} className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 flex flex-col h-full shadow-sm hover:shadow-md transition-shadow">
                  <h3 className="font-black text-2xl text-blue-700 dark:text-blue-400 mb-3">{card.title}</h3>
                  <p className="text-base text-slate-600 dark:text-slate-200 mb-6 flex-grow">{card.desc}</p>
                  <div className="space-y-4">
                    <div className="bg-slate-50 dark:bg-black/20 p-3 rounded-lg">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Resume Words</div>
                      <div className="text-base font-medium text-blue-700 dark:text-slate-200">{card.words}</div>
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 italic opacity-80 border-t dark:border-white/5 pt-2">{card.note}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
               <div className="p-6 bg-amber-50 dark:bg-amber-900/10 rounded-2xl border-l-4 border-amber-500">
                  <h3 className="font-bold text-amber-900 dark:text-amber-200 text-lg mb-2 underline underline-offset-4">Salesforce's Two Sides</h3>
                  <div className="space-y-4 pt-2">
                    <div>
                      <div className="text-base font-bold text-amber-800 dark:text-amber-300 uppercase mb-1">Admin Side (Config)</div>
                      <p className="text-base text-slate-700 dark:text-slate-200 italic">Configuring the system without code. Think 'Phone Settings'.</p>
                      <p className="text-xs font-bold mt-1">Keywords: Admin, Flow, Reports, Dashboards</p>
                    </div>
                    <div>
                      <div className="text-base font-bold text-amber-800 dark:text-amber-300 uppercase mb-1">Developer Side (Coding)</div>
                      <p className="text-base text-slate-700 dark:text-slate-200 italic">Writing code to build custom features. Think 'App Development'.</p>
                      <p className="text-xs font-bold mt-1">Keywords: Apex, LWC, Visualforce</p>
                    </div>
                  </div>
               </div>
               <div className="p-6 bg-slate-50 dark:bg-white/10 rounded-2xl border-l-4 border-slate-400">
                   <h3 className="font-bold text-slate-900 dark:text-white text-lg mb-2 underline underline-offset-4">ServiceNow</h3>
                   <p className="text-base text-slate-700 dark:text-slate-200 mb-4 italic">Manages IT service requests and workflows. Not for external customers.</p>
                   <div className="space-y-2">
                     <div className="grid grid-cols-2 gap-2">
                        <span className="text-xs p-1 bg-white dark:bg-black/20 text-center rounded">ITSM</span>
                        <span className="text-xs p-1 bg-white dark:bg-black/20 text-center rounded">ITIL</span>
                        <span className="text-xs p-1 bg-white dark:bg-black/20 text-center rounded">Workflows</span>
                        <span className="text-xs p-1 bg-white dark:bg-black/20 text-center rounded">Portal</span>
                     </div>
                     <p className="text-xs text-slate-600 dark:text-slate-300 mt-4 border-t dark:border-white/5 pt-2 italic">Note: It's for INTERNAL teams to track things like broken laptops or server outages.</p>
                   </div>
               </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Skill Granularity for the Indian Market">
            <p className="mb-8 text-slate-700 dark:text-slate-200 italic">"What you'll actually see on portfolios across Bangalore, Pune, and Gurgaon."</p>

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-6 bg-blue-700 dark:bg-blue-400"></span> SAP — Common Technical Skills
            </h3>
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl mb-10 shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-blue-700 text-white uppercase text-xs font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Skill</th>
                    <th className="px-6 py-4">What It Means</th>
                    <th className="px-6 py-4">Why It Matters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                  {[
                    { s: "S/4HANA", m: "SAP's newest version (replaced older ECC)", r: "If resume says 'ECC' only, candidate may need retraining." },
                    { s: "Fiori", m: "SAP's modern user interface (phone-like apps)", r: "'Fiori developer' = frontend SAP specialist, NOT backend ABAP." },
                    { s: "BTP", m: "Business Technology Platform — SAP's cloud tools", r: "Modern cloud-focused role, usually higher-paid." },
                    { s: "ABAP on HANA", m: "ABAP code optimized for HANA database", r: "Senior skill — check explicitly for modern S/4HANA implementations." },
                    { s: "OData", m: "Protocol for connecting SAP to other systems", r: "Integration skill — shows they connect SAP to non-SAP apps." },
                    { s: "IDoc/ALE", m: "Old but still-used data transfer methods", r: "Legacy integration skill common in Indian manufacturing clients." }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-slate-50/50 dark:bg-white/[0.02]"}>
                      <td className="px-6 py-4 font-bold text-blue-700 dark:text-blue-400 whitespace-nowrap">{row.s}</td>
                      <td className="px-6 py-4 text-slate-700 dark:text-slate-200">{row.m}</td>
                      <td className="px-6 py-4 text-sm italic text-slate-600 dark:text-slate-300">{row.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <span className="w-2 h-6 bg-blue-700 dark:bg-blue-400"></span> Salesforce — Common Skills
            </h3>
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl mb-10 shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-blue-700 text-white uppercase text-xs font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Skill</th>
                    <th className="px-6 py-4">What It Means</th>
                    <th className="px-6 py-4">Why It Matters</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                  {[
                    { s: "Apex", m: "Backend coding language (like Java)", r: "Developer skill — NOT admin." },
                    { s: "LWC", m: "Lightning Web Components — modern frontend", r: "Current skill — older 'Visualforce' is legacy." },
                    { s: "Flow", m: "Point-and-click automation tool", r: "Admin skill — shows they automate without code." },
                    { s: "SOQL", m: "Salesforce query language (like SQL)", r: "Developer or advanced admin — used to pull data." },
                    { s: "Integration", m: "Connecting Salesforce to external systems", r: "Senior skill — usually senior developer or architect." },
                    { s: "Data Loader", m: "Tool for bulk importing/exporting data", r: "Admin skill — common but basic." }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-slate-50/50 dark:bg-white/[0.02]"}>
                      <td className="px-6 py-4 font-bold text-blue-700 dark:text-blue-400 whitespace-nowrap">{row.s}</td>
                      <td className="px-6 py-4 text-slate-700 dark:text-slate-200">{row.m}</td>
                      <td className="px-6 py-4 text-sm italic text-slate-600 dark:text-slate-300">{row.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="bg-white dark:bg-white/10 p-6 rounded-2xl border dark:border-white/10 shadow-sm">
                <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase text-sm tracking-widest flex justify-between items-center">
                  Workday Skills
                  <span className="text-xs font-normal text-slate-400 capitalize italic">Spotting the Technical Track</span>
                </h4>
                <ul className="space-y-4">
                  {[
                    { s: "HCM Core", d: "Core HR setup. Everyone has this." },
                    { s: "Compensation", d: "Deep HR specialty. Harder to find." },
                    { s: "EIB / Studio", d: "The 'Integration' skills. Technical track." },
                    { s: "Security", d: "Critical admin skill — managing data access." }
                  ].map((item, i) => (
                    <li key={i} className="flex gap-4 items-start group">
                      <span className="font-bold text-blue-700 dark:text-blue-400 text-sm pt-0.5 min-w-[90px]">{item.s}</span>
                      <span className="text-base text-slate-600 dark:text-slate-300 leading-relaxed group-hover:text-slate-700 dark:text-slate-300 dark:group-hover:text-slate-300 transition-colors italic">"{item.d}"</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white dark:bg-white/10 p-6 rounded-2xl border dark:border-white/10 shadow-sm">
                <h4 className="font-bold text-slate-900 dark:text-white mb-6 uppercase text-sm tracking-widest flex justify-between items-center">
                  ServiceNow Skills
                  <span className="text-xs font-normal text-slate-400 capitalize italic">Spotting the Developer</span>
                </h4>
                <ul className="space-y-4">
                  {[
                    { s: "ITSM", d: "Primary IT management module. Baseline." },
                    { s: "CSM / HRSD", d: "Specialized modules. Extra value." },
                    { s: "Flow Designer", d: "The modern admin tool." },
                    { s: "Scripting", d: "Business Rules, Client Scripts. Dev track." }
                  ].map((item, i) => (
                    <li key={i} className="flex gap-4 items-start group">
                      <span className="font-bold text-blue-700 dark:text-blue-400 text-sm pt-0.5 min-w-[90px]">{item.s}</span>
                      <span className="text-base text-slate-600 dark:text-slate-300 leading-relaxed group-hover:text-slate-700 dark:text-slate-300 dark:group-hover:text-slate-300 transition-colors italic">"{item.d}"</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="The Recruiter Lens: How This Changes Your Work">
            <div className="space-y-6">
              {[
                {
                  input: "SAP FICO Consultant, implemented S/4HANA migration, certified in BTP",
                  eval: "SENIOR FUNCTIONAL SAP CONSULTANT",
                  desc: "Knows finance (FICO), helped upgrade to the modern version (S/4HANA), AND know cloud tools (BTP). PREMIUM PROFILE.",
                  tag: "SAP Consultant",
                  salary: "Premium"
                },
                {
                  input: "Salesforce Developer, Apex, LWC, Platform Developer I certified",
                  eval: "MID-LEVEL SALESFORCE DEVELOPER",
                  desc: "Writes code (Apex, LWC) and has the official developer certification. DO NOT send them to an admin role.",
                  tag: "SF Developer",
                  salary: "Technical"
                },
                {
                  input: "Salesforce Admin, certified, built Flows and Reports, managed 200 users",
                  eval: "SALESFORCE ADMIN",
                  desc: "Configures without code. Has entry-level cert. Likely cannot write custom triggers or complex LWC.",
                  tag: "SF Admin",
                  salary: "Administrative"
                },
                {
                  input: "Workday HCM, Compensation, Advanced Reporting, EIB integrations",
                  eval: "TECHNICAL WORKDAY CONSULTANT",
                  desc: "Functional (HCM, Comp) + Technical (Integrations). RARE and very high-value in the current market.",
                  tag: "Workday Technical",
                  salary: "Niche/High"
                }
              ].map((ex, i) => (
                <div key={i} className="bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10 overflow-hidden shadow-sm flex flex-col md:flex-row transition-transform hover:scale-[1.01]">
                   <div className="md:w-1/3 bg-slate-50 dark:bg-white/[0.03] p-6 border-b md:border-b-0 md:border-r border-slate-100 dark:border-white/5">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">The Resume Line</div>
                      <p className="text-base italic font-bold text-blue-700 dark:text-white leading-relaxed">"{ex.input}"</p>
                   </div>
                   <div className="p-6 flex-1 flex flex-col justify-center">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-green-600 dark:text-green-400 uppercase tracking-widest">{ex.eval}</span>
                        <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-black/20 text-slate-600 dark:text-slate-300 rounded font-medium">{ex.tag}</span>
                      </div>
                      <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic">"{ex.desc}"</p>
                   </div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-blue-700/5 dark:bg-blue-400/5 p-8 rounded-2xl border dark:border-blue-700/10">
              <h3 className="text-2xl font-bold text-blue-700 dark:text-blue-400 mb-6 flex items-center gap-2">
                 <AlertCircle className="w-6 h-6 shrink-0" />
                 Intake Meeting: Questions to Ask
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "ERP or CRM role? (HMs often mix them up)",
                  "Config (Admin) or Code (Developer)?",
                  "Which specific module? (FICO? Apex? ITSM?)",
                  "Migration (ECC to S4) or Support (Maintaining)?",
                  "Is certification mandatory? (Clients often insist)",
                  "Any travel required? (Common in SAP projects)"
                ].map((q, i) => (
                  <div key={i} className="bg-white dark:bg-black/20 p-4 rounded-xl border dark:border-white/5 flex gap-3 shadow-sm">
                    <span className="w-6 h-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400 shrink-0 text-sm font-bold">Q</span>
                    <span className="text-base font-medium text-slate-800 dark:text-slate-200">{q}</span>
                  </div>
                ))}
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Red Flags & Watchouts">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "SF Dev to SF Admin", d: "Sending a coder (Apex) to click buttons (Admin). Mismatch in pay and job satisfaction." },
                { t: "SAP Generalist", d: "Treating all SAP as equal. FICO (Finance) != MM (Materials). Modules are specialized careers." },
                { t: "ECC vs S/4HANA", d: "If client is on S/4 (new) but candidate only knows ECC (old), retraining is needed." },
                { t: "Cert Level Confusion", d: "'Admin' is basic. 'PD II' is senior. 'Architect' is elite. 'SF Certified' isn't enough info." },
                { t: "ERP/CRM Swap", d: "Inventory/Profit = ERP. Sales/Leads = CRM. Verify the core business problem." },
                { t: "Internal Support Only", d: "ServiceNow is for internal IT issues, NOT for public customer service call centers." }
              ].map((rf, i) => (
                <div key={i} className="p-5 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-xl flex flex-col h-full shadow-sm">
                  <div className="text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <XCircle className="w-3 h-3" /> Red Flag {i + 1}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2 leading-tight">{rf.t}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic mt-auto border-t dark:border-white/5 pt-3">"{rf.d}"</p>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Quick Reference Card">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-200 uppercase text-xs font-bold">
                  <tr>
                    <th className="px-6 py-4">Term</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">What It Means</th>
                    <th className="px-6 py-4">Role it Maps To</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                  {[
                    { t: "ERP", c: "Software", d: "System that runs internal company operations", r: "SAP/Workday Consultant" },
                    { t: "CRM", c: "Software", d: "System that manages customer relationships/sales", r: "Salesforce Admin/Dev" },
                    { t: "SAP", c: "ERP Platform", d: "The oldest and biggest ERP system", r: "Functional/Technical Consultant" },
                    { t: "FICO", c: "SAP Module", d: "Finance and accounting within SAP", r: "SAP FICO Consultant" },
                    { t: "ABAP", c: "Language", d: "The programming language used for custom SAP code", r: "SAP ABAP Developer" },
                    { t: "Apex", c: "Language", d: "Salesforce's backend coding language", r: "Salesforce Developer" },
                    { t: "ITSM", c: "Process", d: "How companies manage internal IT services", r: "ServiceNow Developer" },
                    { t: "Compensation", c: "Workday Module", d: "Advanced pay structures and bonuses in Workday", r: "Workday Consultant" },
                    { t: "EIB", c: "Workday Tool", d: "Tool for data import/export (Integrations)", r: "Integration Consultant" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-slate-50/30 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-all"}>
                      <td className="px-6 py-4 font-bold text-blue-700 dark:text-blue-400">{row.t}</td>
                      <td className="px-6 py-4 text-xs font-bold opacity-60 uppercase">{row.c}</td>
                      <td className="px-6 py-4 text-sm italic">{row.d}</td>
                      <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{row.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <footer className="pt-12 mt-12 border-t dark:border-white/10 flex flex-col items-center no-print">
            <div className="text-center mb-8 text-slate-600 dark:text-slate-200">
              <h3 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white mb-2">Ready for the Module 2 Quiz?</h3>
              <p>Validate your understanding of the enterprise software ecosystem.</p>
            </div>
            <button 
              onClick={handleStartQuiz}
              className="w-full md:w-auto bg-blue-700 dark:bg-blue-400 text-white dark:text-black px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-[#1a237e]/20 dark:shadow-none"
            >
              Start Module 2 Quiz
              {savedScore !== undefined && (
                <span className="text-base bg-black/10 dark:bg-black/5 px-2 py-0.5 rounded-full ml-2">Last: {savedScore}/5</span>
              )}
            </button>
          </footer>
        </div>
      ) : moduleId === 3 ? (
        <div id="module-3-content" className="space-y-12 pb-20">
          <section className="bg-indigo-50 dark:bg-indigo-900/10 p-8 rounded-2xl border-l-4 border-indigo-500">
            <p className="text-xl md:text-2xl text-blue-900 dark:text-blue-50 font-semibold md:leading-relaxed italic tracking-tight">
              "Imagine a restaurant. The frontend is what customers see — the menu, the decor, the plates. The backend is the kitchen, the pantry, the recipes. The database is the inventory ledger. The mobile app is the drive-thru window. If you hire a pastry chef for the grill station, the restaurant fails. Software teams work the same way — everyone has a specialty, and mixing them up costs companies time and money."
            </p>
          </section>

          <CollapsibleSection title="The Modern Tech Stack">
            <ProcessDiagram 
              title="The Modern Tech Stack"
              description="A quick visual model of how the different layers interact in software engineering."
              steps={[
                { id: "front", label: "FRONTEND", subtext: "UI / UX", color: 'sky' },
                { id: "api", label: "API GATEWAY", subtext: "Router", color: 'emerald' },
                { id: "back", label: "BACKEND", subtext: "Core Logic", color: 'indigo' },
                { id: "db", label: "DATABASE", subtext: "Storage", color: 'purple' }
              ]}
            />
          </CollapsibleSection>
          
          <CollapsibleSection title="Comparative Analysis: Engineering Roles">
            <ProcessDiagram 
              variant="comparative"
              title="Frontend vs Backend vs Full-Stack"
              description="Comparative breakdown of responsibilities, tools, and skills across full-stack spectrum."
              steps={[
                { 
                  id: "front", 
                  label: "Front-end Developer", 
                  subtext: "Client-side",
                  color: "emerald",
                  details: [
                    "Responsible for the client-side architecture and visual style.",
                    "Tools: React, Vue.js, Angular, HTML/CSS proficiency.",
                    "Purpose: Enhance software functionality and visual experience.",
                    "Skills: Creative, innovative, empathetic, UI/UX expert."
                  ]
                },
                { 
                  id: "back", 
                  label: "Back-end Developer", 
                  subtext: "Server-side",
                  color: "amber",
                  details: [
                    "Responsible for the Server-side architecture.",
                    "Tools: Node.js, Python, Java, Ruby, PHP.",
                    "Purpose: Manages databases, performs read/write operations, logic.",
                    "Skills: Analytical, logical, rapid, critical thinkers."
                  ]
                },
                { 
                  id: "full", 
                  label: "Full Stack Developer", 
                  subtext: "End-to-end",
                  color: "blue",
                  details: [
                    "Can build either side of a website.",
                    "Tools: Any frontend framework + minimum one backend language.",
                    "Purpose: Solely manage the entire web project life cycle.",
                    "Skills: Analytical, composed, rapid structural thinkers."
                  ]
                }
              ]}
            />
          </CollapsibleSection>

          <CollapsibleSection title="How Software Teams Are Organized">
            <div className="space-y-8">
              {[
                {
                  layer: "LAYER 1: WHAT USERS SEE AND CLICK",
                  role: "Frontend Engineering",
                  analogy: "Like the dining room of a restaurant — the menu, the lighting, the plates.",
                  details: ["Frontend engineers make buttons work, pages load, colors look right", "They care about: speed, mobile-friendliness, accessibility"]
                },
                {
                  layer: "LAYER 2: THE KITCHEN AND RECIPES",
                  role: "Backend Engineering",
                  analogy: "Like the kitchen where food is actually cooked — customers never see it, but nothing works without it.",
                  details: ["Backend engineers handle data, logic, security, connections to other systems", "They care about: performance, scalability, data integrity"]
                },
                {
                  layer: "LAYER 3: THE INVENTORY LEDGER",
                  role: "Database Engineering",
                  analogy: "Like the notebook tracking what ingredients you have, what you used, what you need to order.",
                  details: ["Database engineers design how data is stored, retrieved, and protected", "They care about: speed of queries, backup systems, data security"]
                },
                {
                  layer: "LAYER 4: THE DRIVE-THRU",
                  role: "Mobile Engineering",
                  analogy: "Like letting customers order from their car or phone instead of walking in.",
                  details: ["Mobile engineers build apps for iPhones and Android phones", "They care about: battery usage, offline functionality, app store rules"]
                },
                {
                  layer: "LAYER 5: THE COORDINATORS",
                  role: "Full-Stack / DevOps",
                  analogy: "Some work across layers; some keep the whole building running smoothly.",
                  details: ["Full-stack engineers work on both frontend and backend", "DevOps engineers deploy and monitor everything"]
                }
              ].map((item, i) => (
                <div key={i} className="flex gap-4 md:gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-slate-900 dark:bg-blue-400 text-white dark:text-black flex items-center justify-center font-bold text-sm">
                      {i + 1}
                    </div>
                    {i < 4 && <div className="w-0.5 h-full bg-slate-100 dark:bg-white/10 mt-2"></div>}
                  </div>
                  <div className="pb-8">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{item.layer}</div>
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{item.role}</h3>
                    <p className="text-base text-slate-600 dark:text-slate-300 italic mb-3">"{item.analogy}"</p>
                    <ul className="space-y-2">
                       {item.details.map((d, j) => (
                         <li key={j} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-200">
                           <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" /> {d}
                         </li>
                       ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Frontend Technologies: What Users See">
            <div className="bg-blue-50 dark:bg-blue-900/10 p-6 rounded-2xl border-l-4 border-blue-500 mb-8">
               <h3 className="font-bold text-blue-900 dark:text-blue-200 text-lg mb-2 underline underline-offset-4">Analogy: Interior Design vs. Construction</h3>
               <p className="text-base text-slate-700 dark:text-slate-200 italic">
                 An interior designer picks colors and furniture (HTML/CSS). An engineer makes the lights turn on when you flip the switch (JavaScript). A modern frontend developer does both.
               </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
               {[
                 {
                   t: "HTML & CSS",
                   d: "The skeleton and skin of every website.",
                   words: "HTML5, CSS3, Responsive Design, Tailwind, Bootstrap, SASS",
                   note: "HTML is markup, not a programming language. But every frontend dev knows it."
                 },
                 {
                   t: "JAVASCRIPT",
                   d: "Makes websites interactive — buttons, forms, and menus.",
                   words: "JS, ES6+, DOM Manipulation, Event Handling",
                   note: "Do NOT confuse: JavaScript with Java — completely different languages."
                 },
                 {
                   t: "TYPESCRIPT",
                   d: "JavaScript with 'seatbelts' — catches bugs early.",
                   words: "TypeScript, TS, Type Safety, Interfaces, Generics",
                   note: "TypeScript IS JavaScript, just safer and more structured."
                 }
               ].map((card, i) => (
                 <div key={i} className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 flex flex-col shadow-sm">
                   <h4 className="font-bold text-indigo-600 dark:text-indigo-400 mb-2">{card.t}</h4>
                   <p className="text-base text-slate-600 dark:text-slate-200 mb-4 flex-grow">{card.d}</p>
                   <div className="bg-slate-50 dark:bg-black/20 p-3 rounded-lg mb-3">
                     <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Resume Words</div>
                     <p className="text-xs font-medium text-slate-900 dark:text-slate-200">{card.words}</p>
                   </div>
                   <p className="text-xs text-slate-600 dark:text-slate-300 italic leading-tight">Note: {card.note}</p>
                 </div>
               ))}
            </div>

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">The Frameworks (The Pre-Built Furniture)</h3>
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl mb-12 shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-blue-700 text-white uppercase text-xs font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Framework</th>
                    <th className="px-6 py-4">What It Is</th>
                    <th className="px-6 py-4">Who Uses It</th>
                    <th className="px-6 py-4">Resume Clues</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm">
                  {[
                    { f: "React", d: "Facebook's UI library", u: "Startups to Fortune 500", c: "React.js, Redux, Next.js, React Native" },
                    { f: "Angular", d: "Google's full enterprise framework", u: "Banks, large enterprises", c: "Angular 2+, RxJS, NgRx, TypeScript" },
                    { f: "Vue", d: "Lightweight, developer-favorite", u: "Small teams, China market", c: "Vue.js, Nuxt.js, Pinia" },
                    { f: "Svelte", d: "Modern, super-fast compiler", u: "Cutting-edge startups", c: "SvelteKit" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-slate-50/50 dark:bg-white/[0.02]"}>
                      <td className="px-6 py-4 font-bold text-blue-700 dark:text-blue-400">{row.f}</td>
                      <td className="px-6 py-4 text-slate-700 dark:text-slate-200">{row.d}</td>
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-300 italic">{row.u}</td>
                      <td className="px-6 py-4 font-mono text-slate-400">{row.c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Skill Granularity Profile (Frontend)</h3>
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl mb-12 shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-900 text-white uppercase text-xs font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Skill Layer</th>
                    <th className="px-6 py-4">Level Indicator</th>
                    <th className="px-6 py-4">Salary Signal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm">
                  {[
                    { s: "HTML/CSS only", l: "Junior/Entry", p: "Low" },
                    { s: "JavaScript + React", l: "Mid-level", p: "Medium" },
                    { s: "React + TS + Next.js", l: "Senior", p: "High" },
                    { s: "Angular + RxJS + NgRx", l: "Senior/Lead", p: "High" },
                    { s: "Optimization, CI/CD, Testing", l: "Architect/Principal", p: "Highest" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-slate-50/50 dark:bg-white/[0.02]"}>
                      <td className="px-6 py-4 font-bold text-indigo-600 dark:text-indigo-400">{row.s}</td>
                      <td className="px-6 py-4 text-slate-700 dark:text-slate-200">{row.l}</td>
                      <td className="px-6 py-4 font-bold text-green-600 dark:text-green-400">{row.p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Backend Technologies: The Kitchen">
            <div className="bg-amber-50 dark:bg-amber-900/10 p-6 rounded-2xl border-l-4 border-amber-500 mb-8 text-sm italic text-slate-700 dark:text-slate-200">
              If frontend is the dining room, backend is the kitchen. It takes orders, cooks food, checks inventory, and makes sure nothing poisons the customer.
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
               {[
                 {
                   t: "JAVA",
                   d: "The standard for enterprise — banks, insurance, large corps.",
                   words: "Spring Boot, Maven, Hibernate, Microservices",
                   note: "Backend Java != Frontend JavaScript."
                 },
                 {
                   t: "PYTHON",
                   d: "Versatile language for web, data science, and AI.",
                   words: "Django, Flask, FastAPI, Pandas, NumPy",
                   note: "Check if they build websites (Django) or AI (Pandas)."
                 },
                 {
                   t: "NODE.JS",
                   d: "JavaScript on the server — lets one language handle both sides.",
                   words: "Node, Express, NestJS, GraphQL",
                   note: "It is backend, even though the language looks like frontend."
                 },
                 {
                   t: "C# / .NET",
                   d: "Microsoft's ecosystem popular in enterprise and gaming.",
                   words: ".NET Core, .NET 6/7/8, Azure, Entity Framework",
                   note: ".NET Framework (old) vs .NET Core (new) is a huge gap."
                 },
                 {
                   t: "GO (GOLANG)",
                   d: "Google's language built for extreme speed and scale.",
                   words: "Goroutines, gRPC, Microservices, Cloud Native",
                   note: "High-performance specialist language. Commands top pay."
                 },
                 {
                   t: "RUBY ON RAILS",
                   d: "Startup-favorite for building web apps incredibly fast.",
                   words: "Ruby, RSpec, ActiveRecord, PostgreSQL",
                   note: "Classic startup tech. Rares today but still used by leaders like Shopify."
                 }
               ].map((card, i) => (
                 <div key={i} className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 flex flex-col shadow-sm">
                   <h4 className="font-bold text-amber-600 dark:text-amber-400 mb-2 text-sm">{card.t}</h4>
                   <p className="text-base text-slate-600 dark:text-slate-200 mb-4 flex-grow">{card.d}</p>
                   <div className="bg-slate-50 dark:bg-black/20 p-3 rounded-lg mb-3">
                     <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Resume Words</div>
                     <p className="text-xs font-medium text-slate-900 dark:text-slate-200">{card.words}</p>
                   </div>
                   <p className="text-xs text-slate-600 dark:text-slate-300 italic leading-tight">Note: {card.note}</p>
                 </div>
               ))}
            </div>

            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Backend Granularity for Indian Market</h3>
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl mb-12 shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-blue-700 text-white uppercase text-xs font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Stack Combination</th>
                    <th className="px-6 py-4">What It Means</th>
                    <th className="px-6 py-4">Salary Signal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm text-slate-700 dark:text-slate-200">
                  {[
                    { s: "Java + Spring Boot (Baseline)", m: "Core backend services", p: "Medium" },
                    { s: "Java + Microservices + Kafka", l: "Large-scale distributed systems", p: "High" },
                    { s: "Python + FastAPI + Async", l: "Modern, high-speed Python backend", p: "High" },
                    { s: "Go + Kubernetes + gRPC", l: "Specialized high-performance infrastructure", p: "Highest" },
                    { s: "Node.js + NestJS + GraphQL", l: "Modern, enterprise-grade JS", p: "Medium-High" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-slate-50/50 dark:bg-white/[0.02]"}>
                      <td className="px-6 py-4 font-bold text-amber-600 dark:text-amber-400">{row.s}</td>
                      <td className="px-6 py-4">{row.m || row.l}</td>
                      <td className="px-6 py-4 font-bold text-green-600 dark:text-green-400">{row.p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Mobile Technologies: The Drive-Thru">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
               {[
                 { t: "iOS (APPLE)", d: "Swift, Objective-C", n: "Native Apple apps only." },
                 { t: "ANDROID (GOOGLE)", d: "Kotlin, Java", n: "Native Google Play apps only." },
                 { t: "CROSS-PLATFORM", d: "Flutter, React Native", n: "Write once, run on both phone types." }
               ].map((item, i) => (
                 <div key={i} className="p-6 bg-slate-50 dark:bg-white/10 rounded-2xl border dark:border-white/10 text-center">
                   <h4 className="font-black text-slate-900 dark:text-white mb-2">{item.t}</h4>
                   <p className="text-base font-mono text-indigo-500 mb-2">{item.d}</p>
                   <p className="text-base text-slate-600 dark:text-slate-300 italic">"{item.n}"</p>
                 </div>
               ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Databases: Where Data Lives">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                   <span className="p-1 bg-green-500 text-white rounded">SQL</span> Relational (Structured)
                </h3>
                <p className="text-base text-slate-600 dark:text-slate-300 mb-4 italic">Organized filing cabinets. Everything has a specific place.</p>
                <div className="space-y-2">
                  {[
                    { n: "PostgreSQL", d: "The advanced open-source standard." },
                    { n: "MySQL", d: "The most popular for web apps." },
                    { n: "SQL Server", d: "Microsoft's enterprise choice." },
                    { n: "Oracle DB", d: "The elite, expensive enterprise tool." }
                  ].map((db, i) => (
                    <div key={i} className="p-3 bg-white dark:bg-white/10 border dark:border-white/10 rounded-lg flex justify-between items-center">
                      <span className="font-bold text-sm">{db.n}</span>
                      <span className="text-xs text-slate-400">{db.d}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                   <span className="p-1 bg-purple-500 text-white rounded">NoSQL</span> Non-Relational (Flexible)
                </h3>
                <p className="text-base text-slate-600 dark:text-slate-300 mb-4 italic">Flexible storage bins. Good for messy or massive data.</p>
                <div className="space-y-2">
                  {[
                    { n: "MongoDB", d: "The king of document storage." },
                    { n: "Redis", d: "Super-fast 'in-memory' cache." },
                    { n: "DynamoDB", d: "AWS-managed serverless database." },
                    { n: "Cassandra", d: "Built for massive global scale." }
                  ].map((db, i) => (
                    <div key={i} className="p-3 bg-white dark:bg-white/10 border dark:border-white/10 rounded-lg flex justify-between items-center">
                      <span className="font-bold text-sm">{db.n}</span>
                      <span className="text-xs text-slate-400">{db.d}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Common Technology 'Stacks'">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
               {[
                 { name: "MERN", f: "React", b: "Node", d: "MongoDB", u: "Modern Startups" },
                 { name: "Enterprise", f: "Angular", b: "Java/Spring", d: "Oracle/SQL Server", u: "Banks/Corporates" },
                 { name: "Microsoft", f: "Angular/C#", b: ".NET Core", d: "SQL Server", u: "Enterprise/Legacy" }
               ].map((stack, i) => (
                 <div key={i} className="p-5 bg-white dark:bg-white/10 rounded-xl border dark:border-white/10 shadow-sm border-t-4 border-t-indigo-500">
                    <div className="text-xl font-black mb-3">{stack.name}</div>
                    <div className="text-xs space-y-1 text-slate-600 dark:text-slate-300">
                       <div><span className="font-bold text-indigo-500">FRONTEND:</span> {stack.f}</div>
                       <div><span className="font-bold text-indigo-500">BACKEND:</span> {stack.b}</div>
                       <div><span className="font-bold text-indigo-500">DATABASE:</span> {stack.d}</div>
                    </div>
                    <div className="mt-4 text-xs bg-slate-100 dark:bg-black/20 p-2 rounded uppercase font-bold text-center">Common In: {stack.u}</div>
                 </div>
               ))}
            </div>
            <div className="mt-4 bg-red-50 dark:bg-red-900/10 p-4 rounded-xl border border-red-100 dark:border-red-900/20 text-sm italic text-red-700 dark:text-red-400">
               <AlertCircle className="w-4 h-4 inline-block mr-2" />
               <strong>RED FLAG:</strong> "Full-stack" without specific technologies is a warning sign. Always ask: "Which frontend, which backend, which database?"
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="The Recruiter Lens: Resume Translation">
            <div className="space-y-6">
              {[
                {
                  line: "React, Redux, TypeScript, Next.js, performance optimization, CI/CD",
                  eval: "SENIOR FRONTEND ENGINEER",
                  desc: "They know modern React (TS/Next) AND how to make it fast. Rare and high-value.",
                  salary: "Premium",
                  tag: "Frontend Arc"
                },
                {
                  line: "Java, Spring Boot, Microservices, Kafka, Kubernetes, AWS",
                  eval: "SENIOR BACKEND ENGINEER (SCALABLE SYSTEMS)",
                  desc: "Not just building APIs — building 'Distributed Systems'. Very high demand.",
                  salary: "Premium",
                  tag: "Backend Heavy"
                },
                {
                  line: ".NET Framework, Windows Forms, SQL Server 2008",
                  eval: "LEGACY DEVELOPER",
                  desc: "Old versions of everything. Needs specialized legacy roles or significant retraining.",
                  salary: "Competitive",
                  tag: "Legacy Admin"
                },
                {
                  line: "Flutter, Firebase, Published 3 apps on Play Store",
                  eval: "MOBILE DEVELOPER (STARTUP-READY)",
                  desc: "Cross-platform expert who actually ships products. Strong practical signal.",
                  salary: "Strong",
                  tag: "Mobile Product"
                }
              ].map((ex, i) => (
                <div key={i} className="bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10 overflow-hidden shadow-sm flex flex-col md:flex-row">
                   <div className="md:w-1/3 bg-slate-50 dark:bg-white/[0.03] p-6 border-b md:border-b-0 md:border-r border-slate-100 dark:border-white/5">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">The Resume Line</div>
                      <p className="text-base italic font-bold text-blue-700 dark:text-white">"{ex.line}"</p>
                   </div>
                   <div className="p-6 flex-1 flex flex-col justify-center">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">{ex.eval}</span>
                        <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-black/20 text-slate-600 dark:text-slate-300 rounded font-medium">{ex.tag}</span>
                      </div>
                      <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic mb-3">"{ex.desc}"</p>
                      <div className="text-xs font-bold text-green-600 dark:text-green-400 uppercase">Salary Potential: {ex.salary}</div>
                   </div>
                </div>
              ))}
            </div>

            <div className="mt-12 bg-indigo-50 dark:bg-indigo-900/10 p-8 rounded-2xl border dark:border-indigo-100/50">
               <h3 className="text-2xl font-bold text-indigo-900 dark:text-indigo-200 mb-6 flex items-center gap-2">
                 <AlertCircle className="w-6 h-6 shrink-0" />
                 Intake Meeting: Essential Clarifiers
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Which layer is the main focus — frontend, backend, or mobile?",
                  "Which specific stack? (React/Node? Angular/Java?)",
                  "Is this legacy code maintenance or new product development ('Greenfield')?",
                  "Does the role require 'Architectural' level systems design?",
                  "Is the candidate expected to write their own tests (TDD)?",
                  "Which cloud provider are you using? (AWS, Azure, GCP?)"
                ].map((q, i) => (
                  <div key={i} className="bg-white dark:bg-black/20 p-4 rounded-xl border dark:border-white/5 flex gap-3 shadow-sm">
                    <span className="w-6 h-6 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400 shrink-0 text-sm font-bold font-mono">Q</span>
                    <span className="text-base font-medium text-slate-800 dark:text-slate-200">{q}</span>
                  </div>
                ))}
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Red Flags & Strategic Watchouts">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Java vs JavaScript", d: "Java is Backend (Enterprise). JavaScript is Frontend (Web). They are NOT related. Never swap them." },
                { t: "Missing Framework Versions", d: "AngularJS is old and dying. Angular (v2-17) is modern and standard. Versions determine relevance." },
                { t: "The 5-Year Mismatch", d: "5 years of React + 6 months of Node != 'Senior Fullstack'. It's a Senior Frontend developer." },
                { t: "Legacy Stack Traps", d: "'.NET Framework' + 'WinForms' = Legacy maintenance. Often pays less and hard to fill." },
                { t: "Unspecified Fullstack", d: "Asking for 'Fullstack' with no specific languages. This usually means the hiring manager is confused." },
                { t: "SQL vs DBA", d: "Writing queries (Backend Dev) != Managing clusters (DBA). Database specialists are rare and niche." }
              ].map((rf, i) => (
                <div key={i} className="p-5 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-xl flex flex-col h-full shadow-sm">
                  <div className="text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <XCircle className="w-3 h-3" /> Red Flag {i + 1}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2 leading-tight">{rf.t}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic mt-auto border-t dark:border-white/5 pt-3">"{rf.d}"</p>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Quick Reference Card">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-200 uppercase text-xs font-bold">
                  <tr>
                    <th className="px-6 py-4">Term</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Definition (One Sentence)</th>
                    <th className="px-6 py-4">Role it Maps To</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10">
                  {[
                    { t: "HTML/CSS", c: "Frontend", d: "The structure and skin of web pages.", r: "Frontend Engineer" },
                    { t: "JavaScript", c: "Language", d: "Makes websites interactive and dynamic.", r: "Frontend/Fullstack" },
                    { t: "React", c: "UI Library", d: "Facebook's tool for building interactive buttons/views.", r: "Frontend dev" },
                    { t: "Java", c: "Backend", d: "The standard for large bank and enterprise systems.", r: "Backend Java Dev" },
                    { t: "Spring Boot", c: "Framework", d: "The 'Engine' used to build Java backends.", r: "Backend Java Dev" },
                    { t: "Python", c: "Language", d: "Versatile language for web, AI, and scripts.", r: "Backend/Data/AI" },
                    { t: "Django", c: "Framework", d: "Python's most popular web building tool.", r: "Python Developer" },
                    { t: "Swift", c: "Mobile", d: "Apple's language for iPhone apps.", r: "iOS Developer" },
                    { t: "Kotlin", c: "Mobile", d: "The modern standard for Android apps.", r: "Android Developer" },
                    { t: "PostgreSQL", c: "Database", d: "Robust RELATIONAL (SQL) data storage.", r: "Backend / DBA" },
                    { t: "MongoDB", c: "Database", d: "Flexible NON-RELATIONAL (NoSQL) data storage.", r: "Backend / Data" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-slate-50/30 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-all text-sm"}>
                      <td className="px-6 py-4 font-bold text-indigo-600 dark:text-blue-400">{row.t}</td>
                      <td className="px-6 py-4 text-xs font-bold opacity-60 uppercase">{row.c}</td>
                      <td className="px-6 py-4 italic">{row.d}</td>
                      <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{row.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <footer className="pt-12 mt-12 border-t dark:border-white/10 flex flex-col items-center no-print">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white mb-2">Ready for the Module 3 Quiz?</h3>
              <p className="text-slate-600 dark:text-slate-200">Validate your understanding of core software engineering.</p>
            </div>
            <button 
              onClick={handleStartQuiz}
              className="w-full md:w-auto bg-blue-700 dark:bg-blue-400 text-white dark:text-black px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-indigo-500/20 dark:shadow-none"
            >
              Start Module 3 Quiz
              {savedScore !== undefined && (
                <span className="text-base bg-black/10 dark:bg-black/5 px-2 py-0.5 rounded-full ml-2">Last: {savedScore}/5</span>
              )}
            </button>
          </footer>
        </div>
      ) : moduleId === 4 ? (
        <div id="module-4-content" className="space-y-12 pb-20">
          <section className="bg-sky-50 dark:bg-sky-900/10 p-8 rounded-2xl border-l-4 border-sky-500">
            <p className="text-xl md:text-2xl text-blue-900 dark:text-blue-50 font-semibold md:leading-relaxed italic tracking-tight">
              "Imagine you run a restaurant chain with 500 locations. You could buy land, build kitchens, install plumbing, and hire maintenance crews at every location. Or you could rent fully-equipped kitchens that someone else maintains, scale up during lunch rush, and scale down at night. Cloud computing is renting kitchens. DevOps is the team that makes sure food gets from kitchen to customer without spoiling. SRE is the fire inspector who makes sure the kitchen never burns down."
            </p>
          </section>
  
          <CollapsibleSection title="Cloud: Renting Instead of Buying">
            <div className="bg-blue-50 dark:bg-blue-900/10 p-6 rounded-2xl border-l-4 border-blue-500 mb-8 text-sm italic text-slate-700 dark:text-slate-200">
              Before cloud computing, companies bought their own servers — expensive computers in temperature-controlled rooms. Cloud computing lets them rent computing power like renting a kitchen by the hour.
            </div>
  
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">The Three Big Cloud Landlords</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { 
                  p: "AWS", 
                  f: "ALMOST EVERYTHING", 
                  d: "The biggest cloud platform, used by startups and giants alike.",
                  words: "EC2, S3, Lambda, EKS, CloudFormation"
                },
                { 
                  p: "AZURE", 
                  f: "MICROSOFT SHOPS", 
                  d: "Microsoft's cloud, strong in enterprise and .NET environments.",
                  words: "Azure DevOps, AKS, ARM Templates, Functions"
                },
                { 
                  p: "GCP", 
                  f: "DATA & AI", 
                  d: "Google's cloud, specialized in high-performance data and machine learning.",
                  words: "BigQuery, GKE, Cloud Functions, GCE"
                }
              ].map((card, idx) => (
                <div key={idx} className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 flex flex-col shadow-sm">
                  <div className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-1">{card.f}</div>
                  <h4 className="font-black text-2xl text-slate-900 dark:text-white mb-3">{card.p}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 mb-6 flex-grow leading-relaxed">{card.d}</p>
                  <div className="bg-slate-50 dark:bg-black/20 p-3 rounded-lg">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Resume Words</div>
                    <p className="text-base font-mono text-blue-700 dark:text-blue-400">{card.words}</p>
                  </div>
                </div>
              ))}
            </div>
  
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Cloud Skill Granularity</h3>
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl mb-12 shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-blue-700 text-white uppercase text-xs font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Skill Layer</th>
                    <th className="px-6 py-4">Level Indicator</th>
                    <th className="px-6 py-4">Salary Signal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm">
                  {[
                    { s: "Basic AWS (EC2/S3)", l: "Junior-Cloud", p: "Medium" },
                    { s: "AWS + Serverless (Lambda)", l: "Mid-Cloud", p: "Medium-High" },
                    { s: "Kubernetes + Terraform + CI/CD", l: "Senior-DevOps", p: "High" },
                    { s: "Multi-cloud (AWS + Azure)", l: "Architect Level", p: "Highest" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-slate-50/50 dark:bg-white/[0.02]"}>
                      <td className="px-6 py-4 font-bold text-indigo-600 dark:text-indigo-400">{row.s}</td>
                      <td className="px-6 py-4 text-slate-700 dark:text-slate-200">{row.l}</td>
                      <td className="px-6 py-4 font-bold text-green-600 dark:text-green-400">{row.p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>
  
          <CollapsibleSection title="Containers & Kubernetes">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white dark:bg-white/10 p-6 rounded-2xl border dark:border-white/10 shadow-sm border-t-4 border-indigo-500">
                <h3 className="font-bold text-blue-700 dark:text-blue-400 text-lg mb-2">Docker: The Container</h3>
                <p className="text-base text-slate-600 dark:text-slate-300 italic mb-4">"Shipping software in standard boxes."</p>
                <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed mb-4">Packages an application with everything it needs so it runs identically on any computer.</p>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Resume Words</div>
                <p className="text-base font-mono text-slate-600 dark:text-slate-200 mt-1">Docker, Dockerfile, Containerization, Docker Compose</p>
              </div>
              <div className="bg-white dark:bg-white/10 p-6 rounded-2xl border dark:border-white/10 shadow-sm border-t-4 border-indigo-500">
                <h3 className="font-bold text-blue-700 dark:text-blue-400 text-lg mb-2">Kubernetes (K8s): The Orchestrator</h3>
                <p className="text-base text-slate-600 dark:text-slate-300 italic mb-4">"The port crane system managing thousands of boxes."</p>
                <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed mb-4">Automatically moves, scales, and heals containers if they break.</p>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">Resume Words</div>
                <p className="text-base font-mono text-slate-600 dark:text-slate-200 mt-1">K8s, Helm, GKE, EKS, AKS, Clusters, Pods</p>
              </div>
            </div>
          </CollapsibleSection>
  
          <CollapsibleSection title="Infrastructure as Code (IaC)">
            <div className="bg-indigo-50 dark:bg-indigo-900/10 p-6 rounded-2xl border-l-4 border-indigo-500 mb-8 text-sm italic text-slate-700 dark:text-slate-200">
               Instead of clicking buttons in a cloud console, engineers write code (blueprints) that creates the servers for them. This makes infrastructure repeatable and error-free.
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { t: "Terraform", d: "The most popular 'Blueprint' tool. Works with all clouds.", k: "HCL, State files, Multi-cloud" },
                { t: "Ansible", d: "Installation tool — installs software ON the servers once they exist.", k: "Playbooks, YAML, Config Mgmt" },
                { t: "CloudFormation", d: "AWS only blueprinting tool.", k: "AWS Native, JSON/YAML" },
                { t: "Pulumi", d: "Modern tool that uses programming languages (Python/JS).", k: "Programmable Infra" }
              ].map((tool, i) => (
                <div key={i} className="p-4 bg-white dark:bg-white/10 border dark:border-white/10 rounded-xl flex flex-col h-full shadow-sm">
                  <h4 className="font-bold text-indigo-600 dark:text-indigo-400 mb-1">{tool.t}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 mb-4 flex-grow italic">"{tool.d}"</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-auto">Keywords: {tool.k}</p>
                </div>
              ))}
            </div>
          </CollapsibleSection>
  
          <CollapsibleSection title="The Automation Assembly Line: CI/CD">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl mb-12 shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-900 text-white uppercase text-xs font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Deployment Tool</th>
                    <th className="px-6 py-4">Vibe</th>
                    <th className="px-6 py-4">Resume Clues</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm">
                  {[
                    { t: "Jenkins", v: "The Old Reliable (Enterprise favorite)", c: "Jenkinsfile, Groovy pipelines, Plugins" },
                    { t: "GitHub Actions", v: "The Modern Classic (Startup favorite)", c: "Workflows, YAML, CI/CD" },
                    { t: "GitLab CI", v: "The Integrated All-in-One", c: ".gitlab-ci.yml, Runners" },
                    { t: "Azure Pipelines", v: "The Microsoft Standard", c: "Azure DevOps, YAML Pipelines" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-slate-50/50 dark:bg-white/[0.02]"}>
                      <td className="px-6 py-4 font-bold text-indigo-600 dark:text-indigo-400">{row.t}</td>
                      <td className="px-6 py-4 text-slate-700 dark:text-slate-200 italic">{row.v}</td>
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-300 font-mono">{row.c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
  
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Observability: The Hospital Monitor</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Datadog", d: "The expensive, premium dashboard for everything.", k: "APM, SLOs, Metrics" },
                { t: "Splunk", d: "Enterprise giant for logs and security analysis.", k: "SIEM, Log Analysis" },
                { t: "Prometheus + Grafana", d: "Open-source favorites for Kubernetes.", k: "Metrics, Dashboards" },
                { t: "ELK Stack", d: "Open-source logging (Elasticsearch/Kibana).", k: "Log Aggregation" }
              ].map((item, idx) => (
                <div key={idx} className="bg-white dark:bg-white/10 p-5 rounded-xl border dark:border-white/10 flex flex-col shadow-sm">
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2">{item.t}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 mb-4 flex-grow leading-relaxed">{item.d}</p>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-auto">Keywords: {item.k}</p>
                </div>
              ))}
            </div>
          </CollapsibleSection>
  
          <CollapsibleSection title="The CI/CD Pipeline (How Code Ships)">
            <ProcessDiagram 
              title="Continuous Integration & Deployment"
              description="The automated assembly line that takes code from a developer's laptop and puts it safely onto live servers."
              steps={[
                { id: "code", label: "CODE", subtext: "Write & Commit" },
                { id: "build", label: "BUILD", subtext: "Compile & Package" },
                { id: "test", label: "TEST", subtext: "Automated QA" },
                { id: "deploy", label: "DEPLOY", subtext: "To Production" },
                { id: "monitor", label: "MONITOR", subtext: "Watch for errors" }
              ]}
            />
          </CollapsibleSection>

          <CollapsibleSection title="DevOps vs SRE vs Platform Engineer">
            <ProcessDiagram 
              variant="comparative"
              title="Cloud Roles Comparison"
              description="How organizations divide responsibilities in modern cloud infrastructure."
              steps={[
                { 
                  id: "devops", 
                  label: "DevOps Engineer", 
                  subtext: "Speed & Pipelines",
                  color: "emerald",
                  details: [
                    "Builds the automation assembly line.",
                    "Focuses on developer speed and velocity.",
                    "Connects dev laptops to live servers via CI/CD.",
                    "Key tools: Jenkins, GitHub Actions, Docker."
                  ]
                },
                { 
                  id: "sre", 
                  label: "SRE (Site Reliability)", 
                  subtext: "Uptime & Emergency",
                  color: "rose",
                  details: [
                    "The fire department.",
                    "Makes sure systems never go down.",
                    "Sets up monitoring, alerts, and incident playbooks.",
                    "Key tools: Datadog, Prometheus, PagerDuty."
                  ]
                },
                { 
                  id: "platform", 
                  label: "Platform Engineer", 
                  subtext: "Internal Tools",
                  color: "purple",
                  details: [
                    "Builds tools for other engineers.",
                    "Focuses on self-service infrastructure.",
                    "Often treats internal developers as their customers.",
                    "Key tools: Kubernetes, Terraform, Backstage."
                  ]
                }
              ]}
            />
          </CollapsibleSection>
  
          <CollapsibleSection title="The Recruiter Lens: Scaling Your Value">
            <div className="space-y-6">
              {[
                { 
                  line: "AWS Solutions Architect Professional, Terraform, K8s, GitHub Actions", 
                  eval: "SENIOR PLATFORM ARCHITECT", 
                  desc: "Highest AWS cert + Modern Infrastructure + Modern CI/CD. Rare and high salary.",
                  tag: "High Value"
                },
                { 
                  line: "Jenkins, Docker, basic shell scripting, some AWS Console", 
                  eval: "MID-LEVEL DEVOPS (TRADITIONAL)", 
                  desc: "Knows build pipelines but likely lacks Infrastructure as Code (Terraform) or Scaling (K8s).",
                  tag: "Baseline"
                },
                { 
                  line: "SRE at Google, SLOs, Error Budgets, Incident Mgmt, Prometheus", 
                  eval: "PRACTITIONER SRE", 
                  desc: "True reliability engineering mindset. Not just an ops person; understands uptime as a science.",
                  tag: "Highly Niche"
                },
                { 
                  line: "Azure, Azure DevOps, ARM templates, Windows focus", 
                  eval: "AZURE DEVOPS SPECIALIST", 
                  desc: "Expert in the Microsoft ecosystem. Do NOT send them to an AWS role — it's a completely different toolset.",
                  tag: "Specialist"
                }
              ].map((ex, i) => (
                <div key={i} className="bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10 overflow-hidden shadow-sm flex flex-col md:flex-row">
                   <div className="md:w-1/3 bg-slate-50 dark:bg-white/[0.03] p-6 border-b md:border-b-0 md:border-r border-slate-100 dark:border-white/5">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">The Resume Line</div>
                      <p className="text-base italic font-bold text-blue-700 dark:text-white leading-relaxed">"{ex.line}"</p>
                   </div>
                   <div className="p-6 flex-1 flex flex-col justify-center">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest">{ex.eval}</span>
                        <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-black/20 text-slate-600 dark:text-slate-300 rounded font-medium">{ex.tag}</span>
                      </div>
                      <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic">"{ex.desc}"</p>
                   </div>
                </div>
              ))}
            </div>
  
            <div className="mt-12 bg-sky-50 dark:bg-sky-900/10 p-8 rounded-2xl border dark:border-sky-100/50">
               <h3 className="text-2xl font-bold text-sky-900 dark:text-sky-200 mb-6 flex items-center gap-2">
                 <AlertCircle className="w-6 h-6 shrink-0" />
                 Intake Meeting: Cloud & DevOps Specifics
               </h3>
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  "Which cloud? (AWS, Azure, or GCP? Certifications required?)",
                  "Containerization? (Docker only or full Kubernetes orchestrations?)",
                  "On-call rotation? (Critical for SRE roles)",
                  "Automation level? (Do they use Terraform/Ansible or manual setups?)",
                  "Legacy vs Greenfield? (Moving to cloud or born in cloud?)",
                  "Security focus? (Does this role lean into DevSecOps?)"
                ].map((q, i) => (
                  <div key={i} className="bg-white dark:bg-black/20 p-4 rounded-xl border dark:border-white/5 flex gap-3 shadow-sm">
                    <span className="w-6 h-6 rounded-full bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center text-sky-600 shrink-0 text-sm font-bold">Q</span>
                    <span className="text-base font-medium text-slate-800 dark:text-slate-200">{q}</span>
                  </div>
                ))}
              </div>
            </div>
          </CollapsibleSection>
  
          <CollapsibleSection title="Mistakes & Red Flags">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "AWS to Azure Swap", d: "Sending an AWS guru to an Azure shop. Tools differ completely. They'll be junior on day 1." },
                { t: "DevOps vs SRE", d: "DevOps = Automation pipelines. SRE = Keeping things up. Mixing them up causes culture shock." },
                { t: "Cert Name Confusion", d: "'AWS Certified Cloud Practitioner' is a basic intro. 'AWS SAP' is the master level. Label matters." },
                { t: "Docker != K8s", d: "Packaging an app (Docker) is basic. Managing 10,000 across a global cloud (K8s) is advanced." },
                { t: "Manual ops as DevOps", d: "If they log into servers and click buttons to deploy, they aren't DevOps. They are SysAdmins." },
                { t: "On-Call Resistance", d: "SREs MUST be okay with 3 AM alarms. If a candidate 'doesn't do weekends,' they aren't for SRE." }
              ].map((rf, i) => (
                <div key={i} className="p-5 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-xl flex flex-col h-full shadow-sm">
                  <div className="text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <XCircle className="w-3 h-3" /> Red Flag {i + 1}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2 leading-tight">{rf.t}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic mt-auto border-t dark:border-white/5 pt-3">"{rf.d}"</p>
                </div>
              ))}
            </div>
          </CollapsibleSection>
  
          <CollapsibleSection title="Quick Reference Card">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-200 uppercase text-xs font-bold">
                  <tr>
                    <th className="px-6 py-4">Term</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">What It Means</th>
                    <th className="px-6 py-4">Role it Maps To</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm">
                  {[
                    { t: "AWS", c: "Cloud Platform", d: "Renting computers/storage from Amazon.", r: "Cloud / DevOps" },
                    { t: "Azure", c: "Cloud Platform", d: "Renting computers/storage from Microsoft.", r: "Cloud / Azure DevOps" },
                    { t: "Terraform", c: "IaC", d: "Blueprint tool used to create cloud infrastructure.", r: "DevOps Engineer" },
                    { t: "Ansible", c: "Config Mgmt", d: "Tool to install and manage software on servers.", r: "DevOps / SysAdmin" },
                    { t: "Docker", c: "Container", d: "Puts an app in a standard 'Box' to run anywhere.", r: "DevOps / Platform" },
                    { t: "Kubernetes", c: "Orchestrator", d: "Manages and scales thousands of Docker boxes.", r: "Senior DevOps / SRE" },
                    { t: "Jenkins", c: "CI/CD", d: "Assembly line tool to build and deploy code.", r: "DevOps Engineer" },
                    { t: "GitHub Actions", c: "CI/CD", d: "Modern, built-in assembly line for code on GitHub.", r: "DevOps / Modern Dev" },
                    { t: "SRE", c: "Role", d: "Focuses on system reliability and uptime.", r: "Site Reliability Eng" },
                    { t: "Observability", c: "Process", d: "Monitoring systems to prevent and fix outages.", r: "SRE / DevOps" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-slate-50/30 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-all"}>
                      <td className="px-6 py-4 font-bold text-sky-600 dark:text-sky-400">{row.t}</td>
                      <td className="px-6 py-4 text-xs uppercase font-bold opacity-50">{row.c}</td>
                      <td className="px-6 py-4 italic">{row.d}</td>
                      <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{row.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>
  
          <footer className="pt-12 mt-12 border-t dark:border-white/10 flex flex-col items-center no-print">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white mb-2">Ready for the Module 4 Quiz?</h3>
              <p className="text-slate-600 dark:text-slate-200">Validate your understanding of Cloud, DevOps, and SRE.</p>
            </div>
            <button 
              onClick={handleStartQuiz}
              className="w-full md:w-auto bg-blue-700 dark:bg-blue-400 text-white dark:text-black px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-sky-500/20 dark:shadow-none"
            >
              Start Module 4 Quiz
              {savedScore !== undefined && (
                <span className="text-base bg-black/10 dark:bg-black/5 px-2 py-0.5 rounded-full ml-2">Last: {savedScore}/5</span>
              )}
            </button>
          </footer>
        </div>
      ) : moduleId === 5 ? (
        <div id="module-5-content" className="space-y-12 pb-20">
          <section className="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border-l-4 border-emerald-500">
            <p className="text-xl md:text-2xl text-blue-900 dark:text-blue-50 font-semibold md:leading-relaxed italic tracking-tight">
              "Imagine a city with no water pipes, no electrical grid, and no roads. You could have the world's best architects and chefs, but nothing would function. Data Engineering is the plumbing, roads, and power lines that let companies use their information. AI and Analytics are the architects and chefs who turn that raw material into insights and predictions. If you hire a chef to lay pipes, you waste everyone's time."
            </p>
          </section>

          <CollapsibleSection title="The Data Pipeline">
            <ProcessDiagram 
              title="How Data Becomes Value"
              description="The plumbing system that data engineers build to feed analysts and scientists."
              steps={[
                { id: "source", label: "SOURCE", subtext: "App / DB Logs" },
                { id: "extract", label: "EXTRACT", subtext: "Pull the data" },
                { id: "transform", label: "TRANSFORM", subtext: "Clean & Format" },
                { id: "load", label: "LOAD", subtext: "Data Warehouse" },
                { id: "analytics", label: "INSIGHT", subtext: "AI / Dashboards" }
              ]}
            />
          </CollapsibleSection>

          <CollapsibleSection title="Three Roles That Sound Alike — But Aren't">
            <p className="text-base text-slate-600 dark:text-slate-300 italic mb-8">Analogy: Restaurant Supply Chain</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  role: "DATA ENGINEER", 
                  f: "THE PLUMBER", 
                  d: "Builds systems that collect, store, and move data. The truck driver and warehouse manager.",
                  words: "ETL, Pipelines, Spark, Kafka, Snowflake, Airflow"
                },
                { 
                  role: "DATA SCIENTIST", 
                  f: "THE CHEF", 
                  d: "Analyzes data and builds models to predict outcomes. Experiments with recipes.",
                  words: "Python, R, Statistics, ML, scikit-learn, Regression"
                },
                { 
                  role: "DATA ANALYST", 
                  f: "THE MANAGER", 
                  d: "Creates dashboards and reports to help business decisions. Reads sales reports.",
                  words: "SQL, Power BI, Tableau, Excel, Reporting, KPIs"
                },
                { 
                  role: "ML ENGINEER", 
                  f: "THE BRIDGE", 
                  d: "Makes AI models run reliably in production at scale. MLOps expert.",
                  words: "MLOps, Deployment, TensorBoard, Kubeflow, PyTorch"
                }
              ].map((card, idx) => (
                <div key={idx} className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 flex flex-col shadow-sm">
                  <div className="text-xs font-bold text-emerald-500 uppercase tracking-widest mb-1">{card.f}</div>
                  <h4 className="font-black text-slate-900 dark:text-white mb-3 text-sm">{card.role}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 mb-6 flex-grow leading-relaxed">{card.d}</p>
                  <div className="bg-slate-50 dark:bg-black/20 p-3 rounded-lg">
                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Keywords</div>
                    <p className="text-xs font-medium text-slate-900 dark:text-slate-200">{card.words}</p>
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="The Plumbing: Data Engineering Tools">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="space-y-4">
                <h3 className="text-xl font-bold md:text-2xl text-slate-900 dark:text-white">Storage & Warehouses</h3>
                {[
                  { n: "Snowflake", t: "Modern cloud data warehouse (SAAS)." },
                  { n: "Databricks", t: "Unified platform for Data, Science, and AI." },
                  { n: "BigQuery", t: "Google's massive serverless analytics engine." },
                  { n: "Redshift", t: "Amazon's enterprise data warehouse." }
                ].map((db, i) => (
                  <div key={i} className="p-4 bg-white dark:bg-white/10 border dark:border-white/10 rounded-xl flex justify-between items-center shadow-sm">
                    <span className="font-bold text-sm">{db.n}</span>
                    <span className="text-xs text-slate-400">{db.t}</span>
                  </div>
                ))}
              </div>
              <div className="space-y-4">
                <h3 className="text-xl font-bold md:text-2xl text-slate-900 dark:text-white">Processing & Pipelines</h3>
                {[
                  { n: "Apache Spark", t: "Distributed processing for massive data." },
                  { n: "Apache Kafka", t: "Real-time streaming 'nervous system'." },
                  { n: "Apache Airflow", t: "The automation scheduler (The DAGs)." },
                  { n: "dbt (data build tool)", t: "Modern SQL-based transformation." }
                ].map((p, i) => (
                  <div key={i} className="p-4 bg-white dark:bg-white/10 border dark:border-white/10 rounded-xl flex justify-between items-center shadow-sm">
                    <span className="font-bold text-sm">{p.n}</span>
                    <span className="text-xs text-slate-400">{p.t}</span>
                  </div>
                ))}
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="The Kitchen: Data Science & ML">
            <div className="bg-emerald-50 dark:bg-emerald-900/10 p-6 rounded-2xl border-l-4 border-emerald-500 mb-8 text-sm italic text-slate-700 dark:text-slate-200">
              Data Scientists experiment with ingredients (data), try combinations (features), validate models, and create recipes (algorithms) that predict outcomes.
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <div className="p-6 bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4 underline underline-offset-4 decoration-emerald-500">ML Frameworks</h3>
                <div className="space-y-4">
                  {[
                    { t: "scikit-learn", d: "Classic ML toolkit (Regression, Clustering)." },
                    { t: "TensorFlow", d: "Google's deep learning giant (Neural Nets)." },
                    { t: "PyTorch", d: "Facebook's researcher favorite (Very flexible)." },
                    { t: "XGBoost", d: "The elite tool for tabular competitive AI." }
                  ].map((f, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0"></div>
                      <div className="text-base">
                        <span className="font-bold">{f.t}:</span> <span className="text-slate-600 dark:text-slate-300">{f.d}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4 underline underline-offset-4 decoration-emerald-500">Skill Granularity</h3>
                <div className="space-y-3">
                  {[
                    { s: "Python + Statistics", l: "Junior", p: "Low" },
                    { s: "ML + Model Evaluation", l: "Mid", p: "Medium" },
                    { s: "Deep Learning + NLP", l: "Senior", p: "High" },
                    { s: "LLMs + GenAI + Agents", l: "Specialist", p: "Highest" }
                  ].map((row, i) => (
                    <div key={i} className="flex justify-between items-center text-sm border-b dark:border-white/5 pb-2">
                      <span className="font-bold text-emerald-600">{row.s}</span>
                      <span className="text-slate-400 font-mono italic">{row.l}</span>
                      <span className="font-bold text-green-600 dark:text-green-400">{row.p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="The New Wave: Generative AI & LLMs">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl mb-12 shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-green-700 text-white uppercase text-xs font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Technology</th>
                    <th className="px-6 py-4">What It Means</th>
                    <th className="px-6 py-4">Resume Clues</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm">
                  {[
                    { t: "LLMs (GPT/Llama)", d: "Base AI models trained on text.", c: "GPT-4, Llama 2, Mistral, LLM Integration" },
                    { t: "LangChain", d: "The 'Engine' building AI apps.", c: "Chains, Agents, Memory, LLM Ops" },
                    { t: "RAG", d: "AI that looks up facts before talking.", c: "Retrieval Augmented Generation, Context Injection" },
                    { t: "Vector DBs", d: "Databases that store 'Meaning'.", c: "Pinecone, Milvus, Weaviate, Embeddings" },
                    { t: "Fine-Tuning", d: "Retraining AI for specific skills.", c: "LoRA, QLoRA, Domain Adaptation" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-emerald-50/20 dark:bg-white/[0.02]"}>
                      <td className="px-6 py-4 font-bold text-emerald-700 dark:text-emerald-400">{row.t}</td>
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-200">{row.d}</td>
                      <td className="px-6 py-4 font-mono text-slate-400 italic">{row.c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="The Manager's Report: Business Intelligence">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { t: "Power BI", f: "MICROSOFT STACK", d: "Integrates with Excel/Azure. The industry standard.", k: "DAX, Power Query" },
                { t: "Tableau", f: "PREMIUM VISUALS", d: "Beautiful, interactive, complex dashboards.", k: "LOD Expressions, Desktop" },
                { t: "Looker", f: "GOOGLE CLOUD", d: "Code-based data modeling for modern teams.", k: "LookML, Analytics" }
              ].map((bi, i) => (
                <div key={i} className="p-6 bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10 text-center shadow-sm">
                   <div className="text-xs font-bold text-indigo-500 uppercase tracking-widest mb-1">{bi.f}</div>
                   <h4 className="font-black text-slate-900 dark:text-white mb-3">{bi.t}</h4>
                   <p className="text-base text-slate-600 dark:text-slate-300 italic mb-4">"{bi.d}"</p>
                   <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Keywords: {bi.k}</div>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="The Recruiter Lens: Resume Translation">
            <div className="space-y-6">
              {[
                { 
                  line: "Python, PySpark, Airflow, Snowflake, 10TB daily real-time pipelines", 
                  eval: "SENIOR DATA ENGINEER", 
                  desc: "Handles massive scale + modern cloud warehouse + automation. High Value.",
                  tag: "Specialist"
                },
                { 
                  line: "SQL, Power BI, Excel, Sales Dashboards", 
                  eval: "DATA ANALYST / BI DEVELOPER", 
                  desc: "Reports and visualization. Good for business roles, NOT for engineering.",
                  tag: "Standard"
                },
                { 
                  line: "PyTorch, Fine-tuned Llama 2, RAG with Pinecone, Deployed on AWS", 
                  eval: "SENIOR AI / LLM ENGINEER", 
                  desc: "Cutting edge GenAI expert. Rare combination, commands premium salary.",
                  tag: "Top Tier"
                },
                { 
                  line: "Python, scikit-learn, Statistics, Churn Prediction model", 
                  eval: "JUNIOR-MID DATA SCIENTIST", 
                  desc: "Standard ML modeling. Good baseline, but not for researcher/deep learning roles.",
                  tag: "Baseline"
                }
              ].map((ex, i) => (
                <div key={i} className="bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10 overflow-hidden shadow-sm flex flex-col md:flex-row">
                   <div className="md:w-1/3 bg-slate-50 dark:bg-white/[0.03] p-6 border-b md:border-b-0 md:border-r border-slate-100 dark:border-white/5">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">The Resume Line</div>
                      <p className="text-base italic font-bold text-green-700 dark:text-white leading-relaxed">"{ex.line}"</p>
                   </div>
                   <div className="p-6 flex-1 flex flex-col justify-center">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest">{ex.eval}</span>
                        <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-black/20 text-slate-600 dark:text-slate-300 rounded font-medium">{ex.tag}</span>
                      </div>
                      <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic">"{ex.desc}"</p>
                   </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Red Flags & Watchouts">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Analyst != Engineer", d: "A dashboard creator (Analyst) usually cannot build Spark pipelines (Engineer). Don't mix them." },
                { t: "AI Buzzword Trap", d: "'I used ChatGPT' is not AI engineering. 'Built a RAG system' is. Check for tools/models." },
                { t: "Scale Matters", d: "ETL for 1GB is a script. ETL for 10TB is a massive distributed system (Spark/Kafka). Scale defines level." },
                { t: "Research vs Prod", d: "A PhD researcher may have never deployed a real model. Check for 'Production' or 'Deployment' skills." },
                { t: "Hadoop is Legacy", d: "Big data in 2010 was Hadoop. In 2024, it's Snowflake/Databricks/Spark. Hadoop resumes are often outdated." },
                { t: "Generic Python", d: "Python for 'Data' (pandas) is NOT Python for 'Web' (Django). Always ask what they build." }
              ].map((rf, i) => (
                <div key={i} className="p-5 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-xl flex flex-col h-full shadow-sm">
                  <div className="text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <XCircle className="w-3 h-3" /> Red Flag {i + 1}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2 leading-tight">{rf.t}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic mt-auto border-t dark:border-white/5 pt-3">"{rf.d}"</p>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Quick Reference Card">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-200 uppercase text-xs font-bold">
                  <tr>
                    <th className="px-6 py-4">Term</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">What It Means</th>
                    <th className="px-6 py-4">Role it Maps To</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm text-slate-700 dark:text-slate-200">
                  {[
                    { t: "Data Engineer", c: "Role", m: "Builds the pipes and warehouses for data.", r: "Data Engineering" },
                    { t: "Data Scientist", c: "Role", m: "Builds predictive models and recipes.", r: "Data Science" },
                    { t: "Data Analyst", c: "Role", m: "Creates reports and dashboards.", r: "BI / Analytics" },
                    { t: "ETL / ELT", c: "Process", m: "Moving data from source to destination.", r: "Data Engineer" },
                    { t: "Apache Spark", c: "Engine", m: "Processes massive data across many computers.", r: "Data Engineer" },
                    { t: "Apache Kafka", c: "Streamer", m: "Real-time 'nervous system' for data events.", r: "Data Engineer" },
                    { t: "Snowflake", c: "Warehouse", m: "Modern cloud database for analytics.", r: "Data Eng / Analyst" },
                    { t: "PyTorch", c: "Framework", m: "Standard tool for building modern AI/LLMs.", r: "AI / ML Engineer" },
                    { t: "RAG", c: "AI Technique", m: "AI looking up context before answering.", r: "AI / LLM Engineer" },
                    { t: "Power BI", c: "BI Tool", m: "Microsoft's dashboarding platform.", r: "Data Analyst" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-emerald-50/10 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-all"}>
                      <td className="px-6 py-4 font-bold text-emerald-600 dark:text-emerald-400">{row.t}</td>
                      <td className="px-6 py-4 text-xs uppercase font-bold opacity-50">{row.c}</td>
                      <td className="px-6 py-4 italic">{row.m}</td>
                      <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{row.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <footer className="pt-12 mt-12 border-t dark:border-white/10 flex flex-col items-center no-print">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white mb-2">Ready for the Module 5 Quiz?</h3>
              <p className="text-slate-600 dark:text-slate-200">Validate your understanding of Data, AI, and Analytics.</p>
            </div>
            <button 
              onClick={handleStartQuiz}
              className="w-full md:w-auto bg-green-700 dark:bg-blue-400 text-white dark:text-black px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-emerald-500/20 dark:shadow-none"
            >
              Start Module 5 Quiz
              {savedScore !== undefined && (
                <span className="text-base bg-black/10 dark:bg-black/5 px-2 py-0.5 rounded-full ml-2">Last: {savedScore}/5</span>
              )}
            </button>
          </footer>
        </div>
      ) : moduleId === 6 ? (
        <div id="module-6-content" className="space-y-12 pb-20">
          <section className="bg-red-50 dark:bg-red-900/10 p-8 rounded-2xl border-l-4 border-red-500">
            <p className="text-xl md:text-2xl text-blue-900 dark:text-blue-50 font-semibold md:leading-relaxed italic tracking-tight">
              "Imagine a bank. There are guards at the door, cameras watching every corner, vaults protecting the money, and investigators who study how robbers think. There are also auditors who check that every rule is followed. Cybersecurity is the same — guards stop threats, cameras detect intrusions, vaults protect data, ethical hackers test defenses, and compliance officers ensure laws are obeyed."
            </p>
          </section>

          <CollapsibleSection title="The Incident Response Flow">
            <ProcessDiagram 
              title="How Security Incidents are Handled"
              description="When a breach occurs, Security Operations Center (SOC) teams follow this strict playbook."
              steps={[
                { id: "detect", label: "DETECT", subtext: "Alarms go off" },
                { id: "triage", label: "TRIAGE", subtext: "Evaluate severity" },
                { id: "contain", label: "CONTAIN", subtext: "Stop the bleeding" },
                { id: "eradicate", label: "ERADICATE", subtext: "Remove the threat" },
                { id: "recover", label: "RECOVER", subtext: "Restore from backup" }
              ]}
            />
          </CollapsibleSection>

          <CollapsibleSection title="Four Disciplines — Completely Different Careers">
            <p className="text-base text-slate-600 dark:text-slate-300 italic mb-8">Analogy: Bank Security Team</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { 
                  role: "DEFENSIVE", 
                  f: "THE GUARDS", 
                  d: "SOC Analysts watching cameras and responding to alarms.",
                  words: "SIEM, SOC, Splunk, EDR, Incident Response"
                },
                { 
                  role: "OFFENSIVE", 
                  f: "THE ETHICAL BURGLARS", 
                  d: "Ex-burglars hired to find weak spots before criminals do.",
                  words: "OSCP, Pentest, Metasploit, Burp Suite, Ethical Hacker"
                },
                { 
                  role: "ENGINEERING", 
                  f: "THE VAULT DESIGNERS", 
                  d: "Designers of secure systems and architects of the alarm network.",
                  words: "Architecture, Cloud Security, DevSecOps, IAM, Firewalls"
                },
                { 
                  role: "COMPLIANCE", 
                  f: "THE AUDITORS", 
                  d: "Checks every rule is followed and every document is in order.",
                  words: "GRC, ISO 27001, SOC 2, PCI DSS, GDPR, Auditing"
                }
              ].map((card, idx) => (
                <div key={idx} className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 flex flex-col shadow-sm">
                  <div className="text-xs font-bold text-red-500 uppercase tracking-widest mb-1">{card.f}</div>
                  <h4 className="font-black text-slate-900 dark:text-white mb-3 text-sm">{card.role}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 mb-6 flex-grow leading-relaxed">{card.d}</p>
                  <div className="bg-slate-50 dark:bg-black/20 p-3 rounded-lg">
                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Keywords</div>
                    <p className="text-xs font-medium text-slate-900 dark:text-slate-200">{card.words}</p>
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Defensive Security: The SOC">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-t-4 border-blue-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">SOC Hierarchy</h3>
                <div className="space-y-4">
                  {[
                    { t: "Tier 1 (L1)", d: "Triage & Monitoring. Initial response." },
                    { t: "Tier 2 (L2)", d: "Deep investigation & Malware analysis." },
                    { t: "Tier 3 (L3)", d: "Threat Hunting & APT Detection." },
                    { t: "Incident Lead", d: "Coordinating recovery from active breaches." }
                  ].map((lvl, i) => (
                    <div key={i} className="flex justify-between items-center border-b dark:border-white/5 pb-2">
                       <span className="text-base font-bold text-blue-600 dark:text-blue-400">{lvl.t}</span>
                       <span className="text-xs text-slate-400 italic">"{lvl.d}"</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-t-4 border-blue-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Core SOC Tools</h3>
                <div className="grid grid-cols-2 gap-3">
                  {["Splunk (SIEM)", "IBM QRadar", "Microsoft Sentinel", "CrowdStrike (EDR)", "Palo Alto Cortex", "SentinelOne"].map((tool, i) => (
                    <div key={i} className="p-2 bg-slate-50 dark:bg-black/20 rounded-lg text-sm font-mono text-center">
                      {tool}
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/10 rounded-lg">
                  <div className="text-[9px] font-bold text-blue-400 uppercase tracking-widest">Premium Signal</div>
                  <p className="text-base text-blue-700 dark:text-blue-300">"Threat Hunting, EDR, SIEM Automation"</p>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Offensive Security: The Ethical Hacking">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="p-6 bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4 underline underline-offset-4 decoration-red-500">Service Types</h3>
                <div className="space-y-4">
                  {[
                    { t: "Pentest", d: "Scoped assessment of a specific app or network." },
                    { t: "Red Team", d: "Full simulation of a real adversary (Unannounced)." },
                    { t: "Bug Bounty", d: "Public reward for finding zero-day bugs." },
                    { t: "Vulnerability Mgmt", d: "Constant scanning for known weaknesses." }
                  ].map((f, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-1.5 shrink-0"></div>
                      <div className="text-base">
                        <span className="font-bold">{f.t}:</span> <span className="text-slate-600 dark:text-slate-300">{f.d}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10 flex flex-col justify-center text-center">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">The Golden Certification</h3>
                <div className="text-4xl font-black text-red-600 dark:text-red-400 mb-2">OSCP</div>
                <p className="text-base text-slate-400 px-8 leading-relaxed italic">"The 24-hour hands-on exam that proves they can actually hack, not just pass a test."</p>
                <div className="mt-4 flex flex-wrap justify-center gap-2">
                  <span className="px-2 py-1 bg-slate-100 dark:bg-black/20 text-xs rounded font-bold">Burp Suite</span>
                  <span className="px-2 py-1 bg-slate-100 dark:bg-black/20 text-xs rounded font-bold">Metasploit</span>
                  <span className="px-2 py-1 bg-slate-100 dark:bg-black/20 text-xs rounded font-bold">Kali Linux</span>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Governance, Risk & Compliance (GRC)">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl mb-12 shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-red-700 text-white uppercase text-xs font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Framework</th>
                    <th className="px-6 py-4">What It Means</th>
                    <th className="px-6 py-4">Who Needs It</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm text-slate-700 dark:text-slate-200">
                  {[
                    { t: "ISO 27001", d: "Global standard for security mgmt systems.", c: "All IT Service companies." },
                    { t: "SOC 2 Type II", d: "Trust report for security & confidentiality.", c: "SaaS companies (US focused)." },
                    { t: "PCI DSS", d: "Strict security for handling credit card data.", c: "Banks, E-commerce, Fintech." },
                    { t: "GDPR / DPDP", d: "Data Privacy laws (EU / India).", c: "Any company handling personal data." },
                    { t: "NIST CSF", d: "US standard for critical infrastructure.", c: "Govt Contractors, Global Enterprise." }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-red-50/10 dark:bg-white/[0.02]"}>
                      <td className="px-6 py-4 font-bold text-red-700 dark:text-red-400">{row.t}</td>
                      <td className="px-6 py-4">{row.d}</td>
                      <td className="px-6 py-4 font-medium opacity-70 italic">{row.c}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="The Recruiter Lens: Resume Translation">
            <div className="space-y-6">
              {[
                { 
                  line: "Splunk, QRadar, Incident Response, CrowdStrike, Malware Analysis", 
                  eval: "TIER 2 SOC ANALYST", 
                  desc: "Defensive expert. Knows how to investigate and contain active attacks.",
                  tag: "Specialist"
                },
                { 
                  line: "OSCP, Burp Suite, Red Teaming, Web App Pentest, Cobalt Strike", 
                  eval: "SENIOR PENETRATION TESTER", 
                  desc: "Pro hacking skills + OSCP certification. Rare and expensive.",
                  tag: "High Value"
                },
                { 
                  line: "CISA, ISO 27001 Auditor, SOC 2 Assessments, Policy Writing", 
                  eval: "GRC ANALYST / AUDITOR", 
                  desc: "Compliance/Framework focus. Does NOT configure firewalls or hack.",
                  tag: "Auditor"
                },
                { 
                  line: "CISSP, Cloud Security, DevSecOps, IAM, Zero Trust architecture", 
                  eval: "SECURITY ARCHITECT / ENGINEER", 
                  desc: "Senior level building & design. Combines management and deep tech.",
                  tag: "Top Tier"
                }
              ].map((ex, i) => (
                <div key={i} className="bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10 overflow-hidden shadow-sm flex flex-col md:flex-row">
                   <div className="md:w-1/3 bg-slate-50 dark:bg-white/[0.03] p-6 border-b md:border-b-0 md:border-r border-slate-100 dark:border-white/5">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">The Resume Line</div>
                      <p className="text-base italic font-bold text-red-700 dark:text-white leading-relaxed">"{ex.line}"</p>
                   </div>
                   <div className="p-6 flex-1 flex flex-col justify-center">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-red-600 dark:text-red-400 uppercase tracking-widest">{ex.eval}</span>
                        <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-black/20 text-slate-600 dark:text-slate-300 rounded font-medium">{ex.tag}</span>
                      </div>
                      <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic">"{ex.desc}"</p>
                   </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Mistakes & Red Flags">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "GRC != Technical", d: "Auditors (CISA) are not Hackers (OSCP). Sending a compliance person to a pentest role is a fail." },
                { t: "Security+ Trap", d: "Security+ is an entry-level test. It doesn't mean they are a SOC Analyst. Check for practical tool skills." },
                { t: "Shift Work", d: "SOC Analysts often work 24/7 rotations. Many senior candidates won't do shift work anymore." },
                { t: "Tool Lock-in", d: "A Splunk expert may take months to learn QRadar properly. SIEM tools are complex and distinct." },
                { t: "CISSP != Hands-on", d: "CISSP is a management cert. Many CISSPs haven't touched a command line in years. Check for 'Engineering'." },
                { t: "Indian Compliance", d: "New Indian DPDP act (2023) is critical. GRC resumes without it are lacking local relevancy." }
              ].map((rf, i) => (
                <div key={i} className="p-5 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-xl flex flex-col h-full shadow-sm">
                  <div className="text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <XCircle className="w-3 h-3" /> Red Flag {i + 1}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2 leading-tight">{rf.t}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic mt-auto border-t dark:border-white/5 pt-3">"{rf.d}"</p>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Quick Reference Card">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-200 uppercase text-xs font-bold">
                  <tr>
                    <th className="px-6 py-4">Term</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">What It Means</th>
                    <th className="px-6 py-4">Role it Maps To</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm text-slate-700 dark:text-slate-200">
                  {[
                    { t: "SOC", c: "Team", m: "Command center for security monitoring.", r: "SOC / Analyst" },
                    { t: "Pentest", c: "Activity", m: "Legal, scoped hacking to find bugs.", r: "Ethical Hacker" },
                    { t: "OSCP", c: "Cert", m: "Hardest hands-on offensive security cert.", r: "Pentester" },
                    { t: "SIEM", c: "Tool", m: "Log correlation engine for alerts.", r: "SOC / Security Eng" },
                    { t: "EDR", c: "Tool", m: "Antivirus on steroids (Crowdstrike).", r: "Incident Responder" },
                    { t: "GRC", c: "Domain", m: "Governance, Risk & Compliance.", r: "Complance / Auditor" },
                    { t: "ISO 27001", c: "Std", m: "Global infosec management standard.", r: "GRC Analyst" },
                    { t: "CISSP", c: "Cert", m: "Senior security management gold-standard.", r: "CISO / Architect" },
                    { t: "IAM", c: "Domain", m: "Identity and Access Management.", r: "Security Engineer" },
                    { t: "Vulnerability", c: "Concept", m: "A flaw or weakness in code/network.", r: "All Security" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-red-50/10 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-all"}>
                      <td className="px-6 py-4 font-bold text-red-600 dark:text-red-400">{row.t}</td>
                      <td className="px-6 py-4 text-xs uppercase font-bold opacity-50">{row.c}</td>
                      <td className="px-6 py-4 italic">{row.m}</td>
                      <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{row.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <footer className="pt-12 mt-12 border-t dark:border-white/10 flex flex-col items-center no-print">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white mb-2">Ready for the Module 6 Quiz?</h3>
              <p className="text-slate-600 dark:text-slate-200">Validate your understanding of Security, Ethics, and Governance.</p>
            </div>
            <button 
              onClick={handleStartQuiz}
              className="w-full md:w-auto bg-red-700 dark:bg-blue-400 text-white dark:text-black px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-red-500/20 dark:shadow-none"
            >
              Start Module 6 Quiz
              {savedScore !== undefined && (
                <span className="text-base bg-black/10 dark:bg-black/5 px-2 py-0.5 rounded-full ml-2">Last: {savedScore}/5</span>
              )}
            </button>
          </footer>
        </div>
      ) : moduleId === 7 ? (
        <div id="module-7-content" className="space-y-12 pb-20">
          <section className="bg-amber-50 dark:bg-amber-900/10 p-8 rounded-2xl border-l-4 border-amber-500">
            <p className="text-xl md:text-2xl text-blue-900 dark:text-blue-50 font-semibold md:leading-relaxed italic tracking-tight">
              "Imagine a restaurant that never taste-tests its food before serving. The first customer gets the burnt dish, the second gets raw chicken, and the third gets a meal with a hair in it. By dinner service, the restaurant is empty and the health inspector is closing it down. Software without QA is that restaurant — bugs are the burnt food, crashes are the food poisoning, and angry users are the health inspector. QA engineers are the taste-testers who catch disasters before customers do."
            </p>
          </section>

          <CollapsibleSection title="The Testing Lifecycle">
            <ProcessDiagram 
              title="How Software is Tested"
              description="Tests happen in stages, from fast local code checks to simulating full user flows."
              steps={[
                { id: "unit", label: "UNIT", subtext: "Dev tests logic locally" },
                { id: "integration", label: "INTEGRATION", subtext: "Check if parts connect" },
                { id: "e2e", label: "END-TO-END", subtext: "Automate user journey" },
                { id: "manual", label: "EXPLORATORY", subtext: "Human tries to break it" }
              ]}
            />
          </CollapsibleSection>

          <CollapsibleSection title="Manual vs. Automation — Two Different Careers">
            <p className="text-base text-slate-600 dark:text-slate-300 italic mb-8">Analogy: Restaurant Quality Control</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { 
                  role: "MANUAL QA", 
                  f: "THE FOOD CRITIC", 
                  d: "The analyst who visit, orders everything, and writes detailed notes. Finds problems machines cannot.",
                  words: "Functional, Regression, Test Cases, Bug Reporting, Jira"
                },
                { 
                  role: "AUTOMATION QA", 
                  f: "THE KITCHEN ROBOT", 
                  d: "The script that measures everything to the gram and never gets tired. Catches problems at scale.",
                  words: "Selenium, Cypress, Playwright, Scripts, Frameworks"
                },
                { 
                  role: "SDET", 
                  f: "THE ROBOT BUILDER", 
                  d: "Developer specializing in building the testing tools. The engineer who constructs the robot kitchen.",
                  words: "Framework Design, Infrastructure, Java/Python, SDET"
                }
              ].map((card, idx) => (
                <div key={idx} className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 flex flex-col shadow-sm">
                  <div className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest mb-1">{card.f}</div>
                  <h4 className="font-black text-slate-900 dark:text-white mb-3 text-sm">{card.role}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 mb-6 flex-grow leading-relaxed">{card.d}</p>
                  <div className="bg-slate-50 dark:bg-black/20 p-3 rounded-lg">
                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Keywords</div>
                    <p className="text-xs font-medium text-amber-700 dark:text-amber-400">{card.words}</p>
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="The Automation Robot Kitchen">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-t-4 border-amber-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Web UI Automation</h3>
                <div className="space-y-4">
                  {[
                    { n: "Selenium", d: "The industry veteran. Works with all languages." },
                    { n: "Cypress", d: "Modern, fast, developer-friendly (Startups)." },
                    { n: "Playwright", d: "Microsoft's elite tool for cross-browser testing." }
                  ].map((lvl, i) => (
                    <div key={i} className="flex justify-between items-center border-b dark:border-white/5 pb-2">
                       <span className="text-base font-bold text-amber-700 dark:text-amber-300">{lvl.n}</span>
                       <span className="text-xs text-slate-400 italic">"{lvl.d}"</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-t-4 border-amber-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Mobile & API Automation</h3>
                <div className="space-y-4">
                  {[
                    { n: "Appium", d: "The standard for iOS and Android apps." },
                    { n: "Espresso", d: "Native Android tool — fast and reliable." },
                    { n: "Postman", d: "The global standard for API testing." },
                    { n: "RestAssured", d: "Java's power tool for API automation." }
                  ].map((lvl, i) => (
                    <div key={i} className="flex justify-between items-center border-b dark:border-white/5 pb-2">
                       <span className="text-base font-bold text-amber-700 dark:text-amber-300">{lvl.n}</span>
                       <span className="text-xs text-slate-400 italic">"{lvl.d}"</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Performance: The Valentine's Day Rush">
            <div className="bg-amber-50 dark:bg-amber-900/10 p-6 rounded-2xl border-l-4 border-amber-500 mb-8 text-sm italic text-slate-700 dark:text-slate-200">
              Can the system handle 500 orders per hour without the kitchen catching fire? Performance testing finds out before the real rush happens.
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <div className="p-6 bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4 underline underline-offset-4 decoration-amber-500">Performance Tools</h3>
                <div className="space-y-4">
                  {[
                    { t: "JMeter", d: "Open-source king of load testing in India." },
                    { t: "LoadRunner", d: "Enterprise giant for massive systems (Banks)." },
                    { t: "k6", d: "Modern, code-based load testing for cloud." }
                  ].map((f, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0"></div>
                      <div className="text-base">
                        <span className="font-bold">{f.t}:</span> <span className="text-slate-600 dark:text-slate-300">{f.d}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4 underline underline-offset-4 decoration-amber-500">Testing Types</h3>
                <div className="space-y-3">
                  {[
                    { s: "Load Testing", l: "Expected Traffic", p: "Baseline" },
                    { s: "Stress Testing", l: "Breaking Point", p: "Limits" },
                    { s: "Spike Testing", l: "Sudden Surges", p: "Survival" },
                    { s: "Endurance", l: "Long Runs", p: "Leaks" }
                  ].map((row, i) => (
                    <div key={i} className="flex justify-between items-center text-sm border-b dark:border-white/5 pb-2">
                      <span className="font-bold text-amber-700 dark:text-amber-300">{row.s}</span>
                      <span className="text-slate-400 font-mono italic">"{row.l}"</span>
                      <span className="font-bold text-green-600 dark:text-green-400 uppercase text-[9px]">{row.p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Skill Granularity for the Indian Market">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl mb-12 shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-purple-700 text-white uppercase text-xs font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Skill Set</th>
                    <th className="px-6 py-4">Level Indicator</th>
                    <th className="px-6 py-4">Salary Signal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm text-slate-700 dark:text-slate-200">
                  {[
                    { s: "Manual Testing + Jira + Test Cases", l: "Junior Manual QA", p: "Low" },
                    { s: "Selenium + Java + TestNG + CI/CD", l: "Mid Automation QA", p: "Medium" },
                    { s: "Cypress/Playwright + JS + API testing", l: "Modern Automation QA", p: "Medium-High" },
                    { s: "Appium + Native Mobile (Espresso)", l: "Mobile QA Specialist", p: "High" },
                    { s: "SDET (Building Custom Frameworks)", l: "Software Dev Engineer in Test", p: "Premium" },
                    { s: "Senior QA Lead (Architecture & Strategy)", l: "QA Lead / Architect", p: "Very High" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-amber-50/20 dark:bg-white/[0.02]"}>
                      <td className="px-6 py-4 font-bold text-amber-700 dark:text-amber-400">{row.s}</td>
                      <td className="px-6 py-4 text-slate-600 dark:text-slate-200 italic">{row.l}</td>
                      <td className="px-6 py-4 font-bold text-green-600 dark:text-green-400">{row.p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="The Recruiter Lens: Resume Translation">
            <div className="space-y-6">
              {[
                { 
                  line: "Manual testing, bug reporting, Jira, UAT, functional test cases", 
                  eval: "JUNIOR MANUAL QA", 
                  desc: "Tests by hand. No code listed. Good for entry level roles.",
                  tag: "Manual"
                },
                { 
                  line: "Selenium, Java, POM, Cucumber BDD, Jenkins CI/CD", 
                  eval: "MID-SENIOR AUTOMATION", 
                  desc: "Solid enterprise automation stack. High desirability.",
                  tag: "Standard"
                },
                { 
                  line: "SDET, custom frameworks, mocking, API simulation, infrastructure build", 
                  eval: "TRUE SDET (DECODER QA)", 
                  desc: "Premium. Actually a developer who builds testing tools.",
                  tag: "Top Tier"
                },
                { 
                  line: "Appium, XCUITest, Mobile CI/CD, Real device lab testing", 
                  eval: "MOBILE AUTOMATION EXPERT", 
                  desc: "Rare. Mobile testing is harder than web. Commands premium.",
                  tag: "Specialist"
                }
              ].map((ex, i) => (
                <div key={i} className="bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10 overflow-hidden shadow-sm flex flex-col md:flex-row">
                   <div className="md:w-1/3 bg-slate-50 dark:bg-white/[0.03] p-6 border-b md:border-b-0 md:border-r border-slate-100 dark:border-white/5">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">The Resume Line</div>
                      <p className="text-base italic font-bold text-amber-600 dark:text-white leading-relaxed">"{ex.line}"</p>
                   </div>
                   <div className="p-6 flex-1 flex flex-col justify-center">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-amber-700 dark:text-amber-400 uppercase tracking-widest">{ex.eval}</span>
                        <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-black/20 text-slate-600 dark:text-slate-300 rounded font-medium">{ex.tag}</span>
                      </div>
                      <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic">"{ex.desc}"</p>
                   </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Mistakes & Red Flags">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Manual != Automation", d: "Manual QA reports bugs. Automation QA writes code. Don't send a manual person to an automation role." },
                { t: "Tool Stack Mismatch", d: "Cypress/JS is NOT Selenium/Java. The language and mindset are different. Match the stack." },
                { t: "The SDET Confusion", d: "Automation QA uses tools. SDET builds the tools. SDETs command 40% higher salary. Know the level." },
                { t: "Unicorn Expectations", d: "Hiring for Web + Mobile + API + Performance? That's 4 roles. Don't look for one person." },
                { t: "Legacy Selenium", d: "Resumes with ONLY Selenium-Java may be outdated for modern JS-first startups. Check for Cypress." },
                { t: "Mobile Difficulty", d: "If they haven't used Appium or native tools, they aren't mobile testers. Don't assume 'Web QA' can do it." }
              ].map((rf, i) => (
                <div key={i} className="p-5 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-xl flex flex-col h-full shadow-sm">
                  <div className="text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <XCircle className="w-3 h-3" /> Red Flag {i + 1}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2 leading-tight">{rf.t}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic mt-auto border-t dark:border-white/5 pt-3">"{rf.d}"</p>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Quick Reference Card">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-200 uppercase text-xs font-bold">
                  <tr>
                    <th className="px-6 py-4">Term</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">What It Means</th>
                    <th className="px-6 py-4">Role it Maps To</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm text-slate-700 dark:text-slate-200">
                  {[
                    { t: "Selenium", c: "Tool", m: "The veteran industry standard for web testing.", r: "Automation QA" },
                    { t: "Cypress", c: "Tool", m: "Modern, fast end-to-end testing (Startups).", r: "Modern QA Engineer" },
                    { t: "Appium", c: "Tool", m: "Standard for automating iOS/Android apps.", r: "Mobile QA" },
                    { t: "Postman", c: "Tool", m: "Tool for testing API requests and loads.", r: "API / Backend QA" },
                    { t: "SDET", c: "Role", m: "Developer specializing in testing infrastructure.", r: "Senior QA / SDET" },
                    { t: "JMeter", c: "Tool", m: "Most common load testing tool in India.", r: "Performance QA" },
                    { t: "BDD", c: "Process", m: "Writing tests in plain English (Cucumber).", r: "Automation Engineer" },
                    { t: "POM", c: "Pattern", m: "Page Object Model — a way to organize code.", r: "QA Engineer" },
                    { t: "Regression", c: "Testing", m: "Checking if new code broke old features.", r: "All QA" },
                    { t: "UAT", c: "Testing", m: "Final validation by actual business users.", r: "Manual QA" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-amber-50/10 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-all"}>
                      <td className="px-6 py-4 font-bold text-amber-600 dark:text-amber-400">{row.t}</td>
                      <td className="px-6 py-4 text-xs uppercase font-bold opacity-50">{row.c}</td>
                      <td className="px-6 py-4 italic">{row.m}</td>
                      <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{row.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <footer className="pt-12 mt-12 border-t dark:border-white/10 flex flex-col items-center no-print">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white mb-2">Ready for the Module 7 Quiz?</h3>
              <p className="text-slate-600 dark:text-slate-200">Validate your understanding of Quality, Automation, and SDET roles.</p>
            </div>
            <button 
              onClick={handleStartQuiz}
              className="w-full md:w-auto bg-amber-600 dark:bg-blue-400 text-white dark:text-black px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-amber-500/20 dark:shadow-none"
            >
              Start Module 7 Quiz
              {savedScore !== undefined && (
                <span className="text-base bg-black/10 dark:bg-black/5 px-2 py-0.5 rounded-full ml-2">Last: {savedScore}/5</span>
              )}
            </button>
          </footer>
        </div>
      ) : moduleId === 8 ? (
        <div id="module-8-content" className="space-y-12 pb-20">
          <section className="bg-emerald-50 dark:bg-emerald-900/10 p-8 rounded-2xl border-l-4 border-emerald-500">
            <p className="text-xl md:text-2xl text-blue-900 dark:text-blue-50 font-semibold md:leading-relaxed italic tracking-tight">
              "Imagine a city with no roads, no power grid, no water pipes, and no emergency services. IT Infrastructure is the roads, power, and emergency services of a company's technology. Networking is the road system. System administration is the power plant. Helpdesk is the emergency line you call when your house floods. Without these, nothing works."
            </p>
          </section>
          
          <CollapsibleSection title="Three Foundations — Completely Different Careers">
            <p className="text-base text-slate-600 dark:text-slate-300 italic mb-8">Analogy: City Services</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { 
                  role: "SYS ADMIN", 
                  f: "THE POWER PLANT", 
                  d: "The engineers who keeping the core services running. Uptime, patching, and capacity planning.",
                  words: "Windows Server, Linux, AD, VMs, Backups"
                },
                { 
                  role: "NETWORKING", 
                  f: "THE HIGHWAY DEPT", 
                  d: "The road builders who connect every computer. Routers, switches, and firewalls.",
                  words: "Cisco, Routing, VLANs, Firewalls, TCP/IP"
                },
                { 
                  role: "HELPDESK", 
                  f: "EMERGENCY SERVICES", 
                  d: "The first responders who answer the phone when things break. Customer service for tech.",
                  words: "IT Support, Tickets, L1/L2, ServiceNow"
                }
              ].map((card, idx) => (
                <div key={idx} className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 flex flex-col shadow-sm">
                  <div className="text-xs font-bold text-emerald-600 uppercase tracking-widest mb-1">{card.f}</div>
                  <h4 className="font-black text-slate-900 dark:text-white mb-3 text-sm">{card.role}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 mb-6 flex-grow leading-relaxed">{card.d}</p>
                  <div className="bg-slate-50 dark:bg-black/20 p-3 rounded-lg">
                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Keywords</div>
                    <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">{card.words}</p>
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Networking: The Highway System">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-t-4 border-emerald-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Core Concepts</h3>
                <div className="space-y-4">
                  {[
                    { n: "TCP/IP", d: "The fundamental language of the internet." },
                    { n: "DNS", d: "The address book. Converts names to IP numbers." },
                    { n: "VLAN", d: "Virtual lanes on the same physical road." },
                    { n: "BGP/OSPF", d: "Routing protocols (Highway signs)." }
                  ].map((lvl, i) => (
                    <div key={i} className="flex justify-between items-center border-b dark:border-white/5 pb-2">
                       <span className="text-base font-bold text-emerald-700">{lvl.n}</span>
                       <span className="text-xs text-slate-400 italic">"{lvl.d}"</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-t-4 border-emerald-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">The Cisco & Security Stack</h3>
                <div className="grid grid-cols-2 gap-3">
                  {["Cisco (CCNA/P)", "Palo Alto", "Fortinet", "F5 (Load Balancer)", "Firewalls", "SD-WAN"].map((tool, i) => (
                    <div key={i} className="p-2 bg-slate-50 dark:bg-black/20 rounded-lg text-sm font-mono text-center">
                      {tool}
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-emerald-50 dark:bg-emerald-900/10 rounded-lg">
                  <div className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">Premium Signal</div>
                  <p className="text-base text-emerald-700 dark:text-emerald-300">"CCIE, SD-WAN Architecture, Cloud Networking"</p>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Support Tiers & Tools">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl mb-12 shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-teal-800 text-white uppercase text-xs font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Role</th>
                    <th className="px-6 py-4">What They Do</th>
                    <th className="px-6 py-4">Tools Used</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm text-slate-700 dark:text-slate-200">
                  {[
                    { t: "L1 Support", d: "First contact. Passwords & tickets.", tools: "ServiceNow, Zendesk" },
                    { t: "L2 Support", d: "Deeper troubleshooting. Desktop issues.", tools: "Active Directory, SCCM" },
                    { t: "L3 Support", d: "Expert levels. Server & Network issues.", tools: "VMware, Core Net" },
                    { t: "ITSM Manager", d: "Process & Service management.", tools: "ITIL, ServiceNow Admin" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-emerald-50/20 dark:bg-white/[0.02]"}>
                      <td className="px-6 py-4 font-bold text-emerald-700 dark:text-emerald-400">{row.t}</td>
                      <td className="px-6 py-4 italic">{row.d}</td>
                      <td className="px-6 py-4 font-mono opacity-70">{row.tools}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="The Recruiter Lens: Resume Translation">
            <div className="space-y-6">
              {[
                { 
                  line: "Windows Server, AD, Group Policy, PowerShell, Hyper-V", 
                  eval: "MID-LEVEL WINDOWS ADMIN", 
                  desc: "Traditional on-premise expert. Reliable, but check for cloud skills.",
                  tag: "Legacy"
                },
                { 
                  line: "RHEL, RHCE, Ansible, Bash, AWS EC2, Kubernetes", 
                  eval: "MODERN LINUX ADMIN", 
                  desc: "High value. Moving toward DevOps and Cloud. Rare hybrid.",
                  tag: "Top Tier"
                },
                { 
                  line: "Cisco CCNP, Palo Alto, BGP, MPLS, SD-WAN", 
                  eval: "SENIOR NETWORK ENGINEER", 
                  desc: "Enterprise-grade connectivity and security specialist.",
                  tag: "Specialist"
                },
                { 
                  line: "ServiceNow Admin, ITIL 4, Incident/Change Mgmt", 
                  eval: "ITSM PROFESSIONAL", 
                  desc: "Process-focused. Manages the system, not the cables.",
                  tag: "Management"
                }
              ].map((ex, i) => (
                <div key={i} className="bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10 overflow-hidden shadow-sm flex flex-col md:flex-row">
                   <div className="md:w-1/3 bg-slate-50 dark:bg-white/[0.03] p-6 border-b md:border-b-0 md:border-r border-slate-100 dark:border-white/5">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">The Resume Line</div>
                      <p className="text-base italic font-bold text-teal-700 dark:text-white leading-relaxed">"{ex.line}"</p>
                   </div>
                   <div className="p-6 flex-1 flex flex-col justify-center">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 uppercase tracking-widest">{ex.eval}</span>
                        <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-black/20 text-slate-600 dark:text-slate-300 rounded font-medium">{ex.tag}</span>
                      </div>
                      <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic">"{ex.desc}"</p>
                   </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Mistakes & Red Flags">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "Helpdesk != SysAdmin", d: "Resetting passwords is not managing server clusters. Don't confuse support with engineering." },
                { t: "CCNA is Entry Level", d: "CCNA is the base. Don't assume they can design an enterprise WAN without higher certs/years." },
                { t: "Windows vs Linux", d: "They are different languages. A Windows expert needs training for Linux. Check the specialisation." },
                { t: "Legacy Tech Traps", d: "Using Server 2008 or SCCM? They might be stuck in the past. Look for Azure/Cloud mentions." },
                { t: "ServiceNow User != Admin", d: "Logging tickets is easy. Configuring workflows and CMDB is a high-level admin skill." },
                { t: "Cert Expiration", d: "Networking certs expire every 3 years. Check if they are still active and relevant." }
              ].map((rf, i) => (
                <div key={i} className="p-5 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-xl flex flex-col h-full shadow-sm">
                  <div className="text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <XCircle className="w-3 h-3" /> Red Flag {i + 1}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2 leading-tight">{rf.t}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic mt-auto border-t dark:border-white/5 pt-3">"{rf.d}"</p>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Quick Reference Card">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-200 uppercase text-xs font-bold">
                  <tr>
                    <th className="px-6 py-4">Term</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">What It Means</th>
                    <th className="px-6 py-4">Role it Maps To</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm text-slate-700 dark:text-slate-200">
                  {[
                    { t: "Active Directory", c: "System", m: "The address book for every user and PC in a company.", r: "SysAdmin" },
                    { t: "CCNA/P", c: "Cert", m: "The gold standard for Cisco networking skills.", r: "Net Engineer" },
                    { t: "RHEL", c: "Linux", m: "Commercial, enterprise-supported Linux distribution.", r: "Linux Admin" },
                    { t: "ServiceNow", c: "Tool", m: "Enterprise platform for managing IT services and tickets.", r: "ITSM / Helpdesk" },
                    { t: "VLAN", c: "Network", m: "Virtual road on a physical highway for better traffic.", r: "Net Admin" },
                    { t: "Hyper-V/ESXi", c: "VMs", m: "Tools that let you run many servers on one PC.", r: "SysAdmin" },
                    { t: "EDR/Antivirus", c: "Security", m: "Tools deployed by infra teams to protect endpoints.", r: "Desktop Support" },
                    { t: "L1/L2/L3", c: "Support", m: "The tiers of support complexity and experience.", r: "Helpdesk" },
                    { t: "ITIL", c: "Process", m: "The rulebook for how IT should manage its services.", r: "IT Manager" },
                    { t: "SD-WAN", c: "Network", m: "Modern, software-controlled wide area connectivity.", r: "Senior Net Eng" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-emerald-50/10 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-all"}>
                      <td className="px-6 py-4 font-bold text-emerald-600 dark:text-emerald-400">{row.t}</td>
                      <td className="px-6 py-4 text-xs uppercase font-bold opacity-50">{row.c}</td>
                      <td className="px-6 py-4 italic">{row.m}</td>
                      <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{row.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <footer className="pt-12 mt-12 border-t dark:border-white/10 flex flex-col items-center no-print">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white mb-2">Ready for the Module 8 Quiz?</h3>
              <p className="text-slate-600 dark:text-slate-200">Validate your understanding of Infrastructure, Networking, and IT Support.</p>
            </div>
            <button 
              onClick={handleStartQuiz}
              className="w-full md:w-auto bg-teal-700 dark:bg-blue-400 text-white dark:text-black px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-emerald-500/20 dark:shadow-none"
            >
              Start Module 8 Quiz
              {savedScore !== undefined && (
                <span className="text-base bg-black/10 dark:bg-black/5 px-2 py-0.5 rounded-full ml-2">Last: {savedScore}/5</span>
              )}
            </button>
          </footer>
        </div>
      ) : moduleId === 9 ? (
        <div id="module-9-content" className="space-y-12 pb-20">
          <section className="bg-indigo-50 dark:bg-indigo-900/10 p-8 rounded-2xl border-l-4 border-indigo-500">
            <p className="text-xl md:text-2xl text-blue-900 dark:text-blue-50 font-semibold md:leading-relaxed italic tracking-tight">
              "Embedded engineering is the art of making software control physical things — where a bug doesn't crash a spreadsheet, it crashes a car. IoT is when those devices talk to the cloud. Hardware engineering builds the chips that make it all possible."
            </p>
          </section>
          
          <CollapsibleSection title="Three Disciplines — Interconnected But Different">
            <p className="text-base text-slate-600 dark:text-slate-300 italic mb-8">Analogy: Building a Smart Thermostat</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { 
                  role: "HARDWARE", 
                  f: "THE ARCHITECT", 
                  d: "The engineer who designs the circuit board and selects components. Focuses on physical traces and power.",
                  words: "PCB Design, Altium, FPGA, Schematics"
                },
                { 
                  role: "EMBEDDED", 
                  f: "THE PROGRAMMER", 
                  d: "The developer who writes code that lived inside the device. Works with tiny memory and constraints.",
                  words: "C, C++, RTOS, FreeRTOS, Firmware"
                },
                { 
                  role: "IOT", 
                  f: "THE INTEGRATOR", 
                  d: "The specialist who connects the device to the internet. Bridges hardware to the cloud and apps.",
                  words: "MQTT, WiFi, BLE, AWS IoT, OTA"
                }
              ].map((card, idx) => (
                <div key={idx} className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 flex flex-col shadow-sm">
                  <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest mb-1">{card.f}</div>
                  <h4 className="font-black text-slate-900 dark:text-white mb-3 text-sm">{card.role}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 mb-6 flex-grow leading-relaxed">{card.d}</p>
                  <div className="bg-slate-50 dark:bg-black/20 p-3 rounded-lg">
                    <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1">Keywords</div>
                    <p className="text-xs font-medium text-indigo-700 dark:text-indigo-400">{card.words}</p>
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Hardware Design: The Blueprint">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-t-4 border-indigo-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">PCB & Component Design</h3>
                <div className="space-y-4">
                  {[
                    { n: "Altium Designer", d: "The industry standard for professional PCB layout." },
                    { n: "Cadence/OrCAD", d: "Enterprise tools for high-speed, multi-layer boards." },
                    { n: "FPGA", d: "Programmable chips that act like custom hardware logic." },
                    { n: "EMI/EMC", d: "Regulatory standards ensure devices don't interfere." }
                  ].map((lvl, i) => (
                    <div key={i} className="flex justify-between items-center border-b dark:border-white/5 pb-2">
                       <span className="text-base font-bold text-indigo-700 dark:text-indigo-300">{lvl.n}</span>
                       <span className="text-xs text-slate-400 italic">"{lvl.d}"</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-t-4 border-indigo-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Microcontrollers & Protocols</h3>
                <div className="grid grid-cols-2 gap-3">
                  {["STM32 (ARM)", "ESP32", "CAN Bus", "UART/SPI/I2C", "Bluetooth (BLE)", "LoRaWAN"].map((tool, i) => (
                    <div key={i} className="p-2 bg-slate-50 dark:bg-black/20 rounded-lg text-sm font-mono text-center">
                      {tool}
                    </div>
                  ))}
                </div>
                <div className="mt-4 p-3 bg-indigo-50 dark:bg-indigo-900/10 rounded-lg">
                  <div className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest">Premium Signal</div>
                  <p className="text-base text-indigo-700 dark:text-indigo-300">"Signal Integrity, Power Electronics, Antenna Design"</p>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Vertical Specializations">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl mb-12 shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-blue-700 text-white uppercase text-xs font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Sector</th>
                    <th className="px-6 py-4">High Value Skills</th>
                    <th className="px-6 py-4">Signal Certification</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm text-slate-700 dark:text-slate-200">
                  {[
                    { t: "Automotive", d: "ISO 26262, AUTOSAR, CAN, ADAS", cert: "ASIL-D Experience" },
                    { t: "Medical", d: "IEC 62304, Safety Critical, FDA compliance", cert: "Medical Grade C" },
                    { t: "Industrial", d: "PLC, Modbus, Robustness, SCADA", cert: "Industrial IoT" },
                    { t: "Consumer", d: "Power optimization, BLE, Miniaturization", cert: "FCC/CE Compliance" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-indigo-50/20 dark:bg-white/[0.02]"}>
                      <td className="px-6 py-4 font-bold text-indigo-700 dark:text-indigo-400">{row.t}</td>
                      <td className="px-6 py-4 italic">{row.d}</td>
                      <td className="px-6 py-4 font-bold text-green-600 dark:text-green-400">{row.cert}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="The Recruiter Lens: Resume Translation">
            <div className="space-y-6">
              {[
                { 
                  line: "Embedded C, FreeRTOS, STM32, UART, SPI, GDB Debugging", 
                  eval: "MID-LEVEL EMBEDDED ENGINEER", 
                  desc: "Solid professional standard. Can ship production-grade devices.",
                  tag: "Standard"
                },
                { 
                  line: "Embedded C++, QNX, ISO 26262, CAN, ADAS Development", 
                  eval: "AUTOMOTIVE SPECIALIST", 
                  desc: "Premium. Knows safety standards for vehicles. High demand.",
                  tag: "Top Tier"
                },
                { 
                  line: "Embedded Linux, Yocto, Device Drivers, Kernel Programming", 
                  eval: "SYSTEMS / KERNEL ENGINEER", 
                  desc: "Rare. Works on the OS level of complex gateways and devices.",
                  tag: "Rare Skill"
                },
                { 
                  line: "Altium Designer, 4-layer PCB design, Signal Integrity", 
                  eval: "HARDWARE DESIGNER", 
                  desc: "Designs the board, doesn't necessarily write the code.",
                  tag: "Hardware"
                }
              ].map((ex, i) => (
                <div key={i} className="bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10 overflow-hidden shadow-sm flex flex-col md:flex-row">
                   <div className="md:w-1/3 bg-slate-50 dark:bg-white/[0.03] p-6 border-b md:border-b-0 md:border-r border-slate-100 dark:border-white/5">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">The Resume Line</div>
                      <p className="text-base italic font-bold text-indigo-800 dark:text-white leading-relaxed">"{ex.line}"</p>
                   </div>
                   <div className="p-6 flex-1 flex flex-col justify-center">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-indigo-700 dark:text-indigo-400 uppercase tracking-widest">{ex.eval}</span>
                        <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-black/20 text-slate-600 dark:text-slate-300 rounded font-medium">{ex.tag}</span>
                      </div>
                      <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic">"{ex.desc}"</p>
                   </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Mistakes & Red Flags">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { t: "The Hobbyist Trap", d: "Arduino and Raspberry Pi projects are for learning, not production. Look for pro toolchains (STM32, Keil)." },
                { t: "Hardware != Software", d: "A board designer might not be able to write the firmware. Clarify if they do both or just one." },
                { t: "Safety Certification", d: "For automotive/medical, knowing the code is only half the job. Knowing the safety standard is mandatory." },
                { t: "C is not C", d: "Embedded C (registers, memory) is a different mindset than C used in desktop software." },
                { t: "OTA and Security", d: "Commercial IoT requires over-the-air updates and device-level encryption. Check for these." },
                { t: "PCB Complexity", d: "Designing a 2-layer board is entry level. 8-layer, high-speed boards require senior expertise." }
              ].map((rf, i) => (
                <div key={i} className="p-5 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/20 rounded-xl flex flex-col h-full shadow-sm">
                  <div className="text-xs font-bold text-red-700 dark:text-red-400 uppercase tracking-widest mb-2 flex items-center gap-2">
                    <XCircle className="w-3 h-3" /> Red Flag {i + 1}
                  </div>
                  <h4 className="font-bold text-slate-900 dark:text-white mb-2 leading-tight">{rf.t}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic mt-auto border-t dark:border-white/5 pt-3">"{rf.d}"</p>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Quick Reference Card">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-200 uppercase text-xs font-bold">
                  <tr>
                    <th className="px-6 py-4">Term</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">What It Means</th>
                    <th className="px-6 py-4">Role it Maps To</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm text-slate-700 dark:text-slate-200">
                  {[
                    { t: "RTOS", c: "System", m: "Operating system with precise timing for tasks (FreeRTOS).", r: "Embedded Eng" },
                    { t: "Firmware", c: "Software", m: "The specific code that controls the hardware functions.", r: "Embedded / Firmware" },
                    { t: "CAN Bus", c: "Protocol", m: "The universal language used inside vehicles to talk.", r: "Automotive Eng" },
                    { t: "FPGA", c: "Hardware", m: "A chip that can be re-programmed to act like different circuits.", r: "Hardware / Digital" },
                    { t: "MQTT", c: "Protocol", m: "Lightweight protocol for devices to talk to the cloud.", r: "IoT Developer" },
                    { t: "OTA", c: "Process", m: "Over-the-air updates. Updating device software remotely.", r: "IoT / Embedded" },
                    { t: "Altium", c: "Tool", m: "The professional board for designing complex PCBs.", r: "Hardware Designer" },
                    { t: "ISO 26262", c: "Standard", m: "The safety rulebook for automotive software engineering.", r: "Auto Embedded" },
                    { t: "BLE", c: "Wireless", m: "Bluetooth Low Energy. For long-lasting wireless power.", r: "Consumer IoT" },
                    { t: "Yocto", c: "Linux", m: "Tool for building custom Linux for tiny devices.", r: "Embedded Linux" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-indigo-50/10 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-all"}>
                      <td className="px-6 py-4 font-bold text-indigo-600 dark:text-indigo-400">{row.t}</td>
                      <td className="px-6 py-4 text-xs uppercase font-bold opacity-50">{row.c}</td>
                      <td className="px-6 py-4 italic">{row.m}</td>
                      <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{row.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <footer className="pt-12 mt-12 border-t dark:border-white/10 flex flex-col items-center no-print">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white mb-2">Ready for the Module 9 Quiz?</h3>
              <p className="text-slate-600 dark:text-slate-200">Validate your understanding of Hardware, Embedded, and IoT systems.</p>
            </div>
            <button 
              onClick={handleStartQuiz}
              className="w-full md:w-auto bg-indigo-800 dark:bg-blue-400 text-white dark:text-black px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-indigo-500/20 dark:shadow-none"
            >
              Start Module 9 Quiz
              {savedScore !== undefined && (
                <span className="text-base bg-black/10 dark:bg-black/5 px-2 py-0.5 rounded-full ml-2">Last: {savedScore}/5</span>
              )}
            </button>
          </footer>
        </div>
      ) : moduleId === 10 ? (
        <div id="module-10-content" className="space-y-12 pb-20">
          <section className="bg-purple-50 dark:bg-purple-900/10 p-8 rounded-2xl border-l-4 border-purple-500">
            <p className="text-xl md:text-2xl text-blue-900 dark:text-blue-50 font-semibold md:leading-relaxed italic tracking-tight">
              "Blockchain, game development, low-code platforms, and robotic process automation are the specialized districts of the digital city — fascinating, lucrative, but requiring deep, narrow expertise that doesn't transfer easily."
            </p>
          </section>
          
          <CollapsibleSection title="Blockchain & Web3: The Financial District">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-t-4 border-purple-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4 text-sm">Ecosystems & Tech</h3>
                <div className="space-y-4">
                  {[
                    { n: "Solidity", d: "Primary language for Ethereum smart contracts." },
                    { n: "Rust", d: "High-performance language for Solana & Polkadot." },
                    { n: "DeFi", d: "Decentralized Finance — banking without banks." },
                    { n: "NFTs", d: "Digital ownership certificates for art/assets." }
                  ].map((lvl, i) => (
                    <div key={i} className="flex justify-between items-center border-b dark:border-white/5 pb-2">
                       <span className="text-base font-bold text-purple-700 dark:text-purple-300">{lvl.n}</span>
                       <span className="text-xs text-slate-400 italic">"{lvl.d}"</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-t-4 border-purple-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4 text-sm">Enterprise vs Public</h3>
                <div className="space-y-3">
                  {[
                    { s: "Public (Ethereum/Solana)", p: "Open, transparent, token-based." },
                    { s: "Enterprise (Hyperledger)", p: "Private, permissioned, B2B." },
                    { s: "Corda (R3)", p: "Financing & banking privacy." }
                  ].map((row, i) => (
                    <div key={i} className="flex flex-col text-sm border-b dark:border-white/5 pb-2">
                      <span className="font-bold text-purple-700 dark:text-purple-300 mb-1">{row.s}</span>
                      <span className="text-slate-400 italic">"{row.p}"</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Game Dev: The Studio Lot">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              {[
                { 
                  role: "UNITY (C#)", 
                  f: "MOBILE & INDIE", 
                  d: "The most popular engine for mobile and smaller studios. Versatile and quick.",
                  words: "Mobile, 2D/3D, C#"
                },
                { 
                  role: "UNREAL (C++)", 
                  f: "AAA & CONSOLE", 
                  d: "High-end graphics for PC and PlayStation/Xbox. Powerful and complex.",
                  words: "Photoreal, AAA, C++"
                },
                { 
                  role: "TECH ARTIST", 
                  f: "THE BRIDGE", 
                  d: "The hybrid who makes art look good through code and shaders. Rare and valuable.",
                  words: "Shaders, Pipeline, VFX"
                }
              ].map((card, idx) => (
                <div key={idx} className="bg-white dark:bg-white/10 p-5 rounded-xl border dark:border-white/10 flex flex-col shadow-sm">
                  <div className="text-[9px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest mb-1">{card.f}</div>
                  <h4 className="font-black text-slate-900 dark:text-white mb-2 text-sm">{card.role}</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-200 mb-4 flex-grow leading-relaxed">{card.d}</p>
                  <div className="bg-slate-50 dark:bg-black/20 p-2 rounded-lg">
                    <p className="text-[9px] font-medium text-purple-700 dark:text-purple-400">{card.words}</p>
                  </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Prefabs: Low-Code & RPA">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
              <div className="p-6 bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4 underline underline-offset-4 decoration-purple-500">Low-Code / No-Code</h3>
                <div className="space-y-4">
                  {[
                    { t: "Power Platform", d: "Microsoft's suite for citizen devs & enterprise apps." },
                    { t: "OutSystems", d: "Enterprise-grade low-code for complex systems." },
                    { t: "Mendix", d: "Siemens' platform for industrial and full-stack." }
                  ].map((f, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-1.5 shrink-0"></div>
                      <div className="text-base">
                        <span className="font-bold">{f.t}:</span> <span className="text-slate-600 dark:text-slate-300">{f.d}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="p-6 bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4 underline underline-offset-4 decoration-purple-500">RPA (Robot Process Automation)</h3>
                <div className="space-y-3">
                  {[
                    { s: "UiPath", l: "Industry Giant", p: "Leading" },
                    { s: "Automation Anywhere", l: "Cloud Native", p: "Core" },
                    { s: "Blue Prism", l: "Finance/Bank Focus", p: "Legacy" }
                  ].map((row, i) => (
                    <div key={i} className="flex justify-between items-center text-sm border-b dark:border-white/5 pb-2">
                      <span className="font-bold text-purple-700 dark:text-purple-300">{row.s}</span>
                      <span className="text-slate-400 italic">"{row.l}"</span>
                      <span className="font-bold text-green-600 dark:text-green-400 uppercase text-[9px]">{row.p}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Recruiter Resume Translation">
            <div className="space-y-6">
              {[
                { 
                  line: "Rust, Solana, Anchor, ZK-Circuits, Layer 2 bridges", 
                  eval: "ADVANCED WEB3 ENGINEER", 
                  desc: "Highly specialized. Beyond simple Solidity. Premium salary signal.",
                  tag: "Specialist"
                },
                { 
                  line: "Unity, Published Mobile Games, C#, Ad Integration", 
                  eval: "COMMERCIAL GAME DEV", 
                  desc: "Proven ability to ship consumer products. Good for local studios.",
                  tag: "Standard"
                },
                { 
                  line: "UiPath Admin, Orchestrator, IQ Bot, Process Analysis", 
                  eval: "RPA EXPERT", 
                  desc: "Process-heavy engineering. Focuses on automation ROI.",
                  tag: "Business Eng"
                }
              ].map((ex, i) => (
                <div key={i} className="bg-white dark:bg-white/10 rounded-2xl border dark:border-white/10 overflow-hidden shadow-sm flex flex-col md:flex-row">
                   <div className="md:w-1/3 bg-slate-50 dark:bg-white/[0.03] p-6 border-b md:border-b-0 md:border-r border-slate-100 dark:border-white/5">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">The Resume Line</div>
                      <p className="text-base italic font-bold text-purple-800 dark:text-white leading-relaxed">"{ex.line}"</p>
                   </div>
                   <div className="p-6 flex-1 flex flex-col justify-center">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-purple-700 dark:text-purple-400 uppercase tracking-widest">{ex.eval}</span>
                        <span className="text-xs px-2 py-0.5 bg-slate-100 dark:bg-black/20 text-slate-600 dark:text-slate-300 rounded font-medium">{ex.tag}</span>
                      </div>
                      <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed italic">"{ex.desc}"</p>
                   </div>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Quick Reference Card">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-200 uppercase text-xs font-bold">
                  <tr>
                    <th className="px-6 py-4">Term</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">What It Means</th>
                    <th className="px-6 py-4">Role it Maps To</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm text-slate-700 dark:text-slate-200">
                  {[
                    { t: "Solidity", c: "Blockchain", m: "The specific language for Ethereum smart contracts.", r: "Web3 Dev" },
                    { t: "RPA", c: "Automation", m: "Software robots mimicking human clicks to automate work.", r: "RPA Engineer" },
                    { t: "Unity", c: "Game Dev", m: "Engine for mobile and indie games using C#.", r: "Game Developer" },
                    { t: "Unreal", c: "Game Dev", m: "High-end engine for console games using C++.", r: "AAA Game Dev" },
                    { t: "Smart Contract", c: "Web3", m: "Self-executing digital agreement with no middleman.", r: "Web3 Eng" },
                    { t: "Power Apps", c: "Low-Code", m: "Microsoft's tool for building apps without heavy code.", r: "Power Platform" },
                    { t: "UiPath", c: "Tool", m: "The most common platform for robot automation.", r: "RPA Analyst" },
                    { t: "DeFi", c: "Web3", m: "Finance handled by software instead of banks.", r: "Blockchain Dev" },
                    { t: "Technical Artist", c: "Games", m: "The person who uses code to make art look better.", r: "Tech Artist" },
                    { t: "OutSystems", c: "Low-Code", m: "Enterprise solution for rapid app delivery.", r: "LC Architect" }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-purple-50/10 dark:bg-white/[0.02] hover:bg-slate-50 dark:hover:bg-white/5 transition-all"}>
                      <td className="px-6 py-4 font-bold text-purple-600 dark:text-purple-400">{row.t}</td>
                      <td className="px-6 py-4 text-xs uppercase font-bold opacity-50">{row.c}</td>
                      <td className="px-6 py-4 italic">{row.m}</td>
                      <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-200">{row.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <footer className="pt-12 mt-12 border-t dark:border-white/10 flex flex-col items-center no-print">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white mb-2">Ready for the Module 10 Quiz?</h3>
              <p className="text-slate-600 dark:text-slate-200">Validate your understanding of Specialized Domains like Blockchain, Gaming, and RPA.</p>
            </div>
            <button 
              onClick={handleStartQuiz}
              className="w-full md:w-auto bg-purple-800 dark:bg-blue-400 text-white dark:text-black px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-purple-500/20 dark:shadow-none"
            >
              Start Module 10 Quiz
              {savedScore !== undefined && (
                <span className="text-base bg-black/10 dark:bg-black/5 px-2 py-0.5 rounded-full ml-2">Last: {savedScore}/5</span>
              )}
            </button>
          </footer>
        </div>
      ) : moduleId === 11 ? (
        <div id="module-11-content" className="space-y-12 pb-20">
          <CollapsibleSection title="Understanding Engineering Levels">
            <p className="text-xl md:text-2xl text-blue-900 dark:text-blue-50 font-semibold md:leading-relaxed italic tracking-tight mb-8">
              "Engineering levels dictate autonomy, scope, and compensation. A 'Vice President' at a global bank might be a standard Senior Engineer at a tech startup. Do not just look at the title; look at the scope of impact."
            </p>
            
            <div className="space-y-6">
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-l-4 border-l-green-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">Junior / L3 (The Learner)</h3>
                <p className="text-base text-slate-700 dark:text-slate-200">Requires guidance. Given specific tasks to execute. Focuses on learning the codebase and best practices. Valuable for team growth but needs senior support.</p>
              </div>
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-l-4 border-l-blue-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">Mid-Level / L4 (The Executor)</h3>
                <p className="text-base text-slate-700 dark:text-slate-200">Independent contributor. Given a feature, they can build it without hand-holding. The backbone of most engineering teams.</p>
              </div>
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-l-4 border-l-purple-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">Senior / L5 (The Owner)</h3>
                <p className="text-base text-slate-700 dark:text-slate-200">Owns complex features or entire systems. Handles ambiguity (given a problem, defines the solution). Mentors juniors. High impact on code quality.</p>
              </div>
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-l-4 border-l-amber-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-2">Staff/Principal / L6+ (The Architect)</h3>
                <p className="text-base text-slate-700 dark:text-slate-200">Impact spans multiple teams or the entire company. Sets technical vision, resolves organizational bottlenecks, and designs highly scalable architecture. Extremely rare and highly paid.</p>
              </div>
            </div>
          </CollapsibleSection>

          <footer className="pt-12 mt-12 border-t dark:border-white/10 flex flex-col items-center no-print">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white mb-2">Ready for the Module 11 Quiz?</h3>
              <p className="text-slate-600 dark:text-slate-200">Test your understanding of engineering leveling.</p>
            </div>
            <button 
              onClick={handleStartQuiz}
              className="w-full md:w-auto bg-blue-600 dark:bg-blue-500 text-white px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-500/20 dark:shadow-none"
            >
              Start Module 11 Quiz
              {savedScore !== undefined && (
                <span className="text-base bg-black/10 dark:bg-black/5 px-2 py-0.5 rounded-full ml-2">Last: {savedScore}/5</span>
              )}
            </button>
          </footer>
        </div>
      
      ) : moduleId === 12 ? (
        <div id="module-12-content" className="space-y-12 pb-20">
          <section className="bg-amber-50 dark:bg-amber-900/10 p-8 rounded-2xl border-l-4 border-amber-500">
            <p className="text-xl md:text-2xl text-blue-900 dark:text-blue-50 font-semibold md:leading-relaxed italic tracking-tight">
              "A resume is not a story — it is evidence. Your job is to read between the lines, spot patterns, and know when something does not add up."
            </p>
          </section>
          
          <CollapsibleSection title="Technical Resume Analysis">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-t-4 border-amber-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">The Stack Coherence Test</h3>
                <p className="text-base text-slate-600 dark:text-slate-200 mb-4 italic">Confirm that technologies listed naturally work together.</p>
                <div className="space-y-4">
                  <div className="p-3 bg-green-50 dark:bg-green-900/10 rounded-lg border border-green-100 dark:border-green-900/20">
                    <div className="text-xs font-bold text-green-700 dark:text-green-300 uppercase mb-1">Coherent</div>
                    <p className="text-base font-medium">"React, Node, PostgreSQL, AWS, Docker"</p>
                  </div>
                  <div className="p-3 bg-red-50 dark:bg-red-900/10 rounded-lg border border-red-100 dark:border-red-900/20">
                    <div className="text-xs font-bold text-red-700 dark:text-red-300 uppercase mb-1">Suspicious</div>
                    <p className="text-base font-medium">"Java, PHP, React, SAP, Unity, Blockchain, SQL, 3 yrs exp"</p>
                  </div>
                </div>
              </div>
              <div className="bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm border-t-4 border-amber-500">
                <h3 className="font-bold text-slate-900 dark:text-white mb-4">Seniority Signals</h3>
                <div className="space-y-3">
                  {[
                    { s: "System Design", d: "Mentions architecture, scalability, trade-offs." },
                    { s: "Mentorship", d: "Mentions code reviews, leading teams, teaching." },
                    { s: "Business Context", d: "Mentions cost optimization, ROI, user impact." },
                    { s: "Tool Choice", d: "Discusses 'why' they chose X over Y." }
                  ].map((row, i) => (
                    <div key={i} className="flex flex-col text-sm border-b dark:border-white/5 pb-2">
                      <span className="font-bold text-amber-700 dark:text-amber-300 mb-1">{row.s}</span>
                      <span className="text-slate-400 italic">"{row.d}"</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Technical Sourcing Channels">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
              {[
                { n: "GitHub", d: "Evaluate original code and activity." },
                { n: "StackOverflow", d: "Check expertise via reputation/answers." },
                { n: "Twitter/X", d: "Find industry leaders and speakers." },
                { n: "Kaggle", d: "For top-tier Data & AI talent." }
              ].map((c, i) => (
                <div key={i} className="p-4 bg-slate-50 dark:bg-white/10 rounded-xl border dark:border-white/10 text-center">
                  <div className="font-black text-amber-600 dark:text-amber-400 mb-1 text-sm">{c.n}</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-tight">{c.d}</p>
                </div>
              ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Technical Interviewing (The Non-Tech Way)">
            <div className="space-y-4 mb-12">
               {[
                 { q: "Walk me through your most complex problem.", p: "Listen for architecture and trade-off discussions." },
                 { q: "What tool have you changed your mind about?", p: "Tests professional growth and intellectual honesty." },
                 { q: "How do you keep your skills current?", p: "Look for high-quality signals like blogs or open source." }
               ].map((item, i) => (
                 <div key={i} className="flex gap-4 p-5 bg-white dark:bg-white/10 border dark:border-white/10 rounded-2xl items-start">
                   <div className="w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 font-bold">?</div>
                   <div>
                     <p className="font-bold text-slate-900 dark:text-white mb-1">{item.q}</p>
                     <p className="text-base text-slate-600 dark:text-slate-300 italic">"Probe: {item.p}"</p>
                   </div>
                 </div>
               ))}
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Client Management: The Market Reality">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl mb-12 shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-purple-700 text-white uppercase text-xs font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4">Client Request</th>
                    <th className="px-6 py-4">The Reality Check</th>
                    <th className="px-6 py-4">Your Proposal</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm text-slate-700 dark:text-slate-200">
                  {[
                    { r: "'10 yrs of React + K8s'", f: "Tools didn't exist in production 10 years ago.", p: "Look for 5-7 years of deep production exp." },
                    { r: "'Senior skills, Junior budget'", f: "Top talent is 20-40% above this budget.", p: "Hire for potential or adjust seniority." },
                    { r: "'Unicorn (FE+BE+AI)'", f: "These domains are separate specializations.", p: "Split into 2 roles or prioritize one." }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-amber-50/20 dark:bg-white/[0.02]"}>
                      <td className="px-6 py-4 font-bold text-amber-700 dark:text-amber-400">{row.r}</td>
                      <td className="px-6 py-4 italic text-red-600 dark:text-red-400">{row.f}</td>
                      <td className="px-6 py-4 font-bold text-green-600 dark:text-green-400">{row.p}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <CollapsibleSection title="Quick Reference: Recruiter Terms">
            <div className="overflow-x-auto border border-slate-200 dark:border-white/10 rounded-xl overflow-hidden shadow-sm">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-200 uppercase text-xs font-bold">
                  <tr>
                    <th className="px-6 py-4">Term</th>
                    <th className="px-6 py-4">What It Means</th>
                    <th className="px-6 py-4">Recruiter Context</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200 dark:divide-white/10 text-sm text-slate-700 dark:text-slate-200">
                  {[
                    { t: "Notice Period", m: "Time between resignation and exit.", r: "Crucial for planning start dates." },
                    { t: "CTC / Variable", m: "Total compensation including bonuses.", r: "Often inflated; check the base salary." },
                    { t: "Buy-Back", m: "Current employer matching an offer.", r: "A major risk in closing deals." },
                    { t: "SDET", m: "Developer who builds test frameworks.", r: "Much more expensive than standard QA." },
                    { t: "Full-Stack", m: "Works on both Frontend and Backend.", r: "Vague; always clarify which tech stack." }
                  ].map((row, i) => (
                    <tr key={i} className={i % 2 === 0 ? "bg-white dark:bg-[#0f172a]" : "bg-amber-50/10 dark:bg-white/[0.02]"}>
                      <td className="px-6 py-4 font-bold text-amber-600 dark:text-amber-400">{row.t}</td>
                      <td className="px-6 py-4 italic">{row.m}</td>
                      <td className="px-6 py-4 font-medium">{row.r}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CollapsibleSection>

          <footer className="pt-12 mt-12 border-t dark:border-white/10 flex flex-col items-center no-print">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white mb-2">Ready for the Final Module Quiz?</h3>
              <p className="text-slate-600 dark:text-slate-200">Put your technical recruiting skills to the ultimate test.</p>
            </div>
            <button 
              onClick={handleStartQuiz}
              className="w-full md:w-auto bg-amber-600 dark:bg-amber-400 text-white dark:text-black px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-amber-500/20 dark:shadow-none"
            >
              Start Module 12 Quiz
              {savedScore !== undefined && (
                <span className="text-base bg-black/10 dark:bg-black/5 px-2 py-0.5 rounded-full ml-2">Last: {savedScore}/5</span>
              )}
            </button>
          </footer>
        </div>
      ) : moduleId === 13 ? (
        <div id="module-13-content" className="space-y-12 pb-20">
          <CollapsibleSection title="Developer Outreach Psychology">
            <p className="text-xl md:text-2xl text-blue-900 dark:text-blue-50 font-semibold md:leading-relaxed italic tracking-tight mb-8">
              "Great engineers receive dozens of recruiter messages every week. The generic 'I have a great opportunity' message is invisible to them. You must craft outreach that proves you are a peer, not a spammer."
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-bold text-slate-900 dark:text-white">What Annoys Developers ❌</h3>
                <ul className="list-disc pl-5 space-y-2 text-sm text-red-700 dark:text-red-400">
                  <li>Generic messages clearly sent to 500 people</li>
                  <li>Pitching a tech stack they don't use (e.g., sending Java roles to a JavaScript dev)</li>
                  <li>Refusing to share salary or remote work details upfront</li>
                  <li>Asking them to completely re-enter their resume into a portal before speaking</li>
                  <li>Over-hyping ("We are the Uber of X!") without technical context</li>
                </ul>
              </div>
              <div className="space-y-4">
                <h3 className="font-bold text-slate-900 dark:text-white">What Converts Developers ✅</h3>
                <ul className="list-disc pl-5 space-y-2 text-sm text-green-700 dark:text-green-400">
                  <li>Referencing a specific open-source project, blog post, or previous role of theirs</li>
                  <li>Clear, concise subject lines mentioning the tech stack and seniority</li>
                  <li>Upfront transparency on compensation ranges and remote policy</li>
                  <li>Focusing on the engineering challenges they will solve, not just company perks</li>
                  <li>Treating a "No" as a networking opportunity ("No problem, who is the smartest person you know that I should talk to?")</li>
                </ul>
              </div>
            </div>

            <div className="mt-8 bg-white dark:bg-white/10 p-6 rounded-xl border dark:border-white/10 shadow-sm">
              <h3 className="font-bold text-slate-900 dark:text-white mb-4">Anatomy of a Perfect Cold Message</h3>
              <div className="bg-slate-50 dark:bg-[#0f172a] p-6 rounded-xl border border-slate-100 dark:border-slate-800 text-sm font-mono text-slate-700 dark:text-slate-200 leading-relaxed shadow-inner">
                <p className="font-bold text-blue-800 dark:text-blue-400 space-y-1 pb-4 mb-4 border-b border-slate-200 dark:border-slate-800">Subject: Senior Backend Role (Go/K8s) at [Company] - Remote - ₹30-45 LPA</p>
                <div className="space-y-4">
                  <p>Hi [Name],</p>
                  <p>I saw the major refactor you led on the distributed caching layer at [Current Company]—really impressive work scaling that architecture.</p>
                  <p>My team at [Company] is tackling a similar challenge building a high-throughput transaction engine using Go and Kubernetes. Given your background, I wanted to see if you'd be open to a casual chat about how we're designing it.</p>
                  <p>Compensation is ₹30-45 LPA + equity, fully remote. Let me know if you are open to a quick intro!</p>
                </div>
              </div>
            </div>
          </CollapsibleSection>

          <footer className="pt-12 mt-12 border-t dark:border-white/10 flex flex-col items-center no-print">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white mb-2">Ready for the Module 13 Quiz?</h3>
              <p className="text-slate-600 dark:text-slate-200">Test your mastery of developer outreach.</p>
            </div>
            <button 
              onClick={handleStartQuiz}
              className="w-full md:w-auto bg-blue-600 dark:bg-blue-500 text-white px-12 py-5 rounded-2xl font-bold text-xl hover:scale-105 active:scale-95 transition-all shadow-xl shadow-blue-500/20 dark:shadow-none"
            >
              Start Module 13 Quiz
              {savedScore !== undefined && (
                <span className="text-base bg-black/10 dark:bg-black/5 px-2 py-0.5 rounded-full ml-2">Last: {savedScore}/5</span>
              )}
            </button>
          </footer>
        </div>
      
      ) : moduleId === 14 ? (
        <SalaryBenchmarkModule
          savedScore={savedScore}
          onStartQuiz={handleStartQuiz}
          onUpdateScore={onUpdateScore}
          onNavigateNext={onNavigateNext}
        />
      ) : (
        <div id="module-placeholder" className="py-20 text-center border-2 border-dashed border-slate-200 dark:border-white/10 rounded-2xl">
          <AlertCircle className="w-12 h-12 text-slate-200 dark:text-white/10 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-slate-400 dark:text-slate-200">Content for {module.topic} is coming next.</h3>
          <p className="text-base text-slate-400 dark:text-slate-200 mt-2">Proceed through the modules in sequence.</p>
        </div>
      )}
    </article>
  );
}

