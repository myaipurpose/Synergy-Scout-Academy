const fs = require('fs');
const path = require('path');

function fixClasses(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // text-slate-600 without dark
  content = content.replace(/text-slate-600/g, (match, offset, string) => {
    // Look ahead to see if the element has dark mode text color.
    // Simplifying: if the same line has 'dark:text' we skip it for safety,
    // though this isn't perfect, it works block-wise often.
    // Or just look for `dark:text` within the next 80 chars of quotes
    const quoteEnd = string.indexOf('"', offset);
    if (quoteEnd !== -1) {
      const classSlice = string.slice(offset, quoteEnd);
      if (classSlice.includes('dark:text') || string.slice(Math.max(0, offset - 40), offset).includes('dark:text')) {
        return match; // already has a dark variant
      }
    }
    return 'text-slate-600 dark:text-slate-300';
  });

  content = content.replace(/text-slate-700/g, (match, offset, string) => {
    const quoteEnd = string.indexOf('"', offset);
    if (quoteEnd !== -1) {
      const classSlice = string.slice(offset, quoteEnd);
      if (classSlice.includes('dark:text') || string.slice(Math.max(0, offset - 40), offset).includes('dark:text')) {
        return match; 
      }
    }
    return 'text-slate-700 dark:text-slate-300';
  });
  
  content = content.replace(/text-slate-800/g, (match, offset, string) => {
    const quoteEnd = string.indexOf('"', offset);
    if (quoteEnd !== -1) {
      const classSlice = string.slice(offset, quoteEnd);
      if (classSlice.includes('dark:text') || string.slice(Math.max(0, offset - 40), offset).includes('dark:text')) {
        return match; 
      }
    }
    return 'text-slate-800 dark:text-slate-200';
  });
  
  content = content.replace(/text-slate-900/g, (match, offset, string) => {
    // Specifically avoid replacing inside `print-content` or `Certificate` 
    // where we want static black text.
    if (filePath.includes('Certificate.tsx')) return match; 
    
    const quoteEnd = string.indexOf('"', offset);
    if (quoteEnd !== -1) {
      const classSlice = string.slice(offset, quoteEnd);
      if (classSlice.includes('dark:text') || string.slice(Math.max(0, offset - 40), offset).includes('dark:text')) {
        return match; 
      }
    }
    return 'text-slate-900 dark:text-slate-100';
  });

  // some specific bad colors
  content = content.replace(/bg-slate-50 dark:bg-white\/10 text-slate-600 dark:text-slate-300 uppercase text-\[9px\] font-black tracking-wider/g, 
    'bg-slate-50 dark:bg-white/10 text-slate-600 dark:text-slate-300 uppercase text-[9px] font-black tracking-wider');

  content = content.replace(/text-slate-505/g, '');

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
      fixClasses(fullPath);
    }
  }
}

walkDir('src');
console.log("Contrast replacements complete.");
