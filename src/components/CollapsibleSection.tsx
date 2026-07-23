import React, { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface CollapsibleSectionProps {
  title: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export default function CollapsibleSection({ 
  title, 
  children, 
  defaultOpen = false 
}: CollapsibleSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="bg-white dark:bg-[#1e293b]/60 border border-slate-100 dark:border-white/5 rounded-2xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-5 md:p-6 bg-slate-50/50 dark:bg-transparent hover:bg-slate-50 dark:hover:bg-white/5 transition-colors text-left focus:outline-none"
      >
        <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-white m-0 border-none pb-0 w-[90%] md:w-auto truncate md:whitespace-normal">
          {title}
        </h2>
        <motion.div 
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="shrink-0 ml-4 p-1 rounded-full bg-white dark:bg-[#1e293b] shadow-sm border border-slate-100 dark:border-white/10 text-slate-600 dark:text-slate-300"
        >
          <ChevronDown className="w-5 h-5 md:w-6 md:h-6 text-slate-800 dark:text-white" />
        </motion.div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="p-5 md:p-6 pt-2 border-t border-slate-50 dark:border-white/5 space-y-6 text-slate-700 dark:text-slate-200 leading-relaxed text-[15px]">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
