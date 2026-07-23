import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Printer, Copy, Check, FileText } from 'lucide-react';
import { CheatSheetData } from '../types';

interface CheatSheetProps {
  isOpen: boolean;
  onClose: () => void;
  data: CheatSheetData | undefined;
}

export default function CheatSheet({ isOpen, onClose, data }: CheatSheetProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    if (!data) return;
    const text = `
${data.title}
${data.summary}

THE BOTTOM LINE:
${data.bottomLine.map(line => `- ${line}`).join('\n')}

QUICK RULES:
${data.quickRules.map(rule => `- ${rule}`).join('\n')}

INTAKE QUESTIONS:
${data.intakeQuestions.map(q => `- ${q}`).join('\n')}

SEARCH KEYWORDS:
${data.searchKeywords}

SALARY SIGNALS:
${data.salarySignals.map(s => `- ${s}`).join('\n')}

RED FLAGS:
${data.redFlags.map(f => `- ${f}`).join('\n')}
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  if (!data) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[100] no-print"
          />

          {/* Panel */}
          <motion.div
            id="cheat-sheet-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full md:w-[600px] bg-[#f5f5f5] shadow-2xl z-[101] overflow-y-auto flex flex-col print:relative print:w-full print:h-auto print:shadow-none print:overflow-visible"
          >
            {/* Header */}
            <header className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-10 no-print">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-indigo-600" />
                <h2 className="font-bold text-slate-900 dark:text-slate-100">Module Cheat Sheet</h2>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopy}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600 dark:text-slate-300 flex items-center gap-1 text-sm"
                  title="Copy to clipboard"
                >
                  {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <button
                  onClick={handlePrint}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600 dark:text-slate-300 flex items-center gap-1 text-sm"
                  title="Print"
                >
                  <Printer className="w-4 h-4" />
                  Print
                </button>
                <div className="w-px h-4 bg-slate-200 mx-1" />
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-slate-100 rounded-lg transition-colors text-slate-600 dark:text-slate-300"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </header>

            {/* Content */}
            <div className="p-8 print:p-0">
              <div className="print-content text-slate-900 dark:text-slate-100">
                <div className="mb-8 border-b-2 border-indigo-600 pb-4">
                  <h1 className="text-3xl font-black text-slate-900 dark:text-slate-100 mb-2 uppercase tracking-tight">{data.title}</h1>
                  <p className="text-base font-medium text-indigo-700 italic">{data.summary}</p>
                </div>

                <div className="grid grid-cols-1 gap-8 text-[14px]">
                  {/* Bottom Line */}
                  <section>
                    <h3 className="text-base font-bold text-slate-400 uppercase tracking-widest mb-3 border-l-4 border-indigo-500 pl-3">The Bottom Line</h3>
                    <ul className="space-y-2">
                      {data.bottomLine.map((line, i) => (
                        <li key={i} className="flex gap-2">
                          <span className="text-indigo-500 font-bold">•</span>
                          {line}
                        </li>
                      ))}
                    </ul>
                  </section>

                  {/* At a Glance */}
                  <section>
                    <h3 className="text-base font-bold text-slate-400 uppercase tracking-widest mb-3 border-l-4 border-indigo-500 pl-3">At a Glance</h3>
                    <div className="border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm">
                      <table className="w-full text-left text-[12px] border-collapse">
                        <thead className="bg-slate-50 border-b border-slate-200">
                          <tr>
                            <th className="px-4 py-2 font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Term</th>
                            <th className="px-4 py-2 font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Category</th>
                            <th className="px-4 py-2 font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider">Definition</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                          {data.atAGlance.map((row, i) => (
                            <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                              <td className="px-4 py-2 font-black text-indigo-700">{row.term}</td>
                              <td className="px-4 py-2 font-bold text-slate-400 uppercase text-xs">{row.category}</td>
                              <td className="px-4 py-2 text-slate-600 dark:text-slate-300 italic">"{row.description}"</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </section>

                  {/* Quick Rules */}
                  <section className="bg-indigo-50/50 p-5 rounded-xl border border-indigo-100">
                    <h3 className="text-base font-bold text-indigo-400 uppercase tracking-widest mb-3">Quick Rules</h3>
                    <ul className="space-y-2">
                      {data.quickRules.map((rule, i) => (
                        <li key={i} className="flex gap-2 text-indigo-900">
                          <span className="font-bold">→</span>
                          <span dangerouslySetInnerHTML={{ __html: rule.replace(/(\b(?:never|must|always)\b)/gi, '<strong class="underline decoration-indigo-300">$1</strong>') }} />
                        </li>
                      ))}
                    </ul>
                  </section>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Intake Questions */}
                    <section>
                      <h3 className="text-base font-bold text-slate-400 uppercase tracking-widest mb-3 border-l-4 border-indigo-500 pl-3">Intake Questions</h3>
                      <ul className="space-y-2">
                        {data.intakeQuestions.map((q, i) => (
                          <li key={i} className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm text-sm italic">"{q}"</li>
                        ))}
                      </ul>
                    </section>

                    {/* Salary Signals */}
                    <section>
                      <h3 className="text-base font-bold text-slate-400 uppercase tracking-widest mb-3 border-l-4 border-indigo-500 pl-3">Salary Signals</h3>
                      <div className="space-y-2">
                        {data.salarySignals.map((s, i) => {
                          const [label, ...desc] = s.split(':');
                          return (
                            <div key={i} className="flex flex-col border-b border-slate-100 pb-2">
                              <span className="text-xs font-bold text-indigo-600 uppercase tracking-tighter">{label}</span>
                              <span className="text-base text-slate-600 dark:text-slate-300">{desc.join(':').trim()}</span>
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  </div>

                  {/* Search Keywords */}
                  <section className="bg-slate-900 text-white p-5 rounded-xl">
                    <h3 className="text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-widest mb-2">Search Keywords (Boolean)</h3>
                    <code className="text-base font-mono break-all text-amber-400 block p-3 bg-black/30 rounded-lg border border-white/5">
                      {data.searchKeywords}
                    </code>
                  </section>

                  {/* Red Flags */}
                  <section>
                    <h3 className="text-base font-bold text-red-400 uppercase tracking-widest mb-3 border-l-4 border-red-500 pl-3">Red Flags</h3>
                    <div className="grid grid-cols-1 gap-3">
                      {data.redFlags.map((f, i) => (
                        <div key={i} className="p-3 bg-red-50 border border-red-100 rounded-lg text-sm leading-relaxed italic text-red-900">
                          <span className="font-bold mr-2 text-red-600">!</span>
                          "{f}"
                        </div>
                      ))}
                    </div>
                  </section>
                </div>

                <footer className="mt-12 pt-8 border-t border-slate-200 text-center">
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.2em]">Synergy Scout Academy © 2024 • Strictly Confidential</p>
                </footer>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
