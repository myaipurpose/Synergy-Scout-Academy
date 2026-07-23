/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { FileText, Search, ShieldAlert, BadgeHelp, CheckCircle2, Copy, Printer, Check } from 'lucide-react';
import React from 'react';

const NEVER_CONFUSE_PAIRS = [
  { t1: "Java", t2: "JavaScript", why: "Java is backend enterprise; JavaScript is frontend web — different languages, different worlds" },
  { t1: "React (frontend library)", t2: "React Native (mobile framework)", why: "React builds websites; React Native builds phone apps" },
  { t1: "SAP FICO (finance module)", t2: "SAP ABAP (programming language)", why: "FICO is for finance consultants; ABAP is for programmers — different careers" },
  { t1: "Salesforce Admin (clicks)", t2: "Salesforce Developer (code)", why: "Admin configures; Developer writes Apex and LWC — different salaries" },
  { t1: "DevOps (build pipelines)", t2: "SRE (keep systems reliable)", why: "DevOps focuses on deployment speed; SRE on production reliability" },
  { t1: "Data Engineer (build pipelines)", t2: "Data Scientist (build models)", why: "Engineers move and store data; Scientists analyze and predict" },
  { t1: "Data Analyst (reports)", t2: "Data Scientist (models)", why: "Analysts report what happened; Scientists predict what will happen" },
  { t1: "SOC Analyst (watch alerts)", t2: "Penetration Tester (break in)", why: "Analysts defend; Pentesters attack (legally) — different mindsets" },
  { t1: "Security Engineer (build protection)", t2: "GRC Auditor (check compliance)", why: "Engineers implement controls; Auditors verify paperwork" },
  { t1: "Manual QA (click by hand)", t2: "Automation QA (write code)", why: "Manual QA does not code; Automation QA writes test scripts" },
  { t1: "System Administrator (manage servers)", t2: "Helpdesk (fix user problems)", why: "Admins manage infrastructure; Helpdesk fixes laptops and passwords" },
  { t1: "Network Engineer (design connectivity)", t2: "Security Engineer (design protection)", why: "Network engineers connect; Security engineers protect" },
  { t1: "Embedded Engineer (tiny computers)", t2: "Software Developer (standard apps)", why: "Embedded works without OS, with kilobytes of memory" },
  { t1: "Hardware Engineer (design circuits)", t2: "Embedded Software Engineer (write firmware)", why: "Hardware designs boards; Software writes code for chips" },
  { t1: "Blockchain Developer (varies by chain)", t2: "Blockchain Developer (different chain)", why: "Solidity/Ethereum, Rust/Solana, and Hyperledger are different ecosystems" },
  { t1: "Unity Developer (C#, mobile/indie)", t2: "Unreal Developer (C++, AAA)", why: "Different engines, different languages, different markets" },
  { t1: "RPA Developer (UiPath)", t2: "RPA Developer (Blue Prism)", why: "Platform skills are not transferable — UiPath ≠ Blue Prism" },
];

const ALWAYS_ASK_QUESTIONS = [
  "What specific technologies, versions, and tools? (Prevents vague requirements)",
  "What does 'senior' mean here — years, skills, or leadership? (Indian clients conflate these)",
  "Must-have vs. nice-to-have? (Prevents rejecting good candidates for one missing skill)",
  "Is this new product or legacy maintenance? (Different skills, different salary expectations)",
  "Remote, hybrid, or onsite? Any travel? (Major lifestyle factor post-2020)",
  "What has blocked this hire so far? (Reveals unrealistic expectations or internal politics)",
  "Why would a top candidate choose you over [competitor]? (Helps you sell the role)",
];

const BOOLEAN_TEMPLATE = `("ROLE_KEYWORD_1" OR "ROLE_KEYWORD_2") AND ("TECHNOLOGY_1" OR "TECHNOLOGY_2") AND ("LOCATION_1" OR "LOCATION_2" OR "remote") AND ("SENIORITY" OR "LEVEL")`;

const BOOLEAN_EXAMPLE = `("DevOps Engineer" OR "SRE" OR "Platform Engineer") AND ("AWS" OR "Azure" OR "GCP") AND ("Kubernetes" OR "Docker") AND ("Terraform" OR "Ansible") AND ("Bangalore" OR "Hyderabad" OR "Pune" OR "remote") AND ("senior" OR "lead" OR "principal")`;

export default function MasterCheatSheet() {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = () => {
    const text = `MASTER CHEAT SHEET — TECHRECRUIT ACADEMY\n\nNEVER CONFUSE THESE PAIRS:\n${NEVER_CONFUSE_PAIRS.map(p => `- ${p.t1} vs ${p.t2}: ${p.why}`).join('\n')}\n\nALWAYS ASK IN INTAKE MEETINGS:\n${ALWAYS_ASK_QUESTIONS.map(q => `- ${q}`).join('\n')}\n\nBOOLEAN SEARCH STARTER:\n${BOOLEAN_TEMPLATE}\n\nExample:\n${BOOLEAN_EXAMPLE}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-6xl mx-auto py-12 px-6 md:px-8 space-y-12 dark:text-slate-200"
    >
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b-2 border-blue-700 dark:border-blue-400 pb-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 font-bold text-sm uppercase tracking-[0.2em]">
            <FileText className="w-4 h-4" />
            Consolidated Reference
          </div>
          <h1 className="text-4xl font-black text-slate-900 dark:text-white tracking-tight uppercase">Master Cheat Sheet</h1>
          <p className="text-slate-600 dark:text-slate-200 italic">One-page reference for Synergy Scout Academy</p>
        </div>
        <div className="flex gap-2 no-print">
          <button 
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/10 rounded-lg text-sm font-bold transition-colors"
          >
            {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Copied' : 'Copy All'}
          </button>
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 bg-blue-700 dark:bg-blue-400 text-white dark:text-black hover:opacity-90 rounded-lg text-sm font-bold transition-colors"
          >
            <Printer className="w-4 h-4" />
            Print
          </button>
        </div>
      </header>

      {/* Never Confuse Pairs */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 text-red-500" />
          <h2 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white uppercase tracking-tight">Never Confuse These Pairs</h2>
        </div>
        <div className="border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden bg-white dark:bg-black/20 shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 dark:bg-white/10 border-b border-slate-200 dark:border-white/10">
              <tr>
                <th className="px-6 py-4 text-sm font-black text-slate-600 dark:text-slate-300 uppercase tracking-widest">Term 1</th>
                <th className="px-6 py-4 text-sm font-black text-slate-600 dark:text-slate-300 uppercase tracking-widest">Term 2</th>
                <th className="px-6 py-4 text-sm font-black text-slate-600 dark:text-slate-300 uppercase tracking-widest">Why They Are Different</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-white/5">
              {NEVER_CONFUSE_PAIRS.map((pair, i) => (
                <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-white/5 transition-colors">
                  <td className="px-6 py-4 font-bold text-blue-700 dark:text-blue-400 text-sm">{pair.t1}</td>
                  <td className="px-6 py-4 font-bold text-blue-700 dark:text-blue-400 text-sm">{pair.t2}</td>
                  <td className="px-6 py-4 text-slate-600 dark:text-slate-200 text-sm italic">"{pair.why}"</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Intake Questions */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <BadgeHelp className="w-6 h-6 text-amber-500" />
            <h2 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white uppercase tracking-tight">Always Ask in Intake Meetings</h2>
          </div>
          <div className="space-y-4">
            {ALWAYS_ASK_QUESTIONS.map((q, i) => (
              <div key={i} className="flex gap-4 p-4 bg-white dark:bg-white/10 rounded-xl border border-slate-100 dark:border-white/10 shadow-sm transition-transform hover:translate-x-2">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center font-bold text-sm">
                  {i + 1}
                </span>
                <p className="text-slate-700 dark:text-slate-200 font-medium leading-relaxed italic">"{q}"</p>
              </div>
            ))}
          </div>
        </section>

        {/* Boolean Templates */}
        <section className="space-y-6">
          <div className="flex items-center gap-3">
            <Search className="w-6 h-6 text-indigo-500" />
            <h2 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white uppercase tracking-tight">Boolean Search Starter</h2>
          </div>
          <div className="space-y-8">
            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-400 uppercase tracking-widest">Base Template</h3>
              <div className="p-6 bg-slate-900 rounded-2xl border border-white/10 shadow-xl overflow-hidden relative group">
                <div className="absolute top-0 right-0 p-2 opacity-20 group-hover:opacity-40 transition-opacity">
                  <Search className="w-12 h-12 text-white" />
                </div>
                <code className="text-amber-400 font-mono text-sm leading-relaxed block break-words">
                  {BOOLEAN_TEMPLATE}
                </code>
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-400 uppercase tracking-widest">Real-World Example (DevOps)</h3>
              <div className="p-6 bg-blue-700/5 dark:bg-blue-400/5 rounded-2xl border border-blue-700/10 dark:border-blue-400/20 shadow-sm relative overflow-hidden">
                <div className="absolute -bottom-4 -right-4 opacity-5">
                  <CheckCircle2 className="w-24 h-24 text-blue-700 dark:text-blue-400" />
                </div>
                <code className="text-indigo-600 dark:text-blue-400 font-mono text-sm leading-relaxed block break-words">
                  {BOOLEAN_EXAMPLE}
                </code>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 uppercase font-bold tracking-widest text-center mt-4 italic">
                Pro Tip: Technology changes weekly; your strings should too.
              </p>
            </div>
          </div>
        </section>
      </div>

      <footer className="pt-12 border-t border-slate-200 dark:border-white/10 text-center">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-[0.4em]">Synergy Scout Academy © 2024 • Strictly Confidential • Master Reference</p>
      </footer>
    </motion.div>
  );
}
