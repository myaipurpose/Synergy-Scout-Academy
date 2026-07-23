const fs = require('fs');

const path = 'src/components/ModuleContent.tsx';
let txt = fs.readFileSync(path, 'utf8');

// Need to ensure CollapsibleSection is imported
if (!txt.includes('import CollapsibleSection')) {
  txt = txt.replace(
    "import CheatSheet from './CheatSheet';",
    "import CheatSheet from './CheatSheet';\nimport CollapsibleSection from './CollapsibleSection';"
  );
}

// Global regex to replace `<section>` blocks with `<h2>` inside
// We have to be careful with nested tags, but `ModuleContent.tsx` has simple <section>...</section>
// Let's iterate using a simple balanced tag extractor or regex.

const sectionRegex = /<section>\s*<h2[^>]*>(.*?)<\/h2>([\s\S]*?)<\/section>/g;

txt = txt.replace(sectionRegex, (match, title, content) => {
  // Strip outer <div className="space-y-4..."> if it exists so we don't have double padding?
  // Or just leave it. The CollapsibleSection handles padding.
  return `<CollapsibleSection title="${title.trim()}">${content}</CollapsibleSection>`;
});

// Also make some generic design improvements in the text:
txt = txt.replace(/text-lg md:text-xl text-gray-800 dark:text-gray-200 leading-relaxed italic/g, "text-lg text-blue-900 dark:text-blue-100 font-medium leading-relaxed italic");
txt = txt.replace(/bg-blue-50 dark:bg-blue-900\/10 p-8 rounded-2xl border-l-4 border-blue-500/g, "bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/10 p-8 rounded-3xl border-l-4 border-blue-600 shadow-sm relative overflow-hidden");

fs.writeFileSync(path, txt);
console.log('Refactored sections');
