const fs = require('fs');

let content = fs.readFileSync('src/components/ModuleContent.tsx', 'utf8');

const targetStr = `          <CollapsibleSection title="Three Roles That Sound Alike — But Aren't">`;
const processCode = `          <CollapsibleSection title="The Data Pipeline">
            <ProcessDiagram 
              title="How Data Becomes Value"
              description="The plumbing system that data engineers build to feed analysts and scientists."
              steps={[
                { id: "source", label: "SOURCE", subtext: "App / DB Logs" },
                { id: "extract", label: "EXTRACT", subtext: "Pull the data" },
                { id: "transform", label: "TRANSFORM", subtext: "Clean & Format" },
                { id: "load", label: "LOAD", subtext: "Data Warehouse" },
                { id: "analytics", label: "INSIGHT", subtext: "AI / Dashboards" }
              ]}
            />
          </CollapsibleSection>

          <CollapsibleSection title="Three Roles That Sound Alike — But Aren't">`;

content = content.replace(targetStr, processCode);
fs.writeFileSync('src/components/ModuleContent.tsx', content);

console.log("Added diagram to Module 5 Data Pipeline!");
