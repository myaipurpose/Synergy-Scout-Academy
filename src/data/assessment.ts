import { QuizQuestion } from '../types';

export const ASSESSMENT_QUESTIONS: QuizQuestion[] = [
  {
    "id": 1,
    "question": "A resume says: 'Python, PySpark, Kafka, Airflow, Snowflake, built real-time pipelines processing 10TB daily.' What type of profile is this?",
    "options": [
      "Data Analyst who creates dashboards and reports",
      "Junior Data Scientist building simple machine learning models",
      "BI Developer using Power BI and Excel",
      "Senior Data Engineer handling massive scale and real-time data infrastructure"
    ],
    "correctIndex": 3,
    "explanation": "PySpark (distributed processing), Kafka (real-time streaming), Airflow (orchestration), and Snowflake (cloud data warehouse) at 10TB daily scale are senior data engineering signals. This is NOT an analyst, junior scientist, or BI role."
  },
  {
    "id": 2,
    "question": "A client says they need someone to 'monitor security alerts and respond to incidents 24/7.' Which role are they describing?",
    "options": [
      "Penetration Tester who legally breaks into systems",
      "GRC Compliance Manager who audits and writes policies",
      "SOC Analyst or Incident Responder who monitors and defends",
      "Security Architect who designs protection systems"
    ],
    "correctIndex": 2,
    "explanation": "Monitoring alerts and responding to incidents is the core mission of a Security Operations Center (SOC). SOC Analysts triage alerts; Incident Responders investigate and contain breaches."
  },
  {
    "id": 3,
    "question": "You receive a resume listing: 'Java, Python, React, Angular, Vue, SAP ABAP, Solidity, TensorFlow, Kubernetes, Tableau, Unity, Cisco CCNA, 3 years experience.' What should you do?",
    "options": [
      "Submit immediately as a senior full-stack architect",
      "Apply the Stack Coherence Test — ask which 3-5 technologies they used in production 8+ hours daily for 6+ months",
      "Ignore the resume entirely",
      "Ask them to get more certifications"
    ],
    "correctIndex": 1,
    "explanation": "This is classic keyword stuffing. 3 years is insufficient to master 12 deeply different technologies. The Stack Coherence Test reveals the real production stack."
  },
  {
    "id": 4,
    "question": "A hiring manager says: 'We need a senior full-stack developer with 10 years of React, 10 years of Node.js, and 10 years of Kubernetes.' What is the problem?",
    "options": [
      "This is unrealistic — React, Node.js (modern), and Kubernetes are too young for '10 years' to be common; also, equal depth in all is a unicorn profile",
      "They need to hire three people",
      "They are asking for reasonable experience levels",
      "They should lower their standards to 2 years each"
    ],
    "correctIndex": 0,
    "explanation": "React (2013), Node.js (2015), and Kubernetes (2015) make '10 years' extremely rare. Additionally, high depth in frontend, backend, AND infrastructure is a 'unicorn' profile."
  },
  {
    "id": 5,
    "question": "A resume says: 'AWS Solutions Architect Professional, Terraform, Kubernetes, EKS, GitHub Actions.' What level is this engineer?",
    "options": [
      "Senior — has enterprise architecture, containers, infrastructure as code, and modern CI/CD",
      "Junior — just learning the basics",
      "Not a technical role",
      "Mid-level — knows some cloud tools"
    ],
    "correctIndex": 0,
    "explanation": "AWS SA Pro is the highest AWS cert. Combined with Terraform, K8s, EKS, and GitHub Actions, this is a senior cloud/DevOps profile capable of enterprise automation."
  },
  {
    "id": 6,
    "question": "You need to find a 'Senior Salesforce Developer with Lightning Web Components and Apex experience.' Which search string is most effective?",
    "options": [
      "'CRM' AND 'developer' AND 'Java'",
      "'Salesforce' AND 'admin' AND 'certified'",
      "'Salesforce' AND 'consultant' AND 'FICO'",
      "'Salesforce Developer' AND ('Apex' OR 'LWC' OR 'Lightning Web Components') AND ('Platform Developer I' OR 'Platform Developer II')"
    ],
    "correctIndex": 3,
    "explanation": "'Salesforce Developer' narrows to coding. 'Apex' and 'LWC' are the specific dev skills. 'Platform Developer' certifications are strong developer signals."
  },
  {
    "id": 7,
    "question": "A candidate lists '.NET Framework, Windows Forms, SQL Server 2008' on their resume. A client needs a 'modern cloud-native .NET developer.' What should you check?",
    "options": [
      "If they also know modern .NET (Core/6/7/8), cloud (Azure), and microservices",
      "If they are willing to relocate",
      "If they know Java as well",
      "If they have a Microsoft certification"
    ],
    "correctIndex": 0,
    "explanation": "The listed stack is legacy. Modern .NET requires a paradigm shift (cross-platform, cloud-native, microservices). Always verify modern version knowledge."
  },
  {
    "id": 8,
    "question": "A resume shows: 'Go, Kubernetes, gRPC, Redis, microservices, 6 years, previously senior backend engineer at fintech.' What salary band should you expect in the Indian market?",
    "options": [
      "₹10-15 LPA (entry-level)",
      "₹35-60 LPA (senior range) — high-performance distributed systems engineering commands premium",
      "₹15-25 LPA (mid-range)",
      "₹8-12 LPA (junior range)"
    ],
    "correctIndex": 1,
    "explanation": "Go + K8s + gRPC in fintech is a premium high-performance stack. This combination is rare and commands significantly higher salaries in the Indian market."
  },
  {
    "id": 9,
    "question": "A resume says: 'Workday HCM, Compensation, Advanced Reporting, EIB integrations, 5 years.' What makes this profile valuable?",
    "options": [
      "They have a rare combination of functional (HCM, Comp) and technical (Reporting, EIB) Workday skills",
      "They know basic HR setup",
      "They only know one thing",
      "They are a beginner"
    ],
    "correctIndex": 0,
    "explanation": "HCM/Comp are functional; Reporting/EIB are technical. Having both sides is rare—most specialists do only one. This hybrid profile is highly valuable."
  },
  {
    "id": 10,
    "question": "A candidate has 'CEH, Nmap, basic vulnerability scanning, Nessus, looking to transition into security.' A client needs an 'experienced penetration tester.' What should you do?",
    "options": [
      "Tell the client to hire a SOC analyst instead",
      "Look for a different candidate — CEH is entry-level; lacks hands-on OSCP and consulting experience",
      "Submit them — they have security certifications",
      "Ask them to get OSCP before interviewing"
    ],
    "correctIndex": 1,
    "explanation": "CEH is theoretical. Professional pentesting requires hands-on mastery (OSCP) and exploit experience. This is an aspiring junior, not an experienced tester."
  },
  {
    "id": 11,
    "question": "A job posting requires: 'Java, JavaScript, SAP FICO, Blockchain, TensorFlow, Unity, 2 years experience.' What is wrong?",
    "options": [
      "They need to hire remotely",
      "The salary is too low",
      "The location is not specified",
      "This is keyword stuffing — no single person has meaningful depth in all these unrelated fields in 2 years"
    ],
    "correctIndex": 3,
    "explanation": "These technologies span backend, frontend, ERP, web3, ML, and gaming. Mastering even two deeply in 2 years is tough. This hiring manager needs education."
  },
  {
    "id": 12,
    "question": "A candidate has 'CISA, ISO 27001 Lead Auditor, SOC 2 Type II experience.' A client needs a 'security engineer to configure firewalls and deploy EDR.' What should you do?",
    "options": [
      "Submit them — they have security experience",
      "Ask them to learn firewall configuration over the weekend",
      "Look for a different candidate — this is GRC/compliance, not hands-on technical security engineering",
      "Tell the client to hire for compliance instead"
    ],
    "correctIndex": 2,
    "explanation": "CISA/ISO/SOC2 are GRC (Management/Auditing) skills. Configuring firewalls is technical engineering. They are different careers with different mindsets."
  },
  {
    "id": 13,
    "question": "A client needs an 'iOS developer with SwiftUI.' A resume lists: 'React Native, Flutter, 4 years.' What should you do?",
    "options": [
      "Look for a different candidate — React Native/Flutter is cross-platform; SwiftUI is native iOS specific",
      "Submit immediately — they have mobile experience",
      "Tell the client to hire for Android instead",
      "Ask them to learn Swift over the weekend"
    ],
    "correctIndex": 0,
    "explanation": "Cross-platform and native iOS are different specializations. This resume shows no native Swift/SwiftUI evidence. Clarify if the client accepts cross-platform."
  },
  {
    "id": 14,
    "question": "A client needs 'IoT sensors, LoRaWAN, AWS IoT Core, predictive analytics.' What type of IoT engineer do they actually need?",
    "options": [
      "A blockchain developer",
      "A full-stack IoT architect who understands device, connectivity, cloud, and data — or multiple specialists",
      "A hardware engineer who designs circuit boards",
      "A mobile app developer"
    ],
    "correctIndex": 1,
    "explanation": "This spans device, wireless connectivity (LoRaWAN), cloud management (AWS), and data science. It requires a high-level architect or a structured team."
  },
  {
    "id": 15,
    "question": "A hiring manager rejects 20 candidates for a 'Blockchain Architect' role with 5 yrs Solidity + 5 yrs Hyperledger + CISSP + Equity-only. Your best response?",
    "options": [
      "Tell them blockchain is a fad",
      "Lower the requirements without telling them",
      "Keep searching — the right candidate exists somewhere",
      "Educate them that this is unrealistic: 5yr Solidity is extremely rare, stack mix is rare, CISSP irrelevant for dev, equity-only filters out stable talent"
    ],
    "correctIndex": 3,
    "explanation": "Recruiters must intervene when processes fail. This profile is a unicorn with mismatched certs and poor comp. Professional duty is to educate and adjust."
  }
];
