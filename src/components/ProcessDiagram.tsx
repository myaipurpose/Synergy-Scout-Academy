import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ArrowDown, ChevronRight, LayoutGrid, Network } from 'lucide-react';

export interface ProcessStep {
  id: string | number;
  label: string;
  subtext?: string;
  icon?: React.ReactNode;
  isActive?: boolean;
  color?: 'blue' | 'green' | 'purple' | 'amber' | 'rose' | 'sky' | 'emerald' | 'slate' | 'indigo';
  details?: string[]; // For comparative or detailed views
}

interface ProcessDiagramProps {
  title?: string;
  description?: string;
  steps: ProcessStep[];
  variant?: 'linear' | 'comparative' | 'cards';
  className?: string;
}

const colorMap = {
  blue: { bg: "bg-blue-50 dark:bg-blue-900/40", border: "border-blue-200 dark:border-blue-500/50", text: "text-blue-600 dark:text-blue-400", lightText: "text-blue-900 dark:text-blue-100", glow: "shadow-blue-500/20 dark:shadow-blue-900/30", icon: "text-blue-600 dark:text-blue-300", line: "bg-blue-200 dark:bg-blue-800" },
  indigo: { bg: "bg-indigo-50 dark:bg-indigo-900/40", border: "border-indigo-200 dark:border-indigo-500/50", text: "text-indigo-600 dark:text-indigo-400", lightText: "text-indigo-900 dark:text-indigo-100", glow: "shadow-indigo-500/20 dark:shadow-indigo-900/30", icon: "text-indigo-600 dark:text-indigo-300", line: "bg-indigo-200 dark:bg-indigo-800" },
  green: { bg: "bg-emerald-50 dark:bg-emerald-900/40", border: "border-emerald-200 dark:border-emerald-500/50", text: "text-emerald-600 dark:text-emerald-400", lightText: "text-emerald-900 dark:text-emerald-100", glow: "shadow-emerald-500/20 dark:shadow-emerald-900/30", icon: "text-emerald-600 dark:text-emerald-300", line: "bg-emerald-200 dark:bg-emerald-800" },
  purple: { bg: "bg-purple-50 dark:bg-purple-900/40", border: "border-purple-200 dark:border-purple-500/50", text: "text-purple-600 dark:text-purple-400", lightText: "text-purple-900 dark:text-purple-100", glow: "shadow-purple-500/20 dark:shadow-purple-900/30", icon: "text-purple-600 dark:text-purple-300", line: "bg-purple-200 dark:bg-purple-800" },
  amber: { bg: "bg-amber-50 dark:bg-amber-900/40", border: "border-amber-200 dark:border-amber-500/50", text: "text-amber-600 dark:text-amber-400", lightText: "text-amber-900 dark:text-amber-100", glow: "shadow-amber-500/20 dark:shadow-amber-900/30", icon: "text-amber-600 dark:text-amber-300", line: "bg-amber-200 dark:bg-amber-800" },
  rose: { bg: "bg-rose-50 dark:bg-rose-900/40", border: "border-rose-200 dark:border-rose-500/50", text: "text-rose-600 dark:text-rose-400", lightText: "text-rose-900 dark:text-rose-100", glow: "shadow-rose-500/20 dark:shadow-rose-900/30", icon: "text-rose-600 dark:text-rose-300", line: "bg-rose-200 dark:bg-rose-800" },
  sky: { bg: "bg-sky-50 dark:bg-sky-900/40", border: "border-sky-200 dark:border-sky-500/50", text: "text-sky-600 dark:text-sky-400", lightText: "text-sky-900 dark:text-sky-100", glow: "shadow-sky-500/20 dark:shadow-sky-900/30", icon: "text-sky-600 dark:text-sky-300", line: "bg-sky-200 dark:bg-sky-800" },
  emerald: { bg: "bg-emerald-50 dark:bg-emerald-900/40", border: "border-emerald-200 dark:border-emerald-500/50", text: "text-emerald-600 dark:text-emerald-400", lightText: "text-emerald-900 dark:text-emerald-100", glow: "shadow-emerald-500/20 dark:shadow-emerald-900/30", icon: "text-emerald-600 dark:text-emerald-300", line: "bg-emerald-200 dark:bg-emerald-800" },
  slate: { bg: "bg-slate-50 dark:bg-slate-800/60", border: "border-slate-200 dark:border-slate-600/50", text: "text-slate-600 dark:text-slate-300", lightText: "text-slate-900 dark:text-slate-100", glow: "shadow-slate-500/10 dark:shadow-slate-900/30", icon: "text-slate-600 dark:text-slate-400", line: "bg-slate-200 dark:bg-slate-700" },
};

const defaultColors: Array<keyof typeof colorMap> = ['sky', 'emerald', 'indigo', 'purple', 'rose', 'amber', 'blue'];

export default function ProcessDiagram({ 
  title, 
  description, 
  steps, 
  variant = 'linear',
  className = "" 
}: ProcessDiagramProps) {

  // Auto-assign colors if not provided
  const processedSteps = steps.map((step, idx) => ({
    ...step,
    color: step.color || defaultColors[idx % defaultColors.length]
  }));

  const renderLinear = () => (
    <div className="relative z-10 w-full mt-6 xl:mt-8">
      {/* Container: Stacks on mobile, distributes evenly on desktop without scrolling */}
      <div className="flex flex-col lg:flex-row items-center lg:items-stretch justify-center w-full gap-y-4 lg:gap-y-0 px-2 lg:px-4 mx-auto">
        {processedSteps.map((step, index) => {
          const isLast = index === processedSteps.length - 1;
          const theme = colorMap[step.color!];
          
          return (
            <React.Fragment key={step.id}>
              {/* Node - Takes up equal available space on desktop to avoid overflowing */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 15 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex flex-col items-center group relative z-10 w-full sm:w-[280px] lg:flex-1 lg:w-0 max-w-[240px]"
              >
                <div 
                  className={`w-full h-full px-2 py-4 xl:px-4 xl:py-6 rounded-2xl flex flex-col items-center justify-start text-center border-2 shadow-[0px_4px_16px_rgba(0,0,0,0.04)] transition-all transform hover:-translate-y-1 hover:shadow-lg duration-300 ${step.isActive !== false ? theme.bg + " " + theme.border : 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 shadow-none'}`}
                >
                  <div className={`w-10 h-10 xl:w-12 xl:h-12 rounded-full mb-3 flex items-center justify-center bg-white dark:bg-[#0f172a] shadow-sm border-2 shrink-0 ${step.isActive !== false ? theme.border : 'border-slate-200 dark:border-slate-700'}`}>
                    {step.icon ? (
                      <div className={`flex items-center justify-center w-5 h-5 xl:w-6 xl:h-6 ${step.isActive !== false ? theme.icon : 'text-slate-500'}`}>{step.icon}</div>
                    ) : (
                      <span className={`text-sm xl:text-base font-black ${step.isActive !== false ? theme.text : 'text-slate-400 dark:text-slate-500'}`}>
                        {index + 1}
                      </span>
                    )}
                  </div>
                  
                  <span className={`text-[11px] xl:text-[13px] font-bold uppercase tracking-wider leading-tight mb-1.5 break-words ${step.isActive !== false ? theme.lightText : 'text-slate-500 dark:text-slate-400'}`}>
                    {step.label}
                  </span>
                  
                  {step.subtext && (
                    <span className={`text-[10px] xl:text-[11px] font-semibold leading-relaxed opacity-90 break-words ${step.isActive !== false ? theme.text : 'text-slate-400 dark:text-slate-500'}`}>
                      {step.subtext}
                    </span>
                  )}
                </div>
              </motion.div>

              {/* Connector */}
              {!isLast && (
                <div className="flex items-center justify-center shrink-0 lg:px-1 xl:px-3">
                   {/* Mobile / Tablet Connector */}
                   <div className="flex lg:hidden flex-col items-center py-2 relative z-0">
                      <div className={`h-6 w-[2px] ${theme.line} mb-1`} />
                      <ArrowDown className={`w-5 h-5 ${theme.text}`} />
                   </div>
                   {/* Desktop Connector */}
                   <div className="hidden lg:flex flex-row items-center relative z-0 w-3 xl:w-6 justify-center">
                      <div className={`w-full h-[2px] ${theme.line} absolute`} />
                      <ArrowRight className={`w-3 h-3 xl:w-5 xl:h-5 ${theme.text} z-10 absolute`} />
                   </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );

  const renderComparative = () => (
    <div className="relative z-10 w-full mt-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr max-w-6xl mx-auto">
        {processedSteps.map((step, index) => {
          const theme = colorMap[step.color!];
          return (
            <div key={step.id} className="flex flex-col h-full rounded-2xl shadow-sm hover:shadow-md transition-shadow bg-white dark:bg-[#0f172a]/80 border-2 border-slate-100 dark:border-slate-800">
               {/* Header */}
               <div className={`p-4 md:p-5 rounded-t-[14px] border-b-2 ${theme.bg} ${theme.border} flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3`}>
                 <div className="flex-1">
                   <h3 className={`text-sm md:text-base font-black uppercase tracking-wider ${theme.lightText}`}>{step.label}</h3>
                   {step.subtext && <p className={`text-xs md:text-sm font-semibold ${theme.text} mt-1`}>{step.subtext}</p>}
                 </div>
                 {step.icon && <div className={`w-8 h-8 shrink-0 ${theme.icon}`}>{step.icon}</div>}
               </div>

               {/* Body */}
               <div className={`flex-1 p-5 md:p-6 space-y-4`}>
                 {step.details?.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <ChevronRight className={`w-4 h-4 shrink-0 mt-0.5 ${theme.text}`} />
                      <span className="text-slate-700 dark:text-slate-300 text-[13px] md:text-sm leading-relaxed">{detail}</span>
                    </div>
                 ))}
                 {(!step.details || step.details.length === 0) && (
                   <p className="text-slate-500 italic text-sm py-2">No details provided.</p>
                 )}
               </div>
            </div>
          )
        })}
      </div>
    </div>
  );

  const renderCards = () => (
    <div className="relative z-10 w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {processedSteps.map((step, index) => {
        const theme = colorMap[step.color!];
        return (
          <div key={step.id} className={`p-6 bg-white dark:bg-[#0f172a] rounded-2xl border-l-4 border-y border-r border-slate-100 dark:border-slate-800 ${theme.border} shadow-sm flex flex-col hover:shadow-md transition-shadow`}>
             <div className="flex items-center gap-4 mb-4">
               <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${theme.bg} ${theme.text} shadow-inner`}>
                 {step.icon || <Network className="w-5 h-5 md:w-6 md:h-6" />}
               </div>
               <div>
                 <h4 className={`text-[13px] md:text-sm font-black uppercase tracking-wider ${theme.lightText}`}>{step.label}</h4>
                 {step.subtext && <p className={`text-[11px] md:text-xs font-semibold ${theme.text} mt-0.5`}>{step.subtext}</p>}
               </div>
             </div>
             {step.details && step.details.length > 0 && (
               <ul className="space-y-2 mt-2 border-t border-slate-50 dark:border-white/5 pt-4">
                 {step.details.map((detail, idx) => (
                   <li key={idx} className="flex items-start gap-2.5 text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                     <span className={`w-1.5 h-1.5 shrink-0 mt-1.5 rounded-full ${theme.bg} border border-current`} />
                     <span>{detail}</span>
                   </li>
                 ))}
               </ul>
             )}
          </div>
        )
      })}
    </div>
  );

  return (
    <div className={`mt-4 mb-8 p-6 md:p-8 lg:p-10 bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800/80 rounded-3xl overflow-hidden relative shadow-sm hover:shadow-md transition-shadow ${className}`}>
      {/* Subtle modern background pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.015] dark:opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, currentColor 1px, transparent 0)', backgroundSize: '32px 32px' }}></div>
      
      {/* Elegant atmospheric glows */}
      <div className="absolute top-0 right-0 -mt-20 -mr-20 w-64 h-64 bg-blue-100/50 dark:bg-blue-500/10 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-64 h-64 bg-emerald-100/50 dark:bg-emerald-500/10 rounded-full blur-[80px] pointer-events-none"></div>

      {title && (
        <div className="relative z-10 flex flex-col items-center mb-8 md:mb-10 text-center">
          <div className="inline-flex items-center justify-center space-x-2 bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 px-3 md:px-4 py-1.5 rounded-full mb-4 shadow-sm">
             {variant === 'comparative' ? <LayoutGrid className="w-4 h-4 text-slate-500 dark:text-slate-400" /> : <Network className="w-4 h-4 text-slate-500 dark:text-slate-400" />}
             <span className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-slate-600 dark:text-slate-300 flex-1">{variant === 'comparative' ? 'Comparative Architecture' : 'Visual Pipeline Diagram'}</span>
          </div>
          <h4 className="text-xl md:text-2xl lg:text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-3">
            {title}
          </h4>
          {description && (
            <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              {description}
            </p>
          )}
        </div>
      )}

      {variant === 'comparative' && renderComparative()}
      {variant === 'cards' && renderCards()}
      {variant === 'linear' && renderLinear()}
    </div>
  );
}


