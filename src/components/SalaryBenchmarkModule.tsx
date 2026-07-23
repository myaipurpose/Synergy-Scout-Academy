/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  HelpCircle, 
  AlertCircle,
  Coins, 
  FileText, 
  MapPin, 
  TrendingUp, 
  Check, 
  RotateCcw, 
  Printer, 
  BookOpen, 
  Info,
  DollarSign,
  Briefcase
} from 'lucide-react';

interface SalaryBenchmarkProps {
  savedScore?: number;
  onStartQuiz: () => void;
  onUpdateScore: (moduleId: number, score: number) => void;
  onNavigateNext: () => void;
}

// Full salary ladder data structure
interface SalaryRecord {
  role: string;
  level: string;
  itMin: number;
  itMax: number;
  productMin: number;
  productMax: number;
  gccMin: number;
  gccMax: number;
  startupMin: number;
  startupMax: number;
}

// 1. HARDCODED INDIA SALARY DATA GRID (₹ in Lakhs per annum)
const SALARY_DATABASE: SalaryRecord[] = [
  // Software Engineer
  { role: "Software Engineer", level: "Fresher (0-1yr)", itMin: 3.5, itMax: 5.5, productMin: 8, productMax: 15, gccMin: 10, gccMax: 18, startupMin: 6, startupMax: 12 },
  { role: "Software Engineer", level: "Junior (1-3yr)", itMin: 5, itMax: 8, productMin: 12, productMax: 22, gccMin: 15, gccMax: 28, startupMin: 10, startupMax: 18 },
  { role: "Software Engineer", level: "Mid (3-7yr)", itMin: 8, itMax: 14, productMin: 22, productMax: 40, gccMin: 28, gccMax: 55, startupMin: 18, startupMax: 35 },
  { role: "Software Engineer", level: "Senior (7-12yr)", itMin: 14, itMax: 22, productMin: 40, productMax: 70, gccMin: 55, gccMax: 95, startupMin: 35, startupMax: 60 },
  { role: "Software Engineer", level: "Staff/Principal (12+yr)", itMin: 22, itMax: 35, productMin: 70, productMax: 120, gccMin: 95, gccMax: 180, startupMin: 60, startupMax: 100 },

  // QA Engineer
  { role: "QA Engineer", level: "Fresher (0-1yr)", itMin: 3, itMax: 4.5, productMin: 6, productMax: 10, gccMin: 8, gccMax: 14, startupMin: 5, startupMax: 9 },
  { role: "QA Engineer", level: "Junior (1-3yr)", itMin: 4.5, itMax: 7, productMin: 10, productMax: 16, gccMin: 12, gccMax: 20, startupMin: 8, startupMax: 14 },
  { role: "QA Engineer", level: "Mid (3-7yr)", itMin: 7, itMax: 12, productMin: 16, productMax: 28, gccMin: 20, gccMax: 35, startupMin: 14, startupMax: 25 },
  { role: "QA Engineer", level: "Senior (7-12yr)", itMin: 12, itMax: 18, productMin: 28, productMax: 45, gccMin: 35, gccMax: 55, startupMin: 25, startupMax: 40 },
  { role: "QA Engineer", level: "Staff/Principal (12+yr)", itMin: 18, itMax: 28, productMin: 45, productMax: 70, gccMin: 55, gccMax: 85, startupMin: 40, startupMax: 65 },

  // DevOps/Cloud Engineer
  { role: "DevOps/Cloud Engineer", level: "Fresher (0-1yr)", itMin: 4.5, itMax: 6.5, productMin: 10, productMax: 16, gccMin: 12, gccMax: 20, startupMin: 8, startupMax: 14 },
  { role: "DevOps/Cloud Engineer", level: "Junior (1-3yr)", itMin: 6.5, itMax: 10, productMin: 16, productMax: 28, gccMin: 20, gccMax: 32, startupMin: 14, startupMax: 22 },
  { role: "DevOps/Cloud Engineer", level: "Mid (3-7yr)", itMin: 10, itMax: 18, productMin: 28, productMax: 48, gccMin: 32, gccMax: 55, startupMin: 22, startupMax: 40 },
  { role: "DevOps/Cloud Engineer", level: "Senior (7-12yr)", itMin: 18, itMax: 28, productMin: 48, productMax: 80, gccMin: 55, gccMax: 90, startupMin: 40, startupMax: 70 },
  { role: "DevOps/Cloud Engineer", level: "Staff/Principal (12+yr)", itMin: 28, itMax: 40, productMin: 80, productMax: 130, gccMin: 90, gccMax: 150, startupMin: 70, startupMax: 110 },

  // Data Analyst
  { role: "Data Analyst", level: "Fresher (0-1yr)", itMin: 4, itMax: 6, productMin: 8, productMax: 14, gccMin: 10, gccMax: 16, startupMin: 7, startupMax: 12 },
  { role: "Data Analyst", level: "Junior (1-3yr)", itMin: 6, itMax: 10, productMin: 14, productMax: 24, gccMin: 16, gccMax: 28, startupMin: 12, startupMax: 20 },
  { role: "Data Analyst", level: "Mid (3-7yr)", itMin: 10, itMax: 16, productMin: 24, productMax: 42, gccMin: 28, gccMax: 48, startupMin: 20, startupMax: 35 },
  { role: "Data Analyst", level: "Senior (7-12yr)", itMin: 16, itMax: 25, productMin: 42, productMax: 70, gccMin: 48, gccMax: 75, startupMin: 35, startupMax: 55 },
  { role: "Data Analyst", level: "Staff/Principal (12+yr)", itMin: 25, itMax: 35, productMin: 70, productMax: 100, gccMin: 75, gccMax: 110, startupMin: 55, startupMax: 80 },

  // ML/AI Engineer
  { role: "ML/AI Engineer", level: "Fresher (0-1yr)", itMin: 5, itMax: 8, productMin: 12, productMax: 20, gccMin: 15, gccMax: 25, startupMin: 10, startupMax: 18 },
  { role: "ML/AI Engineer", level: "Junior (1-3yr)", itMin: 8, itMax: 14, productMin: 20, productMax: 35, gccMin: 25, gccMax: 40, startupMin: 18, startupMax: 30 },
  { role: "ML/AI Engineer", level: "Mid (3-7yr)", itMin: 14, itMax: 24, productMin: 35, productMax: 60, gccMin: 40, gccMax: 70, startupMin: 30, startupMax: 50 },
  { role: "ML/AI Engineer", level: "Senior (7-12yr)", itMin: 24, itMax: 40, productMin: 60, productMax: 100, gccMin: 70, gccMax: 120, startupMin: 50, startupMax: 85 },
  { role: "ML/AI Engineer", level: "Staff/Principal (12+yr)", itMin: 40, itMax: 60, productMin: 100, productMax: 180, gccMin: 120, gccMax: 220, startupMin: 85, startupMax: 140 },

  // Frontend Developer
  { role: "Frontend Developer", level: "Fresher (0-1yr)", itMin: 3.5, itMax: 5.5, productMin: 7, productMax: 13, gccMin: 9, gccMax: 15, startupMin: 6, startupMax: 11 },
  { role: "Frontend Developer", level: "Junior (1-3yr)", itMin: 5.5, itMax: 9, productMin: 13, productMax: 22, gccMin: 15, gccMax: 25, startupMin: 11, startupMax: 18 },
  { role: "Frontend Developer", level: "Mid (3-7yr)", itMin: 9, itMax: 15, productMin: 22, productMax: 38, gccMin: 25, gccMax: 45, startupMin: 18, startupMax: 32 },
  { role: "Frontend Developer", level: "Senior (7-12yr)", itMin: 15, itMax: 24, productMin: 38, productMax: 65, gccMin: 45, gccMax: 75, startupMin: 32, startupMax: 55 },
  { role: "Frontend Developer", level: "Staff/Principal (12+yr)", itMin: 24, itMax: 35, productMin: 65, productMax: 100, gccMin: 75, gccMax: 110, startupMin: 55, startupMax: 80 },

  // Mobile Developer
  { role: "Mobile Developer", level: "Fresher (0-1yr)", itMin: 4, itMax: 6, productMin: 8, productMax: 14, gccMin: 10, gccMax: 16, startupMin: 7, startupMax: 12 },
  { role: "Mobile Developer", level: "Junior (1-3yr)", itMin: 6, itMax: 10, productMin: 14, productMax: 24, gccMin: 16, gccMax: 28, startupMin: 12, startupMax: 20 },
  { role: "Mobile Developer", level: "Mid (3-7yr)", itMin: 10, itMax: 16, productMin: 24, productMax: 42, gccMin: 28, gccMax: 48, startupMin: 20, startupMax: 35 },
  { role: "Mobile Developer", level: "Senior (7-12yr)", itMin: 16, itMax: 25, productMin: 42, productMax: 70, gccMin: 48, gccMax: 75, startupMin: 35, startupMax: 55 },
  { role: "Mobile Developer", level: "Staff/Principal (12+yr)", itMin: 25, itMax: 35, productMin: 70, productMax: 100, gccMin: 75, gccMax: 110, startupMin: 55, startupMax: 80 },

  // Security Analyst
  { role: "Security Analyst", level: "Fresher (0-1yr)", itMin: 4.5, itMax: 6.5, productMin: 9, productMax: 15, gccMin: 12, gccMax: 20, startupMin: 8, startupMax: 14 },
  { role: "Security Analyst", level: "Junior (1-3yr)", itMin: 6.5, itMax: 10, productMin: 15, productMax: 25, gccMin: 20, gccMax: 32, startupMin: 14, startupMax: 22 },
  { role: "Security Analyst", level: "Mid (3-7yr)", itMin: 10, itMax: 18, productMin: 25, productMax: 45, gccMin: 32, gccMax: 55, startupMin: 22, startupMax: 40 },
  { role: "Security Analyst", level: "Senior (7-12yr)", itMin: 18, itMax: 28, productMin: 45, productMax: 75, gccMin: 55, gccMax: 90, startupMin: 40, startupMax: 65 },
  { role: "Security Analyst", level: "Staff/Principal (12+yr)", itMin: 28, itMax: 42, productMin: 75, productMax: 120, gccMin: 90, gccMax: 140, startupMin: 65, startupMax: 100 }
];

// Cities and multipliers
const CITIES = [
  { id: "blr", name: "Bangalore / Hyderabad", multiplier: 1.0, tags: "Base rate (100%)" },
  { id: "del", name: "Pune / Delhi NCR", multiplier: 1.0, tags: "Base rate (100%)" },
  { id: "chn", name: "Chennai / Kolkata", multiplier: 0.88, tags: "-12% Adjustment" },
  { id: "tier2", name: "Tier 2 Cities / Remote", multiplier: 0.80, tags: "-20% Adjustment" }
];

export default function SalaryBenchmarkModule({ savedScore, onStartQuiz, onUpdateScore, onNavigateNext }: SalaryBenchmarkProps) {
  const [activeTab, setActiveTab] = useState<"s1" | "s2" | "s3" | "s4" | "summary">("s1");
  
  // Section Progress State (Saved under 'm12_salary' in localStorage)
  const [progress, setProgress] = useState<{
    status: string;
    score: number;
    sectionProgress: Record<string, boolean>;
    quizCompleted: boolean;
  }>(() => {
    try {
      const saved = localStorage.getItem("m12_salary");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error("Local storage lookup failed", e);
    }
    return {
      status: "uncompleted",
      score: 0,
      sectionProgress: { s1: false, s2: false, s3: false, s4: false },
      quizCompleted: false
    };
  });

  // Save progress changes
  useEffect(() => {
    localStorage.setItem("m12_salary", JSON.stringify(progress));
  }, [progress]);

  // Mark a section as complete
  const completeSection = (sectionId: string) => {
    setProgress(prev => {
      const updatedSectionProgress = { ...prev.sectionProgress, [sectionId]: true };
      const allDone = Object.values(updatedSectionProgress).every(v => v === true);
      return {
        ...prev,
        sectionProgress: updatedSectionProgress,
        status: allDone ? "completed" : "uncompleted"
      };
    });
  };

  // Set score if quiz gets completed
  useEffect(() => {
    if (savedScore !== undefined && savedScore >= 4) {
      setProgress(prev => ({
        ...prev,
        score: savedScore * 20, // Map 5/5 to 100% etc.
        quizCompleted: true
      }));
    }
  }, [savedScore]);


  // ==========================================
  // SECTION 1 STUFF: MATCHING COMPANIES GAME
  // ==========================================
  const [s1Answers, setS1Answers] = useState<Record<string, { type: string; volume: string }>>({
    "TCS": { type: "", volume: "" },
    "Flipkart": { type: "", volume: "" },
    "Google": { type: "", volume: "" },
    "Startups": { type: "", volume: "" }
  });
  const [s1Submitted, setS1Submitted] = useState(false);
  const [s1Success, setS1Success] = useState(false);

  const checkS1Answers = () => {
    const isTCSOK = s1Answers["TCS"].type === "it" && s1Answers["TCS"].volume === "mass";
    const isFlipOK = s1Answers["Flipkart"].type === "prop" && s1Answers["Flipkart"].volume === "mod";
    const isGoogOK = s1Answers["Google"].type === "gcc" && s1Answers["Google"].volume === "high";
    const isStartOK = s1Answers["Startups"].type === "start" && s1Answers["Startups"].volume === "lean";

    setS1Submitted(true);
    if (isTCSOK && isFlipOK && isGoogOK && isStartOK) {
      setS1Success(true);
      completeSection("s1");
    } else {
      setS1Success(false);
    }
  };


  // ==========================================
  // SECTION 2 STUFF: CTC DECODER CALCULATOR
  // ==========================================
  const [calcFixed, setCalcFixed] = useState<number>(18); // ₹L per year
  const [calcVariable, setCalcVariable] = useState<number>(3); // ₹L per year
  const [calcEsops, setCalcEsops] = useState<number>(3); // ₹L total grant value
  const [calcVesting, setCalcVesting] = useState<number>(4); // Years vesting period
  const [calcSigning, setCalcSigning] = useState<number>(2); // ₹L one-time bonus

  // Derived outputs
  const rawCTC = calcFixed + calcVariable + calcEsops + calcSigning;
  const monthlyGross = Math.round((calcFixed * 100000) / 12);
  
  // Deductions: typical employer contributions (PF: 12% of basic. basic is usually 50% of gross base = 6% total base salary)
  const estPF = Math.round((calcFixed * 100000 * 0.06) / 12);
  const estGratuity = Math.round((calcFixed * 100000 * 0.02) / 12);
  const totalDeductions = estPF + estGratuity;
  
  // Tax assessment (Simplistic logic reflecting old/new regime in India)
  const taxableAnnual = calcFixed - (calcFixed * 0.1); // approx slab threshold reductions
  let annualTax = 0;
  if (taxableAnnual > 15) {
    annualTax = (taxableAnnual - 15) * 0.3 + 1.5; // typical average tax progressive rates
  } else if (taxableAnnual > 10) {
    annualTax = (taxableAnnual - 10) * 0.2 + 0.5;
  } else if (taxableAnnual > 7) {
    annualTax = (taxableAnnual - 7) * 0.1;
  }
  const estMonthlyTax = Math.round((annualTax * 100000) / 12);
  const monthlyNet = Math.max(0, monthlyGross - totalDeductions - estMonthlyTax);

  // Year projections
  const year1Cash = calcFixed + calcVariable + calcSigning + (calcEsops / calcVesting);
  const year4Stay = (calcFixed + calcVariable) * 4 + calcSigning + calcEsops;
  const exitYear2Loss = (calcEsops * ((calcVesting - 2) / calcVesting)) + calcSigning; // lose remaining shares + clawback of joining bonus if they left early (signing is clawed back if <1yr, let's keep simulated terms)


  // ==========================================
  // SECTION 3 STUFF: TABLE FILTERS & SOLVER
  // ==========================================
  const [filterRole, setFilterRole] = useState<string>("All");
  const [filterLevel, setFilterLevel] = useState<string>("All");
  const [filterCity, setFilterCity] = useState<string>("blr");
  const [sortField, setSortField] = useState<"role" | "level" | "it" | "product" | "gcc" | "startup">("role");
  const [sortAsc, setSortAsc] = useState(true);

  // Calibration dynamic tool inputs
  const [calRole, setCalRole] = useState("Software Engineer");
  const [calLevel, setCalLevel] = useState("Senior (7-12yr)");
  const [calCity, setCalCity] = useState("blr");
  const [calType, setCalType] = useState("gcc");
  const [calBudget, setCalBudget] = useState<number>(35);
  const [calReport, setCalReport] = useState<{ status: "danger" | "success" | "warning" | null; msg: string }>({ status: null, msg: "" });

  const runCalCalibration = () => {
    const record = SALARY_DATABASE.find(r => r.role === calRole && r.level === calLevel);
    const cityObj = CITIES.find(c => c.id === calCity);
    if (!record || !cityObj) return;

    let baseMin = 0;
    let baseMax = 0;
    if (calType === "it") { baseMin = record.itMin; baseMax = record.itMax; }
    else if (calType === "product") { baseMin = record.productMin; baseMax = record.productMax; }
    else if (calType === "gcc") { baseMin = record.gccMin; baseMax = record.gccMax; }
    else if (calType === "startup") { baseMin = record.startupMin; baseMax = record.startupMax; }

    const adjustedMin = parseFloat((baseMin * cityObj.multiplier).toFixed(1));
    const adjustedMax = parseFloat((baseMax * cityObj.multiplier).toFixed(1));

    if (calBudget < adjustedMin) {
      // Find a level that matches or offer help
      const alternateRecord = SALARY_DATABASE.find(r => r.role === calRole && (r.itMin * cityObj.multiplier <= calBudget || r.startupMin * cityObj.multiplier <= calBudget)) || null;
      let alternateName = "Junior (1-3yr)";
      if (alternateRecord) alternateName = alternateRecord.level;

      setCalReport({
        status: "danger",
        msg: `❌ UNREALISTIC BUDGET. Standard band for ${calLevel} is ₹${adjustedMin}L – ₹${adjustedMax}L in ${cityObj.name}. Candidates will drop off instantly during pre-screening. Suggestion: Increase budget to at least ₹${adjustedMin}L, or adjust expectations to hire a ${alternateName} (typically ₹${(baseMin * 0.6 * cityObj.multiplier).toFixed(1)}L – ₹${(baseMin * 0.9 * cityObj.multiplier).toFixed(1)}L).`
      });
    } else if (calBudget >= adjustedMin && calBudget <= adjustedMax) {
      setCalReport({
        status: "success",
        msg: `✅ OPTIMAL BUDGET. Your budget of ₹${calBudget}L sits perfectly in the standard adjusted band of ₹${adjustedMin}L – ₹${adjustedMax}L. This will buy you high-quality candidates and comfortable closing ratios.`
      });
    } else {
      setCalReport({
        status: "warning",
        msg: `🌟 PREMIUM / UPPER END. Your budget of ₹${calBudget}L exceeds the standard band of ₹${adjustedMin}L – ₹${adjustedMax}L. You can source incredibly fast and pull elite tier-1 captives talent immediately.`
      });
    }
  };

  // Targeted scenario question
  const [s3QuizQ1, setS3QuizQ1] = useState("");
  const [s3QuizQ2, setS3QuizQ2] = useState("");
  const [s3QuizSubmitted, setS3QuizSubmitted] = useState(false);
  const [s3QuizCorrect, setS3QuizCorrect] = useState(false);

  const checkS3Quiz = () => {
    setS3QuizSubmitted(true);
    if (s3QuizQ1 === "B" && s3QuizQ2 === "C") {
      setS3QuizCorrect(true);
      completeSection("s3");
    } else {
      setS3QuizCorrect(false);
    }
  };


  // ==========================================
  // SECTION 4 STUFF: CONTRACT CLINIC
  // ==========================================
  const [activeIssue, setActiveIssue] = useState<string | null>(null);
  const [s4FixedCount, setS4FixedCount] = useState<Record<string, boolean>>({
    fixed: false,
    notice: false,
    clawback: false
  });

  const fixOfferPart = (part: string) => {
    setS4FixedCount(prev => {
      const updated = { ...prev, [part]: true };
      const allFixed = Object.values(updated).every(v => v === true);
      if (allFixed) {
        completeSection("s4");
      }
      return updated;
    });
    setActiveIssue(null);
  };


  // ==========================================
  // HELPERS FOR EXCEL-LIKE STYLE RENDERING
  // ==========================================
  const currentCityObj = CITIES.find(c => c.id === filterCity) || CITIES[0];
  const activeRoleList = Array.from(new Set(SALARY_DATABASE.map(r => r.role)));
  const activeLevelList = Array.from(new Set(SALARY_DATABASE.map(r => r.level)));

  const sortedDatabase = [...SALARY_DATABASE]
    .filter(row => filterRole === "All" || row.role === filterRole)
    .filter(row => filterLevel === "All" || row.level === filterLevel)
    .sort((a, b) => {
      let valA: string | number = "";
      let valB: string | number = "";

      if (sortField === "role") { valA = a.role; valB = b.role; }
      else if (sortField === "level") { valA = a.level; valB = b.level; }
      else if (sortField === "it") { valA = a.itMin; valB = b.itMin; }
      else if (sortField === "product") { valA = a.productMin; valB = b.productMin; }
      else if (sortField === "gcc") { valA = a.gccMin; valB = b.gccMin; }
      else if (sortField === "startup") { valA = a.startupMin; valB = b.startupMin; }

      if (typeof valA === "string" && typeof valB === "string") {
        return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
      } else {
        return sortAsc ? (valA as number) - (valB as number) : (valB as number) - (valA as number);
      }
    });

  const getSalaryColorClass = (company: "it" | "prod" | "gcc" | "start") => {
    if (company === "it") return "bg-red-50/50 text-red-900 border-red-100 dark:bg-red-950/20 dark:text-red-300 dark:border-red-900/10";
    if (company === "start") return "bg-amber-50/50 text-amber-900 border-amber-100 dark:bg-amber-950/20 dark:text-amber-300 dark:border-amber-900/10";
    if (company === "prod") return "bg-green-50/50 text-green-900 border-green-100 dark:bg-green-950/20 dark:text-green-300 dark:border-green-900/10";
    return "bg-purple-50/50 text-purple-900 border-purple-100 dark:bg-purple-950/20 dark:text-purple-300 dark:border-purple-900/10"; // GCC
  };


  return (
    <div id="salary-benchmark-component" className="space-y-12 pb-20 select-none">
      
      {/* HEADER BANNER */}
      <section className="bg-gradient-to-r from-blue-900 to-[#1a237e] text-white p-8 rounded-3xl border border-white/5 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 opacity-10 bg-radial-at-tr from-white via-transparent to-transparent pointer-events-none"></div>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <span className="bg-amber-500/20 text-amber-300 font-extrabold text-xs tracking-widest uppercase px-2.5 py-1 rounded-full border border-amber-500/30">
                Strategic Sourcing Tool
              </span>
              <span className="bg-white/10 text-white/80 text-xs uppercase font-bold tracking-wider px-2.5 py-1 rounded-full border border-white/10">
                🇮🇳 India Edition
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight">
              Module 12: Salary Benchmarking
            </h1>
            <p className="text-blue-200/90 max-w-2xl text-sm leading-relaxed">
              Master the intricate structures of Indian technical salaries across levels & company styles. Calibrate requests, decode CTC, and protect yourself against contract traps.
            </p>
          </div>
          <div className="shrink-0 flex items-center gap-3">
            <button 
              onClick={() => window.print()}
              className="p-3 bg-white/10 text-white rounded-2xl hover:bg-white/20 border border-white/15 cursor-pointer flex items-center gap-2 text-sm font-bold"
            >
              <Printer className="w-4 h-4" />
              Print Guide
            </button>
            <div className="bg-white/5 border border-white/10 p-4 rounded-2xl text-center min-w-[120px]">
              <div className="text-xs uppercase tracking-wider text-blue-300 font-bold">Quiz Status</div>
              <div className="text-lg font-black mt-0.5 text-white">
                {progress.quizCompleted ? `✅ PASS (${progress.score}%)` : "⏳ Pending"}
              </div>
            </div>
          </div>
        </div>

        {/* SECTION PROGRESS BAR */}
        <div className="mt-8 pt-4 border-t border-white/10 flex flex-col md:flex-row md:items-center gap-4 justify-between">
          <div className="flex gap-1.5 flex-1 max-w-lg">
            {["s1", "s2", "s3", "s4"].map((sec) => (
              <div 
                key={sec} 
                className={`h-2 flex-1 rounded-full ${progress.sectionProgress[sec] ? 'bg-amber-400' : 'bg-white/10'}`} 
                title={`${sec.toUpperCase()}: ${progress.sectionProgress[sec] ? 'Completed' : 'Draft'}`}
              />
            ))}
          </div>
          <p className="text-base text-blue-200/80">
            {Object.values(progress.sectionProgress).filter(Boolean).length}/4 Interactive Sections Mastered
          </p>
        </div>
      </section>

      {/* COMPONENT NAVIGATION TABS */}
      <div className="border-b border-slate-200 dark:border-white/10 pb-px flex flex-wrap gap-1">
        {[
          { id: "s1", n: "1. India Landscape", icon: Briefcase },
          { id: "s2", n: "2. Offer Decoding", icon: Coins },
          { id: "s3", n: "3. Career Salary Ladder", icon: TrendingUp },
          { id: "s4", n: "4. Contract Clinic", icon: FileText },
          { id: "summary", n: "📋 Print Checklist", icon: BookOpen }
        ].map((tab) => {
          const Icon = tab.icon;
          const isAct = activeTab === tab.id;
          const isCompleted = tab.id !== "summary" && progress.sectionProgress[tab.id];

          return (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                // Mark section complete sequentially as read
                if (tab.id !== "summary") {
                  if (tab.id === "s2") completeSection("s2"); // section 2 is reading/calculated
                }
              }}
              className={`flex items-center gap-2 px-5 py-3.5 border-b-2 text-sm font-bold cursor-pointer transition-colors ${
                isAct 
                  ? "border-blue-700 text-blue-700 dark:border-blue-400 dark:text-blue-400" 
                  : "border-transparent text-slate-600 dark:text-slate-200 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.n}</span>
              {isCompleted && (
                <span className="w-2 h-2 rounded-full bg-green-500" />
              )}
            </button>
          );
        })}
      </div>

      {/* ======================================================== */}
      {/* SECTION 1 CONTENT: THE LANDSCAPE & MATCHING GAME */}
      {/* ======================================================== */}
      {activeTab === "s1" && (
        <div className="space-y-8 max-w-4xl">
          <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-100 dark:border-white/5 p-6 md:p-8 space-y-6">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm font-bold">1</span>
              The Four Company Archetypes
            </h2>
            <p className="text-slate-800 dark:text-slate-200 text-lg md:text-xl leading-relaxed md:leading-loose mb-4">
              In India, a candidate holding the title <strong className="text-slate-900 dark:text-white">"Software Engineer"</strong> could earn <strong className="text-red-500">₹4 Lakhs</strong> or <strong className="text-green-500">₹20 Lakhs</strong> right out of university. Talent budgets are driven by the employer's business model, funding pool, and target margins—not years of experience.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-2">
              {[
                {
                  type: "IT Services",
                  desc: "System integrators serving global client projects on labor-arbitrage contracts.",
                  bud: "Low and rigid budget. Strict margins of 10-15%. Highly standardized title structures.",
                  ex: "TCS, Infosys, Wipro, Cognizant, HCL"
                },
                {
                  type: "Indian Product",
                  desc: "Local tech companies building software/apps serving domestic or international customers.",
                  bud: "Competitive commercial pay. Decent cash bands paired with minor variable incentives.",
                  ex: "Flipkart, Swiggy, Zerodha, Freshworks, Ola"
                },
                {
                  type: "Global Capability Centers (GCCs)",
                  desc: "Offshore technology captives owned fully by international Fortune 500 giants.",
                  bud: "Premium pay structure. Globally benchmarked cash salary + generous RSUs / corporate benefits.",
                  ex: "Google, JPMorgan, Amazon, Goldman Sachs"
                },
                {
                  type: "Startups",
                  desc: "Aggressive venture-backed teams iterating fast to find product-market fit.",
                  bud: "Extremely volatile pay. High-risk, high-reward. Lower cash base with big equity/ESOPs.",
                  ex: "Seed to Series D+ Tech Startups"
                }
              ].map((item, i) => (
                <div key={i} className="p-5 bg-slate-50/50 dark:bg-white/[0.02] border border-slate-100 dark:border-white/5 rounded-xl space-y-3">
                  <h3 className="font-bold text-slate-900 dark:text-white text-base md:text-lg">{item.type}</h3>
                  <p className="text-base md:text-lg text-slate-800 dark:text-slate-200 leading-relaxed md:leading-loose">{item.desc}</p>
                  <p className="text-base font-semibold text-indigo-700 dark:text-indigo-300 italic bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-xl border border-indigo-100 dark:border-indigo-800/50 leading-relaxed">
                    {item.bud}
                  </p>
                  <p className="text-base text-slate-600 dark:text-slate-200 bg-slate-50 dark:bg-[#0f172a]/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700/50"><strong>Includes:</strong> {item.ex}</p>
                </div>
              ))}
            </div>
          </div>

          {/* INTERACTIVE TRAINER GAME */}
          <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-100 dark:border-white/5 p-6 md:p-8 space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-bold md:text-2xl text-slate-900 dark:text-white">🎓 Recruiter Practice: Calibrate the Market</h3>
              <p className="text-base text-slate-600 dark:text-slate-200">Assign each client profile to their correct Company Type and typical Yearly Sourcing Volume to confirm your understanding.</p>
            </div>

            <div className="space-y-4">
              {[
                { id: "TCS", label: "🏢 TCS / Infosys Group", optionsType: [ {v: "it", l: "IT Services"}, {v: "prop", l: "Indian Product"}, {v: "gcc", l: "GCC Captive"}, {v: "start", l: "Startup"} ], optionsVol: [ {v: "mass", l: "Mass (10,000s / year)"}, {v: "mod", l: "Moderate (100s-1,000s / year)"}, {v: "high", l: "Large Cap (1,000s / year)"}, {v: "lean", l: "Lean (10s-100s / year)"} ] },
                { id: "Flipkart", label: "🛒 Flipkart / Swiggy / Ola", optionsType: [ {v: "it", l: "IT Services"}, {v: "prop", l: "Indian Product"}, {v: "gcc", l: "GCC Captive"}, {v: "start", l: "Startup"} ], optionsVol: [ {v: "mass", l: "Mass (10,000s / year)"}, {v: "mod", l: "Moderate (100s-1,000s / year)"}, {v: "high", l: "Large Cap (1,000s / year)"}, {v: "lean", l: "Lean (10s-100s / year)"} ] },
                { id: "Google", label: "🔐 Google India / Goldman Sachs Captives", optionsType: [ {v: "it", l: "IT Services"}, {v: "prop", l: "Indian Product"}, {v: "gcc", l: "GCC Captive"}, {v: "start", l: "Startup"} ], optionsVol: [ {v: "mass", l: "Mass (10,000s / year)"}, {v: "mod", l: "Moderate (100s-1,000s / year)"}, {v: "high", l: "Large Cap (1,000s / year)"}, {v: "lean", l: "Lean (10s-100s / year)"} ] },
                { id: "Startups", label: "🦄 Seed / Series B Startup Teams", optionsType: [ {v: "it", l: "IT Services"}, {v: "prop", l: "Indian Product"}, {v: "gcc", l: "GCC Captive"}, {v: "start", l: "Startup"} ], optionsVol: [ {v: "mass", l: "Mass (10,000s / year)"}, {v: "mod", l: "Moderate (100s-1,000s / year)"}, {v: "high", l: "Large Cap (1,000s / year)"}, {v: "lean", l: "Lean (10s-100s / year)"} ] }
              ].map((row) => (
                <div key={row.id} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center bg-slate-50 dark:bg-white/10 p-4 rounded-xl border dark:border-white/5">
                  <div className="font-semibold text-sm text-slate-800 dark:text-slate-200">{row.label}</div>
                  <div>
                    <select
                      value={s1Answers[row.id].type}
                      onChange={(e) => {
                        const val = e.target.value;
                        setS1Answers(prev => ({ ...prev, [row.id]: { ...prev[row.id], type: val } }));
                      }}
                      className="w-full text-sm p-2 rounded-lg border dark:border-white/10 bg-white dark:bg-[#1e293b] focus:outline-none"
                    >
                      <option value="">-- Choose Company Type --</option>
                      {row.optionsType.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
                    </select>
                  </div>
                  <div>
                    <select
                      value={s1Answers[row.id].volume}
                      onChange={(e) => {
                        const val = e.target.value;
                        setS1Answers(prev => ({ ...prev, [row.id]: { ...prev[row.id], volume: val } }));
                      }}
                      className="w-full text-sm p-2 rounded-lg border dark:border-white/10 bg-white dark:bg-[#1e293b] focus:outline-none"
                    >
                      <option value="">-- Choose Volume --</option>
                      {row.optionsVol.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
                    </select>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 items-center">
              {s1Submitted && s1Success && (
                <div className="text-base text-green-600 dark:text-green-400 font-semibold p-2 bg-green-50 dark:bg-green-950/20 rounded-lg">
                  🎉 Perfect alignment! IT mass-recruiters standardise, Captives selectively high-scale, Startups remain hyper lean.
                </div>
              )}
              {s1Submitted && !s1Success && (
                <div className="text-base text-red-500 font-semibold p-2 bg-red-50 dark:bg-red-950/20 rounded-lg">
                  ❌ Incorrect pairings detected. Review carefully and try again.
                </div>
              )}
              <button
                onClick={checkS1Answers}
                className="px-6 py-2.5 bg-blue-700 dark:bg-blue-400 text-white dark:text-black rounded-lg font-bold text-sm hover:opacity-90 transition-opacity"
              >
                Validate Pairings
              </button>
            </div>
          </div>
        </div>
      )}


      {/* ======================================================== */}
      {/* SECTION 2 CONTENT: HOW TO READ AN OFFER & DECODER */}
      {/* ======================================================== */}
      {activeTab === "s2" && (
        <div className="space-y-8 max-w-4xl">
          <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-100 dark:border-white/5 p-6 md:p-8 space-y-6">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm font-bold">2</span>
              Anatomy of Cost to Company (CTC)
            </h2>
            <p className="text-base text-slate-600 dark:text-slate-200 leading-relaxed">
              In India, companies aggregate secondary parameters into the headline **CTC (Cost to Company)**. A recruiter must separate actual cash from paper assets to assess whether a candidate is genuinely incentivized to jump.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {[
                { title: "Fixed Component", cap: "The Core Base", color: "border-l-green-500", desc: "The foundational monthly salary × 12. Generates the actual net tax calculation. Always negotiate this first." },
                { title: "Variable Bonus", cap: "Performance Cap", color: "border-l-blue-500", desc: "Linked to individual metrics or group margins. Rarely pays out at a true 100% factor." },
                { title: "Retirals contributions", cap: "PF / Gratuity", color: "border-l-purple-500", desc: "Employer share. Deducted directly from annual gross. This is legally locked wealth." },
                { title: "ESOPs (Equity)", cap: "Paper Wealth", color: "border-l-amber-500", desc: "Options vesting over 4 years. Worth nothing unless company goes public or initiates buybacks." },
                { title: "Signing Bonus", cap: "One-Time Incentive", color: "border-l-red-500", desc: "One-time sign-on cash. Always subject to a strict 1-year recoup clawback liability." }
              ].map((item, i) => (
                <div key={i} className={`p-4 bg-slate-50/50 dark:bg-white/[0.01] border border-slate-100 dark:border-white/5 border-l-4 ${item.color} rounded-r-xl space-y-1`}>
                  <div className="text-xs font-bold text-slate-400 dark:text-slate-200 uppercase">{item.cap}</div>
                  <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{item.title}</h4>
                  <p className="text-base text-slate-600 dark:text-slate-300 leading-normal">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* DYNAMIC CTC DECODER CALCULATOR */}
          <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-100 dark:border-white/5 p-6 md:p-8 space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-bold md:text-2xl text-slate-900 dark:text-white flex items-center gap-1.5">
                <Coins className="w-5 h-5 text-amber-500" />
                Interactive Calculator: Decode the Candidate's CTC Offer
              </h3>
              <p className="text-base text-slate-600 dark:text-slate-300">Play with the sliders to see the actual value of an indian CTC offer.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              {/* Sliders Area */}
              <div className="md:col-span-6 space-y-5 bg-slate-50 dark:bg-white/10 p-5 rounded-xl border dark:border-white/5">
                <h4 className="font-bold text-sm text-blue-700 dark:text-blue-400 uppercase tracking-wider">Configure Components</h4>
                
                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold">Annual Fixed Base:</span>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-300">₹{calcFixed}L</span>
                  </div>
                  <input 
                    type="range" min="3" max="150" step="1" 
                    value={calcFixed} onChange={(e) => setCalcFixed(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#1a237e] dark:accent-[#bb86fc]"
                  />
                  <div className="text-xs text-slate-400">The primary guaranteed cash paid monthly. Fits brackets.</div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold">Annual Variable Bonus:</span>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-300">₹{calcVariable}L</span>
                  </div>
                  <input 
                    type="range" min="0" max="40" step="0.5" 
                    value={calcVariable} onChange={(e) => setCalcVariable(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#1a237e] dark:accent-[#bb86fc]"
                  />
                  <div className="text-xs text-slate-400">Performance-locked pay. Average realization is ~70-80%.</div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold">ESOPs (Total Grant Value):</span>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-300">₹{calcEsops}L</span>
                  </div>
                  <input 
                    type="range" min="0" max="100" step="1" 
                    value={calcEsops} onChange={(e) => setCalcEsops(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#1a237e] dark:accent-[#bb86fc]"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold">ESOP Vesting Horizon:</span>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-300">{calcVesting} Years</span>
                  </div>
                  <select 
                    value={calcVesting} onChange={(e) => setCalcVesting(Number(e.target.value))}
                    className="w-full text-sm p-2 rounded-lg border dark:border-white/10 bg-white dark:bg-[#1e293b] focus:outline-none"
                  >
                    {[1, 2, 3, 4, 5].map(v => <option key={v} value={v}>{v} Years vesting</option>)}
                  </select>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold">Signing / Joining Bonus:</span>
                    <span className="font-mono font-bold text-indigo-600 dark:text-indigo-300">₹{calcSigning}L</span>
                  </div>
                  <input 
                    type="range" min="0" max="20" step="0.5" 
                    value={calcSigning} onChange={(e) => setCalcSigning(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 dark:bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#1a237e] dark:accent-[#bb86fc]"
                  />
                  <div className="text-xs text-slate-400">One-time initial incentive with clawback.</div>
                </div>
              </div>

              {/* Analyzer Dashboard */}
              <div className="md:col-span-6 space-y-6">
                <div>
                  <div className="text-xs text-slate-400 uppercase font-black">Advertised Package</div>
                  <div className="text-4xl font-extrabold text-blue-700 dark:text-blue-400 font-mono leading-none flex items-baseline gap-1 mt-1">
                    ₹{rawCTC.toFixed(1)}L <span className="text-base font-normal text-slate-400">Cost-to-Company CTC</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3.5 bg-slate-50/50 dark:bg-white/[0.01] border dark:border-white/5 rounded-xl text-center">
                    <div className="text-xs text-slate-400 uppercase font-bold">Estimated Monthly Net</div>
                    <div className="text-lg font-black text-green-600 dark:text-green-400 font-mono mt-1">
                      ~₹{(monthlyNet / 1000).toFixed(0)}k <span className="text-xs font-normal text-slate-400">/mo</span>
                    </div>
                    <div className="text-[9px] text-slate-400 leading-normal mt-1 italic">
                      Raw gross/mo was ₹{(monthlyGross / 1000).toFixed(0)}k before standard tax & statutory contributions (~₹{((totalDeductions + estMonthlyTax) / 1000).toFixed(0)}k).
                    </div>
                  </div>

                  <div className="p-3.5 bg-slate-50/50 dark:bg-white/[0.01] border dark:border-white/5 rounded-xl text-center">
                    <div className="text-xs text-slate-400 uppercase font-bold">Actual Year 1 Liquid</div>
                    <div className="text-lg font-black text-indigo-600 dark:text-indigo-400 font-mono mt-1">
                      ₹{year1Cash.toFixed(1)}L
                    </div>
                    <div className="text-[9px] text-slate-400 leading-normal mt-1 italic">
                      Includes Base + Bonus + Joining + vested Year 1 stocks (~₹{(calcEsops/calcVesting).toFixed(1)}L).
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl space-y-3">
                  <h5 className="font-extrabold text-sm text-amber-800 dark:text-amber-300 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    Early Resignation Blueprint (Exiting in Year 2)
                  </h5>
                  <p className="text-base text-amber-900/90 dark:text-amber-200/90 leading-relaxed font-normal">
                    If this candidate resigns before month 24, they lose <strong>₹{((calcEsops * (calcVesting - 2) / calcVesting)).toFixed(1)}L</strong> in unvested options. Furthermore, if they resign before 12 months, 
                    companies will activate clawback policies, reclaiming the full <strong>₹{calcSigning.toFixed(1)} Lakhs</strong> signing bonus, which standard recruiters often list as "immediate income".
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* ======================================================== */}
      {/* SECTION 3 CONTENT: DETAILED TABLE CROSS EXP LEVELS */}
      {/* ======================================================== */}
      {activeTab === "s3" && (
        <div className="space-y-8 max-w-4xl">
          
          {/* CALCULATOR SOLVER */}
          <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-100 dark:border-white/5 p-6 md:p-8 space-y-6">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm font-bold">3</span>
              Full Career Salary Calibration
            </h2>
            <p className="text-base md:text-lg text-slate-800 dark:text-slate-200 leading-relaxed md:leading-loose">
              Use this dynamic simulator to test whether a hiring manager's budget is realistic across different roles, levels, cities, and company structures.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-50 dark:bg-white/10 p-5 rounded-xl border dark:border-white/5">
              <div>
                <label className="block text-xs uppercase font-black text-slate-400 mb-1.5">1. Target Domain</label>
                <select 
                  value={calRole} onChange={(e) => setCalRole(e.target.value)}
                  className="w-full text-sm p-2 rounded-lg border dark:border-white/10 bg-white dark:bg-[#1e293b]"
                >
                  {activeRoleList.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase font-black text-slate-400 mb-1.5">2. Experience Level</label>
                <select 
                  value={calLevel} onChange={(e) => setCalLevel(e.target.value)}
                  className="w-full text-sm p-2 rounded-lg border dark:border-white/10 bg-white dark:bg-[#1e293b]"
                >
                  {activeLevelList.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase font-black text-slate-400 mb-1.5">3. Location Hub</label>
                <select 
                  value={calCity} onChange={(e) => setCalCity(e.target.value)}
                  className="w-full text-sm p-2 rounded-lg border dark:border-white/10 bg-white dark:bg-[#1e293b]"
                >
                  {CITIES.map(c => <option key={c.id} value={c.id}>{c.name} ({c.tags})</option>)}
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase font-black text-slate-400 mb-1.5">4. Company Style</label>
                <select 
                  value={calType} onChange={(e) => setCalType(e.target.value)}
                  className="w-full text-sm p-2 rounded-lg border dark:border-white/10 bg-white dark:bg-[#1e293b]"
                >
                  <option value="it">IT Services (Rigid, low bands)</option>
                  <option value="product">Indian Product (Competitive)</option>
                  <option value="gcc">GCC Captives (Premium caps)</option>
                  <option value="startup">Startups (Flexible base + high equity)</option>
                </select>
              </div>
            </div>

            <div className="flex flex-col md:flex-row items-stretch md:items-center gap-4 justify-between">
              <div className="flex-1 flex items-center gap-3">
                <span className="text-base font-bold text-slate-700 dark:text-slate-200">Offered Budget Base (Fixed):</span>
                <div className="flex items-center border dark:border-white/10 rounded-xl px-3 py-1.5 bg-slate-50 dark:bg-white/10">
                  <span className="text-slate-400 text-sm font-bold mr-1">₹</span>
                  <input 
                    type="number" min="1" max="300"
                    value={calBudget} onChange={(e) => setCalBudget(Number(e.target.value))}
                    className="w-16 font-mono font-bold text-sm bg-transparent focus:outline-none text-indigo-600 dark:text-indigo-300"
                  />
                  <span className="text-slate-400 text-sm font-bold ml-1">Lakhs</span>
                </div>
              </div>

              <button
                onClick={runCalCalibration}
                className="px-6 py-3 bg-blue-700 dark:bg-blue-400 text-white dark:text-black rounded-xl font-bold text-sm cursor-pointer hover:opacity-95"
              >
                Assemble Diagnostic Diagnostic Report
              </button>
            </div>

            {calReport.status && (
              <div className={`p-5 rounded-2xl border text-sm leading-relaxed font-normal ${
                calReport.status === "danger" 
                  ? "bg-red-500/10 border-red-500/20 text-red-800 dark:text-red-350" 
                  : calReport.status === "warning" 
                  ? "bg-amber-500/10 border-amber-500/20 text-amber-800 dark:text-amber-300" 
                  : "bg-green-500/10 border-green-500/20 text-green-800 dark:text-green-300"
              }`}>
                {calReport.msg}
              </div>
            )}
          </div>

          {/* DYNAMIC, SORTABLE & FILTERABLE EXCEL-LIKE DATA TABLE */}
          <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-100 dark:border-white/5 p-6 md:p-8 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold md:text-2xl text-slate-900 dark:text-white">📊 Master Salary Matrix (India 2026 Reference)</h3>
                <p className="text-base text-slate-600 dark:text-slate-300">Fixed salary base values (₹ Lakhs per year). Apply city adjustments filter to view local rates.</p>
              </div>

              <div className="flex gap-2 flex-wrap">
                <div>
                  <select 
                    value={filterRole} onChange={(e) => setFilterRole(e.target.value)}
                    className="text-base p-2 rounded-lg border dark:border-white/10 bg-white dark:bg-[#1e293b] focus:outline-none"
                  >
                    <option value="All">All Roles</option>
                    {activeRoleList.map(r => <option key={r} value={r}>{r}</option>)}
                  </select>
                </div>

                <div>
                  <select 
                    value={filterLevel} onChange={(e) => setFilterLevel(e.target.value)}
                    className="text-base p-2 rounded-lg border dark:border-white/10 bg-white dark:bg-[#1e293b] focus:outline-none"
                  >
                    <option value="All">All Experience Levels</option>
                    {activeLevelList.map(l => <option key={l} value={l}>{l}</option>)}
                  </select>
                </div>

                <div>
                  <select 
                    value={filterCity} onChange={(e) => setFilterCity(e.target.value)}
                    className="text-base p-2 rounded-lg border dark:border-white/10 bg-white dark:bg-[#1e293b] focus:outline-none"
                  >
                    {CITIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
              </div>
            </div>

            {/* Grid display scroll container */}
            <div className="overflow-x-auto border border-slate-100 dark:border-white/5 rounded-xl">
              <table className="w-full text-left text-sm border-collapse">
                <thead className="bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-300 uppercase text-[9px] font-black tracking-wider">
                  <tr>
                    <th className="px-5 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10" onClick={() => { setSortField("role"); setSortAsc(!sortAsc); }}>
                      Role {sortField === "role" ? (sortAsc ? "▲" : "▼") : ""}
                    </th>
                    <th className="px-5 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10" onClick={() => { setSortField("level"); setSortAsc(!sortAsc); }}>
                      Level {sortField === "level" ? (sortAsc ? "▲" : "▼") : ""}
                    </th>
                    <th className="px-5 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10 text-center text-red-500" onClick={() => { setSortField("it"); setSortAsc(!sortAsc); }}>
                      IT Services {sortField === "it" ? (sortAsc ? "▲" : "▼") : ""}
                    </th>
                    <th className="px-5 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10 text-center text-amber-600 dark:text-amber-400" onClick={() => { setSortField("startup"); setSortAsc(!sortAsc); }}>
                      Startups {sortField === "startup" ? (sortAsc ? "▲" : "▼") : ""}
                    </th>
                    <th className="px-5 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10 text-center text-green-600 dark:text-green-400" onClick={() => { setSortField("product"); setSortAsc(!sortAsc); }}>
                      Product Co {sortField === "product" ? (sortAsc ? "▲" : "▼") : ""}
                    </th>
                    <th className="px-5 py-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-white/10 text-center text-purple-600 dark:text-purple-400" onClick={() => { setSortField("gcc"); setSortAsc(!sortAsc); }}>
                      GCC Captive {sortField === "gcc" ? (sortAsc ? "▲" : "▼") : ""}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-white/5">
                  {sortedDatabase.map((row, i) => {
                    const m = currentCityObj.multiplier;
                    return (
                      <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-white/[0.01]">
                        <td className="px-5 py-3.5 font-bold text-slate-900 dark:text-white">{row.role}</td>
                        <td className="px-5 py-3.5">
                          <span className="bg-slate-100 dark:bg-white/10 px-2 py-0.5 rounded font-medium text-xs text-slate-600 dark:text-slate-200 leading-none">
                            {row.level}
                          </span>
                        </td>
                        
                        {/* IT SERVICES Cell */}
                        <td className="px-5 py-3.5 text-center font-mono font-bold">
                          <div className={`p-1.5 rounded-lg border ${getSalaryColorClass("it")}`}>
                            ₹{(row.itMin * m).toFixed(1)}–{(row.itMax * m).toFixed(1)}L
                          </div>
                        </td>

                        {/* STARTUP Cell */}
                        <td className="px-5 py-3.5 text-center font-mono font-bold">
                          <div className={`p-1.5 rounded-lg border ${getSalaryColorClass("start")}`}>
                            ₹{(row.startupMin * m).toFixed(1)}–{(row.startupMax * m).toFixed(1)}L
                          </div>
                        </td>

                        {/* PRODUCT Cell */}
                        <td className="px-5 py-3.5 text-center font-mono font-bold">
                          <div className={`p-1.5 rounded-lg border ${getSalaryColorClass("prod")}`}>
                            ₹{(row.productMin * m).toFixed(1)}–{(row.productMax * m).toFixed(1)}L
                          </div>
                        </td>

                        {/* GCC Cell */}
                        <td className="px-5 py-3.5 text-center font-mono font-bold">
                          <div className={`p-1.5 rounded-lg border ${getSalaryColorClass("gcc")}`}>
                            ₹{(row.gccMin * m).toFixed(1)}–{(row.gccMax * m).toFixed(1)}L
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex flex-col md:flex-row items-start md:items-center justify-between text-sm text-slate-400 gap-2 font-normal italic">
              <span>* Values are annualized base pay salaries in lakhs of Indian Rupees (₹L = Lakhs).</span>
              <span>City Adjustment Rule applied: {currentCityObj.name} ({currentCityObj.tags})</span>
            </div>
          </div>

          {/* INTERACTIVE SOLVER PANEL EXERCISE */}
          <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-100 dark:border-white/5 p-6 md:p-8 space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-bold md:text-2xl text-slate-900 dark:text-white">🎓 Calibrate Team Demands: Roleplay Scenario</h3>
              <p className="text-base text-secondary text-slate-600 dark:text-slate-300">The Hiring Manager requests: "I need a Senior DevOps Engineer, budget ₹35L, based in Chennai." Let's calibrate this immediate request.</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-base font-bold text-slate-700 dark:text-slate-200">Phase 1: Evaluate the demand of ₹35L base budget for a Senior DevOps in Chennai.</p>
                <div className="space-y-2">
                  {[
                    { id: "A", text: "Realistic budget. We can easily source senior developers representing all captives near Chennai." },
                    { id: "B", text: "Unrealistic. Product & GCC bands in Chennai are ₹42L – ₹70L+ (adjusted for Chennai -12%). Only IT Services fit under ₹28L base." }
                  ].map((o) => (
                    <label key={o.id} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-slate-50/50 dark:hover:bg-white/5 cursor-pointer text-sm">
                      <input 
                        type="radio" name="s3-q1" value={o.id} checked={s3QuizQ1 === o.id} onChange={() => setS3QuizQ1(o.id)}
                        className="w-4 h-4 text-indigo-600 dark:text-indigo-300 focus:ring-0 cursor-pointer"
                      />
                      <span><strong>{o.id})</strong> {o.text}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-base font-bold text-slate-700 dark:text-slate-200">Phase 2: If base budget remains strictly locked at ₹35L in Chennai, what level should you recommend they target?</p>
                <div className="space-y-2">
                  {[
                    { id: "A", text: "Fresher (0-1yr) - Base of ₹10L was too low anyway." },
                    { id: "B", text: "Junior (1-3yr) - Base of ₹16L fits the budget with excessive remaining headroom." },
                    { id: "C", text: "Mid (3-7yr) - Standard adjusted band in Product companies in Chennai is ₹24.6L – ₹42.2L, which matches ₹35L perfectly." },
                    { id: "D", text: "Staff/Architect (12+yr) - Standard adjusted band scaling up to ₹114L." }
                  ].map((o) => (
                    <label key={o.id} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-slate-50/50 dark:hover:bg-white/5 cursor-pointer text-sm">
                      <input 
                        type="radio" name="s3-q2" value={o.id} checked={s3QuizQ2 === o.id} onChange={() => setS3QuizQ2(o.id)}
                        className="w-4 h-4 text-indigo-600 dark:text-indigo-300 focus:ring-0 cursor-pointer"
                      />
                      <span><strong>{o.id})</strong> {o.text}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 items-center">
                {s3QuizSubmitted && s3QuizCorrect && (
                  <div className="text-base text-green-650 text-green-600 dark:text-green-400 font-bold bg-green-50 dark:bg-green-950/10 p-2.5 rounded-lg border border-green-100/50 dark:border-green-900/10">
                    🎉 Excellent! Mid-level developers fit ₹35L. Showing this math builds instant credibility with clients.
                  </div>
                )}
                {s3QuizSubmitted && !s3QuizCorrect && (
                  <div className="text-base text-red-500 font-bold bg-red-50 dark:bg-red-950/10 p-2.5 rounded-lg border border-red-100/50 dark:border-red-900/10">
                    ❌ Incorrect alignment decisions. Recalculate using the interactive filters above and adjust yours selections.
                  </div>
                )}
                <button
                  onClick={checkS3Quiz}
                  className="px-6 py-2.5 bg-blue-700 dark:bg-blue-400 text-white dark:text-black rounded-lg font-bold text-sm hover:opacity-90 transition-opacity"
                >
                  Verify Calibration
                </button>
              </div>
            </div>
          </div>
        </div>
      )}


      {/* ======================================================== */}
      {/* SECTION 4 CONTENT: NOTICE PERIOD CLAUSTROPHOBIA CLINIC */}
      {/* ======================================================== */}
      {activeTab === "s4" && (
        <div className="space-y-8 max-w-4xl">
          <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-100 dark:border-white/5 p-6 md:p-8 space-y-6">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
              <span className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-sm font-bold">4</span>
              Recruiter's Negotiation Toolkit
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed font-normal">
              <div className="space-y-3 bg-green-50/20 dark:bg-green-950/5 p-5 rounded-xl border border-green-150/40 dark:border-white/5">
                <h4 className="font-bold text-green-800 dark:text-green-300 flex items-center gap-1.5 text-sm uppercase tracking-wider">
                  🤝 Components You CAN Negotiate
                </h4>
                <ul className="space-y-2 list-disc pl-4 text-slate-600 dark:text-slate-200">
                  <li><strong>Signing/Joining Bonus:</strong> Safe tool to bridge immediate gaps, compensate forfeited biannual bonuses, or buy out notice period buyout costs.</li>
                  <li><strong>Annual Learning Allocation:</strong> Easy to configure without affecting global team comp bands.</li>
                  <li><strong>Relocation Budgets:</strong> Crucial to move talent safely between major hubs like Delhi/Pune to Bangalore.</li>
                  <li><strong>Remote / Work-from-Home days:</strong> High-leverage quality-of-life negotiations that require zero capital outlay.</li>
                </ul>
              </div>

              <div className="space-y-3 bg-red-50/20 dark:bg-red-950/5 p-5 rounded-xl border border-red-150/40 dark:border-white/5">
                <h4 className="font-bold text-red-800 dark:text-red-300 flex items-center gap-1.5 text-sm uppercase tracking-wider">
                  🔒 Components Usually FIXED
                </h4>
                <ul className="space-y-2 list-disc pl-4 text-slate-600 dark:text-slate-200">
                  <li><strong>Core Fixed Base Band:</strong> Rigid bands at IT Services / GCCs. Breaking base limits requires multiple corporate VP approvals.</li>
                  <li><strong>ESOP Vesting cliffs & terms:</strong> Governed fully by board approval plans. Highly non-negotiable on a candidate level.</li>
                  <li><strong>City allowances multiplier:</strong> Corporate-wide regional policies defined across categories A, B, C.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* CONTRACT RED FLAG DETECTOR */}
          <div className="bg-white dark:bg-[#1e293b] rounded-2xl border border-slate-100 dark:border-white/5 p-6 md:p-8 space-y-6">
            <div className="space-y-1">
              <h3 className="text-xl font-bold md:text-2xl text-slate-900 dark:text-white">🚑 Interactive Clinic: Repair the Predatory Offer Letter</h3>
              <p className="text-base  text-slate-600 dark:text-slate-300">This draft offer letter has <strong className="text-red-500">3 predatory trap clauses</strong> causing candidate drop-offs. Click the highlighted fields to analyze and repair them.</p>
            </div>

            {/* Simulated Contract Document */}
            <div className="relative border dark:border-white/10 rounded-2xl p-6 md:p-8 bg-slate-50 dark:bg-slate-950 shadow-inner font-sans text-slate-800 dark:text-slate-200 space-y-4 max-w-2xl mx-auto border-t-8 border-blue-700 dark:border-t-8 dark:border-t-[#bb86fc]">
              <div className="text-center pb-4 border-b border-slate-100 dark:border-white/5 space-y-1">
                <h4 className="font-black text-slate-900 dark:text-white uppercase tracking-widest text-sm">Vortex Systems India Pvt Ltd</h4>
                <p className="text-xs text-slate-400 font-mono">RMZ Ecospace, Outer Ring Rd, Bangalore</p>
              </div>

              <p className="text-base leading-relaxed">
                Dear candidate, we are pleased to outline the terms of your employment offer as a Senior Specialist level. Your complete compensation package is as follows:
              </p>

              {/* Problematic Component 1 */}
              <div className={`p-3 border rounded-xl cursor-pointer transition-all ${
                s4FixedCount.fixed 
                  ? "bg-green-500/10 border-green-500/30" 
                  : "bg-red-500/5 hover:bg-red-500/10 border-dashed border-red-500/40"
              }`} onClick={() => setActiveIssue("fixed")}>
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase font-black tracking-wider text-red-500 dark:text-red-400">Compensation Structure (Click to Inspect)</span>
                  {s4FixedCount.fixed && <span className="text-base text-green-600 dark:text-green-400 font-bold">✔ REPAIRED</span>}
                </div>
                {s4FixedCount.fixed ? (
                  <p className="text-base font-mono font-bold leading-relaxed mt-2 text-green-700 dark:text-green-400">
                    • Cost to Company CTC: ₹22,00,000 per annum<br/>
                    • Annual Fixed Base: Rent-free ₹17,00,000<br/>
                    • Standard Variable Bonus: ₹3,00,000<br/>
                    • Annual ESOP Grant: ₹2,00,000 with standard 12-month CLIFF
                  </p>
                ) : (
                  <p className="text-base font-mono font-bold leading-relaxed mt-2 text-red-700 dark:text-red-400">
                    • Total Cost to Company CTC: ₹22,00,000 per annum<br/>
                    • Annual Fixed Base: ₹8,00,000<br/>
                    • Variable Performance Component: ₹4,00,000<br/>
                    • ESOP paper value contribution: ₹10,00,000 with a locked 2-year CLIFF
                  </p>
                )}
              </div>

              {/* Problematic Component 2 */}
              <div className={`p-3 border rounded-xl cursor-pointer transition-all ${
                s4FixedCount.notice 
                  ? "bg-green-500/10 border-green-500/30" 
                  : "bg-red-500/5 hover:bg-red-500/10 border-dashed border-red-500/40"
              }`} onClick={() => setActiveIssue("notice")}>
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase font-black tracking-wider text-red-500 dark:text-red-400">Notice Period & Resignation (Click to Inspect)</span>
                  {s4FixedCount.notice && <span className="text-base text-green-600 dark:text-green-400 font-bold">✔ REPAIRED</span>}
                </div>
                {s4FixedCount.notice ? (
                  <p className="text-base mt-1.5 italic font-medium leading-relaxed text-green-700 dark:text-green-400">
                    "Notice period is 60 days (standard startup flexibility). Buyout option available by candidate, allowing transition exit in 30 days."
                  </p>
                ) : (
                  <p className="text-base mt-1.5 italic font-medium leading-relaxed text-red-700 dark:text-red-400">
                    "You are subject to a lock-in Notice Period of 90 days. Buyout options are strictly at the sole discretion of the employers management, with zero candidate dispute clauses."
                  </p>
                )}
              </div>

              {/* Problematic Component 3 */}
              <div className={`p-3 border rounded-xl cursor-pointer transition-all ${
                s4FixedCount.clawback 
                  ? "bg-green-500/10 border-green-500/30" 
                  : "bg-red-500/5 hover:bg-red-500/10 border-dashed border-red-500/40"
              }`} onClick={() => setActiveIssue("clawback")}>
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase font-black tracking-wider text-red-500 dark:text-red-400">Joining Incentive Clawback (Click to Inspect)</span>
                  {s4FixedCount.clawback && <span className="text-base text-green-600 dark:text-green-400 font-bold">✔ REPAIRED</span>}
                </div>
                {s4FixedCount.clawback ? (
                  <p className="text-base mt-1.5 italic font-medium leading-relaxed text-green-700 dark:text-green-400">
                    "One-time Sign-on/Joining Bonus of ₹3,00,000 paid details. Full clawback applies if candidate resigns within 12 months (standard market norm)."
                  </p>
                ) : (
                  <p className="text-base mt-1.5 italic font-medium leading-relaxed text-red-700 dark:text-red-400">
                    "A discretionary Signing Bonus of ₹3,00,000 is included. If you resign for any reason within 24 months, the full gross amount must be refunded immediately without deduction."
                  </p>
                )}
              </div>
            </div>

            {/* Modal Tooltip Panel */}
            {activeIssue && (
              <div className="p-6 bg-slate-900 text-white rounded-2xl space-y-4 max-w-2xl mx-auto border border-slate-800">
                <div className="flex justify-between items-start">
                  <h5 className="font-extrabold text-sm text-yellow-400 uppercase tracking-widest">
                    🚨 Reviewing Trap: {activeIssue === "fixed" ? "Predatory Compensation Split" : activeIssue === "notice" ? "90-Day Notice Period Trap" : "24-Month Clawback Trap"}
                  </h5>
                  <button onClick={() => setActiveIssue(null)} className="text-slate-400 hover:text-white font-bold text-sm">✕ Close</button>
                </div>
                
                <p className="text-base text-slate-300 leading-relaxed font-normal">
                  {activeIssue === "fixed" && "This structure hides a very low fixed base (₹8L out of ₹22L CTC). Almost half of the CTC is in speculative startup option valuations subject to an aggressive 2-year cliff. Standard markets mandate a 12-month cliff."}
                  {activeIssue === "notice" && "A 90-day notice period block with zero buyout clauses traps the candidate. Sourcing competing firms will reject hiring them because they cannot wait 3 months, locking the candidate down."}
                  {activeIssue === "clawback" && "A 24-month clawback on join bonuses is predatory. Candidates standardizing can get trapped in negative workplace situations because resigning means incurring ₹3L in immediate debt. Norm is 12 months."}
                </p>

                <div className="flex gap-3 justify-end pt-2">
                  <button 
                    onClick={() => fixOfferPart(activeIssue)}
                    className="px-5 py-2.5 bg-green-500 font-extrabold text-sm rounded-lg text-black cursor-pointer hover:bg-green-400"
                  >
                    Apply Recruiter Correction
                  </button>
                </div>
              </div>
            )}

            {Object.values(s4FixedCount).every(v => v === true) && (
              <div className="p-5 bg-green-500/10 border border-green-500/20 rounded-2xl text-center">
                <p className="text-base font-bold text-green-700 dark:text-green-300">
                  🎉 ALL RED FLAGS REPAIRED. You successfully aligned notice periods, base pay components, and signing bonus clawbacks to standard India market scales. This client proposal is ready for pre-screening!
                </p>
              </div>
            )}
          </div>
        </div>
      )}


      {/* ======================================================== */}
      {/* SECTION 5 CONTENT: STATIC CHEAT SHEET DETAIL */}
      {/* ======================================================== */}
      {activeTab === "summary" && (
        <div className="space-y-8 max-w-4xl bg-white dark:bg-[#1e293b] p-6 md:p-10 rounded-2xl border dark:border-white/5 shadow-sm" id="printable-salary-cheat-sheet">
          <div className="flex justify-between items-center pb-6 border-b dark:border-white/15">
            <div>
              <span className="text-xs text-indigo-600 dark:text-indigo-300 font-black uppercase tracking-widest font-mono">Reference Document</span>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">India Technical Salary Cheat Sheet</h2>
            </div>
            <span className="text-base font-mono bg-slate-50 dark:bg-white/10 border dark:border-white/10 px-2.5 py-1 rounded">V2026.1</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm leading-relaxed font-normal">
            <div className="space-y-4">
              <h3 className="font-extrabold text-sm text-blue-700 dark:text-blue-400 uppercase tracking-wider">I. Regional Multipliers</h3>
              <div className="space-y-2.5">
                <div className="flex justify-between border-b dark:border-white/5 pb-1">
                  <span className="font-bold">Bangalore / Hyderabad:</span>
                  <span className="font-mono bg-indigo-50 dark:bg-indigo-950/20 px-2 py-0.5 rounded font-black">1.00 (Base Scale)</span>
                </div>
                <div className="flex justify-between border-b dark:border-white/5 pb-1">
                  <span className="font-bold">Pune / Delhi NCR:</span>
                  <span className="font-mono bg-indigo-50 dark:bg-indigo-950/20 px-2 py-0.5 rounded font-black">1.00 (Base Scale)</span>
                </div>
                <div className="flex justify-between border-b dark:border-white/5 pb-1">
                  <span className="font-bold">Chennai / Kolkata:</span>
                  <span className="font-mono bg-slate-100 dark:bg-white/10 px-2 py-0.5 rounded font-black">0.88 (-12% Adjustment)</span>
                </div>
                <div className="flex justify-between border-b dark:border-white/5 pb-1">
                  <span className="font-bold">Tier 2 / Remote Hubs:</span>
                  <span className="font-mono bg-red-50 dark:bg-red-950/20 px-2 py-0.5 rounded font-black text-red-700 dark:text-red-300">0.80 (-20% Adjustment)</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 leading-normal italic">Recommend pulling candidates outwards (Remote / Tier 2) to leverage up to 20% savings on locked talent pools.</p>
            </div>

            <div className="space-y-4">
              <h3 className="font-extrabold text-sm text-blue-700 dark:text-blue-400 uppercase tracking-wider">II. CTC Decoding Formulas</h3>
              <div className="space-y-2 bg-slate-50 dark:bg-white/10 p-4 rounded-xl font-mono text-xs leading-relaxed">
                <div>• Gross Base/Mo = (Fixed Salary Component) / 12</div>
                <div>• Statutory Retirals Deductions = ~8.33% of base</div>
                <div>• Year 1 Realized Cash = Base + Bonus + Join Bonus + (ESOPs / Vesting)</div>
                <div>• Clawback Lock-In = Standard sign-ons clawback fully at 12 months</div>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t dark:border-white/10 space-y-4">
            <h3 className="font-extrabold text-sm text-blue-700 dark:text-blue-400 uppercase tracking-wider text-center">III. Core Recruiting Checkpoints</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm leading-relaxed font-normal">
              <div className="p-4 bg-slate-50 dark:bg-white/10 rounded-xl border dark:border-white/5">
                <h4 className="font-bold mb-1.5 text-red-500">Notice Period Blocks</h4>
                <p className="text-slate-600 dark:text-slate-300">Standard IT service is 90 days. Buyout options are completely standard but require active negotiations. Sourcing firms prefer 30-60 days transitions.</p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-white/10 rounded-xl border dark:border-white/5">
                <h4 className="font-bold mb-1.5 text-amber-500">Startup Stock Cliff</h4>
                <p className="text-slate-600 dark:text-slate-300">Reject any board structures offering cliffs higher than 12 months. Ensure ESOP metrics are benchmarked in Rupees rather than undefined units.</p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-white/10 rounded-xl border dark:border-white/5">
                <h4 className="font-bold mb-1.5 text-green-500">Variable Bonus Ratios</h4>
                <p className="text-slate-600 dark:text-slate-300">Reject offer models containing variable bonus structures exceeding 25% of absolute CTC. Protect candidate salaries dynamically.</p>
              </div>
            </div>
          </div>

          <div className="pt-6 text-center text-sm justify-center items-center">
            <button 
              onClick={() => window.print()}
              className="px-6 py-3 bg-blue-700 dark:bg-blue-400 text-white dark:text-black rounded-xl font-bold cursor-pointer text-sm inline-flex items-center gap-2"
            >
              <Printer className="w-4 h-4" />
              Download & Print Cheat Sheet
            </button>
          </div>
        </div>
      )}

      {/* QUIZ AND FOOTER BLOCK */}
      <footer className="pt-12 mt-12 border-t border-slate-200 dark:border-white/10 flex flex-col items-center justify-center text-center space-y-6 no-print">
        <div className="max-w-md mx-auto space-y-2">
          <h3 className="text-2xl font-black text-slate-900 dark:text-white">
            Ready to test your Benchmarking Skills?
          </h3>
          <p className="text-base text-slate-400 font-normal">
            Master the regional matrices, compensation splits, notice clauses, and calibration rules. Taking the 5-question module quiz will certify your knowledge!
          </p>
        </div>

        <button 
          onClick={onStartQuiz}
          className="bg-indigo-600 dark:bg-blue-400 text-white dark:text-black px-12 py-5 rounded-2xl font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-xl shadow-indigo-500/20 dark:shadow-none"
        >
          Start Module 12 Assessment Quiz
          {savedScore !== undefined && (
            <span className="text-base bg-black/10 px-2 py-1 rounded-full ml-2">Last score: {savedScore}/5</span>
          )}
        </button>
      </footer>

    </div>
  );
}
