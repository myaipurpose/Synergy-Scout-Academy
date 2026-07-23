const fs = require('fs');

let content = fs.readFileSync('src/components/ModuleContent.tsx', 'utf8');

const targetStr = `          <CollapsibleSection title="Your New Habit: The 4-Question Rule">
            <p className="mb-6 text-slate-700 dark:text-slate-200">The Curiosity Loop: Every time you see a technology you don't recognize, run through this loop.</p>`;
const processCode = `          <CollapsibleSection title="Your New Habit: The 4-Question Rule">
            <ProcessDiagram 
              title="The Curiosity Loop"
              description="Every time you see a technology you don't recognize, run through this systematic loop."
              steps={[
                { id: "what", label: "WHAT", subtext: "Identify tool type" },
                { id: "why", label: "WHY", subtext: "What problem is solved" },
                { id: "who", label: "WHO", subtext: "Which role uses it" },
                { id: "how", label: "HOW", subtext: "Search keywords to use" }
              ]}
            />
`;

content = content.replace(targetStr, processCode);
fs.writeFileSync('src/components/ModuleContent.tsx', content);

console.log("Added diagram to Module 0 Curiosity Loop!");
