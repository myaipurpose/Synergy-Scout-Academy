/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, useRef } from "react";
import { 
  Play, BookOpen, Shield, HelpCircle, Lock, Award, 
  MessageSquare, ChevronRight, User, AlertCircle, RefreshCw, 
  Check, ArrowLeft, Star, Clock, Trophy, CheckCircle, HelpCircle as HelpIcon,
  ChevronDown, ChevronUp, Search
} from "lucide-react";

// Scenario Type Interface
export interface Character {
  name: string;
  role: string;
  avatar: string;
  personality: string;
}

export interface ConversationMsg {
  id: string;
  speaker: string;
  text: string;
  type: "question" | "user-response";
  placeholder?: string;
  maxChars?: number;
}

export interface RubricItem {
  criterion: string;
  weight: number;
  goodExample: string;
  badExample: string;
  feedback: string;
  goodKeywords: string[];
  badKeywords: string[];
}

export interface Scenario {
  id: string;
  moduleId: string;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedTime: string;
  context: string;
  characters: Character[];
  scenarioType: "intake" | "candidate-screening" | "salary-negotiation" | "requirement-clarification";
  conversation: ConversationMsg[];
  rubric: RubricItem[];
  feedbackTemplate: {
    excellent: string;
    good: string;
    needsWork: string;
    poor: string;
  };
}

// User progress storage interface 
interface ScenarioProgressItem {
  status: "not-started" | "in-progress" | "completed";
  score: number | null;
  feedbackSeen: boolean;
  history?: {
    userResponses: string[];
    score: number;
    timestamp: string;
  }[];
}

interface ScenarioPracticeBankProps {
  completedModuleIds: number[];
  onSelectModule?: (id: number) => void;
}

// Hardcoded 10 scenarios (m0 - m9)
export const SCENARIOS: Scenario[] = [
  {
    id: "s0",
    moduleId: "m0",
    title: "The CTO Intake Meeting",
    difficulty: "Beginner",
    estimatedTime: "8 min",
    context: "You're a new technical recruiter at a Series B fintech startup. The CTO, Raj, needs a Senior Frontend Engineer. You've never run a technical intake before.",
    characters: [
      { name: "Raj", role: "CTO", avatar: "👨‍💻", personality: "Direct, slightly impatient, values technical depth" }
    ],
    scenarioType: "intake",
    conversation: [
      {
        id: "msg1",
        speaker: "Raj",
        text: "I need someone who knows React inside and out. But honestly, the last recruiter sent me a 'React developer' who didn't know what hooks were. Can you actually vet for this?",
        type: "question"
      },
      {
        id: "msg2",
        speaker: "Recruiter",
        text: "",
        type: "user-response",
        placeholder: "Formulate your response to Raj about React hooks...",
        maxChars: 300
      }
    ],
    rubric: [
      {
        criterion: "Demonstrates understanding of React hooks",
        weight: 30,
        goodExample: "I understand hooks are a core React pattern for state and lifecycle. I'll verify candidates can explain useState vs useEffect and show examples in their GitHub.",
        badExample: "Don't worry, I'll make sure they know React.",
        feedback: "Specificity builds trust. Name the technical concept and your verification method.",
        goodKeywords: ["hook", "usestate", "useeffect", "state", "lifecycle", "github", "vetted", "pattern"],
        badKeywords: ["dont worry", "make sure", "honest", "promise"]
      },
      {
        criterion: "Acknowledges past failure without being defensive",
        weight: 25,
        goodExample: "I hear your frustration. That gap falls on us — let me fix the intake process so we catch that earlier.",
        badExample: "That wasn't my fault, I wasn't here then.",
        feedback: "Own the process, not the blame. Hiring managers want partners, not excuses.",
        goodKeywords: ["understand", "hear", "frustrat", "apolog", "improve", "gap", "fix", "earlier"],
        badKeywords: ["my fault", "not me", "wasnt me", "excuse", "blame"]
      },
      {
        criterion: "Asks clarifying technical questions",
        weight: 25,
        goodExample: "Beyond hooks, what's your stack? TypeScript? Next.js? State management?",
        badExample: "Got it, React senior, ₹25 LPA budget, anything else?",
        feedback: "Dig deeper. A 5-minute intake saves 5 hours of bad sourcing.",
        goodKeywords: ["typescript", "next", "redux", "context", "state", "stack", "version", "architecture"],
        badKeywords: ["budget", "money", "salary", "anything else"]
      },
      {
        criterion: "Sets expectations for timeline and process",
        weight: 20,
        goodExample: "I'll have 3 profiles by Thursday, but I'll send you the intake summary for approval within 2 hours.",
        badExample: "I'll get right on it!",
        feedback: "Specific timelines show professionalism and reduce follow-up anxiety.",
        goodKeywords: ["thursday", "timeline", "pipeline", "profile", "by", "today", "tomorrow", "update"],
        badKeywords: ["asap", "get right", "fast", "soon"]
      }
    ],
    feedbackTemplate: {
      excellent: "Raj nods. 'Okay, you actually listened. Let's do this.' He opens his calendar.",
      good: "Raj pauses. 'Better than the last guy. But push harder on the technical questions next time.'",
      needsWork: "Raj sighs. 'Look, I don't have time to train recruiters on React basics. Read up and come back.'",
      poor: "Raj stands up. 'I'll handle this myself. Let me know when someone senior is available.'"
    }
  },
  {
    id: "s1",
    moduleId: "m1",
    title: "The 'Full Stack' Trap",
    difficulty: "Beginner",
    estimatedTime: "10 min",
    context: "A startup founder wants a 'full-stack engineer' to build a complex distributed financial trading platform. However, their budget is limited, and they are expecting backend system design at a junior frontend salary.",
    characters: [
      { name: "Marcus", role: "Founder", avatar: "🚀", personality: "Ambitious, cost-conscious, technical but unrealistic" }
    ],
    scenarioType: "requirement-clarification",
    conversation: [
      {
        id: "msg1",
        speaker: "Marcus",
        text: "We just need a full-stack warrior. Fast. Knows TypeScript, React, Postgres, Kubernetes, WebSockets, high-frequency caching, and Docker. Budget is ₹12 LPA. That should be plenty for someone with 3 years of experience, right?",
        type: "question"
      },
      {
        id: "msg2",
        speaker: "Recruiter",
        text: "",
        type: "user-response",
        placeholder: "Reflect back the role realities and discuss specialization alignment...",
        maxChars: 300
      }
    ],
    rubric: [
      {
        criterion: "Educates on the market rate for specialized stack roles",
        weight: 35,
        goodExample: "For WebSockets, Kubernetes, high-frequency data engines, ₹12 LPA is significantly below market. A backend developer with these scaling skills alone usually commands ₹35 LPA+.",
        badExample: "That is way too cheap. No one will work for that.",
        feedback: "Presenting real market figures validates your consulting authority.",
        goodKeywords: ["market", "rate", "salary", "compensation", "below", "demand", "above", "140", "150", "average"],
        badKeywords: ["cheap", "greedy", "no one", "impossible"]
      },
      {
        criterion: "Advises separating frontend from heavy distributed infrastructure",
        weight: 30,
        goodExample: "We should prioritize. Are we building the real-time core distributed database trading index, or the user-facing dashboards first? This defines if we need a specialist.",
        badExample: "Let's find someone who can just do everything fast.",
        feedback: "Help full-stack seekers separate core server scaling from standard UI builders.",
        goodKeywords: ["dashboard", "prioritize", "split", "frontend", "backend", "focus", "core", "infrastructure"],
        badKeywords: ["everything", "do it all", "all-in-one"]
      },
      {
        criterion: "Suggests alternative sourcing plans (contracting, equity, or training)",
        weight: 20,
        goodExample: "If the salary is firm, we could offer significant equity, look for contractors, or hire a junior and expect slower delivery timelines.",
        badExample: "We should just give up.",
        feedback: "Always provide proactive avenues when telling a manager 'no'.",
        goodKeywords: ["equity", "stock", "contract", "timeline", "junior", "alternative", "option", "freelance"],
        badKeywords: ["cannot", "give up", "cant help", "quit"]
      },
      {
        criterion: "Professional, collaborative, and non-confrontational phrasing",
        weight: 15,
        goodExample: "I want to help you scale safely and hit this launch. Let's optimize this strategy to attract proper engine engineers.",
        badExample: "You are being completely ridiculous.",
        feedback: "Keep it client-focused. Your goal is alignment, not winning an argument.",
        goodKeywords: ["help", "scale", "optimize", "strategy", "deliver", "partner", "collaborate"],
        badKeywords: ["ridiculous", "crazy", "stupid", "unrealistic"]
      }
    ],
    feedbackTemplate: {
      excellent: "Marcus rubs his temples. 'Wow, those rates are tough, but you're right. Let's focus on backend caching specialists first.'",
      good: "Marcus frowns. 'Okay, maybe we trim down Kubernetes for now. Let's source React/Node devs at ₹16 LPA with equity.'",
      needsWork: "Marcus grunts. 'Let's just search anyway. If we get nobody in two weeks, we'll talk budget.'",
      poor: "Marcus logs off. 'I'll hire off Upwork. You're telling me what I can't do instead of trying.'"
    }
  },
  {
    id: "s2",
    moduleId: "m2",
    title: "SAP vs Salesforce Confusion",
    difficulty: "Intermediate",
    estimatedTime: "8 min",
    context: "An IT Director at a major logistics firm submits a request for an 'ERP Developer'. However, in their requirements document, they talk heavily about CRM, leads, and customer sales pipelines.",
    characters: [
      { name: "Diana", role: "IT Director", avatar: "👩‍💼", personality: "Structured, values business logic, uses enterprise jargon loosely" }
    ],
    scenarioType: "requirement-clarification",
    conversation: [
      {
        id: "msg1",
        speaker: "Diana",
        text: "We need an ERP developer to overhaul our customer pipeline, track lead conversions, and manage our sales team accounts. We are currently looking at Salesforce specialists. Can you send us some solid SAP Abap engineers?",
        type: "user-response",
        placeholder: ""
      },
      {
        id: "msg2",
        speaker: "Diana",
        text: "My apologies, we just need the system live immediately. SAP Abap, Salesforce, aren't they both the same enterprise-grade platforms? Why shouldn't we just find someone who does both?",
        type: "question" // Act as the main prompt
      },
      {
        id: "msg3",
        speaker: "Recruiter",
        text: "",
        type: "user-response",
        placeholder: "Define the fundamental split between ERP and CRM to Diana...",
        maxChars: 300
      }
    ],
    rubric: [
      {
        criterion: "Identifies CRM (Salesforce) vs ERP (SAP) platform difference",
        weight: 35,
        goodExample: "Salesforce is a CRM focused on sales pipelines and customer leads. SAP is an ERP focused on back-office operations like supply chain and finance. They are completely separate software platforms.",
        badExample: "Yes, they are the same.",
        feedback: "Differentiate front-office CRM platforms from core operational ERP backbones.",
        goodKeywords: ["crm", "erp", "salesforce", "sap", "inventory", "supply chain", "sales", "front", "back", "difference"],
        badKeywords: ["same", "identical", "both fine", "dont mind"]
      },
      {
        criterion: "Warns about Platform Specificity Lock-in",
        weight: 30,
        goodExample: "Enterprise developers are highly specialized. An SAP developer (using ABAP) does not possess Salesforce (using Apex) skills; finding a developer competent in both is extremely rare.",
        badExample: "No, a good programmer can learn both in a weekend.",
        feedback: "Point out that enterprise platform developers are rarely cross-functional.",
        goodKeywords: ["lock", "specialized", "abap", "apex", "separate", "different", "ecosystem", "rare"],
        badKeywords: ["weekend", "easy", "both", "generalist"]
      },
      {
        criterion: "Asks about standard integrations over development",
        weight: 20,
        goodExample: "Are you planning to integrate Salesforce to pass logs into an existing SAP database? That requires an integration architect, which is a different profile.",
        badExample: "I'll look for an SAP developer who can do Apex.",
        feedback: "Ask if they want to build cross-platform integrations rather than writing core ABAP code.",
        goodKeywords: ["integrate", "integration", "api", "flow", "bridge", "mulesoft", "middleware"],
        badKeywords: ["dual developer", "hybrid developer"]
      },
      {
        criterion: "Suggests correct sourcing action path",
        weight: 15,
        goodExample: "If you are focusing on sales leads, we should draft a pure Salesforce Developer description and source for Apex specialists.",
        badExample: "We can skip this module and just search both keywords.",
        feedback: "Lock down the actual system target before starting source sprints.",
        goodKeywords: ["salesforce developer", "apex", "source", "separate roles", "focus", "lead", "specialize"],
        badKeywords: ["either", "both keywords", "mix"]
      }
    ],
    feedbackTemplate: {
      excellent: "Diana opens her eyes. 'Ah! I see. Our core ERP database connects to Salesforce. We need a Salesforce dev, not an SAP dev. Glad we cleared that up.'",
      good: "Diana nods. 'Agreed. Sourcing details matter. Let's look for a dedicated Salesforce Developer.'",
      needsWork: "Diana seems confused. 'We just want someone to help with both. Fine, let's start with Salesforce and see.'",
      poor: "Diana is annoyed. 'They're just computers. I'll ask another agency that's more flexible.'"
    }
  },
  {
    id: "s3",
    moduleId: "m3",
    title: "The JavaScript Framework Debate",
    difficulty: "Intermediate",
    estimatedTime: "9 min",
    context: "You're screening a frontend candidate for a critical React component developer role. They are outstanding, but their entire portfolio is in Vue.js. The hiring manager is skeptical.",
    characters: [
      { name: "Sven", role: "Hiring Manager", avatar: "🧔", personality: "Skeptical, strict, very focused on specific framework experience" }
    ],
    scenarioType: "candidate-screening",
    conversation: [
      {
        id: "msg1",
        speaker: "Sven",
        text: "I looked at the candidate's GitHub. It's all Vue! We are a React shop building complex stateful apps with context APIs and server rendering. I don't have time to teach someone how React works.",
        type: "question"
      },
      {
        id: "msg2",
        speaker: "Recruiter",
        text: "",
        type: "user-response",
        placeholder: "Advocate for core JS competency and fast ramp-up mapping...",
        maxChars: 300
      }
    ],
    rubric: [
      {
        criterion: "Highlights transferable core JavaScript / TypeScript skills",
        weight: 35,
        goodExample: "Both React and Vue are modern JS UI frameworks. They both rely on DOM optimization, Component architecture, and state. A dev who knows Vue inside out knows JS patterns and will adapt to React inside two weeks.",
        badExample: "React and Vue are basically identical, they won't even notice a difference.",
        feedback: "Stress that vanilla JavaScript / TypeScript foundations are much more important than surface syntax.",
        goodKeywords: ["javascript", "typescript", "framework", "transfer", "fundamental", "component", "dom", "pattern", "logic"],
        badKeywords: ["identical", "same thing", "easy", "meaningless"]
      },
      {
        criterion: "Acknowledges React-specific nuances (state, hooks) to build credibility",
        weight: 30,
        goodExample: "They will need to learn React's Hook model and virtual DOM diffing explicitly, but their deep comprehension of state management principles translates perfectly.",
        badExample: "Hooks are just typical functions anyway.",
        feedback: "Show the HM you understand React's distinct design to validate their concerns.",
        goodKeywords: ["hook", "state management", "props", "virtual dom", "diffing", "render", "context", "learn"],
        badKeywords: ["just functions", "no difference"]
      },
      {
        criterion: "Proposes a lightweight practical verification check",
        weight: 20,
        goodExample: "Let's give them a small 1-hour React take-home test. If they can build a stateful component in React using hooks, we prove they can cross-train fast.",
        badExample: "Let's just hire them and hope they learn.",
        feedback: "De-risk transferable skill cases with short, targeted technical tests.",
        goodKeywords: ["test", "exercise", "take-home", "challenge", "component", "prove", "verify", "1-hour"],
        badKeywords: ["hire and see", "hope", "pray"]
      },
      {
        criterion: "Leverages the candidate's strong architectural achievements",
        weight: 15,
        goodExample: "Their Vue projects solved complex rendering lag and API polling. That level of system architecture and performance optimization is what we are missing.",
        badExample: "They are cheap and friendly.",
        feedback: "Connect their existing success to the client's engineering pain points.",
        goodKeywords: ["perform", "architect", "scale", "render", "optimize", "lag", "api", "portfolio", "complex"],
        badKeywords: ["nice", "cheap", "agreeable"]
      }
    ],
    feedbackTemplate: {
      excellent: "Sven considers this. 'True. JavaScript chops over framework syntax is a good point. Let's do a fast 45-minute React test.'",
      good: "Sven nods slowly. 'Okay, if they can show they understand hooks, I'll talk to them. Send them over.'",
      needsWork: "Sven is dubious. 'I guess... but if they struggle, we are cutting them. I'll look at the interview.'",
      poor: "Sven sighs. 'No. I've been burned by Vue devs trying to write React before. React only, please.'"
    }
  },
  {
    id: "s4",
    moduleId: "m4",
    title: "DevOps or SRE?",
    difficulty: "Advanced",
    estimatedTime: "10 min",
    context: "A client's infrastructure department is facing massive deployment bottlenecks. They submit a requisition for a 'Senior DevOps Developer'. However, they also mention 99.99% uptime, error budgets, and post-mortems.",
    characters: [
      { name: "Elena", role: "VP Infrastructure", avatar: "☁️", personality: "Analytical, metrics-driven, under high pressure from outages" }
    ],
    scenarioType: "requirement-clarification",
    conversation: [
      {
        id: "msg1",
        speaker: "Elena",
        text: "We keep having platform crashes, and deployment cycles take 3 days. We need a 'DevOps Engineer' to fix our automation, write Terraform, and maintain a 99.99% system SLA while managing error budgets. Are these roles the same or am I mislabeling this?",
        type: "question"
      },
      {
        id: "msg2",
        speaker: "Recruiter",
        text: "",
        type: "user-response",
        placeholder: "Parse out Elena's needs. Clarify DevOps culture vs. SRE practices...",
        maxChars: 300
      }
    ],
    rubric: [
      {
        criterion: "Defines the exact operational distinction (DevOps vs SRE)",
        weight: 35,
        goodExample: "DevOps focuses on the automation of CI/CD pipelines and deployment speed. SRE (Site Reliability Engineering) is a software engineering approach to operations, explicitly focused on reliability, SLA, and error budgets.",
        badExample: "They are identical names for a systems administrator.",
        feedback: "Acknowledge that SRE is a specific implementation of DevOps principles focusing on production runtime and availability metrics.",
        goodKeywords: ["devops", "sre", "reliability", "pipeline", "ci/cd", "deployment", "uptime", "availability", "operate", "difference"],
        badKeywords: ["sysadmin", "same thing", "identical", "no difference"]
      },
      {
        criterion: "Identifies the core issues based on Elena's metrics",
        weight: 30,
        goodExample: "Your 3-day deployment indicates a pipeline and CI/CD issue (DevOps territory), while the crashes and SLA management indicate a reliability/monitoring issue (SRE territory).",
        badExample: "You just need any Cloud developer to fix files.",
        feedback: "Map their specific struggles (sluggish delivery vs. system failures) to the respective specialties.",
        goodKeywords: ["pipeline", "deployment", "crashes", "sla", "ci", "cd", "reduc", "bottleneck", "delivery"],
        badKeywords: ["files", "fix system", "admin"]
      },
      {
        criterion: "Proposes profiling alternatives depending on priority",
        weight: 20,
        goodExample: "If the top priority is preventing outages and managing error budgets, we need an SRE (who writes system code). If it is automating builds, a DevOps Engineer is better aligned.",
        badExample: "I'll try to find a cheap hybrid developer.",
        feedback: "Help the client structure their hiring hierarchy by prioritizing their immediate pain points.",
        goodKeywords: ["sre", "devops", "reliability", "automate", "priorit", "focus", "choose", "hiring"],
        badKeywords: ["cheap developer", "hybrid"]
      },
      {
        criterion: "Identifies key toolchains (Terraform, Kubernetes, Monitoring)",
        weight: 15,
        goodExample: "Both roles will use Terraform and Kubernetes, but an SRE will bring heavy Prometheus, Datadog, or custom Python/Go automation expertise for reliability telemetry.",
        badExample: "They both use computers and servers.",
        feedback: "Mentioning infrastructure metrics software show deep technical alignment.",
        goodKeywords: ["terraform", "kubernetes", "prometheus", "datadog", "monitoring", "telemetry", "python", "go"],
        badKeywords: ["servers", "computers", "hosting"]
      }
    ],
    feedbackTemplate: {
      excellent: "Elena's eyes light up. 'That is the clearest distinction I've ever heard. Our immediate fire is reliability — let's target an SRE first.'",
      good: "Elena nods. 'Ah, SRE is exactly what we need for error budgets. Let's adjust the job posting.'",
      needsWork: "Elena shrugs. 'Let's just look for someone who has both keywords. Speed is everything.'",
      poor: "Elena is confused. 'You're splitting hairs. I just want a cloud person who can scale servers.'"
    }
  },
  {
    id: "s5",
    moduleId: "m5",
    title: "The 'AI Engineer' Mirage",
    difficulty: "Advanced",
    estimatedTime: "11 min",
    context: "A non-technical product manager at a growing health-tech startup wants to hire an 'AI Specialist' to add medical NLP diagnostics. They offer a junior salary, expecting custom model training from scratch.",
    characters: [
      { name: "Dev", role: "Product Manager", avatar: "🧠", personality: "Enthusiastic, buzzword-heavy, budget-restricted" }
    ],
    scenarioType: "salary-negotiation",
    conversation: [
      {
        id: "msg1",
        speaker: "Dev",
        text: "We want to train a custom LLM model on medical files to auto-diagnose skin rashes. Budget is ₹15 LPA. We need someone with a PhD or 5 years in Machine Learning and PyTorch. Can we find this in Bangalore?",
        type: "question"
      },
      {
        id: "msg2",
        speaker: "Recruiter",
        text: "",
        type: "user-response",
        placeholder: "Advocate for budget realities and suggest API integration alternatives...",
        maxChars: 300
      }
    ],
    rubric: [
      {
        criterion: "Asserts reality of Deep Learning / ML compensation budgets",
        weight: 35,
        goodExample: "An ML scientist capable of training models from scratch commands ₹45 LPA+ in Bangalore. At ₹15 LPA, you are far below market rate for PhD-level PyTorch specialists.",
        badExample: "That budget is fine, we can find some interns.",
        feedback: "AI research and customization demand top-tier budgets. Never encourage hiring managers to expect PhDs for entry-level payment.",
        goodKeywords: ["compensation", "salary", "200", "sf", "market", "scarc", "budget", "underpaid", "pytorch", "phd"],
        badKeywords: ["fine", "plenty", "intern"]
      },
      {
        criterion: "Distinguishes API wrappers / prompt engineering from training from scratch",
        weight: 30,
        goodExample: "Training LLMs from scratch requires massive computing budgets and PhD expertise. Utilizing existing models via OpenAI or Gemini APIs requires a standard frontend/backend engineer, which matches your budget.",
        badExample: "We can just code our own ChatGPT on a laptop.",
        feedback: "Make them realize that using third-party APIs is dramatically cheaper than local training.",
        goodKeywords: ["api", "gemini", "openai", "wrapper", "pre-trained", "existing model", "rag", "integration"],
        badKeywords: ["scratch", "train our own", "laptop", "easy code"]
      },
      {
        criterion: "Identifies regulatory risk in health tech diagnostics",
        weight: 20,
        goodExample: "Medical diagnostics carry high FDA compliance and security risks. Setting up static deterministic algorithms or simple diagnostic integrations is safer for a junior developer.",
        badExample: "Don't worry, the AI will make no mistakes.",
        feedback: "Health-tech ML has severe regulatory liability; suggest risk mitigation.",
        goodKeywords: ["medical", "liability", "fda", "diagnose", "compliance", "regulation", "risk", "errors"],
        badKeywords: ["no risk", "safe", "perfect"]
      },
      {
        criterion: "Offers a realistic, immediate next step solution",
        weight: 15,
        goodExample: "Let's hire a senior Node/Python backend developer who can call pre-trained medical APIs. That matches ₹25-30 LPA and delivers the MVP in weeks.",
        badExample: "Increase the budget to ₹1 Cr immediately.",
        feedback: "Provide a pivot from research-intensive ML to standard software integrations.",
        goodKeywords: ["node", "python", "backend developer", "api integration", "mvp", "pre-trained", "alternative"],
        badKeywords: ["500", "million"]
      }
    ],
    feedbackTemplate: {
      excellent: "Dev blinks. 'Oh. Training from scratch costs millions anyway. Let's just use existing APIs and hire a solid software developer instead.'",
      good: "Dev nods. 'Ah, the API route is much cheaper and faster. Let's look for backend developers with API experience.'",
      needsWork: "Dev is hesitant. 'But the investors want to hear custom AI. Can we find a graduate student?'",
      poor: "Dev waves his hand. 'No, we want real generative ML. I'll find a co-founder who works for equity.'"
    }
  },
  {
    id: "s6",
    moduleId: "m6",
    title: "Security Clearance Chaos",
    difficulty: "Intermediate",
    estimatedTime: "7 min",
    context: "You are sourcing for an active federal security role that requires both a valid 'Top Secret / SCI' clearance and an active CISSP credential. The candidate is brilliant, holds a CISSP, but lacks any government clearance.",
    characters: [
      { name: "Jim", role: "Hiring Manager", avatar: "🛡️", personality: "By-the-book, strict, defense analyst" }
    ],
    scenarioType: "candidate-screening",
    conversation: [
      {
        id: "msg1",
        speaker: "Jim",
        text: "The candidate's tech profile is perfect. They have CISSP, network defense, intrusion logging. But they don't have an active TS/SCI. Can we sponsor them anyway? We need them on the job next Monday.",
        type: "question"
      },
      {
        id: "msg2",
        speaker: "Recruiter",
        text: "",
        type: "user-response",
        placeholder: "Explain the timeline constraints and sponsor realities of TS/SCI clearancing...",
        maxChars: 300
      }
    ],
    rubric: [
      {
        criterion: "Explains clearance timelines (TS/SCI is not instant)",
        weight: 35,
        goodExample: "TS/SCI clearance sponsorships take 6 to 18 months of intensive background checks. Sponsoring someone to start next Monday is practically impossible.",
        badExample: "We can expedite it by writing an email to the security desk.",
        feedback: "Detail the extreme, slow timelines of federal security clearance processes.",
        goodKeywords: ["months", "years", "investigation", "federal", "takes time", "background check", "slow", "6 to 12", "cannot start next week"],
        badKeywords: ["mon", "days", "expedite", "week", "quick"]
      },
      {
        criterion: "Clarifies sponsorship requirements and costs",
        weight: 30,
        goodExample: "The firm must hold an active contract with a facility security clearance (FCL) to sponsor a candidate. This carries significant expense and administrative overhead.",
        badExample: "The candidate can just pay for their own clearance online.",
        feedback: "Individuals cannot buy or sponsor their own federal security clearances.",
        goodKeywords: ["sponsor", "fcl", "facility", "government", "contract", "authority", "expense", "overhead"],
        badKeywords: ["pay themselves", "online test", "buy clearance"]
      },
      {
        criterion: "Proposes interim candidate pipeline strategies",
        weight: 20,
        goodExample: "Could they work on unclassified public cloud systems in the interim while the clearance processes, or do they absolutely require classified sandbox console access on Day 1?",
        badExample: "Let's just look for someone else and ghost this candidate.",
        feedback: "Provide pathways like 'interim clearance work' or 'unclassified work buffers'.",
        goodKeywords: ["unclassified", "interim", "sandbox", "alternative", "non-fed", "public cloud", "buffer", "while we wait"],
        badKeywords: ["ghost", "reject", "nothing to do"]
      },
      {
        criterion: "Leverages the scarce CISSP asset properly",
        weight: 15,
        goodExample: "A CISSP candidate is a highly valuable security asset. We should retain their details for our commercial cyber-audit division if the defense roles are firm on pre-cleared profiles.",
        badExample: "They have a useless certificate.",
        feedback: "CISSP is extremely valuable in commercial security too; protect the talent pipeline.",
        goodKeywords: ["cissp", "asset", "commercial", "audit", "security", "talent pool", "pipelining"],
        badKeywords: ["useless", "trash", "waste"]
      }
    ],
    feedbackTemplate: {
      excellent: "Jim sighs. 'Of course. Monday is unrealistic given the background check pipeline. Let's segment the hiring to finding a pre-cleared candidate first, but keep this CISSP candidate for commercial auditing.'",
      good: "Jim nods. 'Right, federal investigations take months. Let's focus on candidates who already hold TS/SCI.'",
      needsWork: "Jim looks disappointed. 'I was hoping we could get some loophole. Let's just search the pre-cleared pools.'",
      poor: "Jim is irritated. 'I don't have time for a lecture. If you can't sponsor them, I'll find an agency that handles clearance fast.'"
    }
  },
  {
    id: "s7",
    moduleId: "m7",
    title: "QA is Not Just Testing",
    difficulty: "Beginner",
    estimatedTime: "8 min",
    context: "A non-technical product manager wants to hire a QA engineer. They describe the role as 'someone to click around the buttons on the main page to make sure they aren't broken' for a massive e-commerce portal.",
    characters: [
      { name: "Devon", role: "Product Manager", avatar: "🛒", personality: "Fast-moving, practical, views testing as a basic chore" }
    ],
    scenarioType: "requirement-clarification",
    conversation: [
      {
        id: "msg1",
        speaker: "Devon",
        text: "We just need someone to click around our cart, checkout, and inventory screens every morning to verify they work. We don't need any complex code. Just manual clicking. Can we get someone for minimum wage?",
        type: "question"
      },
      {
        id: "msg2",
        speaker: "Recruiter",
        text: "",
        type: "user-response",
        placeholder: "Educate Devon on automated integration tests vs. manual UI verification...",
        maxChars: 300
      }
    ],
    rubric: [
      {
         criterion: "Explains risk of scaling manual QA on complex platforms",
         weight: 35,
         goodExample: "An e-commerce portal has thousands of combinations (coupons, regions, payments). Manual testing is slow, error-prone, and cannot cover regressions before daily product deployments.",
         badExample: "Manual testers are great. I'll get you three manual clicking interns.",
         feedback: "Clarify that manual clicking alone does not scale for software teams releasing code regularly.",
         goodKeywords: ["scale", "regression", "daily", "deployment", "error-prone", "combinations", "payment", "slow", "automated"],
         badKeywords: ["manual is perfect", "minimum wage", "easy click"]
      },
      {
         criterion: "Differentiates Manual QA from Automation Engineering (SDET)",
         weight: 30,
         goodExample: "We should look for an QA Automation Engineer (or SDET) who writes scripts using Selenium or Playwright. They build systems that execute thousands of test clicks in minutes, automatically, during code builds.",
         badExample: "We can hire a developer who does manual testing too.",
         feedback: "Highlight automation toolchains like Playwright or Cypress to show technical intelligence.",
         goodKeywords: ["automation", "playwright", "cypress", "selenium", "sdet", "script", "code", "automated tests"],
         badKeywords: ["only manual", "just clicks"]
      },
      {
         criterion: "Proposes the right profile alignment depending on pipeline",
         weight: 20,
         goodExample: "If the budget is low, we could select a junior automation engineer who can write simple Cypress test files. That guarantees coverage and frees your PMs from morning diagnostics.",
         badExample: "Get a senior architect for ₹40 LPA.",
         feedback: "Recommend realistic, lightweight automation pipelines over manual routines.",
         goodKeywords: ["junior automation", "cypress", "budget", "pipeline", "automated regression", "test coverage"],
         badKeywords: ["manual clicker", "minimum wage"]
      },
      {
         criterion: "Connects testing coverage to real commercial outcomes",
         weight: 15,
         goodExample: "Having automated checks prevents broken checkouts, which directly protects your transaction revenue during holiday sales.",
         badExample: "Testing is just good to show investors.",
         feedback: "Link engineering stability to top-line money safety.",
         goodKeywords: ["revenue", "transaction", "checkout", "conversion", "sales", "protect", "holiday", "cart abandonment"],
         badKeywords: ["investors", "feel safe"]
      }
    ],
    feedbackTemplate: {
      excellent: "Devon pauses. 'Oh. Automated script clicking. Preventing revenue loss during actual checkout drops makes sense. Let's aim for a junior Cypress automation engineer instead.'",
      good: "Devon nods. 'Yes, Playwright or Cypress makes sense. If we can run it automatically, we save time. Let's draft an automation role description.'",
      needsWork: "Devon is skeptical. 'We don't have code written for tests yet. But I guess a little automation could preserve our leads. Sourcing details please?'",
      poor: "Devon shrugs. 'Manual is cheaper. I'll just tell our customer support reps to click the home page buttons every morning.'"
    }
  },
  {
    id: "s8",
    moduleId: "m8",
    title: "The Network Outage Blame Game",
    difficulty: "Intermediate",
    estimatedTime: "8 min",
    context: "A systems team is having fierce finger-pointing matches during a recurring service downtime. The client wants a 'Senior Network Sysadmin' urgently, but they're using application-performance metrics inside their issue tickets.",
    characters: [
      { name: "Sanjay", role: "DevOps Lead", avatar: "🌪️", personality: "Stressed, defensive, blames the physical layer" }
    ],
    scenarioType: "requirement-clarification",
    conversation: [
      {
        id: "msg1",
        speaker: "Sanjay",
        text: "The web application API has latency of 8 seconds and keeps showing '504 Gateway Timeout' during checkout transactions. Our systems guys say it's a physical Cisco router or DNS configuration issue. We need a physical network engineer now!",
        type: "question"
      },
      {
        id: "msg2",
        speaker: "Recruiter",
        text: "",
        type: "user-response",
        placeholder: "Analyze the 504 Gateway Timeout error. Distinguish physical networking from app level logic...",
        maxChars: 300
      }
    ],
    rubric: [
      {
        criterion: "Identifies the core meaning of a 504 Gateway Timeout",
        weight: 35,
        goodExample: "A 504 Gateway Timeout is an HTTP status code indicating that a server (acting as a gateway) timed out waiting for the upstream application server to return the data. This is typically an application code or slow database query issue, not physical routing.",
        badExample: "Yes, Cisco routers always fail this way during high heat.",
        feedback: "Differentiate application-level web responses (500s) from physical layer signals (no connection, packet loss).",
        goodKeywords: ["504", "gateway", "timeout", "http status", "upstream", "application", "database", "query", "not hardware", "logic"],
        badKeywords: ["hardware", "cisco", "router", "wires", "physical layer"]
      },
      {
        criterion: "Discusses load balancing / API gateways",
        weight: 30,
        goodExample: "We should analyze if the API Gateway or Nginx server timeout limits are set too low, or if a backend SQL query is locked, blocking the response.",
        badExample: "Hire a wire plumber to replace cables.",
        feedback: "Discuss proxy configuration or query blockages since gateways translate HTTP states.",
        goodKeywords: ["nginx", "load balancer", "api gateway", "proxy", "database query", "sql lock", "blocking"],
        badKeywords: ["cables", "routers", "switches"]
      },
      {
        criterion: "Proposes the correct candidate specialty (Backend or SRE, not Physical Sysadmin)",
        weight: 20,
        goodExample: "Instead of a physical network hardware admin, we need a Backend Engineer or SRE with system debugging knowledge to profile database load and backend response times.",
        badExample: "I'll source an physical Cisco hardware engineer.",
        feedback: "Physical technicians don't fix application web gateway timeout logic.",
        goodKeywords: ["backend", "sre", "debug", "profile", "database", "systems engineer", "not network admin"],
        badKeywords: ["hardware technician", "cisco architect"]
      },
      {
        criterion: "Suggests immediate diagnostic validation to de-escalate",
        weight: 15,
        goodExample: "Before hiring some new person, check your database metrics. If the SQL CPU is at 100% during checkouts, we have proven it is a software scaling issue.",
        badExample: "Let's blame the front-end developers.",
        feedback: "Advocate for basic telemetry checks (CPU, memory, logs) over reactive hiring sprints.",
        goodKeywords: ["telemetry", "cpu", "database metrics", "check logs", "profile loading", "query times", "symptom"],
        badKeywords: ["blame", "fault", "fire someone"]
      }
    ],
    feedbackTemplate: {
      excellent: "Sanjay blinks. 'Whoa, you're right. 504 means the backend code took too long to reply to the proxy. We had a database deadlock. We need a Database Administrator or Backend dev, not physical networking!' ",
      good: "Sanjay nods. 'Gateway timeouts are usually upstream servers. It's likely our backend SQL queue. Let me pull back the hardware ticket.'",
      needsWork: "Sanjay frowns. 'I guess database load could cause it. We still need people who understand the network. Sourcing status?'",
      poor: "Sanjay gets defensive. 'You're telling me how to read our outages? Just send me physical Cisco router engineers! Now!'"
    }
  },
  {
    id: "s9",
    moduleId: "m9",
    title: "Firmware vs Software",
    difficulty: "Advanced",
    estimatedTime: "9 min",
    context: "A client wants to develop an advanced biometric pacemaker medical device. They indicate that they want to hire a 'mobile software engineer' because the device will link to a phone app via Bluetooth, but the core firmware controls the heart rhythms.",
    characters: [
      { name: "Tariq", role: "VP Biomedical", avatar: "🩺", personality: "Precise, deeply focused on safety standards, non-programmer" }
    ],
    scenarioType: "requirement-clarification",
    conversation: [
      {
        id: "msg1",
        speaker: "Tariq",
        text: "We need someone to program the pacemaker logic that monitors heartbeat electrodes. They also need to code the companion iOS mobile app. We're targeting a React Native developer with a side interest in hobby Arduino electronics. Is that the correct profile?",
        type: "question"
      },
      {
        id: "msg2",
        speaker: "Recruiter",
        text: "",
        type: "user-response",
        placeholder: "Define the division between firmware (critical C/C++) and mobile applications...",
        maxChars: 300
      }
    ],
    rubric: [
      {
        criterion: "Clarifies distinction between firmware/embedded (C/C++) and high-level software",
        weight: 35,
        goodExample: "The electrode heartbeat control logic is low-level embedded firmware. This must be written in Rust or C/C++ by a specialized Embedded Systems Engineer who handles real-time operating systems (RTOS) and microcontrollers.",
        badExample: "React Native can control the heart pacing nodes directly via Bluetooth.",
        feedback: "A pacemaker heart node is bare-metal/embedded code. Mobile apps are high-level sandboxed frameworks.",
        goodKeywords: ["firmware", "embedded", "c/c++", "rust", "low-level", "microcontroller", "bare-metal", "rtos", "hardware", "not react native"],
        badKeywords: ["react native", "bluetooth control", "hobby", "arduino"]
      },
      {
        criterion: "Highlights life-safety regulatory implications (Pacemaker vs Mobile UI)",
        weight: 30,
        goodExample: "Firmware for a class-III medical life-supporting device is subject to strict FDA regulations, memory safety, and zero-crash limits. High-level mobile code (React Native) is not rated for life-support telemetry control.",
        badExample: "We can just code carefully and test it on the phone.",
        feedback: "Class-III medical implants carry high compliance duties; high-level frameworks have memory overhead and are prone to OS halts.",
        goodKeywords: ["life-safety", "medical device", "fda", "class III", "regulatory", "memory safety", "zero-crash", "implants"],
        badKeywords: ["app store", "easy debug", "test on phone"]
      },
      {
        criterion: "Proposes splitting into two separate hires",
        weight: 20,
        goodExample: "You must separate this into two distinct profiles: 1) An Embedded Firmware Engineer for the pacing core safety firmware. 2) A Mobile Developer for the iOS/Android Bluetooth tracking application.",
        badExample: "I'll find an Arduino programmer who knows React Native.",
        feedback: "Hobbyist developers cannot write life-critical medical microcontroller configurations.",
        goodKeywords: ["split", "two hires", "embedded engineer", "mobile developer", "distinct roles", "separate", "different specialists"],
        badKeywords: ["one developer", "all-in-one", "hobbyist"]
      },
      {
        criterion: "Mentions Bluetooth / wireless protocols correctly",
        weight: 15,
        goodExample: "The embedded engineer will implement Bluetooth Low Energy (BLE) at the chipset level, while the mobile dev consumes those BLE data payloads in the app.",
        badExample: "Bluetooth is easy, any phone connects to it.",
        feedback: "Bluetooth Low Energy (BLE) connects low-power implant firmware to external smartphone gateways.",
        goodKeywords: ["ble", "bluetooth low energy", "chipset", "payload", "wireless protocol"],
        badKeywords: ["standard wifi", "easy bluetooth"]
      }
    ],
    feedbackTemplate: {
      excellent: "Tariq turns pale. 'Oh, heavens! Life safety core code in React Native is terrifying. Yes, we must split this. Sourcing an Embedded C++ Specialist with medical RTOS experience is our immediate absolute priority!'",
      good: "Tariq nods gravely. 'Of course. Life critical systems require embedded C firmware, not mobile frameworks. Let's hire an embedded specialist and a separate mobile developer.'",
      needsWork: "Tariq is reluctant. 'Budget is tight to hire two. Can we find a contract embedded guy to do the pacing core first?'",
      poor: "Tariq shakes his head. 'It's just variables. A good React Native developer can figure out the electrode timers.'"
    }
  }
];

// High-scoring Model Answers for each of the 10 scenarios (one for each module) to guide freshers
export const EXAMPLE_RESPONSES: Record<string, string> = {
  s0: "I hear your frustration with the previous vetting gap, Raj. I understand React hooks are a core pattern for state and lifecycle. In my process, I'll explicitly verify that candidates can explain useState vs useEffect and review their GitHub for actual implementation. Beyond hooks, what library are you using for state management, and is your stack purely TypeScript or do you use Next.js? I'll send you an intake summary for approval in 2 hours and have 3 strong pipeline profiles to you by Thursday.",
  s1: "Marcus, for a high-performance database with Kubernetes and WebSockets, ₹12 LPA is significantly below the current market rate; specialized backend engineers with these scaling skills command ₹35 LPA+. Let's prioritize: are we building the core high-frequency trading backend database, or are we focusing on frontend dashboards first? Alternatively, we can offer stock equity to attract top talent, or adjust the timeline expectations.",
  s2: "Diana, Salesforce is a CRM focused on the front-office sales pipeline and customer lead conversions, whereas SAP is an ERP for back-office supply chain and inventory operations. These are completely separate platform ecosystems. Enterprise specialists are highly locked into their ecosystems; an SAP developer writing ABAP code won't know Apex for Salesforce, and finding a hybrid who does both is extremely rare. If you're building a cross-platform data pipeline, we would need an integration architect. Otherwise, let's draft a Salesforce Developer description of Apex requirements to source the right expert.",
  s3: "Sven, while the candidate's portfolio is in Vue.js, they've demonstrated exceptional core JavaScript and TypeScript fundamentals. Modern frameworks share underlying virtual DOM and component state optimization patterns, meaning a senior developer can easily cross-train. While they will need to learn React-specific nuances like hook lifecycle rules and context rendering, they can adapt inside two weeks. Let's send them a short, 1-hour React component take-home challenge to verify their fast ramp-up ability.",
  s4: "Elena, there is an important operational distinction here. DevOps focuses on CI/CD automation pipelines and speed of deployment, while SRE (Site Reliability Engineering) is a software engineering-led approach to production reliability, uptime SLAs, and error budget enforcement. Your 3-day build cycles point to a DevOps pipeline issue, but the platform crashes point to a reliability SRE need. If outages are your biggest risk, prioritizing an SRE who writes infrastructure code (using Terraform, monitoring with Prometheus/Datadog) is the ideal alignment.",
  s5: "Dev, deep learning specialists capable of training medical LLMs from scratch command ₹45 LPA+ in Bangalore, which is far beyond your current budget. For clinical diagnostics, training a custom model also carries huge regulatory FDA compliance risks. Instead, I suggest utilizing pre-trained medical APIs (like OpenAI or Gemini endpoints) for your MVP. This lets us hire a senior Node or Python developer within a realistic ₹25-30 LPA budget to securely integrate those APIs in weeks.",
  s6: "Jim, a Top Secret / SCI federal clearance sponsorship requires a comprehensive background check that takes 6 to 18 months, making a start next Monday practically impossible. A private individual cannot buy or sponsor a clearance; the sponsoring firm must hold an active contract with a facility security clearance (FCL). Can we have them work on unclassified public cloud sandbox architectures in the interim while the clearance processes, or do they require classified console access immediately? If the clearance is rigid, let's hire them for our commercial cybersecurity auditing division to retain this valuable CISSP asset.",
  s7: "Devon, e-commerce checkouts involve complex payment and coupons logic, making manual regression testing slow and extremely error-prone before daily deployments. I recommend hiring a QA Automation Engineer or SDET who writes scripts using automated frameworks like Playwright or Cypress. If budget is tight, a junior automation engineer can write simple Cypress tests. This guarantees test coverage, protects checkout sales transactions, and prevents cart abandonment revenue loss.",
  s8: "Sanjay, a 504 Gateway Timeout is an HTTP status code indicating that the gateway proxy (like Nginx) didn't receive a response from the upstream application server in time. This is typically a slow database query lock or backend code latency issue, not physical Cisco router hardware. Let's check our system telemetry metrics—if CPU is pegged, it's a software scale bottleneck. We need a Backend Systems Engineer or SRE to debug this, rather than a physical network administrator.",
  s9: "Tariq, a cardiac pacemaker node is a bare-metal, low-level real-time embedded device. It must be written in high-reliability C/C++ or Rust on a real-time operating system (RTOS) by a specialized Embedded Systems Engineer to meet strict medical class-III life-safety and memory-safety regulations. React Native is a high-level mobile framework and is only safe for the phone companion application tracking data over BLE (Bluetooth Low Energy). I recommend splitting this into separate hires: an embedded specialist for the pacing core firmware, and a mobile developer for the phone app."
};

export default function ScenarioPracticeBank({ completedModuleIds, onSelectModule }: ScenarioPracticeBankProps) {
  // Scenario progresses stored in localStorage
  const [scenarioProgress, setScenarioProgress] = useState<Record<string, ScenarioProgressItem>>({});
  
  // Active state
  const [selectedScenarioId, setSelectedScenarioId] = useState<string | null>(null);
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [userResponses, setUserResponses] = useState<string[]>([]);
  const [currentDraftInput, setCurrentDraftInput] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);
  const [evaluationResult, setEvaluationResult] = useState<{
    score: number;
    grade: string;
    critBreakdown: { criterion: string; weight: number; score: number; comment: string; passed: boolean }[];
    fullFeedback: string;
    improvements: string[];
  } | null>(null);

  // Filter conditions
  const [moduleFilter, setModuleFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");

  const [startTime, setStartTime] = useState<number>(0);
  const [timerText, setTimerText] = useState("00:00");
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Collapsible reference drawer
  const [referenceOpen, setReferenceOpen] = useState(false);

  // Load progress from localStorage on mount
  useEffect(() => {
    loadScenarioProgress();
  }, [completedModuleIds]);

  const loadScenarioProgress = () => {
    try {
      const saved = localStorage.getItem("recruiter_scenario_progress");
      let parsed: Record<string, ScenarioProgressItem> = {};
      if (saved) {
        parsed = JSON.parse(saved);
      }

      // Initialize missing scenarios status
      SCENARIOS.forEach((sc) => {
        if (!parsed[sc.id]) {
          parsed[sc.id] = {
            status: "not-started",
            score: null,
            feedbackSeen: false
          };
        }
      });

      setScenarioProgress(parsed);
    } catch (e) {
      console.error("Failed to load scenario progress", e);
    }
  };

  const saveScenarioProgress = (updated: Record<string, ScenarioProgressItem>) => {
    localStorage.setItem("recruiter_scenario_progress", JSON.stringify(updated));
    setScenarioProgress(updated);
  };

  // Timer counter hook logic
  useEffect(() => {
    if (selectedScenarioId && !evaluationResult) {
      setStartTime(Date.now());
      timerRef.current = setInterval(() => {
        const elapsedSec = Math.floor((Date.now() - startTime) / 1000);
        if (isNaN(elapsedSec)) return;
        const mins = Math.floor(elapsedSec / 60).toString().padStart(2, "0");
        const secs = (elapsedSec % 60).toString().padStart(2, "0");
        setTimerText(`${mins}:${secs}`);
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [selectedScenarioId, startTime, evaluationResult]);

  // Total completed practice scenarios count
  const statsCompleted = useMemo(() => {
    return Object.values(scenarioProgress).filter((sp) => {
      const spTyped = sp as ScenarioProgressItem;
      return spTyped.status === "completed";
    }).length;
  }, [scenarioProgress]);

  // Determine which scenarios are unlocked
  const unlockedScenarioIds = useMemo(() => {
    return SCENARIOS.map((sc) => {
      // Direct bypass of locking rules for testing and general user convenience
      return { id: sc.id, unlocked: true };
    });
  }, []);

  // Filtered Scenario dataset computation
  const filteredScenarios = useMemo(() => {
    return SCENARIOS.filter((sc) => {
      const lockMeta = unlockedScenarioIds.find((x) => x.id === sc.id);
      const isUnlocked = lockMeta?.unlocked ?? false;

      // Module Filter check
      if (moduleFilter !== "All" && sc.moduleId !== moduleFilter) return false;
      // Difficulty Filter check
      if (difficultyFilter !== "All" && sc.difficulty !== difficultyFilter) return false;
      // Scenario Type filter check
      if (typeFilter !== "All" && sc.scenarioType !== typeFilter) return false;

      return true;
    });
  }, [moduleFilter, difficultyFilter, typeFilter, unlockedScenarioIds]);

  // Trigger starting role-play scenario
  const handleStartPlay = (scenarioId: string) => {
    const isUnlocked = unlockedScenarioIds.find((x) => x.id === scenarioId)?.unlocked ?? false;
    if (!isUnlocked) return;

    setSelectedScenarioId(scenarioId);
    setActiveStepIndex(0);
    setUserResponses([]);
    setCurrentDraftInput("");
    setEvaluationResult(null);
    setStartTime(Date.now());
    setTimerText("00:00");
    setReferenceOpen(false);

    // Track state change
    const updated = { ...scenarioProgress };
    if (!updated[scenarioId] || updated[scenarioId].status === "not-started") {
      updated[scenarioId] = {
        ...updated[scenarioId],
        status: "in-progress"
      };
      saveScenarioProgress(updated);
    }
  };

  // Evaluate the user final draft against rubric keywords
  const evaluateUserDraft = (scenario: Scenario, userMsg: string) => {
    setIsEvaluating(true);
    let totalScore = 0;
    const critBreakdown: { criterion: string; weight: number; score: number; comment: string; passed: boolean }[] = [];
    const innovationsToMake: string[] = [];

    const normInput = userMsg.toLowerCase();

    scenario.rubric.forEach((rubric) => {
      let matchGood = 0;
      let matchBad = 0;

      // Scan good keywords
      rubric.goodKeywords.forEach((kw) => {
        if (normInput.includes(kw)) {
          matchGood++;
        }
      });

      // Scan bad keywords
      rubric.badKeywords.forEach((kw) => {
        if (normInput.includes(kw)) {
          matchBad++;
        }
      });

      let localScore = 0;
      let verdict = "";
      let hasPassed = false;

      const hitRate = rubric.goodKeywords.length > 0 ? matchGood / rubric.goodKeywords.length : 0;

      if (matchGood >= 1 && matchBad === 0) {
        // High premium quality match
        localScore = Math.round(rubric.weight * (0.8 + Math.min(0.2, hitRate)));
        verdict = "Excellent technical alignment. " + rubric.feedback;
        hasPassed = true;
      } else if (matchBad > 0) {
        // High penalty bad keywords matched
        localScore = Math.round(rubric.weight * 0.3);
        verdict = "Avoid generic buzzwords or blame shifts. " + rubric.feedback;
        innovationsToMake.push(rubric.criterion);
      } else {
        // Minimal effort matching
        localScore = Math.round(rubric.weight * 0.55);
        verdict = "Partially answered. Try to mention specific details: " + rubric.goodKeywords.slice(0, 3).join(", ") + ".";
        innovationsToMake.push(rubric.criterion);
      }

      totalScore += localScore;
      critBreakdown.push({
        criterion: rubric.criterion,
        weight: rubric.weight,
        score: localScore,
        comment: verdict,
        passed: hasPassed
      });
    });

    // Score constraint bounds
    totalScore = Math.min(100, Math.max(0, totalScore));

    // Map comments templates depending on score
    let grade = "Needs Practice";
    let fullFeedback = scenario.feedbackTemplate.poor;

    if (totalScore >= 90) {
      grade = "Expert";
      fullFeedback = scenario.feedbackTemplate.excellent;
    } else if (totalScore >= 75) {
      grade = "Proficient";
      fullFeedback = scenario.feedbackTemplate.good;
    } else if (totalScore >= 60) {
      grade = "Developing";
      fullFeedback = scenario.feedbackTemplate.needsWork;
    } else {
      grade = "Needs Practice";
      fullFeedback = scenario.feedbackTemplate.poor;
    }

    const report = {
      score: totalScore,
      grade,
      critBreakdown,
      fullFeedback,
      improvements: innovationsToMake.length > 0 ? innovationsToMake : ["Maintain your pristine domain competency knowledge."]
    };

    setTimeout(() => {
      setEvaluationResult(report);
      setIsEvaluating(false);

      // Persist score directly back to scenarios records
      const updated = { ...scenarioProgress };
      const currentScoresList = updated[scenario.id]?.history || [];

      updated[scenario.id] = {
        status: "completed",
        score: Math.max(totalScore, updated[scenario.id]?.score || 0),
        feedbackSeen: true,
        history: [
          ...currentScoresList,
          {
            userResponses: [userMsg],
            score: totalScore,
            timestamp: new Date().toISOString()
          }
        ]
      };
      
      saveScenarioProgress(updated);
    }, 400); // Quick instant loading feedback feel
  };

  // Submit the typed dialogue block
  const handleSubmitMessage = (scenario: Scenario) => {
    if (currentDraftInput.trim().length === 0) return;

    const updatedResponses = [...userResponses, currentDraftInput];
    setUserResponses(updatedResponses);

    // Evaluate message directly (as individual step index)
    evaluateUserDraft(scenario, currentDraftInput);
  };

  const activeScenario = useMemo(() => {
    return SCENARIOS.find((sc) => sc.id === selectedScenarioId) || null;
  }, [selectedScenarioId]);

  // Reset the scenario to play again
  const handleResetPlay = () => {
    if (!activeScenario) return;
    handleStartPlay(activeScenario.id);
  };

  // Navigate back to listing page cleanly
  const handleExitToMenu = () => {
    setSelectedScenarioId(null);
    setEvaluationResult(null);
    setActiveStepIndex(0);
    setUserResponses([]);
    setCurrentDraftInput("");
  };

  return (
    <div id="scenario-bank-host" className="p-6 md:p-8 max-w-7xl mx-auto space-y-8 bg-white dark:bg-[#0f172a] select-none text-slate-950 dark:text-slate-150">
      
      {/* 1. SCENARIO LISTING VIEW SCREEN */}
      {!selectedScenarioId && (
        <div id="scenario-list-screen" className="space-y-6">
          
          {/* Header row details */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-white/5 pb-6">
            <div>
              <h1 className="text-3xl font-bold md:text-4xl tracking-tight tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
                <MessageSquare className="w-7 h-7 text-blue-700 dark:text-blue-400" />
                Scenario Practice Bank
              </h1>
              <p className="text-base text-slate-600 dark:text-slate-200 mt-1">
                Learn tech sourcing by doing. Converse with managers, review feedback, and earn technical credentials in real enterprise client simulations.
              </p>
            </div>
            {/* Sourcing Summary Card Widget counter */}
            <div className="bg-slate-50 dark:bg-white/10 px-5 py-3 rounded-2xl border border-slate-200 dark:border-white/10 flex items-center gap-3 shrink-0">
              <Trophy className="w-6 h-6 text-amber-500" />
              <div>
                <span className="text-base text-slate-400 dark:text-slate-550 block font-bold uppercase tracking-wider">Scenarios Passed</span>
                <span className="text-base font-extrabold text-blue-700 dark:text-white">{statsCompleted} of 10 Practiced</span>
              </div>
            </div>
          </div>

          {/* Sourcing Filters panel */}
          <div className="bg-slate-50/50 dark:bg-white/10 p-4 rounded-xl border border-slate-200 dark:border-white/10 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-3 items-center">
              
              {/* Module Filter selection dropdown */}
              <div className="flex flex-col">
                <label htmlFor="filter-module" className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Module Filter</label>
                <select
                  id="filter-module"
                  value={moduleFilter}
                  onChange={(e) => setModuleFilter(e.target.value)}
                  className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#1e293b] text-sm focus:outline-none focus:ring-1 focus:ring-blue-700"
                >
                  <option value="All">All Modules</option>
                  {Array.from({ length: 15 }).map((_, i) => (
                    <option key={i} value={`m${i}`}>Module {i}</option>
                  ))}
                </select>
              </div>

              {/* Difficulty Selection filters */}
              <div className="flex flex-col">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Difficulty Grid</label>
                <div className="flex gap-1.5">
                  {["All", "Beginner", "Intermediate", "Advanced"].map((dif) => (
                    <button
                      key={dif}
                      onClick={() => setDifficultyFilter(dif)}
                      className={`px-3 py-1.5 rounded-lg font-bold text-sm transition-colors ${
                        difficultyFilter === dif 
                          ? "bg-blue-700 text-white" 
                          : "bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100"
                      }`}
                    >
                      {dif}
                    </button>
                  ))}
                </div>
              </div>

              {/* Specific Scenario Dialogue Type Filters */}
              <div className="flex flex-col">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-1">Type Pillar</label>
                <div className="flex gap-1.5">
                  {["All", "intake", "candidate-screening", "salary-negotiation", "requirement-clarification"].map((type) => (
                    <button
                      key={type}
                      onClick={() => setTypeFilter(type)}
                      className={`px-3 py-1.5 rounded-lg font-bold text-sm transition-colors capitalize ${
                        typeFilter === type 
                          ? "bg-blue-700 text-white" 
                          : "bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-slate-300 hover:bg-slate-100"
                      }`}
                    >
                      {type === "All" ? "All Types" : type.replace("-", " ")}
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Clear Filters helper */}
            {(moduleFilter !== "All" || difficultyFilter !== "All" || typeFilter !== "All") && (
              <button 
                onClick={() => { setModuleFilter("All"); setDifficultyFilter("All"); setTypeFilter("All"); }}
                className="text-base text-blue-700 dark:text-blue-400 font-bold hover:underline"
              >
                Clear Filters
              </button>
            )}
          </div>

          {/* Grid Layout of Scenario Display Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredScenarios.map((sc) => {
              const progState = scenarioProgress[sc.id] || { status: "not-started", score: null };
              const lockMeta = unlockedScenarioIds.find((x) => x.id === sc.id);
              const isLocked = !(lockMeta?.unlocked ?? false);

              // Setup nice style profiles based on difficulties
              const metaDifficultyColor = 
                sc.difficulty === "Beginner" ? "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400" :
                sc.difficulty === "Intermediate" ? "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400" :
                "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400";

              return (
                <div 
                  key={sc.id}
                  id={`scenario-card-${sc.id}`}
                  className={`bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-sm transition-all relative overflow-hidden flex flex-col justify-between ${
                    isLocked ? "opacity-60 cursor-not-allowed select-none bg-slate-50/50" : "hover:border-slate-300 dark:hover:border-white/15 cursor-pointer"
                  }`}
                  onClick={() => !isLocked && handleStartPlay(sc.id)}
                >
                  
                  {/* Lock Screen overlay if locked */}
                  {isLocked && (
                    <div className="absolute inset-0 bg-slate-100/30 dark:bg-black/30 backdrop-blur-[1px] flex items-center justify-center z-10 p-4 text-center">
                      <div className="bg-white dark:bg-slate-700 border border-slate-250 dark:border-white/15 p-4 rounded-xl shadow-lg max-w-xs space-y-2">
                        <Lock className="w-6 h-6 text-slate-400 mx-auto" />
                        <h4 className="font-bold text-sm text-slate-800 dark:text-white">Requirements Locked</h4>
                        <p className="text-base text-slate-400 leading-normal">
                          Complete previous operational lessons to safely practice this scenario.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Header badges Row */}
                  <div className="flex items-center justify-between mb-3 text-sm w-full">
                    <span className="font-bold uppercase font-mono tracking-widest text-slate-600 dark:text-slate-300">
                      Module {sc.moduleId.toUpperCase()}
                    </span>
                    
                    <div className="flex gap-2 items-center">
                      <span className={`px-2 py-0.5 rounded text-xs font-bold ${metaDifficultyColor}`}>
                        {sc.difficulty}
                      </span>
                      <span className="text-slate-400 dark:text-slate-200 font-mono text-xs flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {sc.estimatedTime}
                      </span>
                    </div>
                  </div>

                  {/* Main Title and context description teaser */}
                  <div className="space-y-2 mb-4">
                    <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-tight">
                      {sc.title}
                    </h3>
                    <p className="text-base text-slate-600 dark:text-slate-200 line-clamp-2 leading-relaxed">
                      {sc.context}
                    </p>
                  </div>

                  {/* Character avatar profile row and completion label states */}
                  <div className="pt-4 border-t border-slate-100 dark:border-white/5 flex items-center justify-between w-full mt-auto">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-white/10 flex items-center justify-center text-sm">
                        {sc.characters[0]?.avatar || "👤"}
                      </div>
                      <span className="text-base font-semibold text-slate-650">
                        Discuss with {sc.characters[0]?.name}
                      </span>
                    </div>

                    {/* Completion statuses */}
                    <div>
                      {progState.status === "completed" ? (
                        <span className="text-xs font-bold px-2 py-1 tracking-wider uppercase rounded-md bg-green-50 dark:bg-green-950/30 text-green-600 dark:text-green-400 border border-green-250 dark:border-green-800">
                          Passed — {progState.score}%
                        </span>
                      ) : progState.status === "in-progress" ? (
                        <span className="text-xs font-bold px-2 py-1 tracking-wider uppercase rounded-md bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400">
                          In Progress
                        </span>
                      ) : (
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                          Not Started
                        </span>
                      )}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

          {/* Empty filtered states alerts */}
          {filteredScenarios.length === 0 && (
            <div className="text-center py-12 border border-dashed border-slate-200 dark:border-white/10 rounded-2xl">
              <p className="text-base text-slate-400">No scenarios found matching your filters.</p>
              <button 
                onClick={() => { setModuleFilter("All"); setDifficultyFilter("All"); setTypeFilter("All"); }}
                className="text-base font-bold text-blue-700 dark:text-blue-400 hover:underline mt-2 inline-block"
              >
                Reset Filters
              </button>
            </div>
          )}

        </div>
      )}

      {/* 2. ACTIVE SCENARIO ROLEPLAY PLAY SCENARIO SCREEN */}
      {selectedScenarioId && activeScenario && (
        <div id="scenario-play-screen" className="space-y-6">
          
          {/* Active Navigation Header breadcrumbs block view */}
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-white/5 pb-4">
            <button 
              onClick={handleExitToMenu}
              className="flex items-center gap-1.5 text-sm text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-bold"
            >
              <ArrowLeft className="w-4 h-4" />
              Exit Roleplay Screen
            </button>

            <div className="flex items-center gap-3 text-sm font-mono">
              <span className="bg-blue-700/5 dark:bg-white/10 px-2.5 py-1 rounded text-slate-600 dark:text-slate-300 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                Elapsed: {timerText}
              </span>
            </div>
          </div>

          {/* Two-Column split workspace: Left side Chat interaction / Right side reference info panels */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Col (Col Span 7): The Sourcing Chat Window Console */}
            <div className="lg:col-span-7 bg-slate-50/50 dark:bg-white/10 border border-slate-200 dark:border-white/10 rounded-2xl p-4 md:p-6 flex flex-col justify-between min-h-[500px] relative">
              
              {/* Context intro card */}
              <div className="bg-indigo-50/30 dark:bg-indigo-950/25 border border-indigo-100/40 p-4 rounded-xl mb-6 text-sm text-slate-600 dark:text-slate-350 space-y-1 select-text">
                <span className="font-bold text-xs text-indigo-700 dark:text-indigo-400 uppercase tracking-widest block mb-1">
                  Simulation Context Overview
                </span>
                <p>{activeScenario.context}</p>
              </div>

              {/* Discussion Feed list items */}
              <div className="space-y-4 flex-1 mb-6">
                {activeScenario.conversation.map((msg, idx) => {
                  const isOpponentMsg = msg.speaker !== "Recruiter";
                  
                  // Handle empty user-response placeholder or active typing view
                  if (msg.type === "user-response") {
                    
                    // Render historical messages of user if they already typed and submitted
                    if (userResponses[0]) {
                      return (
                        <div key={msg.id} className="flex gap-3 justify-end items-end">
                          <div className="max-w-[85%] bg-blue-700 text-white p-3.5 rounded-xl rounded-tr-none text-sm leading-relaxed select-text">
                            <span className="text-[9px] font-bold text-white/60 block mb-0.5 text-right">You</span>
                            <p>{userResponses[0]}</p>
                          </div>
                          <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-white/20 flex items-center justify-center shrink-0 text-xs font-bold">
                            ME
                          </div>
                        </div>
                      );
                    }

                    // Render empty prompt box if they are on it
                    if (evaluationResult) return null; // hide editing input if showing feedback indices

                    return (
                      <div key={msg.id} className="space-y-2 pt-2 border-t border-slate-100 dark:border-white/5">
                        <div className="flex justify-between items-center text-xs font-bold tracking-wider text-slate-400 uppercase">
                          <label htmlFor="user-dialogue-prompt">Your Sourcing Response Formula</label>
                          <span>{currentDraftInput.length} / 300 Characters</span>
                        </div>
                        
                        <textarea
                          id="user-dialogue-prompt"
                          maxLength={300}
                          rows={4}
                          placeholder={msg.placeholder || "Formulate detailed logical technical answer with verified metrics..."}
                          value={currentDraftInput}
                          onChange={(e) => setCurrentDraftInput(e.target.value)}
                          className="w-full p-3.5 text-sm text-slate-800 dark:text-white bg-white dark:bg-[#1e293b] border border-slate-300 dark:border-white/10 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-700 dark:focus:ring-blue-400 leading-relaxed resize-none shadow-inner"
                        />

                        {/* Interactive Trainer Example Helper Grid */}
                        <div className="bg-indigo-50/50 dark:bg-white/10 rounded-xl p-3 border border-indigo-100/60 dark:border-white/10">
                          <details className="group">
                            <summary className="text-base font-bold text-blue-700 dark:text-blue-400 cursor-pointer list-none flex items-center justify-between">
                              <span className="flex items-center gap-1.5 select-none">
                                <BookOpen className="w-3.5 h-3.5 text-blue-700 dark:text-blue-400" />
                                💡 Need clarification? View a High-Scoring Example Response
                              </span>
                              <span className="text-base transition-transform group-open:rotate-180">▼</span>
                            </summary>
                            <div className="mt-2.5 pt-2 border-t border-indigo-100/40 dark:border-white/10 text-sm text-slate-700 dark:text-slate-200 leading-relaxed select-text font-normal">
                              <p className="bg-white dark:bg-[#1e293b] p-3 rounded-lg border border-slate-200 dark:border-white/5 italic">
                                "{EXAMPLE_RESPONSES[activeScenario.id] || "No example response provided."}"
                              </p>
                              <div className="mt-2 flex items-center justify-between text-xs text-slate-400 dark:text-slate-200">
                                <span>Learn the professional phrasing and technical concepts expected by hiring managers.</span>
                                <button 
                                  type="button"
                                  onClick={() => setCurrentDraftInput(EXAMPLE_RESPONSES[activeScenario.id] || "")}
                                  className="text-xs font-extrabold text-blue-700 dark:text-blue-400 hover:underline cursor-pointer"
                                >
                                  Copy to Input
                                </button>
                              </div>
                            </div>
                          </details>
                        </div>
                        
                        <div className="flex justify-end pt-1">
                          <button
                            disabled={currentDraftInput.trim().length === 0 || isEvaluating}
                            onClick={() => handleSubmitMessage(activeScenario)}
                            className="bg-blue-700 hover:bg-opacity-95 text-white disabled:opacity-40 disabled:cursor-not-allowed font-bold text-sm px-5 py-2.5 rounded-xl transition-all shadow flex items-center gap-1.5"
                          >
                            {isEvaluating ? (
                              <>
                                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                                Evaluating Draft...
                              </>
                            ) : (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                Submit Response (Ctrl+Enter)
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    );
                  }

                  // Standard Opponent Message balloon
                  return (
                    <div key={msg.id} className="flex gap-3 items-start">
                      <div className="w-9 h-9 rounded-full bg-slate-200 dark:bg-white/10 border border-slate-350 dark:border-white/15 flex items-center justify-center text-lg shrink-0 select-none">
                        {activeScenario.characters.find(c => c.name === msg.speaker)?.avatar || "👤"}
                      </div>
                      <div className="max-w-[85%] bg-white dark:bg-[#1e293b] shadow-sm border border-slate-200 dark:border-white/10 p-3.5 rounded-xl rounded-tl-none text-sm leading-relaxed select-text">
                        <span className="text-xs font-bold text-indigo-700 dark:text-blue-400 block mb-0.5 capitalize">
                          {msg.speaker} ({activeScenario.characters.find(c => c.name === msg.speaker)?.role})
                        </span>
                        <p className="text-slate-800 dark:text-slate-200">{msg.text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* Right Col (Col Span 5): Context Notes panel and Cheat Sheet reference */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Interaction Details and Personas metadata card */}
              <div className="bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-2xl p-5 shadow-sm space-y-4">
                <h3 className="text-base font-extrabold uppercase tracking-widest text-blue-700 dark:text-blue-400">
                  Character Personality Notes
                </h3>
                
                {activeScenario.characters.map((char, i) => (
                  <div key={i} className="flex items-center gap-3 bg-slate-50/50 dark:bg-white/10 p-3 rounded-xl border border-slate-100 dark:border-white/5">
                    <span className="text-2xl">{char.avatar}</span>
                    <div className="text-base leading-normal">
                      <strong className="block text-slate-905">{char.name} ({char.role})</strong>
                      <span className="text-slate-400 dark:text-slate-200 italic font-medium">{char.personality}</span>
                    </div>
                  </div>
                ))}

                <div className="bg-amber-50/20 border border-amber-200/30 p-4 rounded-xl text-sm text-amber-700 dark:text-amber-300 leading-normal flex gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0 text-amber-500 mt-0.5" />
                  <p>
                    <strong>Evaluation Logic:</strong> Your dialogue formula is evaluated deterministically for real industry keywords (e.g. key frameworks, system layers, SRE metrics). Mentioning precise terminology earns high scores.
                  </p>
                </div>
              </div>

              {/* Collapsible reference panel simulating educational materials */}
              <div className="bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-2xl shadow-sm overflow-hidden">
                <button
                  onClick={() => setReferenceOpen(!referenceOpen)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left font-bold text-sm text-slate-850 dark:text-white hover:bg-slate-50 dark:hover:bg-white/5"
                >
                  <span className="uppercase tracking-widest flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    Interactive Syllabus Notes
                  </span>
                  {referenceOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>

                {referenceOpen && (
                  <div className="p-4 bg-slate-50/50 dark:bg-white/10 border-t border-slate-100 dark:border-white/10 text-sm text-slate-600 dark:text-slate-200 leading-relaxed space-y-3 max-h-[250px] overflow-y-auto select-text scrollbar-none">
                    <p className="font-semibold text-slate-805">Review Guidelines before replying:</p>
                    <ul className="list-disc pl-4 space-y-1.5">
                      <li>Use clear structural logic — don't rely on generic declarations.</li>
                      <li>Name precise operational systems (API pathways, Docker, CISSP clearance, ABAP Apex frameworks).</li>
                      <li>Always de-escalate manager friction by suggesting alternative pathways (contracting grids, pre-testing verification sandbox classes).</li>
                      <li>Do not claim standard frontend web technologies can drive low-level pacemaker code limits.</li>
                    </ul>
                  </div>
                )}
              </div>

            </div>

          </div>

          {/* 3. SCENARIO POST-EVALUATION SCORECARD PANELS */}
          {evaluationResult && (
            <div id="evaluation-scorecard-section" className="bg-slate-50/60 dark:bg-white/10 border border-indigo-200/30 rounded-2xl p-6 space-y-8 select-text">
              
              {/* Scorecard Hero grade header */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-slate-200 dark:border-white/10 pb-6 w-full">
                <div className="flex items-center gap-4 text-center sm:text-left">
                  <div className={`w-20 h-20 rounded-2xl flex flex-col justify-center items-center shadow-inner ${
                    evaluationResult.score >= 80 ? "bg-green-150 dark:bg-green-950/40 text-green-700 dark:text-green-300" :
                    evaluationResult.score >= 60 ? "bg-amber-105 dark:bg-amber-950/40 text-amber-750" :
                    "bg-red-155 dark:bg-red-950/40 text-red-700 dark:text-red-300"
                  }`}>
                    <span className="text-3xl font-extrabold font-mono">{evaluationResult.score}</span>
                    <span className="text-[9px] uppercase font-bold tracking-widest leading-none">Score</span>
                  </div>

                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-xl font-extrabold text-slate-905 dark:text-white">Roleplay Assessment Completed!</h2>
                      <span className={`px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider ${
                        evaluationResult.grade === "Expert" ? "bg-green-500 text-white" :
                        evaluationResult.grade === "Proficient" ? "bg-blue-500 text-white" :
                        evaluationResult.grade === "Developing" ? "bg-amber-500 text-white" :
                        "bg-red-500 text-white"
                      }`}>
                        {evaluationResult.grade}
                      </span>
                    </div>
                    <p className="text-base text-slate-400 dark:text-slate-200">
                      Sourcing responses processed through technical criterion models instantly.
                    </p>
                  </div>
                </div>

                {/* Final action grids */}
                <div className="flex flex-wrap gap-3 w-full sm:w-auto justify-center">
                  <button 
                    onClick={handleResetPlay}
                    className="px-4 py-2 border border-amber-600/30 text-amber-600 dark:text-amber-400 hover:bg-amber-600/10 rounded-xl font-bold flex items-center gap-1.5 transition-colors text-sm"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Try Again
                  </button>
                  <button 
                    onClick={handleExitToMenu}
                    className="px-5 py-2 bg-blue-700 text-white hover:bg-opacity-95 rounded-xl font-bold transition-all shadow text-sm"
                  >
                    Load Other Scenarios
                  </button>
                </div>
              </div>

              {/* Managers feedback narrative balloon */}
              <div className="bg-white dark:bg-[#1e293b] p-4 rounded-xl shadow-sm border border-slate-200 dark:border-white/10 space-y-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest block">
                  Interactive Manager Response Outlines
                </span>
                <div className="flex gap-3 items-start text-sm">
                  <span className="text-2xl">{activeScenario.characters[0]?.avatar}</span>
                  <p className="italic text-slate-700 dark:text-slate-200 leading-relaxed font-semibold">
                    &ldquo;{evaluationResult.fullFeedback}&rdquo;
                  </p>
                </div>
              </div>

              {/* Rubric metrics list rows bar */}
              <div className="space-y-4">
                <h3 className="text-base font-bold uppercase tracking-widest text-blue-700 dark:text-blue-400">
                  Detailed Rubric Score Breakdown Indexes
                </h3>

                <div className="space-y-3.5">
                  {evaluationResult.critBreakdown.map((item, idx) => {
                    const baseRubric = activeScenario.rubric[idx];
                    const criterionPct = Math.round((item.score / item.weight) * 100);

                    return (
                      <div key={idx} className="bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 p-4 rounded-xl space-y-3">
                        
                        {/* Title indices */}
                        <div className="flex items-center justify-between text-sm font-bold">
                          <span className="text-slate-900 dark:text-white">{item.criterion}</span>
                          <span className={`${criterionPct >= 80 ? 'text-green-500' : criterionPct >= 50 ? 'text-amber-500' : 'text-red-500'}`}>
                            {item.score} / {item.weight} pts ({criterionPct}%)
                          </span>
                        </div>

                        {/* Visual rating scale chart bar */}
                        <div className="w-full h-1.5 bg-slate-100 dark:bg-white/10 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-300 ${
                              criterionPct >= 80 ? 'bg-green-500' : criterionPct >= 50 ? 'bg-orange-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${criterionPct}%` }}
                          />
                        </div>

                        <p className="text-base text-slate-400 leading-normal">{item.comment}</p>

                        {/* Example comparative panel guides */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs pt-1">
                          <div className="bg-green-50/20 border border-green-200/20 p-2.5 rounded text-green-700 dark:text-green-300 leading-normal">
                            <strong className="block mb-0.5 text-[9px] uppercase tracking-wider font-bold">Good Example:</strong>
                            <span>{baseRubric.goodExample}</span>
                          </div>
                          <div className="bg-red-50/20 border border-red-200/20 p-2.5 rounded text-red-700 dark:text-red-300 leading-normal">
                            <strong className="block mb-0.5 text-[9px] uppercase tracking-wider font-bold">Avoid:</strong>
                            <span>{baseRubric.badExample}</span>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bullet list checklist of improvements */}
              <div className="bg-indigo-50/20 border border-indigo-200/20 p-5 rounded-xl space-y-2">
                <h4 className="text-base font-bold uppercase tracking-wider text-indigo-700 dark:text-indigo-400">
                  Targeted Sourcing Tips & Improvement List
                </h4>
                <ul className="text-base list-disc pl-5 space-y-1.5 leading-relaxed text-slate-650">
                  {evaluationResult.improvements.map((tip, i) => (
                    <li key={i}>{tip === "Maintain your pristine domain competency knowledge." ? tip : `Ensure you explicitly discuss context and address the criterion: "${tip}"`}</li>
                  ))}
                </ul>
              </div>

            </div>
          )}

        </div>
      )}

    </div>
  );
}
