import fs from 'fs';
import path from 'path';

const replacements = {
  'bg-[#181818]': 'bg-gray-800',
  'bg-[#1a1a1a]': 'bg-gray-800',
  'bg-[#1e1e1e]': 'bg-gray-800',
  'bg-[#1c1c1c]': 'bg-gray-800',
  'bg-[#252525]': 'bg-gray-700',
  'text-[#252525]': 'text-gray-700',
  'bg-[#fdfdfd]': 'bg-gray-50',
  'text-[#4caf50]': 'text-green-500',
  'bg-[#4caf50]': 'bg-green-500',
  'bg-[#ff9800]': 'bg-orange-500',
  'text-[#ff9800]': 'text-orange-500',
  'bg-[#f44336]': 'bg-red-500',
  'border-[#1a237e]': 'border-blue-700',
  'border-[#bb86fc]': 'border-blue-400',
  'ring-[#1a237e]': 'ring-blue-700',
  'ring-[#bb86fc]': 'ring-blue-400'
};

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let modified = false;
      for (const [key, val] of Object.entries(replacements)) {
        if (content.includes(key)) {
            content = content.split(key).join(val);
            modified = true;
        }
      }
      if (modified) {
        fs.writeFileSync(fullPath, content);
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

processDir('./src');
console.log('Done additional replace!');
