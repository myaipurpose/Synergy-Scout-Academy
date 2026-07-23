/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ASSESSMENT_QUESTIONS } from '../data/assessment';
import { AssessmentStats } from '../types';
import { 
  Award, 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  RefreshCcw, 
  Download,
  Printer,
  ShieldCheck,
  Linkedin
} from 'lucide-react';
import * as htmlToImage from 'html-to-image';
import Certificate from './Certificate';

interface AssessmentProps {
  onPass: (stats: AssessmentStats) => void;
  savedStats?: AssessmentStats;
}

export default function Assessment({ onPass, savedStats }: AssessmentProps) {
  const [step, setStep] = useState<'intro' | 'quiz' | 'results' | 'certificate'>('intro');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<number[]>(new Array(ASSESSMENT_QUESTIONS.length).fill(-1));
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showExplanations, setShowExplanations] = useState(false);
  const [recruiterName, setRecruiterName] = useState(savedStats?.certificateName || '');
  
  const score = selectedAnswers.reduce((acc, answer, index) => {
    return answer === ASSESSMENT_QUESTIONS[index].correctIndex ? acc + 1 : acc;
  }, 0);
  
  const percentage = Math.round((score / ASSESSMENT_QUESTIONS.length) * 100);
  const isPassed = score >= 12;

  const handleStart = () => {
    setStep('quiz');
    setCurrentQuestionIndex(0);
    setSelectedAnswers(new Array(ASSESSMENT_QUESTIONS.length).fill(-1));
    setIsSubmitted(false);
    setShowExplanations(false);
  };

  const handleOptionSelect = (optionIndex: number) => {
    if (isSubmitted) return;
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestionIndex] = optionIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestionIndex < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswers.includes(-1)) {
      alert("Please answer all questions before submitting.");
      return;
    }
    setIsSubmitted(true);
    setStep('results');
    
    // Generate unique ID if passed
    const certId = isPassed ? `TRA-${Math.random().toString(36).substring(2, 8).toUpperCase()}` : null;
    const certDate = isPassed ? new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : null;

    const stats: AssessmentStats = {
      bestScore: Math.max(score, savedStats?.bestScore || 0),
      attempts: (savedStats?.attempts || 0) + 1,
      passed: isPassed || (savedStats?.passed || false),
      certificateId: isPassed ? certId : (savedStats?.certificateId || null),
      certificateDate: isPassed ? certDate : (savedStats?.certificateDate || null),
      certificateName: savedStats?.certificateName || null
    };
    
    onPass(stats);
  };

  const handleDownloadCertificate = async () => {
    const certElement = document.getElementById('certificate-node');
    if (!certElement) return;

    try {
      const dataUrl = await htmlToImage.toPng(certElement, {
        pixelRatio: 2,
        backgroundColor: '#ffffff',
      });
      
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = `${recruiterName.replace(/\s+/g, '_') || 'My'}_SynergyScout_Certificate.png`;
      link.click();
    } catch (error) {
      console.error("Error generating certificate image", error);
    }
  };

  const shareToLinkedIn = () => {
    const message = encodeURIComponent("I'm thrilled to share that I've completed the Technical Recruiting Mastery certification from Synergy Scout! 🚀 \n\nThis rigorous program covered Technical Recruiting, Talent Sourcing, Profile Analysis, and Client Communication.\n\n#TechnicalRecruiting #SynergyScout #TalentAcquisition #ContinuousLearning");
    window.open(`https://www.linkedin.com/feed/?shareActive=true&text=${message}`, '_blank');
  };

  const handleGenerateCertificate = () => {
    if (!recruiterName.trim()) {
      alert("Please enter your name for the certificate.");
      return;
    }
    
    const stats: AssessmentStats = {
      bestScore: savedStats?.bestScore ?? score,
      attempts: savedStats?.attempts ?? 1,
      passed: savedStats?.passed ?? true,
      certificateId: savedStats?.certificateId ?? `TRA-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      certificateDate: savedStats?.certificateDate ?? new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      certificateName: recruiterName
    };
    onPass(stats);
    setStep('certificate');
  };

  if (step === 'intro') {
    return (
      <div className="max-w-4xl mx-auto py-12 px-6 md:px-8 text-center space-y-8">
        <div className="w-24 h-24 bg-blue-700/10 dark:bg-blue-400/20 rounded-full flex items-center justify-center mx-auto">
          <ShieldCheck className="w-12 h-12 text-blue-700 dark:text-blue-400" />
        </div>
        <div className="space-y-4">
          <h1 className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Final Assessment</h1>
          <p className="text-xl text-slate-600 dark:text-slate-200 max-w-2xl mx-auto">
            Test your technical recruiting mastery. Pass this scenario-based assessment to earn your official Synergy Scout Academy Certificate.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left max-w-3xl mx-auto">
          <div className="p-6 bg-white dark:bg-white/10 rounded-2xl border border-slate-100 dark:border-white/10 shadow-sm transition-transform hover:-translate-y-1">
            <h3 className="font-bold text-slate-900 dark:text-white mb-2 uppercase text-sm tracking-widest text-blue-700 dark:text-blue-400">Structure</h3>
            <p className="text-base text-slate-600 dark:text-slate-200">15 Scenario-based questions covering modules 0-11.</p>
          </div>
          <div className="p-6 bg-white dark:bg-white/10 rounded-2xl border border-slate-100 dark:border-white/10 shadow-sm transition-transform hover:-translate-y-1">
            <h3 className="font-bold text-slate-900 dark:text-white mb-2 uppercase text-sm tracking-widest text-blue-700 dark:text-blue-400">Threshold</h3>
            <p className="text-base text-slate-600 dark:text-slate-200">Score at least 12/15 (80%) to pass the program.</p>
          </div>
          <div className="p-6 bg-white dark:bg-white/10 rounded-2xl border border-slate-100 dark:border-white/10 shadow-sm transition-transform hover:-translate-y-1">
            <h3 className="font-bold text-slate-900 dark:text-white mb-2 uppercase text-sm tracking-widest text-blue-700 dark:text-blue-400">Reward</h3>
            <p className="text-base text-slate-600 dark:text-slate-200">Download and print your personalized Certificate of Completion.</p>
          </div>
        </div>

        <div className="pt-6">
          <button 
            onClick={handleStart}
            className="px-10 py-5 bg-blue-700 dark:bg-blue-400 text-white dark:text-black font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-transform shadow-xl shadow-[#1a237e]/20 dark:shadow-[#bb86fc]/20"
          >
            Start Final Assessment
          </button>
          {savedStats && savedStats.bestScore !== null && savedStats.bestScore !== undefined && (
            <p className="mt-4 text-sm font-bold text-slate-400 uppercase tracking-widest">
              Best Score: {savedStats.bestScore}/15 | Attempts: {savedStats.attempts}
            </p>
          )}
        </div>
      </div>
    );
  }

  if (step === 'quiz') {
    const currentQuestion = ASSESSMENT_QUESTIONS[currentQuestionIndex];
    const isAnswered = selectedAnswers[currentQuestionIndex] !== -1;
    
    return (
      <div className="max-w-4xl mx-auto py-12 px-6 md:px-8 space-y-10">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <div className="text-xs uppercase font-bold tracking-[0.2em] text-blue-700 dark:text-blue-400">
              Question {currentQuestionIndex + 1} of {ASSESSMENT_QUESTIONS.length}
            </div>
            <div className="w-64 h-2 bg-slate-100 dark:bg-white/10 rounded-full">
              <div 
                className="h-full bg-blue-700 dark:bg-blue-400 transition-all" 
                style={{ width: `${((currentQuestionIndex + 1) / ASSESSMENT_QUESTIONS.length) * 100}%` }}
              />
            </div>
          </div>
          <button 
            onClick={() => setStep('intro')}
            className="text-base font-bold text-slate-400 hover:text-red-500 uppercase tracking-widest transition-colors"
          >
            Exit Assessment
          </button>
        </div>

        <motion.div 
          key={currentQuestionIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white dark:bg-white/10 rounded-3xl border-2 border-slate-100 dark:border-white/10 p-8 md:p-12 shadow-sm"
        >
          <h2 className="text-3xl font-bold md:text-4xl tracking-tight text-slate-900 dark:text-white mb-8 leading-tight">
            {currentQuestion.question}
          </h2>
          
          <div className="space-y-4">
            {currentQuestion.options.map((option, idx) => (
              <button
                key={idx}
                onClick={() => handleOptionSelect(idx)}
                className={`w-full text-left p-6 rounded-2xl border-2 transition-all flex items-center gap-4 ${
                  selectedAnswers[currentQuestionIndex] === idx
                  ? 'border-blue-700 bg-blue-700/5 dark:border-blue-400 dark:bg-blue-400/5'
                  : 'border-transparent bg-slate-50 dark:bg-black/20 hover:bg-slate-100 dark:hover:bg-white/5'
                }`}
              >
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                  selectedAnswers[currentQuestionIndex] === idx
                  ? 'border-blue-700 bg-blue-700 dark:border-blue-400 dark:bg-blue-400'
                  : 'border-slate-300 dark:border-white/20'
                }`}>
                  {selectedAnswers[currentQuestionIndex] === idx && <div className="w-2 h-2 rounded-full bg-white dark:bg-black" />}
                </div>
                <span className="text-slate-700 dark:text-slate-200 font-medium">{option}</span>
              </button>
            ))}
          </div>
        </motion.div>

        <div className="flex items-center justify-between pt-4">
          <button
            onClick={handleBack}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 disabled:opacity-0 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
            Back
          </button>
          
          {currentQuestionIndex === ASSESSMENT_QUESTIONS.length - 1 ? (
            <button
              onClick={handleSubmit}
              disabled={!isAnswered}
              className="px-10 py-4 bg-blue-700 dark:bg-blue-400 text-white dark:text-black font-black uppercase tracking-widest rounded-2xl hover:scale-105 transition-transform shadow-lg disabled:opacity-50 disabled:scale-100"
            >
              Submit Assessment
            </button>
          ) : (
            <button
              onClick={handleNext}
              disabled={!isAnswered}
              className="flex items-center gap-2 px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-black font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-transform disabled:opacity-50 disabled:scale-100"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  if (step === 'results') {
    return (
      <div className="max-w-4xl mx-auto py-12 px-6 md:px-8 space-y-12">
        <header className="text-center space-y-6">
          <div className={`w-24 h-24 rounded-full flex items-center justify-center mx-auto ${
            isPassed ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600 dark:text-red-400'
          }`}>
            {isPassed ? <Award className="w-12 h-12" /> : <AlertCircle className="w-12 h-12" />}
          </div>
          <div className="space-y-2">
            <h1 className="text-4xl font-black text-slate-900 dark:text-white uppercase tracking-tight">
              {isPassed ? 'Assessment Passed' : 'Assessment Failed'}
            </h1>
            <div className="flex items-center justify-center gap-4">
              <span className={`text-5xl font-black ${isPassed ? 'text-green-600' : 'text-red-600 dark:text-red-400'}`}>
                {score}/{ASSESSMENT_QUESTIONS.length}
              </span>
              <div className="text-left">
                <div className="text-xl font-bold md:text-2xl text-slate-900 dark:text-white">{percentage}% Score</div>
                <div className="text-base uppercase font-bold text-slate-400 tracking-widest">
                  Threshold: 80% (12/15)
                </div>
              </div>
            </div>
          </div>
          
          {isPassed ? (
            <div className="max-w-md mx-auto p-8 bg-green-50 dark:bg-green-900/10 rounded-3xl border-2 border-green-200 dark:border-green-800/20 space-y-6 animate-bounce-subtle">
              <p className="text-green-700 dark:text-green-400 font-bold uppercase tracking-tight">
                Congratulations! You are officially certified.
              </p>
              <div className="space-y-4">
                <input 
                  type="text" 
                  placeholder="Enter your full name" 
                  value={recruiterName}
                  onChange={(e) => setRecruiterName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-green-200 dark:border-green-800/30 bg-white dark:bg-black font-bold focus:outline-none focus:border-green-500"
                />
                <button 
                  onClick={handleGenerateCertificate}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-green-600 text-white font-black uppercase tracking-widest rounded-xl hover:bg-green-700 transition-colors shadow-lg"
                >
                  <Award className="w-5 h-5" />
                  Generate Certificate
                </button>
              </div>
            </div>
          ) : (
            <div className="max-w-md mx-auto p-6 bg-red-50 dark:bg-red-900/10 rounded-2xl border border-red-100 dark:border-red-900/20">
              <p className="text-red-700 dark:text-red-400 font-medium">
                You didn't meet the passing score of 12. Review the explanations below to learn from your mistakes and try again.
              </p>
              <button 
                onClick={handleStart}
                className="mt-6 w-full flex items-center justify-center gap-2 py-4 bg-red-600 text-white font-black uppercase tracking-widest rounded-xl hover:bg-red-700 transition-colors"
              >
                <RefreshCcw className="w-5 h-5" />
                Retake Assessment
              </button>
            </div>
          )}
        </header>

        <section className="space-y-8">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-4">
            <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Detailed Review</h2>
            <button 
              onClick={() => setShowExplanations(!showExplanations)}
              className="text-base font-bold text-blue-700 dark:text-blue-400 uppercase tracking-widest"
            >
              {showExplanations ? 'Hide Explanations' : 'Show All Explanations'}
            </button>
          </div>
          
          <div className="space-y-6">
            {ASSESSMENT_QUESTIONS.map((q, idx) => {
              const isCorrect = selectedAnswers[idx] === q.correctIndex;
              return (
                <div key={idx} className={`p-6 rounded-2xl border-2 ${
                  isCorrect ? 'bg-green-50/30 border-green-100 dark:bg-green-900/5 dark:border-green-900/20' : 'bg-red-50/30 border-red-100 dark:bg-red-900/5 dark:border-red-900/20'
                }`}>
                  <div className="flex gap-4">
                    <div className="flex-shrink-0 mt-1">
                      {isCorrect ? <CheckCircle2 className="w-5 h-5 text-green-500" /> : <XCircle className="w-5 h-5 text-red-500" />}
                    </div>
                    <div className="space-y-3">
                      <h3 className="font-bold text-slate-900 dark:text-white leading-snug">
                        <span className="text-slate-400 mr-2">Q{idx + 1}.</span> {q.question}
                      </h3>
                      <div className="text-base">
                        <span className="text-slate-600 dark:text-slate-300 mr-2">Your Answer:</span>
                        <span className={isCorrect ? 'text-green-600 font-bold' : 'text-red-600 dark:text-red-400 font-bold'}>
                          {q.options[selectedAnswers[idx]]}
                        </span>
                      </div>
                      {!isCorrect && (
                        <div className="text-base">
                          <span className="text-slate-600 dark:text-slate-300 mr-2">Correct Answer:</span>
                          <span className="text-green-600 dark:text-green-400 font-bold">{q.options[q.correctIndex]}</span>
                        </div>
                      )}
                      
                      {(showExplanations || !isCorrect) && (
                        <div className="mt-4 p-4 bg-amber-50 dark:bg-amber-900/10 rounded-xl border border-amber-100 dark:border-amber-900/20">
                          <div className="flex items-center gap-2 text-amber-800 dark:text-amber-400 text-xs font-bold uppercase tracking-widest mb-1">
                            <AlertCircle className="w-3 h-3" />
                            Explanation
                          </div>
                          <p className="text-base text-slate-700 dark:text-slate-200 leading-relaxed italic">
                            {q.explanation}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
        
        <footer className="text-center pt-8 border-t border-slate-200 dark:border-white/10">
          <button 
            onClick={handleStart}
            className="px-8 py-3 rounded-xl border-2 border-blue-700 dark:border-blue-400 text-blue-700 dark:text-blue-400 font-black uppercase tracking-widest text-sm hover:bg-blue-700 hover:text-white dark:hover:bg-blue-400 dark:hover:text-black transition-all"
          >
            Retake Assessment
          </button>
        </footer>
      </div>
    );
  }

  if (step === 'certificate') {
    return (
      <div className="max-w-5xl mx-auto py-12 px-6 md:px-8 space-y-8">
        <header className="flex items-center justify-between no-print border-b border-slate-200 dark:border-white/10 pb-6">
          <div className="space-y-1">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white uppercase tracking-tight">Your Certificate</h1>
            <p className="text-base text-slate-600 dark:text-slate-300">Personalized for {recruiterName}</p>
          </div>
          <div className="flex gap-3">
            <button 
              onClick={() => setStep('results')}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-all"
            >
              Back to Results
            </button>
            <button 
              onClick={handleDownloadCertificate}
              className="flex items-center gap-2 px-6 py-3 bg-slate-800 dark:bg-slate-700 text-white font-bold rounded-xl hover:scale-105 transition-transform"
            >
              <Download className="w-4 h-4" />
              Download PNG
            </button>
            <button 
              onClick={shareToLinkedIn}
              className="flex items-center gap-2 px-8 py-3 bg-[#0a66c2] text-white font-black uppercase tracking-widest rounded-xl hover:scale-105 transition-transform shadow-md"
            >
              <Linkedin className="w-4 h-4" />
              Post on LinkedIn
            </button>
          </div>
        </header>

        <div className="bg-slate-50 dark:bg-black/40 p-4 md:p-12 rounded-3xl border border-slate-200 dark:border-white/10 shadow-inner no-print">
           <Certificate 
             name={recruiterName}
             id={savedStats?.certificateId || "TRA-XXXXXX"}
             date={savedStats?.certificateDate || new Date().toLocaleDateString()}
             score={`${score}/${ASSESSMENT_QUESTIONS.length}`}
           />
        </div>

        {/* Hidden but printable version handled by window.print and CSS media queries in Certificate component */}
        <div className="hidden print:block">
           <Certificate 
             name={recruiterName}
             id={savedStats?.certificateId || "TRA-XXXXXX"}
             date={savedStats?.certificateDate || new Date().toLocaleDateString()}
             score={`${score}/${ASSESSMENT_QUESTIONS.length}`}
           />
        </div>
        
        <footer className="text-center no-print">
          <p className="text-base text-slate-600 dark:text-slate-300">
            Certificate verification ID: {savedStats?.certificateId}
          </p>
        </footer>
      </div>
    );
  }

  return null;
}
