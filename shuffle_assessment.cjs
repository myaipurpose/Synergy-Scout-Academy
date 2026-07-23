const fs = require('fs');

let content = fs.readFileSync('src/data/assessment.ts', 'utf8');

// We have the file loaded. We can just modify the array in memory, output the new string, 
// but it's simpler to just do this by replacing the file entirely or using a tiny TS script 
// that exports it, shuffles it and writes it back formatted.
// Actually I can just write a script that does it string-wise, but there's a risk of breaking it.
// Instead of messing with string parsing, I'll just rewrite the file content with standard TS.
