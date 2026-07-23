const fs = require('fs');

let content = fs.readFileSync('src/components/ModuleContent.tsx', 'utf8');

const targetStr = `          <CollapsibleSection title="Four Disciplines — Completely Different Careers">`;
const processCode = `          <CollapsibleSection title="The Incident Response Flow">
            <ProcessDiagram 
              title="How Security Incidents are Handled"
              description="When a breach occurs, Security Operations Center (SOC) teams follow this strict playbook."
              steps={[
                { id: "detect", label: "DETECT", subtext: "Alarms go off" },
                { id: "triage", label: "TRIAGE", subtext: "Evaluate severity" },
                { id: "contain", label: "CONTAIN", subtext: "Stop the bleeding" },
                { id: "eradicate", label: "ERADICATE", subtext: "Remove the threat" },
                { id: "recover", label: "RECOVER", subtext: "Restore from backup" }
              ]}
            />
          </CollapsibleSection>

          <CollapsibleSection title="Four Disciplines — Completely Different Careers">`;

content = content.replace(targetStr, processCode);
fs.writeFileSync('src/components/ModuleContent.tsx', content);

console.log("Added diagram to Module 6 Incident Response!");
