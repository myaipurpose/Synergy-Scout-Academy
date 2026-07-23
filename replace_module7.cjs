const fs = require('fs');

let content = fs.readFileSync('src/components/ModuleContent.tsx', 'utf8');

const targetStr = `          <CollapsibleSection title="Manual vs. Automation — Two Different Careers">`;
const processCode = `          <CollapsibleSection title="The Testing Lifecycle">
            <ProcessDiagram 
              title="How Software is Tested"
              description="Tests happen in stages, from fast local code checks to simulating full user flows."
              steps={[
                { id: "unit", label: "UNIT", subtext: "Dev tests logic locally" },
                { id: "integration", label: "INTEGRATION", subtext: "Check if parts connect" },
                { id: "e2e", label: "END-TO-END", subtext: "Automate user journey" },
                { id: "manual", label: "EXPLORATORY", subtext: "Human tries to break it" }
              ]}
            />
          </CollapsibleSection>

          <CollapsibleSection title="Manual vs. Automation — Two Different Careers">`;

content = content.replace(targetStr, processCode);
fs.writeFileSync('src/components/ModuleContent.tsx', content);

console.log("Added diagram to Module 7 Testing Cycle!");
