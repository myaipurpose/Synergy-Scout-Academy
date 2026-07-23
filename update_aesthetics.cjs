const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // Dark Mode Backgrounds
  content = content.replace(/dark:bg-gray-900/g, 'dark:bg-slate-900');
  content = content.replace(/dark:bg-gray-800/g, 'dark:bg-slate-800');
  
  // Grey text to Slate for better aesthetics
  // text-gray-X -> text-slate-X
  content = content.replace(/text-gray-/g, 'text-slate-');
  content = content.replace(/border-gray-/g, 'border-slate-');
  content = content.replace(/bg-gray-/g, 'bg-slate-');

  // Fix up specific hard-to-read combinations in dark mode
  content = content.replace(/dark:text-slate-500/g, 'dark:text-slate-400');
  content = content.replace(/dark:text-slate-450/g, 'dark:text-slate-300'); // if it existed
  content = content.replace(/dark:text-slate-600/g, 'dark:text-slate-300');

  // Increase base text size where it makes sense
  content = content.replace(/text-xs/g, 'text-sm');
  content = content.replace(/text-\[11px\]/g, 'text-sm');
  content = content.replace(/text-\[10px\]/g, 'text-xs');

  // Specific enhancements for SalaryBenchmarkModule typography
  if (filePath.includes('SalaryBenchmarkModule.tsx')) {
    // Increase text-indigo-700 -> text-indigo-200 in dark mode for better visibility on dark bg
    content = content.replace(/dark:text-indigo-400/g, 'dark:text-indigo-300');
    content = content.replace(/dark:text-blue-900\/30/g, 'dark:bg-blue-900/50');
    content = content.replace(/dark:bg-transparent hover:bg-slate-50 dark:hover:bg-white\/5/g, 'dark:bg-transparent hover:bg-slate-50 dark:hover:bg-slate-800/50');
  }

  // Enhance ModuleContent headers and spacing
  if (filePath.includes('ModuleContent.tsx')) {
    // Make the quotes block much more beautiful
    content = content.replace(/text-lg text-blue-900 dark:text-blue-100 font-medium leading-relaxed italic/g, 'text-xl md:text-2xl text-blue-900 dark:text-blue-50 font-semibold md:leading-relaxed italic tracking-tight');
    content = content.replace(/dark:text-slate-300 leading-relaxed text-\[15px\]/g, 'dark:text-slate-200 leading-relaxed text-base md:text-lg');
  }

  if (original !== content) {
    fs.writeFileSync(filePath, content);
    console.log(`Updated ${filePath}`);
  }
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      replaceInFile(fullPath);
    }
  }
}

walkDir('src');
console.log("Global aesthetic replacements complete.");
