/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo } from "react";
import { motion } from "motion/react";
import { 
  Award, Clock, Calendar, Check, AlertCircle, Edit2, 
  ChevronDown, ChevronUp, Lock, RefreshCw, Flame, 
  BarChart2, TrendingUp, Compass, LogIn, Sparkles, 
  Trophy, Star, Shield, Cpu, Play, CheckCircle
} from "lucide-react";
import { MODULES } from "../constants";

// TypeScript interfaces
export interface DashboardModuleState {
  status: "completed" | "in-progress" | "locked";
  score: number | null; // out of 100
  attempts: number;
  completedAt: string | null;
}

export interface ActivityLogEntry {
  id: string;
  type: "success" | "failed" | "badge" | "started";
  description: string;
  timestamp: string; // Formatting like "May 20, 10:30 AM"
}

export interface DashboardState {
  recruiterName: string;
  startDate: string;
  modules: Record<string, DashboardModuleState>;
  currentModule: string;
  quickRefState?: {
    lastSearch: string;
    lastCategory: string;
    lastDifficulty: string;
  };
  activityLog?: ActivityLogEntry[];
}

interface ProgressDashboardProps {
  completedModuleIds: number[];
  quizScores?: Record<number, number>;
  onSelectModule: (id: number) => void;
  userEmail?: string;
}

// Hardcoded Module Metadata Map
export interface ModuleMeta {
  id: string;
  numId: number;
  title: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedTime: string;
  topic: string;
  category: string;
}

export const MODULE_METADATA: ModuleMeta[] = [
  { id: "m0", numId: 0, title: "The Recruiter's Mindset Shift", difficulty: "Beginner", estimatedTime: "45 min", topic: "Mindset Shift", category: "Recruiting" },
  { id: "m1", numId: 1, title: "SDLC & Engineering Roles", difficulty: "Beginner", estimatedTime: "60 min", topic: "How Software Gets Built", category: "Recruiting" },
  { id: "m2", numId: 2, title: "Enterprise Software, ERP & CRM", difficulty: "Intermediate", estimatedTime: "75 min", topic: "ERP & CRM", category: "ERP/CRM" },
  { id: "m3", numId: 3, title: "Core Software Engineering", difficulty: "Intermediate", estimatedTime: "90 min", topic: "Core Engineering", category: "Frontend / Backend" },
  { id: "m4", numId: 4, title: "Cloud, DevOps & SRE", difficulty: "Advanced", estimatedTime: "80 min", topic: "Cloud/DevOps", category: "Cloud/DevOps" },
  { id: "m5", numId: 5, title: "Data Engineering, AI & Analytics", difficulty: "Advanced", estimatedTime: "85 min", topic: "Data/AI", category: "Data/AI" },
  { id: "m6", numId: 6, title: "Cyber Security & Governance", difficulty: "Intermediate", estimatedTime: "70 min", topic: "Security", category: "Security" },
  { id: "m7", numId: 7, title: "QA, Automation & Testing", difficulty: "Beginner", estimatedTime: "55 min", topic: "QA/Testing", category: "QA/Testing" },
  { id: "m8", numId: 8, title: "IT Infrastructure & Networking", difficulty: "Intermediate", estimatedTime: "65 min", topic: "IT Infrastructure", category: "IT/Infrastructure" },
  { id: "m9", numId: 9, title: "Embedded Systems & IoT", difficulty: "Advanced", estimatedTime: "75 min", topic: "Embedded/IoT", category: "Embedded/IoT" },
  { id: "m10", numId: 10, title: "Emerging & Niche Tech Domains", difficulty: "Advanced", estimatedTime: "60 min", topic: "Niche Tech", category: "Emerging Tech" },
  { id: "m11", numId: 11, title: "Engineering Levels & Autonomy", difficulty: "Intermediate", estimatedTime: "50 min", topic: "Engineering Levels", category: "Recruiting" },
  { id: "m12", numId: 12, title: "The Technical Recruiter's Toolkit", difficulty: "Intermediate", estimatedTime: "50 min", topic: "Recruiter Toolkit", category: "Recruiting" },
  { id: "m13", numId: 13, title: "Developer Outreach Psychology", difficulty: "Advanced", estimatedTime: "50 min", topic: "Outreach Psychology", category: "Recruiting" },
  { id: "m14", numId: 14, title: "Salary Benchmarking", difficulty: "Intermediate", estimatedTime: "40 min", topic: "Salary Benchmarking", category: "Recruiting" }
];

const REVIEW_QUESTIONS: Record<number, { question: string, options: string[], answerIndex: number, explanation: string }> = {
  0: { question: "What is the primary mindset shift a technical recruiter must make?", options: ["From order-taker to talent advisor", "Focusing exclusively on inbound", "Prioritizing speed over quality"], answerIndex: 0, explanation: "A talent advisor partners with hiring managers." },
  1: { question: "What does SDLC stand for?", options: ["Software Development Life Cycle", "System Design Level Code", "Standard Developer Language Criteria"], answerIndex: 0, explanation: "SDLC describes how software is built." },
  2: { question: "Which system primarily manages customer relationships?", options: ["ERP", "CRM", "DBMS"], answerIndex: 1, explanation: "CRM stands for Customer Relationship Management." },
  3: { question: "Which is considered Frontend tech?", options: ["PostgreSQL", "React", "Docker"], answerIndex: 1, explanation: "React is a frontend UI library." },
  4: { question: "What is a main focus of DevOps?", options: ["Creating UI mockups", "Continuous Integration / Continuous Deployment (CI/CD)", "Writing sales copy"], answerIndex: 1, explanation: "DevOps merges development and operations, heavily focusing on CI/CD." },
  5: { question: "In Data Engineering, what is ETL?", options: ["Extract, Transform, Load", "Execute, Test, Launch", "Engineering Technical Lead"], answerIndex: 0, explanation: "ETL is commonly used for data pipelines." },
  6: { question: "Which role focuses heavily on penetration testing?", options: ["Frontend Developer", "Ethical Hacker / Security Analyst", "Product Manager"], answerIndex: 1, explanation: "An ethical hacker tests systems for vulnerabilities." },
  7: { question: "What does QA stand for?", options: ["Quality Assurance", "Quantity Analysis", "Query Automation"], answerIndex: 0, explanation: "Quality Assurance ensures software meets specified requirements." },
  8: { question: "What is a common protocol for securely accessing remote servers?", options: ["HTTP", "SSH", "FTP"], answerIndex: 1, explanation: "Secure Shell (SSH) is standard for secure remote access." },
  9: { question: "What does IoT stand for?", options: ["Internet of Things", "Input Output Testing", "Internal Organization Tools"], answerIndex: 0, explanation: "The Internet of Things describes physical objects connected to the internet." },
  10: { question: "Which domain heavily involves Smart Contracts?", options: ["Blockchain/Web3", "Frontend CSS", "Relational Databases"], answerIndex: 0, explanation: "Smart contracts are typically executed on a blockchain network." },
  11: { question: "Which engineering level is typical for 'Staff' or 'Principal'?", options: ["L3/L4", "L6/L7+", "L1/L2"], answerIndex: 1, explanation: "Staff and Principal level are typically L6 and above." },
  12: { question: "Which sourcing tool is NOT typically used for finding developers?", options: ["GitHub", "Stack Overflow", "Pinterest"], answerIndex: 2, explanation: "Pinterest is not typical for sourcing devs." },
  13: { question: "Which outreach strategy is most effective for senior developers?", options: ["Generic mass emails", "Highly personalized, technical messages", "Cold calling their cell phone"], answerIndex: 1, explanation: "Seniors respond best to personalized technical outreach." },
  14: { question: "Why is salary benchmarking important?", options: ["To pay less than market", "To remain competitive and retain talent", "To avoid paying taxes"], answerIndex: 1, explanation: "Benchmarking ensures compensation packages are competitive." }
};

export default function ProgressDashboard({ completedModuleIds, quizScores = {}, onSelectModule, userEmail }: ProgressDashboardProps) {
  // Main local state
  const [dashboardData, setDashboardData] = useState<DashboardState | null>(null);
  const [isNameEditing, setIsNameEditing] = useState(false);
  const [editedName, setEditedName] = useState("");
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const [reviewState, setReviewState] = useState<{
    moduleId: number;
    question: typeof REVIEW_QUESTIONS[number];
    status: 'idle' | 'answered';
    selectedOption: number | null;
  } | null>(null);

  // Parse localStorage data on mount and merge with app level achievements
  useEffect(() => {
    loadAndSyncData();
  }, [completedModuleIds, quizScores, userEmail]);

  const loadAndSyncData = () => {
    try {
      // 1. Try to load custom metrics
      let storeName = localStorage.getItem("recruiterName");
      const storeEmail = localStorage.getItem("recruiterEmail");
      let storeStartDate = localStorage.getItem("startDate");
      let storeModulesRaw = localStorage.getItem("modules");
      let storeCurrent = localStorage.getItem("currentModule");
      let storeLogsRaw = localStorage.getItem("activityLog");

      // Check for user switch
      if (userEmail && storeEmail && storeEmail !== userEmail) {
         storeName = null;
         storeStartDate = null;
         storeModulesRaw = null;
         storeCurrent = null;
         storeLogsRaw = null;
         localStorage.removeItem("recruiterName");
         localStorage.removeItem("startDate");
         localStorage.removeItem("modules");
         localStorage.removeItem("currentModule");
         localStorage.removeItem("activityLog");
         localStorage.setItem("recruiterEmail", userEmail);
      } else if (userEmail && !storeEmail) {
         localStorage.setItem("recruiterEmail", userEmail);
      }

      const appCompletedIds = completedModuleIds;
      const appScores = quizScores;

      // Check if we need to initialize
      if (!storeName && !storeStartDate && !storeModulesRaw) {
        // If there's some active completed modules in primary storage, let's bootstrap automatically
        if (appCompletedIds.length > 0) {
          const defaultName = "Technical Recruiter";
          const d = new Date();
          d.setDate(d.getDate() - 1); // Started yesterday
          const startStr = d.toISOString().split("T")[0];

          const bootstrappedModules: Record<string, DashboardModuleState> = {};
          MODULE_METADATA.forEach((meta) => {
            const hasCompleted = appCompletedIds.includes(meta.numId);
            const scoreVal = appScores[meta.numId];
            
            if (hasCompleted) {
              const baseScorePct = scoreVal !== undefined ? scoreVal * 20 : 80; // 4/5 * 20 is 80%
              bootstrappedModules[meta.id] = {
                status: "completed",
                score: baseScorePct,
                attempts: 1,
                completedAt: new Date(Date.now() - 3600000 * 2).toISOString() // 2 hours ago
              };
            } else if (meta.numId === 0 || appCompletedIds.includes(meta.numId - 1)) {
              bootstrappedModules[meta.id] = {
                status: "in-progress",
                score: null,
                attempts: 0,
                completedAt: null
              };
            } else {
              bootstrappedModules[meta.id] = {
                status: "locked",
                score: null,
                attempts: 0,
                completedAt: null
              };
            }
          });

          const currentModId = `m${appCompletedIds.length < 15 ? Math.max(...appCompletedIds, -1) + 1 : 14}`;

          const initLogs: ActivityLogEntry[] = [];
          appCompletedIds.forEach((numId) => {
            const meta = MODULE_METADATA[numId];
            const sc = appScores[numId] ? appScores[numId] * 20 : 80;
            initLogs.push({
              id: `log-init-${numId}`,
              type: "success",
              description: `Passed Module ${numId}: ${meta.title} — ${sc}%`,
              timestamp: formatTimestamp(new Date(Date.now() - 3600000 * 4).toISOString())
            });
          });

          const defaultState: DashboardState = {
            recruiterName: defaultName,
            startDate: startStr,
            modules: bootstrappedModules,
            currentModule: currentModId,
            activityLog: initLogs
          };

          // Save bootstrapped state
          saveToLocalStorage(defaultState);
          setDashboardData(defaultState);
          setEditedName(defaultName);
        } else {
          // Keep state null to let them display the gorgeous Initial Activation Form
          setDashboardData(null);
        }
        return;
      }


      // Re-create modules structure from storage or use defaults
      let parsedModules: Record<string, DashboardModuleState> = {};
      if (storeModulesRaw) {
        try {
          parsedModules = JSON.parse(storeModulesRaw);
        } catch (e) {}
      }

      // Force create any missing m0-m11 modules
      MODULE_METADATA.forEach((meta) => {
        if (!parsedModules[meta.id]) {
          parsedModules[meta.id] = {
            status: meta.numId === 0 ? "in-progress" : "locked",
            score: null,
            attempts: 0,
            completedAt: null
          };
        }
      });

      // Synchronize changes from AppState with custom dashboard
      let logsUpdated = false;
      const currentLogs: ActivityLogEntry[] = [];
      if (storeLogsRaw) {
        try {
          currentLogs.push(...JSON.parse(storeLogsRaw));
        } catch (e) {}
      }

      // First, revert any modules that are no longer completed
      MODULE_METADATA.forEach((meta) => {
        const hasCompleted = appCompletedIds.includes(meta.numId);
        if (!hasCompleted && parsedModules[meta.id] && parsedModules[meta.id].status === "completed") {
           parsedModules[meta.id].status = (meta.numId === 0 || appCompletedIds.includes(meta.numId - 1)) ? "in-progress" : "locked";
           logsUpdated = true;
        }
      });

      appCompletedIds.forEach((numId) => {
        const key = `m${numId}`;
        const existing = parsedModules[key];
        const scorePct = appScores[numId] !== undefined ? appScores[numId] * 20 : 80;

        if (!existing || existing.status !== "completed") {
          parsedModules[key] = {
            status: "completed",
            score: scorePct,
            attempts: Math.max(1, existing?.attempts || 1),
            completedAt: new Date().toISOString()
          };
          
          const meta = MODULE_METADATA[numId];
          currentLogs.unshift({
            id: `log-sync-${numId}-${Date.now()}`,
            type: "success",
            description: `Passed Module ${numId}: ${meta.title} — ${scorePct}%`,
            timestamp: formatTimestamp(new Date().toISOString())
          });
          logsUpdated = true;
        } else if (existing.status === "completed" && existing.score !== scorePct) {
          // Sync updated score if it changed
          parsedModules[key].score = scorePct;
          logsUpdated = true;
        }
      });

      // Set modules in-progress status if they are next up
      appCompletedIds.forEach((numId) => {
        const nextKey = `m${numId + 1}`;
        if (numId < 11 && parsedModules[nextKey] && parsedModules[nextKey].status === "locked") {
          parsedModules[nextKey].status = "in-progress";
        }
      });

      const recruiterName = storeName || "Jane Doe";
      const startDate = storeStartDate || new Date().toISOString().split("T")[0];
      const currentModule = storeCurrent || `m${appCompletedIds.length < 15 ? appCompletedIds.length : 11}`;

      const finalState: DashboardState = {
        recruiterName,
        startDate,
        modules: parsedModules,
        currentModule,
        activityLog: currentLogs
      };

      setDashboardData(finalState);
      setEditedName(recruiterName);
      if (logsUpdated) {
        saveToLocalStorage(finalState);
      }

      // Initialize Spaced Repetition Review if there are completed modules
      if (appCompletedIds.length > 0) {
        const randomCompletedId = appCompletedIds[Math.floor(Math.random() * appCompletedIds.length)];
        if (REVIEW_QUESTIONS[randomCompletedId]) {
          setReviewState({
            moduleId: randomCompletedId,
            question: REVIEW_QUESTIONS[randomCompletedId],
            status: 'idle',
            selectedOption: null
          });
        }
      }
    } catch (e) {
      console.error("Error building or reading dashboard state", e);
      setDashboardData(null);
    }
  };

  const saveToLocalStorage = (state: DashboardState) => {
    localStorage.setItem("recruiterName", state.recruiterName);
    localStorage.setItem("startDate", state.startDate);
    localStorage.setItem("modules", JSON.stringify(state.modules));
    localStorage.setItem("currentModule", state.currentModule);
    if (state.activityLog) {
      localStorage.setItem("activityLog", JSON.stringify(state.activityLog.slice(0, 50)));
    }
    if (state.quickRefState) {
      localStorage.setItem("quickRefState", JSON.stringify(state.quickRefState));
    }
  };

  // Convert ISO string into "May 20, 10:30 AM" Format
  const formatTimestamp = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("en-US", { month: "short", day: "numeric" }) + ", " + d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    } catch (e) {
      return "Just now";
    }
  };

  // Human friendly calendar format
  const formatLocalDateNoTime = (dateStr: string) => {
    try {
      const d = new Date(dateStr);
      return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
    } catch (e) {
      return dateStr;
    }
  };

  // CTA Start Academy Handler
  const handleStartJourney = (nameToUse: string) => {
    const rawName = nameToUse.trim();
    const finalName = rawName.length > 0 ? rawName : "Rookie Sourcing Specialist";
    const todayStr = new Date().toISOString().split("T")[0];

    const initialModules: Record<string, DashboardModuleState> = {};
    MODULE_METADATA.forEach((meta) => {
      initialModules[meta.id] = {
        status: meta.numId === 0 ? "in-progress" : "locked",
        score: null,
        attempts: 0,
        completedAt: null
      };
    });

    const initLogs: ActivityLogEntry[] = [
      {
        id: "log-start",
        type: "started",
        description: `Enrollment started! Sourcing trajectory created for ${finalName}.`,
        timestamp: formatTimestamp(new Date().toISOString())
      }
    ];

    const newState: DashboardState = {
      recruiterName: finalName,
      startDate: todayStr,
      modules: initialModules,
      currentModule: "m0",
      activityLog: initLogs
    };

    saveToLocalStorage(newState);
    setDashboardData(newState);
    setEditedName(finalName);

    // Call callback to open Module 0 right away
    onSelectModule(0);
  };

  // Edit Recruiter profile name
  const handleSaveName = () => {
    if (!dashboardData) return;
    const cleanStr = editedName.trim().slice(0, 50);
    const finalName = cleanStr.length > 0 ? cleanStr : "Anonymous Recruiter";
    
    // Add to activity logs
    const newLogs = [...(dashboardData.activityLog || [])];
    newLogs.unshift({
      id: `log-name-${Date.now()}`,
      type: "badge",
      description: `Renamed profile display name to "${finalName}".`,
      timestamp: formatTimestamp(new Date().toISOString())
    });

    const updatedState = {
      ...dashboardData,
      recruiterName: finalName,
      activityLog: newLogs
    };

    setDashboardData(updatedState);
    setIsNameEditing(false);
    saveToLocalStorage(updatedState);
  };

  // Action Click Trigger
  const handleActionOnModule = (meta: ModuleMeta, status: "completed" | "in-progress" | "locked") => {
    if (status === "locked") return;
    onSelectModule(meta.numId);
  };

  // Inline simulation for retaking quizzes - will sync via AppState handles
  const simulateAttempts = (meta: ModuleMeta) => {
    if (!dashboardData) return;
    const targetKey = meta.id;
    const currentModuleObj = dashboardData.modules[targetKey];
    if (!currentModuleObj) return;

    // Direct navigate to this module to retake
    onSelectModule(meta.numId);
  };

  // Derive metrics safely from modules mapping object
  const computedMetrics = useMemo(() => {
    if (!dashboardData) return { completedCount: 0, averageScore: 0, daysActive: 1, currentStreak: 0, level: "Rookie Recruiter" };

    const modules = dashboardData.modules;
    let completedCount = 0;
    let totalScoreSum = 0;

    // Sort completion dates to calculate day streak
    const tryDatesList: string[] = [];

    Object.entries(modules).forEach(([id, obj]) => {
      const mObj = obj as DashboardModuleState;
      if (mObj.status === "completed") {
        completedCount++;
        if (mObj.score !== null) {
          totalScoreSum += mObj.score;
        }
      }
      if (mObj.completedAt) {
        tryDatesList.push(mObj.completedAt.split("T")[0]);
      }
    });

    const averageScore = completedCount > 0 ? Math.round(totalScoreSum / completedCount) : 0;

    // Days Active metric
    let daysActive = 1;
    if (dashboardData.startDate) {
      try {
        const startMs = new Date(dashboardData.startDate).getTime();
        const currentMs = Date.now();
        const diffDays = Math.ceil((currentMs - startMs) / (1000 * 60 * 60 * 24));
        daysActive = Math.max(1, diffDays);
      } catch (e) {}
    }

    // Days streak from consecutive completedAt calendar dates (in UTC or timezone normalized format)
    let currentStreak = 0;
    const uniqueDates = Array.from(new Set(tryDatesList)).sort((a, b) => new Date(b).getTime() - new Date(a).getTime());
    
    if (uniqueDates.length > 0) {
      const todayStr = new Date().toISOString().split("T")[0];
      
      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split("T")[0];

      // Streak is alive if most recent day is today or yesterday
      if (uniqueDates[0] === todayStr || uniqueDates[0] === yesterdayStr) {
        let currentIterDate = new Date(uniqueDates[0]);
        currentStreak = 1;

        for (let i = 1; i < uniqueDates.length; i++) {
          const expectedPrevDate = new Date(currentIterDate);
          expectedPrevDate.setDate(expectedPrevDate.getDate() - 1);
          const expectedPrevStr = expectedPrevDate.toISOString().split("T")[0];

          if (uniqueDates[i] === expectedPrevStr) {
            currentStreak++;
            currentIterDate = new Date(uniqueDates[i]);
          } else {
            break;
          }
        }
      }
    }

    // Title Title matches
    let level = "Rookie Recruiter";
    if (completedCount === 15) {
      level = "Master Talent Architect";
    } else if (completedCount >= 9) {
      level = "Senior Tech Recruiter";
    } else if (completedCount >= 6) {
      level = "Technical Talent Partner";
    } else if (completedCount >= 3) {
      level = "Sourcing Specialist";
    }

    return {
      completedCount,
      averageScore,
      daysActive,
      currentStreak,
      level
    };
  }, [dashboardData]);

  // Achievements evaluation list on current render context
  const computedAchievements = useMemo(() => {
    if (!dashboardData) return [];

    const modules = dashboardData.modules;
    const streak = computedMetrics.currentStreak;

    // Pre-calculate conditions
    const hasM0Completed = modules["m0"]?.status === "completed";
    const hasThreeStreak = streak >= 3;
    
    let hasQuickLearner = false;
    let hasPerfectScore = false;
    let hasPersistencePays = false;
    const completionDatesCount: Record<string, number> = {};

    Object.entries(modules).forEach(([id, obj]) => {
      const mObj = obj as DashboardModuleState;
      if (mObj.status === "completed" && mObj.score !== null) {
        if (mObj.attempts === 1 && mObj.score >= 90) {
          hasQuickLearner = true;
        }
        if (mObj.score === 100) {
          hasPerfectScore = true;
        }
        if (mObj.attempts >= 3) {
          hasPersistencePays = true;
        }
        if (mObj.completedAt) {
          const dateStr = mObj.completedAt.split("T")[0];
          completionDatesCount[dateStr] = (completionDatesCount[dateStr] || 0) + 1;
        }
      }
    });

    const hasSpeedDemon = Object.values(completionDatesCount).some(count => count >= 3);
    const hasM4Completed = modules["m4"]?.status === "completed";
    const hasM6Completed = modules["m6"]?.status === "completed";
    const hasAllCompleted = Object.values(modules).every(m => (m as DashboardModuleState).status === "completed");

    const badges = [
      { id: "b1", title: "First Blood", icon: "🎯", desc: "Complete Module 0: Mindset Shift to pass recruiters test", unlocked: hasM0Completed },
      { id: "b2", title: "On Fire", icon: "🔥", desc: "Maintain a 3-day streak on educational metrics", unlocked: hasThreeStreak },
      { id: "b3", title: "Quick Learner", icon: "🧠", desc: "Score ≥90% on your first quiz attempt", unlocked: hasQuickLearner },
      { id: "b4", title: "Perfect Score", icon: "🏆", desc: "Hit 100% correctness on any technical sub-tier test", unlocked: hasPerfectScore },
      { id: "b5", title: "Speed Demon", icon: "🚀", desc: "Accelerate through 3 modules in a single day", unlocked: hasSpeedDemon },
      { id: "b6", title: "Persistence Pays", icon: "💪", desc: "Unify stamina and pass a quiz after 3+ attempts", unlocked: hasPersistencePays },
      { id: "b7", title: "Cloud Walker", icon: "🌐", desc: "Acquire credential by finalizing Module 4 (Cloud/DevOps)", unlocked: hasM4Completed },
      { id: "b8", title: "Security Clearance", icon: "🔒", desc: "Acquire credential by finalizing Module 6 (Sec & Governance)", unlocked: hasM6Completed },
      { id: "b9", title: "Master Recruiter", icon: "👑", desc: "Earn the Ultimate Certificate of 15 complete Modules", unlocked: hasAllCompleted }
    ];

    return badges;
  }, [dashboardData, computedMetrics]);

  // Derived recommendation block
  const studyRecommendation = useMemo(() => {
    if (!dashboardData) return { icon: "🧭", text: "Get started on your roadmap." };

    const { completedCount, averageScore } = computedMetrics;
    const modules = dashboardData.modules;

    // 1. Check if all completed
    if (completedCount === 15) {
      return {
        icon: "🎉",
        text: "You resolved all modules! Execute your Certification Final Assessment now."
      };
    }

    // 2. Check if struggling with low average scores
    if (completedCount > 0 && averageScore < 70) {
      // Find weakest module
      let weakest: ModuleMeta | null = null;
      let minScore = 101;

      MODULE_METADATA.forEach((meta) => {
        const state = modules[meta.id];
        if (state && state.status === "completed" && state.score !== null && state.score < minScore) {
          minScore = state.score;
          weakest = meta;
        }
      });

      if (weakest) {
        return {
          icon: "💡",
          text: `Averages say you find ${(weakest as ModuleMeta).topic} tough. Read Glossary & Cheat Sheets for ${(weakest as ModuleMeta).category} before a retry.`
        };
      }
    }

    // 3. Highlight next active module
    let nextUp: ModuleMeta | null = null;
    MODULE_METADATA.forEach((meta) => {
      const state = modules[meta.id];
      if (!nextUp && state && (state.status === "in-progress" || state.status === "locked")) {
        nextUp = meta;
      }
    });

    if (nextUp) {
      return {
        icon: "⚡",
        text: `Next milestones: Sourcing "${(nextUp as ModuleMeta).title}". Estimated ${(nextUp as ModuleMeta).estimatedTime} to resolve.`
      };
    }

    return {
      icon: "🧭",
      text: "Acquire your daily recruiter toolkit goals on track."
    };
  }, [dashboardData, computedMetrics]);

  // Progress Bar Level calculations
  const levelProgressInfo = useMemo(() => {
    const count = computedMetrics.completedCount;
    let nextTitle = "Sourcing Specialist";
    let progressPct = 0;
    let leftCount = 3;

    if (count < 3) {
      nextTitle = "Sourcing Specialist";
      progressPct = Math.round((count / 3) * 100);
      leftCount = 3 - count;
    } else if (count < 6) {
      nextTitle = "Technical Talent Partner";
      progressPct = Math.round(((count - 3) / 3) * 100);
      leftCount = 6 - count;
    } else if (count < 9) {
      nextTitle = "Senior Tech Recruiter";
      progressPct = Math.round(((count - 6) / 3) * 100);
      leftCount = 9 - count;
    } else if (count < 15) {
      nextTitle = "Master Talent Architect";
      progressPct = Math.round(((count - 9) / 3) * 100);
      leftCount = 15 - count;
    } else {
      nextTitle = "Maximum Title Gained!";
      progressPct = 100;
      leftCount = 0;
    }

    return {
      nextTitle,
      progressPct,
      leftCount
    };
  }, [computedMetrics]);

  // Extract Initials for Profile Icon
  const nameInitials = useMemo(() => {
    if (!dashboardData) return "TR";
    const tokens = dashboardData.recruiterName.trim().split(/\s+/);
    if (tokens.length >= 2) {
      return (tokens[0][0] + tokens[1][0]).toUpperCase();
    }
    return tokens[0] ? tokens[0].substring(0, 2).toUpperCase() : "TR";
  }, [dashboardData]);


  // Unlocked chart colors logic
  const chartHeight = 160;
  const chartWidth = 520;
  const barPadding = 12;
  const numBars = 15;
  const barWidth = Math.floor((chartWidth - barPadding * (numBars + 1)) / numBars);

  // Guard Clause when localStorage is empty/corrupted
  if (!dashboardData) {
    return (
      <div id="activation-screen" className="min-h-full bg-slate-50 dark:bg-[#0f172a] flex items-center justify-center p-6 text-slate-900 dark:text-white">
        <div className="max-w-md w-full bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-2xl p-8 shadow-xl text-center">
          <div className="w-16 h-16 bg-blue-700/10 dark:bg-blue-400/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Compass className="w-8 h-8 text-blue-700 dark:text-blue-400" />
          </div>

          <h1 className="text-3xl font-bold md:text-4xl tracking-tight tracking-tight mb-2 text-slate-900 dark:text-white">
            Initialize Recruiter Dashboard
          </h1>
          <p className="text-base text-slate-600 dark:text-slate-200 mb-6">
            Welcome to the Tech Recruiter Training Platform. Enter your workspace display name to visualize metrics, quiz achievements, streaks, and custom logs.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); handleStartJourney(editedName); }} className="space-y-4">
            <div className="text-left">
              <label htmlFor="init-name" className="text-base font-bold uppercase tracking-wider text-slate-400 dark:text-slate-200 mb-1.5 block">
                Your Professional Name
              </label>
              <input
                id="init-name"
                type="text"
                maxLength={50}
                required
                placeholder="Jane Doe"
                value={editedName}
                onChange={(e) => setEditedName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-white/10 bg-slate-50 dark:bg-[#1e293b] text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-700 dark:focus:ring-blue-400"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 font-bold rounded-xl text-white bg-blue-700 hover:bg-opacity-90 transition-all flex items-center justify-center gap-2 shadow"
            >
              <Play className="w-4 h-4 fill-white" />
              Start Sourcing Journey
            </button>
          </form>
        </div>
      </div>
    );
  }

  const completedCount = completedModuleIds.length;
  const totalModules = MODULE_METADATA.length || 15;
  const completionRate = Math.round((completedCount / totalModules) * 100) || 0;

  const quizScoreValues = Object.values(quizScores || {});
  const avgScore = quizScoreValues.length > 0 
    ? Math.round(quizScoreValues.reduce((a, b) => a + b, 0) / quizScoreValues.length)
    : 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      id="progress-dashboard" 
      className="bg-transparent text-[#1a1f36] select-none min-h-screen pt-4 pb-12 font-sans fade-in"
    >
      <div className="flex flex-col xl:flex-row gap-8">
        
        {/* Left Main Content */}
        <div className="flex-1 space-y-4 md:space-y-8">
           
           {/* Top Title */}
           <motion.div 
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ delay: 0.1 }}
             className="flex justify-between items-center bg-transparent mb-2 md:mb-6"
           >
              <h1 className="text-3xl md:text-[44px] font-bold text-[#1a1f36] dark:text-white leading-tight font-heading">
                 Master Technical <br className="hidden md:block"/>Recruiting <span className="inline-block text-[28px] md:text-[32px] translate-y-[-2px] md:translate-y-[-4px]">🚀</span>
              </h1>
           </motion.div>

           {/* Stats Widgets */}
           <div className="w-full mb-6 md:mb-8">
              {/* Time spend on learning */}
              <motion.div 
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ delay: 0.3 }}
                 className="bg-white dark:bg-[#1e293b] rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-6 shadow-[0px_10px_30px_rgba(233,235,255,0.7)] dark:shadow-none border border-[#f4f7fe] dark:border-slate-800 flex flex-col"
              >
                 <div className="flex justify-between items-start mb-6">
                     <h3 className="font-bold text-[16px] md:text-[18px] text-[#1a1f36] dark:text-white mb-1">Time spent on learning</h3>
                     <span className="text-xs md:text-sm text-[#A3AED0] font-medium bg-[#f4f7fe] dark:bg-slate-700 px-3 py-1.5 rounded-lg flex items-center gap-1.5">Last 7 Days <ChevronDown className="w-4 h-4"/></span>
                 </div>
                 
                 <div className="flex-1 flex flex-col relative h-48 md:h-56 w-full">
                    <div className="absolute right-0 top-0 text-[11px] md:text-[12px] text-[#A3AED0] flex gap-4 md:gap-6 font-medium z-10 bg-white/60 dark:bg-transparent px-2 py-1 rounded-lg backdrop-blur-sm shadow-sm md:shadow-none uppercase">
                       <p className="flex items-center justify-end gap-1.5 md:gap-2"><span className="w-2 h-2 rounded-full bg-[#4fd1c5]"></span> <span className="text-slate-700 dark:text-slate-300"></span> Activity</p>
                    </div>

                    {/* Bar Chart 7 Days */}
                    <div className="w-full flex items-end justify-between gap-1 pb-1 pt-12 text-[#A3AED0] h-full z-0 relative">
                       {[
                          {day: 1, h: 30}, {day: 2, h: 45}, {day: 3, h: 80}, {day: 4, h: 60},
                          {day: 5, h: 90}, {day: 6, h: 50}, {day: 7, h: 20}
                       ].map((bar, i) => (
                           <div key={i} className="flex flex-col items-center gap-2 flex-1 relative h-full justify-end group">
                             <div className="w-4 md:w-6 relative group flex items-end justify-center" style={{ height: '100%' }}>
                                <motion.div 
                                  initial={{ height: 0 }}
                                  animate={{ height: `${bar.h}%` }}
                                  transition={{ duration: 0.8, delay: 0.2 + i * 0.05 }}
                                  className={`absolute bottom-0 w-full bg-[#4fd1c5] rounded-t-xl z-10`} 
                                ></motion.div>
                             </div>
                             <span className={`text-[10px] md:text-[11px] font-bold ${i === 6 ? 'text-[#1a1f36] dark:text-white' : ''}`}>Day {bar.day}</span>
                           </div>
                       ))}
                    </div>
                 </div>
              </motion.div>
           </div>

           {/* Your Courses (Roadmap) */}
           <motion.div 
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4 }}
             className="mt-6 md:mt-8"
           >
              <div className="flex justify-between items-center mb-4 md:mb-6">
                 <h3 className="font-bold text-lg md:text-xl text-[#1a1f36] dark:text-white flex items-baseline gap-2 md:gap-3">
                    Your Courses <span className="text-xs md:text-sm text-[#A3AED0] font-medium">15 Results</span>
                 </h3>
                 <button className="text-[13px] md:text-[15px] font-medium text-[#A3AED0] hover:text-[#2B5CE6] transition-colors">View all</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                 {/* Map first 4 modules here */}
                 {MODULE_METADATA.slice(0, 4).map((meta, i) => {
                    const state = dashboardData?.modules[meta.id] || { status: "locked", score: null, attempts: 0 };
                    
                    return (
                      <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileHover={state.status !== "locked" ? { y: -4, scale: 1.02 } : {}}
                        transition={{ delay: 0.5 + i * 0.1, duration: 0.2 }}
                        key={meta.id} 
                        onClick={() => { if(state.status !== "locked") onSelectModule(meta.numId) }}
                        className={`bg-white dark:bg-[#1e293b] rounded-xl md:rounded-[1.5rem] p-4 md:p-5 flex items-center justify-between shadow-[0px_4px_20px_rgba(233,235,255,0.5)] dark:shadow-none border border-[#f4f7fe] dark:border-slate-800 transition-all ${state.status !== "locked" ? "cursor-pointer hover:-translate-y-1 hover:shadow-[0px_10px_30px_rgba(233,235,255,0.8)] dark:hover:border-slate-700" : "opacity-60"}`}
                      >
                         <div className="pr-4">
                            <h4 className="font-bold text-[14px] md:text-[16px] text-[#1a1f36] dark:text-white mb-1.5 leading-tight">{meta.title}</h4>
                            <p className="text-[12px] md:text-[13px] font-medium text-[#A3AED0]">Module {meta.numId + 1} of 15</p>
                         </div>
                         <div className="text-[#A3AED0] shrink-0 w-7 h-7 md:w-8 md:h-8 flex items-center justify-center">
                            {state.status === "completed" ? <CheckCircle className="w-6 h-6 md:w-7 md:h-7 text-[#4fd1c5]"/> : <span className="text-[18px] md:text-[20px] font-bold">&rarr;</span>}
                         </div>
                      </motion.div>
                    )
                 })}
                 
              </div>
           </motion.div>

        </div>

        {/* Right Sidebar Widget */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="xl:w-[320px] shrink-0 space-y-4 md:space-y-6"
        >
           
           {/* Profile Block */}
           <div className="bg-white dark:bg-[#1e293b] rounded-[1.5rem] md:rounded-[2.5rem] p-6 md:p-8 flex flex-col items-center shadow-sm border border-[#f4f7fe] dark:border-slate-800 text-center relative overflow-hidden">
             
             <div className="absolute top-5 right-5 w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-red-500"></div>
             <div className="absolute top-4 left-4 text-[#A3AED0] border border-slate-100 dark:border-slate-700 rounded-full p-1"><Award className="w-4 h-4 md:w-5 md:h-5"/></div>

             <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-[3px] md:border-4 border-[#e9ebff] dark:border-[#1e293b] flex items-center justify-center bg-[#fdf2f8] mb-4 md:mb-6 overflow-hidden shadow-inner mt-2 md:mt-4">
                <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${dashboardData?.recruiterName || 'Lucy'}&backgroundColor=fdf2f8`} alt="Avatar" className="w-full h-full object-cover scale-110" />
             </div>
             <h2 className="text-[#1a1f36] dark:text-white text-[18px] md:text-[22px] font-bold mb-0.5 md:mb-1 tracking-tight">{dashboardData?.recruiterName || 'Lucy Turner'}</h2>
             <p className="text-[#A3AED0] text-[12px] md:text-[14px] font-medium mb-6 md:mb-8">Student Grade 5</p>

             <div className="flex justify-center gap-3 md:gap-5 w-full">
                <div className="flex flex-col items-center gap-1.5 md:gap-2">
                   <div className="w-[44px] h-[44px] md:w-[52px] md:h-[52px] rounded-full flex items-center justify-center text-xs md:text-sm font-bold text-[#1a1f36] dark:text-white relative">
                      <svg className="w-full h-full absolute top-0 left-0 -rotate-90">
                         <circle cx="50%" cy="50%" r="45%" pathLength="100" className="stroke-[#f4f7fe] dark:stroke-slate-700 fill-none" strokeWidth="3" />
                         <circle cx="50%" cy="50%" r="45%" pathLength="100" className="stroke-[#2B5CE6] fill-none" strokeWidth="3" strokeDasharray="100" strokeDashoffset={Math.max(0, 100 - completionRate)} strokeLinecap="round" />
                      </svg>
                      {completionRate}%
                   </div>
                   <span className="text-[9px] md:text-[10px] text-[#A3AED0] font-bold tracking-wide">Progress</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 md:gap-2">
                   <div className="w-[44px] h-[44px] md:w-[52px] md:h-[52px] rounded-full flex items-center justify-center text-xs md:text-sm font-bold text-[#1a1f36] dark:text-white relative">
                      <svg className="w-full h-full absolute top-0 left-0 -rotate-90">
                         <circle cx="50%" cy="50%" r="45%" pathLength="100" className="stroke-[#f4f7fe] dark:stroke-slate-700 fill-none" strokeWidth="3" />
                         <circle cx="50%" cy="50%" r="45%" pathLength="100" className="stroke-[#4fd1c5] fill-none" strokeWidth="3" strokeDasharray="100" strokeDashoffset={Math.max(0, 100 - avgScore)} strokeLinecap="round" />
                      </svg>
                      {avgScore}%
                   </div>
                   <span className="text-[9px] md:text-[10px] text-[#A3AED0] font-bold tracking-wide">Avg Score</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 md:gap-2">
                   <div className="w-[44px] h-[44px] md:w-[52px] md:h-[52px] rounded-full flex items-center justify-center text-xs md:text-sm font-bold text-[#1a1f36] dark:text-white relative bg-[#fdf2f8] border-[3px] border-pink-400">
                      {completedCount}
                   </div>
                   <span className="text-[9px] md:text-[10px] text-[#A3AED0] font-bold tracking-wide">Modules</span>
                </div>
             </div>
           </div>

           {/* Daily Activity Timeline */}
           <div className="bg-white dark:bg-[#1e293b] rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 shadow-[0px_10px_30px_rgba(233,235,255,0.7)] dark:shadow-none border border-[#f4f7fe] dark:border-slate-800">
             <div className="flex justify-between items-center mb-1 md:mb-2">
                <h3 className="font-bold text-[16px] md:text-[18px] text-[#1a1f36] dark:text-white">Daily activity</h3>
                <span className="p-1.5 md:p-2 border border-slate-100 dark:border-slate-700 text-[#A3AED0] rounded-xl cursor-not-allowed"><Calendar className="w-3.5 h-3.5 md:w-4 md:h-4"/></span>
             </div>
             <p className="text-[#A3AED0] text-[12px] md:text-[13px] font-medium mb-6 md:mb-8">Today, {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long' })}</p>

             <div className="space-y-3 md:space-y-4">
                {MODULE_METADATA.slice(0, 3).map((meta, i) => {
                   const state = dashboardData?.modules[meta.id];
                   const isActive = state?.status === 'completed';
                   return (
                     <motion.div 
                       initial={{ opacity: 0, x: 20 }}
                       animate={{ opacity: 1, x: 0 }}
                       whileHover={{ y: -3, scale: 1.02 }}
                       transition={{ delay: 0.6 + i * 0.1, duration: 0.2 }}
                       key={meta.id} 
                       className="relative"
                     >
                       <div className={`px-4 md:px-5 py-3 md:py-4 rounded-xl md:rounded-[1.5rem] text-left transition-all hover:-translate-y-[2px] ${isActive ? 'bg-[#fffae6] dark:bg-yellow-900/20 shadow-sm border border-yellow-100 dark:border-yellow-900/30' : 'bg-[#f4f7fe]/70 dark:bg-slate-800/50'}`}>
                         <h4 className={`text-[13px] md:text-[14px] font-bold mb-0.5 md:mb-1 truncate ${isActive ? 'text-[#e6b800]' : 'text-[#1a1f36] dark:text-white'}`}>{meta.title}</h4>
                         <span className={`text-[10px] md:text-[11px] font-bold uppercase ${isActive ? 'text-[#e6b800]' : 'text-[#A3AED0]'}`}>{meta.estimatedTime}</span>
                       </div>
                     </motion.div>
                   )
                })}
             </div>
           </div>
           
        </motion.div>

      </div>
    </motion.div>
  );
}
