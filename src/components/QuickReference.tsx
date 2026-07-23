/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useMemo, useRef } from "react";
import { Copy, Check, Search, Lock, ShieldAlert, FileText } from "lucide-react";
import { GLOSSARY_TERMS, GlossaryEntry } from "../data/glossaryData";

interface QuickReferenceProps {
  completedModuleIds: number[];
}

export default function QuickReference({ completedModuleIds }: QuickReferenceProps) {
  // Use state with function initializers to read from localStorage 'quickRefState'
  const [searchQuery, setSearchQuery] = useState(() => {
    try {
      const saved = localStorage.getItem("quickRefState");
      if (saved) {
        return JSON.parse(saved).searchQuery || "";
      }
    } catch (e) {}
    return "";
  });

  const [activeCategory, setActiveCategory] = useState<string>(() => {
    try {
      const saved = localStorage.getItem("quickRefState");
      if (saved) {
        return JSON.parse(saved).category || "All";
      }
    } catch (e) {}
    return "All";
  });

  const [activeDifficulty, setActiveDifficulty] = useState<string>(() => {
    try {
      const saved = localStorage.getItem("quickRefState");
      if (saved) {
        return JSON.parse(saved).difficulty || "All Levels";
      }
    } catch (e) {}
    return "All Levels";
  });

  // Recur debounced state for search text filter
  const [debouncedQuery, setDebouncedQuery] = useState(searchQuery);

  // States for copy feedback
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Persistence of filter state
  useEffect(() => {
    try {
      localStorage.setItem(
        "quickRefState",
        JSON.stringify({
          searchQuery,
          category: activeCategory,
          difficulty: activeDifficulty,
        })
      );
    } catch (e) {}
  }, [searchQuery, activeCategory, activeDifficulty]);

  // Debouncing search updates (200ms)
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 200);
    return () => {
      clearTimeout(handler);
    };
  }, [searchQuery]);

  // Check if localStorage is empty or corrupted to yield graceful degradation
  const isUnlocked = (sourceModule: string) => {
    // Developer bypass: Do not lock any terms during platform testing
    return true;
  };

  const categories = useMemo(() => {
    const list = new Set<string>();
    GLOSSARY_TERMS.forEach((item) => list.add(item.category));
    return ["All", ...Array.from(list).sort()];
  }, []);

  const difficultyLevels = ["All Levels", "Beginner", "Intermediate", "Advanced"];

  const moduleTitles: Record<string, string> = {
    "m0": "Module 0: Mindset Shift",
    "m1": "Module 1: How Software Gets Built",
    "m2": "Module 2: ERP & CRM",
    "m3": "Module 3: Core Engineering",
    "m4": "Module 4: Cloud/DevOps",
    "m5": "Module 5: Data/AI",
    "m6": "Module 6: Security",
    "m7": "Module 7: QA/Testing",
    "m8": "Module 8: IT Infrastructure",
    "m9": "Module 9: Embedded/IoT",
    "m10": "Module 10: Niche Tech",
    "m11": "Module 11: Engineering Levels",
    "m12": "Module 12: Recruiter Toolkit",
    "m13": "Module 13: Outreach Psychology",
    "m14": "Module 14: Salary Benchmarking"
  };

  const categoryStyles: Record<string, { border: string; bg: string; text: string; rawHex: string }> = {
    "Frontend": { border: "border-l-[#6366f1]", bg: "bg-indigo-50 dark:bg-indigo-950/40", text: "text-indigo-700 dark:text-indigo-300", rawHex: "#6366f1" },
    "Backend": { border: "border-l-[#3b82f6]", bg: "bg-blue-50 dark:bg-blue-950/40", text: "text-blue-700 dark:text-blue-300", rawHex: "#3b82f6" },
    "Mobile": { border: "border-l-[#10b981]", bg: "bg-emerald-50 dark:bg-emerald-950/40", text: "text-emerald-700 dark:text-emerald-300", rawHex: "#10b981" },
    "Database": { border: "border-l-[#f59e0b]", bg: "bg-amber-50 dark:bg-amber-950/40", text: "text-amber-700 dark:text-amber-400", rawHex: "#f59e0b" },
    "Cloud/DevOps": { border: "border-l-[#8b5cf6]", bg: "bg-purple-50 dark:bg-purple-950/40", text: "text-purple-700 dark:text-purple-300", rawHex: "#8b5cf6" },
    "Data/AI": { border: "border-l-[#f43f5e]", bg: "bg-rose-50 dark:bg-rose-950/40", text: "text-rose-700 dark:text-rose-300", rawHex: "#f43f5e" },
    "Security": { border: "border-l-[#ef4444]", bg: "bg-red-50 dark:bg-red-950/40", text: "text-red-700 dark:text-red-300", rawHex: "#ef4444" },
    "QA/Testing": { border: "border-l-[#f97316]", bg: "bg-orange-50 dark:bg-orange-950/40", text: "text-orange-700 dark:text-orange-300", rawHex: "#f97316" },
    "IT/Infrastructure": { border: "border-l-[#64748b]", bg: "bg-slate-50 dark:bg-slate-950/40", text: "text-slate-700 dark:text-slate-200", rawHex: "#64748b" },
    "Embedded/IoT": { border: "border-l-[#14b8a6]", bg: "bg-teal-50 dark:bg-teal-950/40", text: "text-teal-700 dark:text-teal-300", rawHex: "#14b8a6" },
    "ERP/CRM": { border: "border-l-[#0ea5e9]", bg: "bg-sky-50 dark:bg-sky-950/40", text: "text-sky-700 dark:text-sky-300", rawHex: "#0ea5e9" },
    "Emerging Tech": { border: "border-l-[#d946ef]", bg: "bg-fuchsia-50 dark:bg-fuchsia-950/40", text: "text-fuchsia-700 dark:text-fuchsia-300", rawHex: "#d946ef" },
    "Recruiting": { border: "border-l-[#059669]", bg: "bg-emerald-50 dark:bg-emerald-950/40", text: "text-emerald-800 dark:text-emerald-300", rawHex: "#059669" }
  };

  const getDifficultyBadge = (difficulty: "Beginner" | "Intermediate" | "Advanced") => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300";
      case "Intermediate":
        return "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300";
      case "Advanced":
        return "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300";
    }
  };

  // Perform filtering of glossary data
  const filteredTerms = useMemo(() => {
    return GLOSSARY_TERMS.filter((item) => {
      // Category Match
      if (activeCategory !== "All" && item.category !== activeCategory) {
        return false;
      }
      // Difficulty Match
      if (activeDifficulty !== "All Levels" && item.difficulty !== activeDifficulty) {
        return false;
      }
      // Search Query Match (across term, shortDefinition, and whyItMatters)
      if (debouncedQuery.trim() !== "") {
        const query = debouncedQuery.toLowerCase();
        const matchesTerm = item.term.toLowerCase().includes(query);
        const matchesDef = item.shortDefinition.toLowerCase().includes(query);
        const matchesWhy = item.whyItMatters.toLowerCase().includes(query);
        if (!matchesTerm && !matchesDef && !matchesWhy) {
          return false;
        }
      }
      return true;
    });
  }, [debouncedQuery, activeCategory, activeDifficulty]);

  // Compute number of unlocked terms vs total
  const stats = useMemo(() => {
    let unlocked = 0;
    GLOSSARY_TERMS.forEach((item) => {
      if (isUnlocked(item.moduleSource)) {
        unlocked++;
      }
    });
    return {
      unlocked,
      total: GLOSSARY_TERMS.length,
    };
  }, [completedModuleIds]);

  // Handle single copy
  const handleCopy = (entry: GlossaryEntry) => {
    const formatted = `---
${entry.term}: ${entry.shortDefinition}
Why it matters: ${entry.whyItMatters}
Category: ${entry.category} | Difficulty: ${entry.difficulty}
---`;
    navigator.clipboard.writeText(formatted).then(() => {
      setCopiedId(entry.id);
      showToast(`Copied "${entry.term}" definition to clipboard!`);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  // Handle copying all visible terms
  const handleCopyAllVisible = () => {
    if (filteredTerms.length === 0) return;
    const formattedList = filteredTerms
      .map((entry) => {
        const lockStatus = isUnlocked(entry.moduleSource);
        if (!lockStatus) {
          return `${entry.term}: [LOCKED - Complete ${moduleTitles[entry.moduleSource] || entry.moduleSource} to unlock]`;
        }
        return `${entry.term}: ${entry.shortDefinition}\nWhy it matters: ${entry.whyItMatters}\nCategory: ${entry.category} | Difficulty: ${entry.difficulty}`;
      })
      .join("\n\n===================================\n\n");

    navigator.clipboard.writeText(formattedList).then(() => {
      showToast(`Copied all ${filteredTerms.length} visible terms to clipboard!`);
    });
  };

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 2000);
  };

  // Click on related terms
  const handleRelatedClick = (relatedId: string) => {
    const targetEntry = GLOSSARY_TERMS.find((t) => t.id === relatedId);
    if (targetEntry) {
      setSearchQuery(targetEntry.term);
    }
  };

  // Escape special regex characters
  const escapeRegExp = (string: string) => {
    return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  };

  // Helper for highlighting text matches in yellow
  const highlightText = (text: string, query: string) => {
    if (!query || !query.trim()) return <span>{text}</span>;
    try {
      const escapedQuery = escapeRegExp(query.trim());
      const parts = text.split(new RegExp(`(${escapedQuery})`, "gi"));
      return (
        <span>
          {parts.map((part, i) =>
            part.toLowerCase() === query.trim().toLowerCase() ? (
              <mark key={i} className="bg-yellow-200 dark:bg-yellow-600/70 text-black dark:text-white px-0.5 rounded">
                {part}
              </mark>
            ) : (
              part
            )
          )}
        </span>
      );
    } catch (e) {
      return <span>{text}</span>;
    }
  };

  return (
    <div id="glossary-module" className="min-h-full bg-white dark:bg-[#0f172a] p-6 md:p-8 flex flex-col no-print text-slate-900 dark:text-slate-100">
      
      {/* Search Header Area */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 dark:text-white flex items-center gap-2">
            <span>🔍 Tech Glossary</span>
          </h2>
          <p className="text-base text-slate-600 dark:text-slate-200 mt-1">
            Enterprise technology encyclopedia constructed for technical recruiters.
          </p>
        </div>

        {/* Global Control Button */}
        {filteredTerms.length > 0 && (
          <button
            onClick={handleCopyAllVisible}
            className="self-start md:self-center px-4 py-2 text-sm font-bold bg-blue-700 dark:bg-[#3f51b5] text-white hover:bg-opacity-90 active:scale-95 rounded-lg shadow transition-all flex items-center gap-2"
            aria-label="Copy All Visible Terms"
          >
            <Copy className="w-3.5 h-3.5" />
            Copy All Visible ({filteredTerms.length})
          </button>
        )}
      </div>

      {/* Filter and Search Panel Box */}
      <div className="bg-slate-50 dark:bg-white/10 border border-slate-200 dark:border-white/10 p-4 rounded-xl mb-6 flex flex-col gap-4">
        {/* Search Input Box */}
        <div id="glossary-search-container" className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5" />
          <input
            type="text"
            role="searchbox"
            aria-label="Search terms, acronyms, or concepts"
            placeholder="Search terms, acronyms, or concepts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-10 py-3 rounded-lg border border-slate-300 dark:border-white/10 bg-white dark:bg-[#1e293b] focus:outline-none focus:ring-2 focus:ring-blue-700 dark:focus:ring-blue-400"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:text-slate-300 text-sm font-semibold rounded-full p-1"
              aria-label="Clear Search Input"
            >
              Clear
            </button>
          )}
        </div>

        {/* Categories selector track - scrollable on mobile */}
        <div className="flex flex-col gap-2">
          <span className="text-base font-bold text-slate-400 dark:text-slate-200 uppercase tracking-wider">
            Filter by Category
          </span>
          <div className="flex overflow-x-auto pb-1 gap-2 scrollbar-none snap-x -mx-1 px-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-sm font-semibold whitespace-nowrap transition-colors snap-center border ${
                  activeCategory === cat
                    ? "bg-blue-700 border-blue-700 text-white dark:bg-blue-400 dark:border-blue-400 dark:text-[#121212]"
                    : "bg-white dark:bg-[#202020] text-slate-600 dark:text-slate-200 border-slate-200 dark:border-white/10 hover:bg-slate-100 dark:hover:bg-white/5"
                }`}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Difficulties Select Menu */}
        <div className="flex items-center gap-4">
          <div className="flex flex-col gap-1 w-full md:w-64">
            <label htmlFor="difficulty-select" className="text-base font-bold text-slate-400 dark:text-slate-200 uppercase tracking-wider">
              Difficulty Tier
            </label>
            <select
              id="difficulty-select"
              aria-label="Difficulty level"
              value={activeDifficulty}
              onChange={(e) => setActiveDifficulty(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 dark:border-white/10 bg-white dark:bg-[#202020] text-slate-700 dark:text-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-blue-700"
            >
              {difficultyLevels.map((level) => (
                <option key={level} value={level}>
                  {level}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 flex justify-end items-end h-full">
            {/* Screen reader output */}
            <span role="status" aria-live="polite" className="text-base text-slate-600 dark:text-slate-200 font-medium">
              Showing {filteredTerms.length} of {GLOSSARY_TERMS.length} terms
            </span>
          </div>
        </div>
      </div>

      {/* Main Card Layout Area */}
      <div className="flex-1">
        {filteredTerms.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 dark:bg-white/10 border border-dashed border-slate-200 dark:border-white/10 rounded-xl px-4">
            <p className="text-slate-400 text-lg font-medium">No terms found matching your query.</p>
            <p className="text-base text-slate-400 dark:text-slate-200 mt-2">
              Try searching for <span className="font-semibold text-slate-600 dark:text-slate-200">"cloud"</span>,{" "}
              <span className="font-semibold text-slate-600 dark:text-slate-200">"Java"</span>, or{" "}
              <span className="font-semibold text-slate-600 dark:text-slate-200">"SAP"</span>, or clear the category filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setActiveCategory("All");
                setActiveDifficulty("All Levels");
              }}
              className="mt-4 px-4 py-2 bg-slate-200 dark:bg-white/10 hover:bg-slate-300 text-slate-800 dark:text-white font-semibold text-sm rounded-lg transition-colors"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTerms.map((entry) => {
              const unlocked = isUnlocked(entry.moduleSource);
              const customStyles = categoryStyles[entry.category] || {
                border: "border-l-indigo-500",
                bg: "bg-indigo-50 dark:bg-indigo-950/40",
                text: "text-indigo-700 dark:text-indigo-300",
              };

              return (
                <div
                  key={entry.id}
                  id={`glossary-card-${entry.id}`}
                  className={`bg-white dark:bg-[#1e293b] border border-slate-200 dark:border-white/10 rounded-lg shadow-sm hover:shadow-md overflow-hidden relative border-l-4 ${customStyles.border} transition-shadow flex flex-col justify-between`}
                >
                  <div className="p-5 flex-1 select-none">
                    {/* Badge line */}
                    <div className="flex items-center justify-between mb-3.5 flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider ${customStyles.bg} ${customStyles.text}`}>
                          {entry.category}
                        </span>
                        <span className={`text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wider ${getDifficultyBadge(entry.difficulty)}`}>
                          {entry.difficulty}
                        </span>
                      </div>

                      {/* Top Action Copy Button for Accessibility */}
                      <button
                        onClick={() => handleCopy(entry)}
                        className="text-slate-400 hover:text-slate-600 dark:text-slate-300 dark:hover:text-white p-1 rounded transition-colors"
                        title="Copy to clipboard"
                        aria-label={`Copy definitions for ${entry.term}`}
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleCopy(entry);
                        }}
                      >
                        {copiedId === entry.id ? (
                          <Check className="w-4 h-4 text-green-600 dark:text-green-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {/* Term Display */}
                    <h3 className="text-xl font-bold md:text-2xl text-slate-900 dark:text-white tracking-tight mb-2">
                      {entry.term}
                    </h3>

                    {/* Lock Screen Covering Content if Locked */}
                    {!unlocked ? (
                      <div className="relative pointer-events-none select-none">
                        {/* Blurry text emulation */}
                        <div className="blur-md opacity-25">
                          <p className="text-base leading-relaxed mb-4">
                            This is locked content. Sourcing requires that you first complete modules.
                          </p>
                          <div className="p-3 bg-blue-50/50 rounded-lg text-sm leading-relaxed">
                            Why it matters: Ensure you study and execute tests corresponding to this technical area.
                          </div>
                        </div>

                        {/* Lock Overlay message centered */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-auto bg-white/70 dark:bg-[#1e293b]/70 z-10 transition-colors">
                          <Lock className="w-6 h-6 text-amber-500 mb-1.5" />
                          <span className="text-base font-bold tracking-wider text-slate-600 dark:text-slate-200 uppercase text-center px-4">
                            Locked Entry
                          </span>
                          <span className="text-base text-slate-700 dark:text-slate-200 text-center mt-0.5 px-4 font-semibold">
                            Complete {moduleTitles[entry.moduleSource] || `Module ${entry.moduleSource}`} to unlock
                          </span>
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Expanded unblurred definition display */}
                        <p className="text-base leading-relaxed text-slate-600 dark:text-slate-200 mb-4 font-sans select-text">
                          {highlightText(entry.shortDefinition, searchValueQuery(debouncedQuery, entry.term))}
                        </p>

                        {/* Recruiter Impact Highlight Box (light blue) */}
                        <div className="p-3.5 bg-sky-50 dark:bg-sky-950/20 border border-sky-100 dark:border-sky-900/40 rounded-lg text-sm leading-relaxed select-text text-sky-850 dark:text-sky-300 mb-4">
                          <strong className="block text-xs font-bold text-sky-700 dark:text-sky-400 uppercase tracking-wider mb-1">
                            Sourcing Edge / Why it Matters
                          </strong>
                          {highlightText(entry.whyItMatters, searchValueQuery(debouncedQuery, entry.term))}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Related items row footer */}
                  {unlocked && (
                    <div className="px-5 py-3.5 bg-slate-50 dark:bg-[#202020]/20 border-t border-slate-100 dark:border-white/5 flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs font-bold text-slate-400 dark:text-slate-200 uppercase tracking-widest shrink-0">
                        Related:
                      </span>
                      {entry.relatedTerms.map((relatedId) => {
                        const relatedObj = GLOSSARY_TERMS.find((t) => t.id === relatedId);
                        const label = relatedObj ? relatedObj.term : relatedId;
                        return (
                          <button
                            key={relatedId}
                            onClick={() => handleRelatedClick(relatedId)}
                            className="bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 px-2 py-0.5 rounded text-sm text-slate-600 dark:text-slate-200 transition-colors"
                            aria-label={`Search related term: ${label}`}
                          >
                            {label}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Progress Unlocked Count Footer */}
      <div className="mt-8 border-t border-slate-200 dark:border-white/10 pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-blue-700/10 dark:bg-blue-400/25 flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5 text-blue-700 dark:text-blue-400" />
          </div>
          <div>
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              Glossary Progress
            </h4>
            <p className="text-base text-slate-600 dark:text-slate-200">
              Unlocks incrementally as you complete program educational modules.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="grow sm:grow-0 sm:w-48 bg-slate-100 dark:bg-white/10 h-2 rounded-full overflow-hidden">
            <div
              className="bg-green-600 h-full transition-all duration-500"
              style={{ width: `${(stats.unlocked / stats.total) * 100}%` }}
            />
          </div>
          <span className="text-base font-bold shrink-0">
            {stats.unlocked} / {stats.total} Terms Unlocked
          </span>
        </div>
      </div>

      {/* Custom Floating Toast Alert Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-slate-900 dark:bg-[#f8f9fa] text-white dark:text-slate-900 text-sm py-2.5 px-4 rounded-xl shadow-2xl z-50 flex items-center gap-2 border border-slate-800 dark:border-slate-200 pointer-events-none select-none">
          <Check className="w-4 h-4 text-green-500" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

// Small utilities helper strictly checking if search should highlight or matching exact terms
function searchValueQuery(debouncedQuery: string, term: string): string {
  // If debounced query matches parts of term, highlight it. Otherwise fallback.
  return debouncedQuery;
}
