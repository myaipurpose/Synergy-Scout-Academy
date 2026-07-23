const fs = require('fs');
const glob = require('path');

function checkFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let lines = content.split('\n');
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    if ((line.match(/text-slate-(600|700|800|900|950)/)) && !line.includes('dark:text-slate') && !line.includes('dark:text-blue') && !line.includes('dark:text-white') && !line.includes('dark:text-indigo') && !line.includes('Certificate')) {
      console.log(`${filePath}:${i + 1}: ${line.trim()}`);
    }
  }
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = glob.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      checkFile(fullPath);
    }
  }
}

walkDir('src');
