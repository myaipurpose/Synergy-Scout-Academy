const fs = require('fs');

const code = fs.readFileSync('src/components/ProgressDashboard.tsx', 'utf8');

const returnStart = code.indexOf('  return (\n    <div id="progress-dashboard"');
const newReturn = `  return (
    <div id="progress-dashboard" className="bg-transparent text-[#1a1f36] select-none min-h-screen pt-4 pb-12 font-sans fade-in">
      <div className="flex flex-col xl:flex-row gap-8">
        
        {/* Left Main Content */}
        <div className="flex-1 space-y-4 md:space-y-8">
           
           {/* Top Title */}
           <div className="flex justify-between items-center bg-transparent mb-2 md:mb-6">
              <h1 className="text-3xl md:text-[44px] font-bold text-[#1a1f36] dark:text-white leading-tight font-heading">
                 Lets Start Your <br className="hidden md:block"/>New Course <span className="inline-block text-[28px] md:text-[32px] translate-y-[-2px] md:translate-y-[-4px]">😍</span>
              </h1>
           </div>

           {/* Stats Widgets */}
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              
              {/* Performance Bar Chart Widget */}
              <div className="bg-white dark:bg-[#1e293b] rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-6 shadow-sm border border-[#f4f7fe] dark:border-slate-800 flex flex-col">
                 <h3 className="font-bold text-[16px] md:text-[18px] text-[#1a1f36] dark:text-white mb-0.5">Performance</h3>
                 <span className="text-[13px] text-[#A3AED0] mb-6 md:mb-8 font-medium">15 courses overview</span>
                 
                 <div className="h-40 md:h-44 flex items-end justify-between gap-3 md:gap-4 px-1 md:px-2 pb-2 mt-auto text-[#A3AED0] relative">
                    {[0, 1, 2, 3, 4].map((i) => {
                       const h = i === 2 ? 95 : i === 1 ? 55 : i === 3 ? 85 : 30;
                       return (
                         <div key={i} className="flex flex-col items-center gap-2 flex-1 relative group w-full h-full justify-end">
                           <div className="w-full relative bg-[#f4f7fe] dark:bg-slate-700/50 rounded-lg overflow-hidden flex items-end justify-center" style={{ height: '100%' }}>
                              <div className="w-full bg-[#4fd1c5] rounded-t-lg transition-all duration-1000" style={{ height: \`\${h}%\` }}></div>
                              {i === 2 && <div className="absolute top-0 right-0 w-1/2 h-full bg-[#2B5CE6] opacity-90 transition-all rounded-tr-lg" style={{ height: \`\${h}%\` }}></div>}
                           </div>
                           <div className="w-4 h-4 md:w-5 md:h-5 rounded-full border-[1.5px] md:border-2 border-slate-200 dark:border-slate-700 mt-1 md:mt-2 bg-white dark:bg-slate-800 shadow-sm"></div>
                         </div>
                       );
                    })}
                 </div>
              </div>

              {/* Time spend on learning */}
              <div className="bg-white dark:bg-[#1e293b] rounded-[1.5rem] md:rounded-[2rem] p-5 md:p-6 shadow-sm border border-[#f4f7fe] dark:border-slate-800 flex flex-col">
                 <div className="flex justify-between items-start mb-1">
                     <h3 className="font-bold text-[16px] md:text-[18px] text-[#1a1f36] dark:text-white mb-1">Time spend on learning</h3>
                     <span className="text-xs md:text-sm text-[#A3AED0] font-medium bg-[#f4f7fe] dark:bg-slate-700 px-2 md:px-3 py-1 rounded-lg flex items-center gap-1">December <ChevronDown className="w-3 h-3 md:w-4 md:h-4"/></span>
                 </div>
                 
                 <div className="flex-1 flex flex-col justify-end relative mt-6 md:mt-8 h-32 md:h-40">
                    <div className="absolute right-0 top-0 text-[11px] md:text-[12px] text-[#A3AED0] space-y-3 text-right font-medium z-10 bg-white/60 dark:bg-transparent px-2 py-1 rounded-lg backdrop-blur-sm">
                       <p className="flex items-center justify-end gap-1.5 md:gap-2"><span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#2B5CE6]"></span> 23 hours learning</p>
                       <p className="flex items-center justify-end gap-1.5 md:gap-2"><span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-pink-400"></span> 12 hours listening</p>
                       <p className="flex items-center justify-end gap-1.5 md:gap-2"><span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-[#4fd1c5]"></span> 42 hours reading</p>
                    </div>
                    {/* Simplified visual step chart */}
                    <div className="absolute bottom-4 md:bottom-6 left-0 w-[55%] h-20 md:h-24 border-t-2 md:border-t-[3px] border-l-2 md:border-l-[3px] border-pink-400 dark:border-pink-500 rounded-tl-[1rem] md:rounded-tl-[1.5rem]"></div>
                    <div className="absolute bottom-12 md:bottom-16 left-[20%] md:left-1/4 w-[40%] h-14 md:h-16 border-t-2 md:border-t-[3px] border-[#4fd1c5] rounded-tl-lg md:rounded-tl-xl opacity-80"></div>
                 </div>
              </div>
           </div>

           {/* Your Courses (Roadmap) */}
           <div className="mt-6 md:mt-8">
              <div className="flex justify-between items-center mb-4 md:mb-6">
                 <h3 className="font-bold text-lg md:text-xl text-[#1a1f36] dark:text-white flex items-baseline gap-2 md:gap-3">
                    Your Courses <span className="text-xs md:text-sm text-[#A3AED0] font-medium">15 Results</span>
                 </h3>
                 <button className="text-[13px] md:text-[15px] font-medium text-[#A3AED0] hover:text-[#2B5CE6] transition-colors">View all</button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                 {/* Map first 5 modules here, or just completed ones */}
                 {MODULE_METADATA.slice(0, 4).map((meta, i) => {
                    const state = dashboardData?.modules[meta.id] || { status: "locked", score: null, attempts: 0 };
                    
                    return (
                      <div 
                        key={meta.id} 
                        onClick={() => { if(state.status !== "locked") onSelectModule(meta.numId) }}
                        className={\`bg-white dark:bg-[#1e293b] rounded-xl md:rounded-[1.5rem] p-4 md:p-5 flex items-center justify-between shadow-sm border border-[#f4f7fe] dark:border-slate-800 transition-all \${state.status !== "locked" ? "cursor-pointer hover:shadow-md hover:border-[#e0e5f2] dark:hover:border-slate-700" : "opacity-60"}\`}
                      >
                         <div className="pr-4">
                            <h4 className="font-bold text-[14px] md:text-[16px] text-[#1a1f36] dark:text-white mb-1.5 leading-tight">{meta.title}</h4>
                            <p className="text-[12px] md:text-[13px] font-medium text-[#A3AED0]">Day {meta.numId + 1} / 15 Lessons</p>
                         </div>
                         <div className="text-[#A3AED0] shrink-0 w-7 h-7 md:w-8 md:h-8 flex items-center justify-center">
                            {state.status === "completed" ? <CheckCircle className="w-6 h-6 md:w-7 md:h-7 text-[#4fd1c5]"/> : <span className="text-[18px] md:text-[20px] font-bold">&rarr;</span>}
                         </div>
                      </div>
                    )
                 })}
                 
                 {/* Advertisement Banner Card */}
                 <div className="md:col-span-2 mt-2 md:mt-4 bg-[#2B5CE6] rounded-xl md:rounded-[2rem] p-6 md:p-8 flex items-center justify-between overflow-hidden relative shadow-lg min-h-[140px] md:h-48">
                    <div className="relative z-10 max-w-[200px] md:max-w-sm">
                       <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#cfd6f5] mb-1.5 md:mb-2 block">New space</span>
                       <h3 className="text-white text-xl md:text-3xl font-bold mb-4 md:mb-6 leading-tight">Get news on<br/>your phone</h3>
                       <button className="bg-white text-[#2B5CE6] px-5 py-2 md:px-8 md:py-3 rounded-lg md:rounded-2xl text-[13px] md:text-[15px] font-bold shadow-sm hover:scale-105 transition-transform active:scale-95">Subscribe</button>
                    </div>
                    <div className="absolute right-0 bottom-0 top-0 w-1/2 flex items-end justify-end p-2 md:p-4 pointer-events-none opacity-90 select-none overflow-hidden">
                       <span className="text-[100px] md:text-[140px] leading-[0.8] mix-blend-overlay">👍🏼</span>
                    </div>
                 </div>
              </div>
           </div>

        </div>

        {/* Right Sidebar Widget */}
        <div className="xl:w-[320px] shrink-0 space-y-4 md:space-y-6">
           
           {/* Profile Block */}
           <div className="bg-white dark:bg-[#1e293b] rounded-[1.5rem] md:rounded-[2.5rem] p-6 md:p-8 flex flex-col items-center shadow-sm border border-[#f4f7fe] dark:border-slate-800 text-center relative overflow-hidden">
             
             <div className="absolute top-5 right-5 w-2 h-2 md:w-2.5 md:h-2.5 rounded-full bg-red-500"></div>
             <div className="absolute top-4 left-4 text-[#A3AED0] border border-slate-100 dark:border-slate-700 rounded-full p-1"><Award className="w-4 h-4 md:w-5 md:h-5"/></div>

             <div className="w-20 h-20 md:w-24 md:h-24 rounded-full border-[3px] md:border-4 border-[#e9ebff] dark:border-[#1e293b] flex items-center justify-center bg-[#fdf2f8] mb-4 md:mb-6 overflow-hidden shadow-inner mt-2 md:mt-4">
                <img src={\`https://api.dicebear.com/7.x/notionists/svg?seed=\${dashboardData?.recruiterName || 'Lucy'}&backgroundColor=fdf2f8\`} alt="Avatar" className="w-full h-full object-cover scale-110" />
             </div>
             <h2 className="text-[#1a1f36] dark:text-white text-[18px] md:text-[22px] font-bold mb-0.5 md:mb-1 tracking-tight">{dashboardData?.recruiterName || 'Lucy Turner'}</h2>
             <p className="text-[#A3AED0] text-[12px] md:text-[14px] font-medium mb-6 md:mb-8">Student Grade 5</p>

             <div className="flex justify-center gap-3 md:gap-5 w-full">
                <div className="flex flex-col items-center gap-1.5 md:gap-2">
                   <div className="w-[44px] h-[44px] md:w-[52px] md:h-[52px] rounded-full flex items-center justify-center text-xs md:text-sm font-bold text-[#1a1f36] dark:text-white relative">
                      <svg className="w-full h-full absolute top-0 left-0 -rotate-90">
                         <circle cx="50%" cy="50%" r="45%" className="stroke-[#f4f7fe] dark:stroke-slate-700 fill-none" strokeWidth="3" />
                         <circle cx="50%" cy="50%" r="45%" className="stroke-[#2B5CE6] fill-none" strokeWidth="3" strokeDasharray="100" strokeDashoffset="20" strokeLinecap="round" />
                      </svg>
                      80%
                   </div>
                   <span className="text-[9px] md:text-[10px] text-[#A3AED0] font-bold tracking-wide">Recruit</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 md:gap-2">
                   <div className="w-[44px] h-[44px] md:w-[52px] md:h-[52px] rounded-full flex items-center justify-center text-xs md:text-sm font-bold text-[#1a1f36] dark:text-white relative">
                      <svg className="w-full h-full absolute top-0 left-0 -rotate-90">
                         <circle cx="50%" cy="50%" r="45%" className="stroke-[#f4f7fe] dark:stroke-slate-700 fill-none" strokeWidth="3" />
                         <circle cx="50%" cy="50%" r="45%" className="stroke-[#4fd1c5] fill-none" strokeWidth="3" strokeDasharray="100" strokeDashoffset="75" strokeLinecap="round" />
                      </svg>
                      25%
                   </div>
                   <span className="text-[9px] md:text-[10px] text-[#A3AED0] font-bold tracking-wide">Tech</span>
                </div>
                <div className="flex flex-col items-center gap-1.5 md:gap-2">
                   <div className="w-[44px] h-[44px] md:w-[52px] md:h-[52px] rounded-full flex items-center justify-center text-xs md:text-sm font-bold text-[#1a1f36] dark:text-white relative">
                      <svg className="w-full h-full absolute top-0 left-0 -rotate-90">
                         <circle cx="50%" cy="50%" r="45%" className="stroke-[#f4f7fe] dark:stroke-slate-700 fill-none" strokeWidth="3" />
                         <circle cx="50%" cy="50%" r="45%" className="stroke-pink-400 fill-none" strokeWidth="3" strokeDasharray="100" strokeDashoffset="93" strokeLinecap="round" />
                      </svg>
                      7%
                   </div>
                   <span className="text-[9px] md:text-[10px] text-[#A3AED0] font-bold tracking-wide">Source</span>
                </div>
             </div>
           </div>

           {/* Daily Activity Timeline */}
           <div className="bg-white dark:bg-[#1e293b] rounded-[1.5rem] md:rounded-[2rem] p-6 md:p-8 shadow-sm border border-[#f4f7fe] dark:border-slate-800">
             <div className="flex justify-between items-center mb-1 md:mb-2">
                <h3 className="font-bold text-[16px] md:text-[18px] text-[#1a1f36] dark:text-white">Daily activity</h3>
                <span className="p-1.5 md:p-2 border border-slate-100 dark:border-slate-700 text-[#A3AED0] rounded-xl cursor-not-allowed"><Calendar className="w-3.5 h-3.5 md:w-4 md:h-4"/></span>
             </div>
             <p className="text-[#A3AED0] text-[12px] md:text-[13px] font-medium mb-6 md:mb-8">Today, {new Date().toLocaleDateString('en-US', { day: 'numeric', month: 'long' })}</p>

             <div className="space-y-3 md:space-y-4">
                {MODULE_METADATA.slice(0, 3).map((meta, i) => {
                   const state = dashboardData?.modules[meta.id];
                   const isActive = state?.status === 'completed';
                   return (
                     <div key={meta.id} className="relative">
                       <div className={\`px-4 md:px-5 py-3 md:py-4 rounded-xl md:rounded-[1.5rem] text-left \${isActive ? 'bg-[#fffae6] dark:bg-yellow-900/20' : 'bg-[#f4f7fe] dark:bg-slate-800'}\`}>
                         <h4 className={\`text-[13px] md:text-[14px] font-bold mb-0.5 md:mb-1 truncate \${isActive ? 'text-[#e6b800]' : 'text-[#1a1f36] dark:text-white'}\`}>{meta.title}</h4>
                         <span className={\`text-[10px] md:text-[11px] font-bold uppercase \${isActive ? 'text-[#e6b800]' : 'text-[#A3AED0]'}\`}>{meta.estimatedTime}</span>
                       </div>
                     </div>
                   )
                })}
             </div>
           </div>
           
        </div>

      </div>
    </div>
  );
}
`;

fs.writeFileSync('src/components/ProgressDashboard.tsx', code.substring(0, returnStart) + newReturn);
