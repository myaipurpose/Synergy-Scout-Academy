const fs = require('fs');
const path = require('path');

function replaceInFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // Make text larger and more readable in App root
  if (filePath.includes('App.tsx')) {
    content = content.replace(/className="flex min-h-screen bg-slate-50 dark:bg-slate-900 font-sans text-slate-900 dark:text-slate-100/g, 'className="flex min-h-screen bg-[#f8fafc] dark:bg-[#0f172a] font-sans text-slate-800 dark:text-slate-200');
  }

  // Increase sizing globally for "leading-relaxed" texts
  content = content.replace(/className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed"/g, 'className="text-base md:text-lg text-slate-800 dark:text-slate-200 leading-relaxed md:leading-loose"');
  content = content.replace(/className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed"/g, 'className="text-base md:text-lg text-slate-700 dark:text-slate-300 leading-relaxed md:leading-loose"');
  content = content.replace(/className="text-slate-700 dark:text-slate-300 text-base md:text-lg leading-relaxed"/g, 'className="text-slate-800 dark:text-slate-200 text-lg md:text-xl leading-relaxed md:leading-loose mb-4"');
  
  // Make subtle grays more readable
  content = content.replace(/text-slate-500/g, 'text-slate-600');
  content = content.replace(/dark:text-slate-400/g, 'dark:text-slate-300');
  
  // Custom larger text for standard descriptions in modules
  content = content.replace(/className="text-sm/g, 'className="text-base');
  
  // Larger headers 
  content = content.replace(/text-2xl font-bold/g, 'text-3xl font-bold md:text-4xl tracking-tight');
  content = content.replace(/text-xl font-bold/g, 'text-2xl font-bold');
  content = content.replace(/text-lg font-bold/g, 'text-xl font-bold md:text-2xl');

  // Improve cards in dark mode
  content = content.replace(/dark:bg-slate-900\/80/g, 'dark:bg-[#1e293b]');
  content = content.replace(/dark:bg-slate-900/g, 'dark:bg-[#0f172a]'); // Real Tailwind Slate 900
  content = content.replace(/dark:bg-slate-800/g, 'dark:bg-[#1e293b]'); // Real Tailwind Slate 800
  content = content.replace(/dark:bg-white\/5/g, 'dark:bg-white/10');

  // Adjust font weights to be slightly heavier for better readability on dark
  // Careful not to overdo this, maybe just on text-slate-X
  content = content.replace(/dark:text-slate-300/g, 'dark:text-slate-200');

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
