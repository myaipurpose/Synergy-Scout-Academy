const fs = require('fs');

let content = fs.readFileSync('src/components/ModuleContent.tsx', 'utf8');

const targetStr = `          <CollapsibleSection title="How Software Teams Are Organized">`;
const processCode = `          <ProcessDiagram 
            title="The Modern Tech Stack"
            description="A quick visual model of how the different layers interact in software engineering."
            steps={[
              { id: "front", label: "FRONTEND", subtext: "UI / UX" },
              { id: "api", label: "API GATEWAY", subtext: "Router" },
              { id: "back", label: "BACKEND", subtext: "Core Logic" },
              { id: "db", label: "DATABASE", subtext: "Storage" }
            ]}
          />
          
          <CollapsibleSection title="How Software Teams Are Organized">`;

content = content.replace(targetStr, processCode);
fs.writeFileSync('src/components/ModuleContent.tsx', content);

console.log("Added diagram to Module 3!");
