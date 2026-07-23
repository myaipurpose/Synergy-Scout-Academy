const fs = require('fs');
const path = require('path');

function fixColors(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let original = content;

  // text-blue-600, 700, 800, 900
  content = content.replace(/text-blue-(600|700|800|900)/g, (match, colorNum, offset, string) => {
    if (filePath.includes('Certificate')) return match; 
    const quoteEnd = string.indexOf('"', offset);
    if (quoteEnd !== -1) {
      const classSlice = string.slice(offset, quoteEnd);
      if (classSlice.includes('dark:text') || string.slice(Math.max(0, offset - 40), offset).includes('dark:text')) {
        return match; 
      }
    }
    const val = parseInt(colorNum);
    return `${match} dark:text-blue-${val > 600 ? 300 : 400}`;
  });

  // text-indigo-
  content = content.replace(/text-indigo-(600|700|800|900)/g, (match, colorNum, offset, string) => {
    if (filePath.includes('Certificate')) return match; 
    if (filePath.includes('CheatSheet.tsx')) return match; // CheatSheet uses 100% white bg or print
    const quoteEnd = string.indexOf('"', offset);
    if (quoteEnd !== -1) {
      const classSlice = string.slice(offset, quoteEnd);
      if (classSlice.includes('dark:text') || string.slice(Math.max(0, offset - 40), offset).includes('dark:text')) {
        return match; 
      }
    }
    const val = parseInt(colorNum);
    return `${match} dark:text-indigo-${val > 600 ? 300 : 400}`;
  });

  // text-red-
  content = content.replace(/text-red-(600|700|800|900)/g, (match, colorNum, offset, string) => {
    if (filePath.includes('Certificate') || filePath.includes('CheatSheet.tsx')) return match; 
    const quoteEnd = string.indexOf('"', offset);
    if (quoteEnd !== -1) {
      const classSlice = string.slice(offset, quoteEnd);
      if (classSlice.includes('dark:text') || string.slice(Math.max(0, offset - 40), offset).includes('dark:text')) {
        return match; 
      }
    }
    const val = parseInt(colorNum);
    return `${match} dark:text-red-${val > 600 ? 300 : 400}`;
  });

  // text-amber- /* includes amber-700 */
  content = content.replace(/text-amber-(600|700|800|900)/g, (match, colorNum, offset, string) => {
    if (filePath.includes('Certificate') || filePath.includes('CheatSheet.tsx')) return match; 
    const quoteEnd = string.indexOf('"', offset);
    if (quoteEnd !== -1) {
      const classSlice = string.slice(offset, quoteEnd);
      if (classSlice.includes('dark:text') || string.slice(Math.max(0, offset - 40), offset).includes('dark:text')) {
        return match; 
      }
    }
    const val = parseInt(colorNum);
    return `${match} dark:text-amber-${val > 600 ? 300 : 400}`;
  });

  // text-purple-
  content = content.replace(/text-purple-(600|700|800|900)/g, (match, colorNum, offset, string) => {
    if (filePath.includes('Certificate') || filePath.includes('CheatSheet.tsx')) return match; 
    const quoteEnd = string.indexOf('"', offset);
    if (quoteEnd !== -1) {
      const classSlice = string.slice(offset, quoteEnd);
      if (classSlice.includes('dark:text') || string.slice(Math.max(0, offset - 40), offset).includes('dark:text')) {
        return match; 
      }
    }
    const val = parseInt(colorNum);
    return `${match} dark:text-purple-${val > 600 ? 300 : 400}`;
  });
  
  // text-green-
  content = content.replace(/text-green-(600|700|800|900)/g, (match, colorNum, offset, string) => {
    if (filePath.includes('Certificate') || filePath.includes('CheatSheet.tsx')) return match; 
    const quoteEnd = string.indexOf('"', offset);
    if (quoteEnd !== -1) {
      const classSlice = string.slice(offset, quoteEnd);
      if (classSlice.includes('dark:text') || string.slice(Math.max(0, offset - 40), offset).includes('dark:text')) {
        return match; 
      }
    }
    const val = parseInt(colorNum);
    return `${match} dark:text-green-${val > 600 ? 300 : 400}`;
  });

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
      fixColors(fullPath);
    }
  }
}

walkDir('src');
console.log("Color contrast replacements complete.");
