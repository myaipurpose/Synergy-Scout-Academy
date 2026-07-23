const fs = require('fs');

let content = fs.readFileSync('src/components/ModuleContent.tsx', 'utf8');

const targetStr = `          <CollapsibleSection title="DevOps vs SRE vs Platform Engineer">`;
const processCode = `          <CollapsibleSection title="The CI/CD Pipeline (How Code Ships)">
            <ProcessDiagram 
              title="Continuous Integration & Deployment"
              description="The automated assembly line that takes code from a developer's laptop and puts it safely onto live servers."
              steps={[
                { id: "code", label: "CODE", subtext: "Write & Commit" },
                { id: "build", label: "BUILD", subtext: "Compile & Package" },
                { id: "test", label: "TEST", subtext: "Automated QA" },
                { id: "deploy", label: "DEPLOY", subtext: "To Production" },
                { id: "monitor", label: "MONITOR", subtext: "Watch for errors" }
              ]}
            />
          </CollapsibleSection>

          <CollapsibleSection title="DevOps vs SRE vs Platform Engineer">`;

content = content.replace(targetStr, processCode);
fs.writeFileSync('src/components/ModuleContent.tsx', content);

console.log("Added diagram to Module 4 CI/CD!");
