const fs = require('fs');

let content = fs.readFileSync('src/components/ModuleContent.tsx', 'utf8');

if (!content.includes("import ProcessDiagram")) {
  content = content.replace("import CollapsibleSection", "import ProcessDiagram from './ProcessDiagram';\nimport CollapsibleSection");
}

const sdlcBlock = `<div className="mt-16 py-10 px-6 bg-slate-900 dark:bg-black rounded-3xl text-white">
              <h4 className="text-center text-slate-400 uppercase tracking-widest text-sm font-bold mb-8">Visual Mental Model (SDLC)</h4>
              <div className="flex flex-col md:flex-row items-center justify-between gap-6 max-w-3xl mx-auto">
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-2 border border-white/20">IDEA</div>
                  <span className="text-xs text-slate-600 dark:text-slate-300">PM</span>
                </div>
                <div className="hidden md:block h-px flex-1 bg-white/20"></div>
                <div className="md:hidden w-px h-8 bg-white/20"></div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-2 border border-white/20">BLUEPRINT</div>
                  <span className="text-xs text-slate-600 dark:text-slate-300">Architect</span>
                </div>
                <div className="hidden md:block h-px flex-1 bg-white/20"></div>
                <div className="md:hidden w-px h-8 bg-white/20"></div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-2 border border-white/20">BUILD</div>
                  <span className="text-xs text-slate-600 dark:text-slate-300">Engineer</span>
                </div>
                <div className="hidden md:block h-px flex-1 bg-white/20"></div>
                <div className="md:hidden w-px h-8 bg-white/20"></div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-2 border border-white/20">TEST</div>
                  <span className="text-xs text-slate-600 dark:text-slate-300">QA</span>
                </div>
                <div className="hidden md:block h-px flex-1 bg-white/20"></div>
                <div className="md:hidden w-px h-8 bg-white/20"></div>
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center mb-2 border border-green-500/30">LIVE</div>
                  <span className="text-xs text-slate-600 dark:text-slate-300">DevOps</span>
                </div>
              </div>
              <p className="text-center text-slate-600 dark:text-slate-300 mt-8 text-sm italic">This is called the SDLC — Software Development Life Cycle. Remember this flow.</p>
            </div>`;

const processDiagramSDLC = `<ProcessDiagram 
              title="Visual Mental Model (SDLC)"
              description="This is called the SDLC — Software Development Life Cycle. Remember this pipeline; it defines the ecosystem."
              steps={[
                { id: "idea", label: "IDEA", subtext: "PM" },
                { id: "plan", label: "BLUEPRINT", subtext: "Architect" },
                { id: "build", label: "BUILD", subtext: "Engineer" },
                { id: "test", label: "TEST", subtext: "QA" },
                { id: "live", label: "LIVE", subtext: "DevOps" }
              ]} 
            />`;

content = content.replace(sdlcBlock, processDiagramSDLC);

fs.writeFileSync('src/components/ModuleContent.tsx', content);

console.log('Replaced SDLC block!');
