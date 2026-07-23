const fs = require('fs');
const path = require('path');

function checkFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let lines = content.split('\n');
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    if ((line.match(/text-(indigo|blue|red|purple|amber)-(900|800|700|600)/)) && !line.includes('dark:text') && !line.includes('Certificate') && !line.includes('print-content')) {
      console.log(`${filePath}:${i + 1}: ${line.trim()}`);
    }
  }
}

function walkDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walkDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      checkFile(fullPath);
    }
  }
}

walkDir('src');
