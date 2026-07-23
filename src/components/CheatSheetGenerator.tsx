import { useState, useEffect, useRef } from 'react';
import { 
  Printer, 
  Copy, 
  Check, 
  Share2, 
  AlertTriangle, 
  Lock, 
  CheckCircle2, 
  Search, 
  HelpCircle, 
  Save, 
  TrendingUp, 
  Edit, 
  Compass, 
  BookOpen, 
  Briefcase, 
  ExternalLink 
} from 'lucide-react';
import { CHEAT_SHEETS, Technology, CheatSheetModule } from '../data/cheatSheetData.ts';

interface CheatSheetGeneratorProps {
  completedModuleIds: number[];
  onSelectModule?: (id: number) => void;
}

export default function CheatSheetGenerator({ 
  completedModuleIds = [], 
  onSelectModule 
}: CheatSheetGeneratorProps) {
  // 1. STATE MANAGEMENT
  const [selectedModules, setSelectedModules] = useState<string[]>(["all"]);
  const [outputFormat, setOutputFormat] = useState<"cards" | "print" | "whatsapp">("cards");
  const [isGenerated, setIsGenerated] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [addMyNotes, setAddMyNotes] = useState(true);
  const [recruiterName, setRecruiterName] = useState(() => {
    return localStorage.getItem("recruiterName") || "Jane Doe";
  });
  
  // Custom Notes state
  const [notes, setNotes] = useState<Record<string, Record<string, string>>>(() => {
    try {
      const saved = localStorage.getItem("cheatSheetNotes");
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      console.error("Failed to load cheatSheetNotes", e);
      return {};
    }
  });

  // Saving indicator states per term
  const [savingStatus, setSavingStatus] = useState<Record<string, "idle" | "saving" | "saved"> & { global?: "idle" | "saving" | "saved" }>({});
  const saveTimeoutRefs = useRef<Record<string, any>>({});
  
  // Dialog / Toast states
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [copiedTerm, setCopiedTerm] = useState<string | null>(null);
  const [activeWhatsAppText, setActiveWhatsAppText] = useState<string | null>(null);

  // Auto-save recruiterName to localStorage
  useEffect(() => {
    localStorage.setItem("recruiterName", recruiterName);
  }, [recruiterName]);

  // Clean timeout refs on unmount
  useEffect(() => {
    return () => {
      Object.values(saveTimeoutRefs.current).forEach(clearTimeout);
    };
  }, []);

  // Show dynamic toast
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Helper to determine if a module is completed
  const isModuleCompleted = (numId: number) => {
    // Always unlocked for development/testing as requested
    return true;
  };

  // 2. TOGGLING SELECTION STATE
  const handleToggleModule = (modId: string) => {
    setSelectedModules(prev => {
      if (modId === "all") {
        return ["all"];
      }
      
      const filtered = prev.filter(x => x !== "all");
      if (filtered.includes(modId)) {
        const next = filtered.filter(x => x !== modId);
        return next.length === 0 ? ["all"] : next;
      } else {
        return [...filtered, modId];
      }
    });
  };

  const handleSelectAll = () => {
    setSelectedModules(["all"]);
  };

  // 3. RETRIEVE CHOSEN TECHNOLOGIES
  const getSelectedTechnologies = (): { tech: Technology; module: CheatSheetModule }[] => {
    const list: { tech: Technology; module: CheatSheetModule }[] = [];
    
    CHEAT_SHEETS.forEach(mod => {
      const isSelected = selectedModules.includes("all") || selectedModules.includes(mod.id);
      if (isSelected) {
        mod.technologies.forEach(tech => {
          // Perform local text filter if search matches
          const matchesSearch = 
            searchQuery.trim() === "" ||
            tech.term.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tech.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tech.whatItIs.toLowerCase().includes(searchQuery.toLowerCase()) ||
            tech.altTitles.some(title => title.toLowerCase().includes(searchQuery.toLowerCase()));
            
          if (matchesSearch) {
            list.push({ tech, module: mod });
          }
        });
      }
    });
    
    return list;
  };

  const currentTechnologies = getSelectedTechnologies();

  // 4. NOTES PERSISTENCE & DEBOUNCING
  const handleNoteChange = (moduleId: string, term: string, value: string) => {
    // Immediate state update
    const noteKey = `${moduleId}_${term}`;
    setNotes(prev => {
      const updated = {
        ...prev,
        [moduleId]: {
          ...(prev[moduleId] || {}),
          [term]: value
        }
      };
      
      // Schedule background debounce save to localStorage (300ms)
      if (saveTimeoutRefs.current[noteKey]) {
        clearTimeout(saveTimeoutRefs.current[noteKey]);
      }
      
      setSavingStatus(st => ({ ...st, [noteKey]: "saving" }));
      
      saveTimeoutRefs.current[noteKey] = setTimeout(() => {
        try {
          localStorage.setItem("cheatSheetNotes", JSON.stringify(updated));
          setSavingStatus(st => ({ ...st, [noteKey]: "saved" }));
          
          // Flash saved back to idle after 1.5 seconds
          setTimeout(() => {
            setSavingStatus(st => ({ ...st, [noteKey]: "idle" }));
          }, 1500);
        } catch (e) {
          console.error("Failed to save note to localStorage", e);
        }
      }, 300);

      return updated;
    });
  };

  // Get note text helper
  const getNoteText = (moduleId: string, term: string): string => {
    return notes[moduleId]?.[term] || "";
  };

  // 5. EXPORT FORMATTERS
  // WhatsApp Share plain string generator
  const getWhatsAppMarkdownForCard = (tech: Technology): string => {
    const altTitlesStr = tech.altTitles.join(", ");
    let text = `*${tech.term}* — ${tech.category} Engineer\n`;
    if (altTitlesStr) text += `_Also called:_ ${altTitlesStr}\n`;
    text += `\n📘 *What It Is:* ${tech.whatItIs}\n`;
    
    if (tech.salaryBands) {
      const bands = Object.entries(tech.salaryBands).map(([key, val]) => {
        return `  • _${key}:_ Jr *${val.junior}* | Mid *${val.mid}* | Sr *${val.senior}*`;
      }).join("\n");
      text += `\n💰 *Salaries (INR LPA):*\n${bands}\n`;
    } else {
      text += `\n💰 *Salaries:* Niche/Screening Toolkit or Bundled Skill\n`;
    }

    text += `\n❓ *Quick Intake Questions:*\n`;
    tech.whatToAsk.slice(0, 3).forEach(q => {
      text += `  • ${q}\n`;
    });

    text += `\n🚩 *Red Flags to Watch:*\n`;
    tech.redFlags.slice(0, 2).forEach(rf => {
      text += `  • ${rf}\n`;
    });

    text += `\n🇮🇳 *India Market Insight:* ${tech.indiaNotes}\n`;
    
    const userNote = notes[tech.moduleSource]?.[tech.term];
    if (userNote) {
      text += `\n📝 *My Notes:* ${userNote}\n`;
    }

    text += `\n---`;
    return text;
  };

  // Generate complete WhatsApp share body
  const buildWhatsAppShareText = (): string => {
    let outputText = `🇮🇳 *INDIA TECH RECRUITING CHEAT SHEET*\n`;
    outputText += `Prepared for: *${recruiterName}* | Date: ${new Date().toLocaleDateString()}\n`;
    outputText += `==================================\n\n`;

    currentTechnologies.forEach(({ tech }) => {
      const modNum = parseInt(tech.moduleSource.replace("m", ""));
      const isCompleted = isModuleCompleted(modNum);
      if (isCompleted) {
        outputText += getWhatsAppMarkdownForCard(tech) + "\n\n";
      } else {
        outputText += `*[LOCKED]* Complete Module ${modNum} to unlock full cheat sheet guides for *${tech.term}*\n\n---`;
      }
    });

    return outputText.trim();
  };

  // Trigger browser Print-to-PDF
  const handlePrint = () => {
    window.print();
  };

  // Copy Full Material to clipboard
  const handleCopyAll = () => {
    const textToCopy = buildWhatsAppShareText();
    navigator.clipboard.writeText(textToCopy)
      .then(() => {
        showToast("Copied — paste into WhatsApp or notes editor!");
      })
      .catch(err => {
        console.error("Clipboard write error", err);
        showToast("Failed to copy text. Please select and copy manually.");
      });
  };

  // Copy Individual Card WhatsApp format
  const handleCopySingleWhatsApp = (tech: Technology) => {
    const text = getWhatsAppMarkdownForCard(tech);
    navigator.clipboard.writeText(text)
      .then(() => {
        setCopiedTerm(tech.term);
        setTimeout(() => setCopiedTerm(null), 2000);
        showToast(`Copied WhatsApp-formatted guide for ${tech.term}!`);
      })
      .catch(() => {
        showToast("Failed to copy text.");
      });
  };

  // Check state blockers
  const isSelectionEmpty = selectedModules.length === 0;
  const isAllLocked = () => {
    // Return false during development/testing so that no locked warning banner is displayed
    return false;
  };

  return (
    <div id="cheat-sheet-generator" className="p-4 md:p-8 max-w-7xl mx-auto selection:bg-indigo-100 dark:selection:bg-indigo-950">
      
      {/* 6. GLOBAL TOAST TO MATCH UX RULES */}
      {toastMessage && (
        <div id="cheat-toast" className="fixed bottom-6 right-6 px-4 py-3 bg-slate-900 border border-slate-700 text-white text-sm font-medium rounded-xl shadow-2xl z-50 flex items-center gap-2 animate-fade-in no-print">
          <BookOpen className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Embedded CSS style blocks for Print Media & page formatting */}
      <style>{`
        @media print {
          body {
            background-color: white !important;
            color: black !important;
            font-size: 11pt !important;
          }
          #sidebar, #top-bar, .no-print, button, input, select, textarea {
            display: none !important;
          }
          #main-content {
            margin-left: 0 !important;
            padding: 0 !important;
          }
          .print-card {
            page-break-inside: avoid;
            border: 1px solid #d1d5db !important;
            margin-bottom: 2rem !important;
            padding: 1.5rem !important;
            box-shadow: none !important;
          }
          .print-header {
            display: block !important;
            border-bottom: 2px solid #1e3a8a !important;
            margin-bottom: 2rem !important;
            padding-bottom: 1rem !important;
          }
          .whatsapp-preview-box {
            display: none !important;
          }
        }
      `}</style>

      {/* PRINT-ONLY HEADER FOR HIGH CALIBER COMPLIANCE */}
      <div className="hidden print-header p-4">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black text-slate-800 dark:text-slate-200">INDIA HIRING INTAKE CHEAT SHEET</h1>
            <p className="text-base text-slate-600 dark:text-slate-300 font-mono mt-1">Synergy Scout Academy Production Pack — Sourced by {recruiterName}</p>
          </div>
          <div className="text-right text-sm text-slate-400 font-mono">
            Date: {new Date().toLocaleDateString()}<br />
            Status: Active Training Cycle Verified
          </div>
        </div>
      </div>

      {/* PANEL INTRO TITLE */}
      <div className="mb-8 no-print">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-blue-700 dark:text-[#9fa8da] tracking-tight flex items-center gap-2.5">
              <span>📝</span> Cheat Sheet Generator
            </h1>
            <p className="text-base text-slate-600 dark:text-slate-200 mt-1">
              India Hiring Edition — Build and print your intake meeting preparation packs with specialized local parameters.
            </p>
          </div>
          
          {/* USER RECRUITER NAME SYNC */}
          <div className="bg-slate-50 dark:bg-white/10 border border-slate-200 dark:border-white/10 rounded-xl px-4 py-2.5 flex items-center gap-3 shrink-0">
            <span className="text-base font-mono font-extrabold text-indigo-600 dark:text-indigo-400">Recruiter:</span>
            <input 
              type="text"
              value={recruiterName}
              onChange={(e) => setRecruiterName(e.target.value)}
              placeholder="Your Name"
              className="text-base font-bold font-sans bg-transparent border-b border-dashed border-slate-300 dark:border-white/20 focus:border-indigo-500 dark:focus:border-indigo-400 text-slate-800 dark:text-slate-100 focus:outline-none py-0.5"
            />
          </div>
        </div>
      </div>

      {/* 7. STEP CONFIGURATION VIEW */}
      {!isGenerated ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 no-print">
          
          {/* STEP 1: MODULE SELECTOR */}
          <div className="lg:col-span-8 bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-sm">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold md:text-2xl text-slate-900 dark:text-white flex items-center gap-2">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 dark:bg-white/10 text-sm font-bold text-slate-750 dark:text-slate-350">1</span>
                Select India Hiring Modules
              </h2>
              <button 
                onClick={handleSelectAll}
                className="text-base font-bold text-indigo-600 dark:text-indigo-400 hover:underline"
              >
                Reset to All Modules
              </button>
            </div>
            
            <p className="text-base text-slate-400 dark:text-slate-200 mb-4">
              Select specific recruitment units to generate intake cards. We'll mark completed modules with green indicator dots.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[460px] overflow-y-auto pr-2 scrollbar-thin">
              {/* ALL CHIP */}
              <button
                onClick={() => setSelectedModules(["all"])}
                className={`flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${
                  selectedModules.includes("all")
                    ? "border-indigo-500 bg-indigo-50/20 dark:border-indigo-700/80 dark:bg-indigo-950/20 text-blue-700 dark:text-[#9fa8da] font-extrabold"
                    : "border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
                }`}
              >
                <div className="flex flex-col">
                  <span className="text-base uppercase tracking-wider text-slate-400 font-mono">Full Spectrum</span>
                  <span className="text-base">All Platform Modules</span>
                </div>
                <div className="w-5 h-5 rounded-full border flex items-center justify-center border-indigo-400">
                  {selectedModules.includes("all") && <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />}
                </div>
              </button>

              {/* MODULES LIST INDIVIDUAL */}
              {CHEAT_SHEETS.map(mod => {
                const isSelected = selectedModules.includes(mod.id);
                const completed = isModuleCompleted(mod.numId);
                
                return (
                  <button
                    key={mod.id}
                    onClick={() => handleToggleModule(mod.id)}
                    className={`flex items-center justify-between p-3.5 rounded-xl border text-left transition-all ${
                      isSelected && !selectedModules.includes("all")
                        ? "border-indigo-500 bg-indigo-50/20 dark:border-indigo-700/80 dark:bg-indigo-950/20 text-blue-700 dark:text-[#9fa8da] font-extrabold"
                        : "border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-white/5"
                    }`}
                  >
                    <div className="flex flex-col gap-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs uppercase font-bold tracking-wider text-slate-400 font-mono">Module {mod.numId}</span>
                        {completed ? (
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" title="Completed Unit" />
                        ) : (
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400" title="Incomplete Unit" />
                        )}
                      </div>
                      <span className="text-base truncate max-w-[210px]">{mod.title}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      {completed ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      ) : (
                        <Lock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      )}
                      <div className="w-4 h-4 rounded border flex items-center justify-center border-slate-300 dark:border-white/20">
                        {isSelected && !selectedModules.includes("all") && (
                          <div className="w-2.5 h-2.5 bg-indigo-600 dark:bg-indigo-400 rounded-sm" />
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* STEP 2 & 3: DETAILS & OUTPUT FORMAT DESIGN */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* FORMAT BOX */}
            <div className="bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-sm flex-1">
              <h2 className="text-xl font-bold md:text-2xl text-slate-900 dark:text-white flex items-center gap-2 mb-4">
                <span className="flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 dark:bg-white/10 text-sm font-bold text-slate-750 dark:text-slate-350">2</span>
                Choose Delivery Format
              </h2>

              <div className="flex flex-col gap-3">
                
                {/* COMPACT CARDS CHIP */}
                <button
                  type="button"
                  onClick={() => setOutputFormat("cards")}
                  className={`flex gap-3 items-center p-3.5 text-left rounded-xl border transition-all ${
                    outputFormat === "cards" 
                      ? "border-indigo-500 bg-indigo-50/10 dark:border-indigo-400 dark:bg-indigo-950/10" 
                      : "border-slate-200 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5"
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950/30 flex items-center justify-center shrink-0 text-indigo-600 dark:text-indigo-400 font-bold">▣</div>
                  <div className="grow">
                    <p className="text-base font-extrabold text-blue-700 dark:text-[#9fa8da]">Compact Cards Grid</p>
                    <p className="text-base text-slate-400 mt-0.5">Flexible screen grid. Easy note taking.</p>
                  </div>
                </button>

                {/* PRINT-OPTIMIZED CHIP */}
                <button
                  type="button"
                  onClick={() => setOutputFormat("print")}
                  className={`flex gap-3 items-center p-3.5 text-left rounded-xl border transition-all ${
                    outputFormat === "print" 
                      ? "border-indigo-500 bg-indigo-50/10 dark:border-indigo-400 dark:bg-indigo-950/10" 
                      : "border-slate-200 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5"
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-indigo-50 dark:bg-indigo-950/30 flex items-center justify-center shrink-0 text-indigo-600 dark:text-indigo-400 font-bold"><Printer className="w-4 h-4" /></div>
                  <div className="grow">
                    <p className="text-base font-extrabold text-blue-700 dark:text-[#9fa8da]">Print-Optimized Document</p>
                    <p className="text-base text-slate-400 mt-0.5">Black text, clear borders, A4 friendly layout.</p>
                  </div>
                </button>

                {/* WHATSAPP SHARE CHIP */}
                <button
                  type="button"
                  onClick={() => setOutputFormat("whatsapp")}
                  className={`flex gap-3 items-center p-3.5 text-left rounded-xl border transition-all ${
                    outputFormat === "whatsapp" 
                      ? "border-indigo-500 bg-indigo-50/10 dark:border-indigo-400 dark:bg-indigo-950/10" 
                      : "border-slate-200 dark:border-white/5 hover:bg-slate-50 dark:hover:bg-white/5"
                  }`}
                >
                  <div className="w-8 h-8 rounded-full bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center shrink-0 text-emerald-600 dark:text-emerald-400 font-bold"><Share2 className="w-4 h-4" /></div>
                  <div className="grow">
                    <p className="text-base font-extrabold text-emerald-800 dark:text-emerald-400">WhatsApp Copy format</p>
                    <p className="text-base text-slate-400 mt-0.5">Highly condensed plain text string for rapid mobile sharing.</p>
                  </div>
                </button>

              </div>
            </div>

            {/* ACTION TRIGGERS AREA */}
            <div className="bg-slate-50 dark:bg-white/10 border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-sm no-print">
              
              {/* EDGE CASE: SELECTION EMPTY BANNER */}
              {isSelectionEmpty && (
                <div className="mb-4 p-3 bg-red-50 dark:bg-red-950/10 border-l-4 border-red-500 text-red-700 dark:text-red-400 text-sm rounded-r-lg font-medium flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>Select at least one module.</span>
                </div>
              )}

              {/* ALL LOCKED ALERT */}
              {!isSelectionEmpty && isAllLocked() && (
                <div id="all-locked-notice" className="mb-4 p-3 bg-amber-50 dark:bg-amber-950/20 border-l-4 border-amber-500 text-amber-800 dark:text-amber-400 text-sm rounded-r-lg font-medium flex flex-col gap-1.5">
                  <div className="flex items-center gap-2 font-bold">
                    <Lock className="w-4 h-4 shrink-0" />
                    <span>Selected Modules Incomplete</span>
                  </div>
                  <span>You can generate cards directly, but items will appear behind blur locks until their related modules are finished!</span>
                </div>
              )}

              <button
                type="button"
                id="generate-btn"
                disabled={isSelectionEmpty}
                onClick={() => setIsGenerated(true)}
                className={`w-full py-4 rounded-xl text-center text-sm font-bold tracking-wide shadow-sm transition-all ${
                  isSelectionEmpty
                    ? "bg-slate-200 dark:bg-white/10 text-slate-400 cursor-not-allowed"
                    : "bg-blue-700 hover:bg-blue-700/90 text-white hover:scale-[1.01] active:scale-[0.99]"
                }`}
              >
                📊 Generate Cheat Sheets
              </button>
            </div>

          </div>

        </div>
      ) : (
        
        // 8. OUTPUT VIEW & GENERATOR RENDERER
        <div className="space-y-6">
          
          {/* TOOLBAR BUTTON CLUSTERS (NO PRINT) */}
          <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between bg-slate-50 dark:bg-white/10 border border-slate-250 dark:border-white/10 p-4 rounded-2xl shadow-xs no-print">
            <div className="flex items-center gap-3">
              <button
                id="back-config-btn"
                onClick={() => setIsGenerated(false)}
                className="px-4 py-2 bg-white dark:bg-[#1e293b] border border-slate-250 dark:border-white/10 rounded-xl text-sm font-extrabold text-slate-750 dark:text-slate-350 hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
              >
                ⟵ Config
              </button>
              
              <div className="text-base text-slate-600 dark:text-slate-200 font-mono">
                Showing: <strong className="text-slate-700 dark:text-slate-200">{currentTechnologies.length}</strong> items found
              </div>
            </div>

            {/* SELECTION SEARCH FILTER IN GENERATOR */}
            <div className="relative max-w-xs w-full">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                <Search className="w-4 h-4" />
              </span>
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Filter search guide..."
                className="w-full text-sm pl-9 pr-4 py-2 bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-xl focus:border-indigo-500 focus:outline-none dark:text-slate-200"
              />
            </div>

            {/* ACTION CONTROLLERS */}
            <div className="flex items-center gap-2.5">
              
              {/* TOGGLING MY NOTES SHIELD */}
              <label className="flex items-center gap-2 bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 px-3 py-2 rounded-xl text-sm font-bold text-slate-750 dark:text-slate-350 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={addMyNotes} 
                  onChange={() => setAddMyNotes(!addMyNotes)}
                  className="rounded border-slate-300 text-indigo-600 dark:text-indigo-400 focus:ring-indigo-500 h-3.5 w-3.5"
                />
                <span>Include Notes</span>
              </label>

              {/* EXPORT OPTIONS */}
              <button
                id="copy-all-btn"
                onClick={handleCopyAll}
                className="flex items-center gap-2 px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-sm font-bold transition-all"
                title="Copy all items as WhatsApp text markdown"
              >
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Copy</span>
              </button>

              <button
                id="direct-print-btn"
                onClick={handlePrint}
                className="flex items-center gap-2 px-3.5 py-2 bg-blue-700 hover:bg-blue-700/95 text-white rounded-xl text-sm font-bold transition-all"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print PDF</span>
              </button>
            </div>
          </div>

          {/* DYNAMIC RENDER MODES */}
          
          {/* FORMAT A: WHATSAPP SHARE CONDENSED COPY AREA */}
          {outputFormat === "whatsapp" ? (
            <div className="bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-2xl p-6 shadow-sm space-y-4 max-w-3xl mx-auto scrollbar-thin select-text">
              <div className="flex justify-between items-center bg-emerald-50 dark:bg-emerald-950/20 p-4 rounded-xl border border-emerald-200/50 dark:border-emerald-700/20 no-print">
                <div className="flex gap-2.5 items-center">
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <p className="text-base font-bold text-emerald-800 dark:text-emerald-400">WhatsApp formatted plaintext generated.</p>
                </div>
                <button
                  type="button"
                  onClick={handleCopyAll}
                  className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold rounded-lg flex items-center gap-1.5 transition-all"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Entire Pack</span>
                </button>
              </div>

              <div className="bg-slate-50 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-xl p-5 overflow-auto max-h-[600px] font-mono whitespace-pre-wrap text-sm leading-relaxed select-all text-slate-800 dark:text-zinc-200">
                {buildWhatsAppShareText()}
              </div>
            </div>
          ) : (
            
            // FORMAT B & C: COMPACT CARDS GRID / PRINT OPTIMIZED TEMPLATE
            <div className={outputFormat === "print" ? "space-y-6" : "grid grid-cols-1 md:grid-cols-2 gap-6"}>
              
              {currentTechnologies.length === 0 ? (
                <div className="col-span-full text-center py-20 border border-dashed border-slate-200 dark:border-white/10 rounded-2xl">
                  <p className="text-slate-400 text-sm">No technology guides matched your current filters.</p>
                </div>
              ) : (
                currentTechnologies.map(({ tech }) => {
                  const modNum = parseInt(tech.moduleSource.replace("m", ""));
                  const isCompleted = isModuleCompleted(modNum);
                  const noteKey = `${tech.moduleSource}_${tech.term}`;
                  const currentSaving = savingStatus[noteKey] || "idle";

                  const userNotesTxt = getNoteText(tech.moduleSource, tech.term);

                  return (
                    <div 
                      key={`${tech.moduleSource}_${tech.term}`}
                      className={`relative bg-white dark:bg-[#1e293b] border border-slate-250 dark:border-white/10 rounded-2xl overflow-hidden shadow-xs print-card ${
                        outputFormat === "print" ? "p-6 border border-slate-300" : "p-5"
                      }`}
                    >
                      
                      {/* HEADER LINE */}
                      <div className="flex items-start justify-between justify-items-stretch gap-2 border-b border-slate-200/60 dark:border-white/5 pb-3 mb-4">
                        <div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <h3 className="text-base font-black text-blue-700 dark:text-[#9fa8da]">
                              {tech.term}
                            </h3>
                            <span className="text-xs font-mono uppercase bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 px-2 py-0.5 rounded-md font-bold">
                              {tech.category}
                            </span>
                          </div>
                          
                          {/* ALSO CALLED ALTERNATING LABELS */}
                          {tech.altTitles.length > 0 && (
                            <p className="text-xs text-slate-400 dark:text-slate-200 font-medium mt-1 truncate max-w-[280px]">
                              A/K/A: {tech.altTitles.join(", ")}
                            </p>
                          )}
                        </div>

                        {/* BADGES DISPLAY CODES */}
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-xs uppercase font-mono tracking-wider font-extrabold text-slate-400">
                            Unit {modNum}
                          </span>
                          
                          {/* WHATSAPP COPY BUTTON IN CORNER */}
                          <button
                            type="button"
                            onClick={() => handleCopySingleWhatsApp(tech)}
                            className="p-1 px-1.5 bg-slate-100 hover:bg-slate-200 dark:bg-white/10 dark:hover:bg-white/10 rounded-lg text-xs text-blue-700 dark:text-[#9fa8da] font-extrabold shrink-0 border border-transparent hover:border-indigo-400 transition-all no-print flex items-center gap-1"
                            title="Copy single card in WhatsApp format"
                          >
                            <Copy className="w-3" />
                            <span>Share</span>
                          </button>
                        </div>
                      </div>

                      {/* BLUR LOCK OVERLAY */}
                      {!isCompleted && (
                        <div className="absolute inset-0 z-10 backdrop-blur-md bg-white/70 dark:bg-zinc-950/80 p-6 flex flex-col justify-center items-center text-center animate-fade-in no-print">
                          <div className="w-10 h-10 rounded-full bg-amber-50 dark:bg-amber-950/20 flex items-center justify-center border border-amber-300 text-amber-600 dark:text-amber-400 mb-3">
                            <Lock className="w-5 h-5" />
                          </div>
                          <h4 className="text-base font-black text-slate-850 dark:text-zinc-100">Guide Locked</h4>
                          <p className="text-base text-slate-400 max-w-[240px] mt-1 mb-4 leading-normal">
                            Complete assessment inside <strong>Module {modNum}</strong> to unseal India pricing and technical screening formulas.
                          </p>
                          {onSelectModule && (
                            <button
                              onClick={() => onSelectModule(modNum)}
                              className="px-4 py-1.5 bg-blue-700 hover:bg-indigo-800 text-white text-sm font-extrabold rounded-lg shadow-sm transition-all"
                            >
                              Go to Module {modNum} ⟶
                            </button>
                          )}
                        </div>
                      )}

                      {/* CARD CONTENT */}
                      <div className="space-y-4">
                        
                        {/* 1. CONCEPT DEF */}
                        <div>
                          <span className="text-xs uppercase tracking-wider font-extrabold text-blue-700 dark:text-slate-200 font-mono block mb-1">📘 What It Is</span>
                          <p className="text-base text-slate-600 dark:text-zinc-300 leading-normal font-sans">
                            {tech.whatItIs}
                          </p>
                        </div>

                        {/* 2. INTAKE CHEST QUESTIONS */}
                        <div>
                          <span className="text-xs uppercase tracking-wider font-extrabold text-blue-700 dark:text-slate-200 font-mono block mb-1.5">❓ What to Ask (Intake Verification)</span>
                          <ul className="space-y-1 pl-0.5">
                            {tech.whatToAsk.map((q, idx) => (
                              <li key={idx} className="flex gap-2 items-start text-sm text-slate-700 dark:text-zinc-300">
                                <input 
                                  type="checkbox" 
                                  className="mt-0.5 min-w-[13px] rounded border-slate-300 text-indigo-600 dark:text-indigo-400 focus:ring-indigo-500 h-3.5 w-3.5 no-print" 
                                  id={`q-${noteKey}-${idx}`}
                                />
                                <label htmlFor={`q-${noteKey}-${idx}`} className="cursor-pointer select-none leading-normal">
                                  {q}
                                </label>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* 3. ALARMING RED FLAGS */}
                        <div>
                          <span className="text-xs uppercase tracking-wider font-extrabold text-blue-700 dark:text-slate-200 font-mono block mb-1">🚩 Red Flags to Track</span>
                          <ul className="space-y-1.5">
                            {tech.redFlags.map((flag, idx) => (
                              <li key={idx} className="flex gap-2 text-sm font-medium text-red-700 dark:text-red-400 bg-red-50/50 dark:bg-red-950/15 p-1.5 rounded-lg border border-red-200/50 dark:border-red-900/30">
                                <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                                <span className="leading-tight">{flag}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* 4. SALARY BAND TABLES */}
                        {tech.salaryBands && (
                          <div>
                            <span className="text-xs uppercase tracking-wider font-extrabold text-blue-700 dark:text-slate-200 font-mono block mb-1.5">💰 India Salary Benchmarks (INR per Annum)</span>
                            <div className="overflow-x-auto border border-slate-150 dark:border-white/5 rounded-xl">
                              <table className="w-full text-left border-collapse text-sm font-sans">
                                <thead>
                                  <tr className="bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-200 font-bold border-b border-slate-150 dark:border-white/5">
                                    <th className="p-2">Market Cohort</th>
                                    <th className="p-2 text-center text-emerald-600 dark:text-emerald-400">Junior (2-4y)</th>
                                    <th className="p-2 text-center text-emerald-650 dark:text-emerald-400">Mid (5-8y)</th>
                                    <th className="p-2 text-center text-emerald-700 dark:text-emerald-400">Senior (9y+)</th>
                                  </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-150 dark:divide-white/5 text-slate-700 dark:text-slate-200">
                                  {Object.entries(tech.salaryBands).map(([scope, val]) => (
                                    <tr key={scope} className="hover:bg-slate-50/30 dark:hover:bg-white/2">
                                      <td className="p-2 font-bold text-xs">{scope}</td>
                                      <td className="p-2 text-center font-mono text-emerald-600 dark:text-emerald-400 font-semibold">{val.junior}</td>
                                      <td className="p-2 text-center font-mono text-emerald-600 dark:text-emerald-400 font-semibold">{val.mid}</td>
                                      <td className="p-2 text-center font-mono text-emerald-600 dark:text-emerald-400 font-semibold">{val.senior}</td>
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        )}

                        {/* 5. DONT CONFUSE WITH WARNING BOX */}
                        <div className="p-2.5 bg-sky-50 dark:bg-sky-950/20 border-l-4 border-sky-500 text-sky-950 dark:text-sky-350 text-sm rounded-r-lg leading-normal flex gap-2">
                          <HelpCircle className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                          <div>
                            <strong className="text-sky-850 dark:text-sky-300">Terminology Alert:</strong> {tech.commonConfusions}
                          </div>
                        </div>

                        {/* 6. USUALLY PAIRED WITH STACK */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="text-xs uppercase font-bold text-slate-400 font-mono tracking-wide shrink-0">Pairs with:</span>
                          <div className="flex flex-wrap gap-1">
                            {tech.stackContext.split(",").map(context => (
                              <span key={context} className="text-xs bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-zinc-300 px-2 py-0.5 rounded-md font-medium">
                                {context.trim()}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* 7. REVOLUTIONARY INDIA HIGHLIGHT NOD */}
                        <div className="p-3 bg-[#fff9f0] dark:bg-[#2e2311]/50 border-l-4 border-[#f59e0b] rounded-r-lg">
                          <span className="text-xs font-black uppercase tracking-widest text-[#d97706] flex items-center gap-1 mb-1 font-mono">
                            🇮🇳 India Sourcing Notes
                          </span>
                          <p className="text-base text-[#78350f] dark:text-[#fef3c7] leading-relaxed font-sans font-medium">
                            {tech.indiaNotes}
                          </p>
                        </div>

                        {/* 8. PERSONAL MY NOTES TEXTAREA */}
                        {addMyNotes && (
                          <div className="pt-3 border-t border-slate-150 dark:border-white/5 space-y-1.5 no-print">
                            <div className="flex justify-between items-center text-xs uppercase tracking-wider font-extrabold font-mono">
                              <span className="text-blue-700 dark:text-[#9fa8da] flex items-center gap-1">
                                <Edit className="w-3 h-3 text-indigo-400" />
                                <span>My Assessment Notes</span>
                              </span>
                              
                              {/* Debounce Green indicator dots */}
                              <div className="flex items-center gap-1.5">
                                {currentSaving === "saving" && (
                                  <span className="text-[9px] text-slate-400 italic">Autosaving...</span>
                                )}
                                {currentSaving === "saved" && (
                                  <span className="text-[9px] text-emerald-500 font-bold flex items-center gap-0.5">
                                    <Check className="w-3 h-3" /> Saved
                                  </span>
                                )}
                                <span className={`w-2 h-2 rounded-full transition-all ${
                                  currentSaving === "saving" ? "bg-amber-400 animate-pulse" :
                                  currentSaving === "saved" ? "bg-emerald-500" :
                                  userNotesTxt ? "bg-emerald-500" : "bg-slate-300 dark:bg-zinc-700"
                                }`} />
                              </div>
                            </div>

                            <textarea
                              value={userNotesTxt}
                              onChange={(e) => handleNoteChange(tech.moduleSource, tech.term, e.target.value)}
                              placeholder={`E.g., Bangalore GCC budget caps or candidates to target for ${tech.term}...`}
                              className="w-full h-16 p-2 text-sm font-medium border border-slate-250 dark:border-white/10 rounded-xl bg-transparent text-slate-800 dark:text-zinc-200 focus:ring-1 focus:ring-indigo-500 focus:outline-none placeholder-gray-400"
                            />
                          </div>
                        )}

                        {/* PRINT VIEW PERSONAL NOTES DISCOVERY */}
                        {outputFormat === "print" && userNotesTxt && (
                          <div className="hidden print:block border-t border-dashed border-slate-300 pt-3 mt-3">
                            <span className="text-[9px] uppercase font-bold font-mono tracking-wider block mb-1">📝 SOURCING ASSESSMENT NOTES</span>
                            <p className="text-base italic text-slate-700 dark:text-slate-300 bg-slate-50 border border-slate-200 p-2.5 rounded-xl font-sans leading-normal">
                              {userNotesTxt}
                            </p>
                          </div>
                        )}

                      </div>

                    </div>
                  );
                })
              )}

            </div>
          )}

        </div>
      )}

    </div>
  );
}
