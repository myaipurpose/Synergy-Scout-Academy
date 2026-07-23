const fs = require('fs');

let file = 'src/components/SalaryBenchmarkModule.tsx';
let txt = fs.readFileSync(file, 'utf8');

// The Four Company Archetypes section:
txt = txt.replace(/<div className="p-5 bg-gray-50\/50 dark:bg-white\/\[0\.02\] border border-gray-100 dark:border-white\/5 rounded-xl space-y-3">/g, 
  '<div className="p-6 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/60 rounded-2xl space-y-4 shadow-sm hover:shadow-md transition-shadow">');

txt = txt.replace(/<h3 className="font-bold text-gray-900 dark:text-white text-sm">\{item\.type\}<\/h3>/g, 
  '<h3 className="font-bold text-slate-900 dark:text-white text-base md:text-lg">{item.type}</h3>');

txt = txt.replace(/<p className="text-xs text-gray-500 dark:text-gray-450 leading-relaxed">\{item\.desc\}<\/p>/g, 
  '<p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{item.desc}</p>');

txt = txt.replace(/<p className="text-\[11px\] font-semibold text-indigo-600 dark:text-indigo-400 italic bg-indigo-50\/30 dark:bg-indigo-950\/10 p-2\.5 rounded-lg border border-indigo-100\/50 dark:border-indigo-900\/10 leading-snug">/g, 
  '<p className="text-sm font-semibold text-indigo-700 dark:text-indigo-300 italic bg-indigo-50 dark:bg-indigo-900/30 p-4 rounded-xl border border-indigo-100 dark:border-indigo-800/50 leading-relaxed">');

txt = txt.replace(/<p className="text-\[10px\] text-gray-400 dark:text-gray-500"><strong>Includes:<\/strong> \{item\.ex\}<\/p>/g,
  '<p className="text-sm text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 p-3 rounded-lg border border-slate-100 dark:border-slate-700/50"><strong>Includes:</strong> {item.ex}</p>');

// Also fix the intro text above it:
txt = txt.replace(/<p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">/g,
  '<p className="text-slate-700 dark:text-slate-300 text-base md:text-lg leading-relaxed">');

// General Dark Mode Backgrounds/Borders in SalaryBenchmarkModule:
txt = txt.replace(/dark:bg-gray-800/g, 'dark:bg-slate-900/80');
txt = txt.replace(/dark:bg-gray-900/g, 'dark:bg-slate-950');
txt = txt.replace(/text-gray-/g, 'text-slate-');
txt = txt.replace(/border-gray-/g, 'border-slate-');
txt = txt.replace(/bg-gray-/g, 'bg-slate-');

fs.writeFileSync(file, txt);
console.log("Updated SalaryBenchmarkModule classes");
