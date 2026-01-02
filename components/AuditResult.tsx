
import React from 'react';
import { AuditResponse } from '../types';
// Fix: Import the Button component used in the bottom actions
import Button from './Button';

interface AuditResultProps {
  audit: AuditResponse;
  onReset: () => void;
}

const Section: React.FC<{ title: string; content: string; icon: React.ReactNode }> = ({ title, content, icon }) => (
  <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
    <div className="flex items-center gap-3 mb-6">
      <div className="p-3 bg-teal-50 text-teal-600 rounded-2xl">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-slate-800 uppercase tracking-tight">{title}</h3>
    </div>
    <div className="prose prose-slate max-w-none text-slate-600 leading-relaxed whitespace-pre-line">
      {content}
    </div>
  </div>
);

const AuditResult: React.FC<AuditResultProps> = ({ audit, onReset }) => {
  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 px-4">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Audit Report</h2>
          <p className="text-slate-500">Comprehensive analysis from your expert design partners.</p>
        </div>
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 text-teal-600 font-semibold hover:text-teal-700 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M4 2a1 1 0 011 1v2.101a7.002 7.002 0 0111.601 2.566 1 1 0 11-1.885.666A5.002 5.002 0 005.999 7H9a1 1 0 110 2H4a1 1 0 01-1-1V3a1 1 0 011-1zm.008 9.057a1 1 0 011.276.61A5.002 5.002 0 0014.001 13H11a1 1 0 110-2h5a1 1 0 011 1v5a1 1 0 11-2 0v-2.101a7.002 7.002 0 01-11.601-2.566 1 1 0 01.61-1.276z" clipRule="evenodd" />
          </svg>
          New Audit
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 px-4">
        <Section 
          title="UX & Usability" 
          content={audit.uxUsability} 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>}
        />
        <Section 
          title="Visual Design" 
          content={audit.visualDesign} 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" /></svg>}
        />
        <Section 
          title="Accessibility" 
          content={audit.accessibility} 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />
        <Section 
          title="Responsiveness" 
          content={audit.responsiveness} 
          icon={<svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>}
        />
      </div>

      <div className="px-4">
        <div className="bg-slate-900 text-white p-10 rounded-[3rem] shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
          </div>
          <h3 className="text-3xl font-bold mb-8 flex items-center gap-3">
             <span className="text-teal-400">Quick UX</span> Improvement Checklist
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
            {audit.checklist.map((item, idx) => (
              <div key={idx} className="flex items-start gap-4 py-3 border-b border-slate-800 last:border-0 group">
                <div className="mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 border-teal-500/50 flex items-center justify-center text-teal-400 font-bold text-xs group-hover:bg-teal-500 group-hover:text-white transition-all">
                  {idx + 1}
                </div>
                <p className="text-slate-300 leading-snug">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="text-center pt-8">
        <p className="text-slate-500 italic mb-4">Would you like deeper feedback on a specific section (Homepage, Forms, Navigation, Mobile UX)?</p>
        <div className="flex justify-center gap-4">
          <Button variant="outline" onClick={onReset}>Request New Audit</Button>
          <Button onClick={() => window.print()}>Print Report</Button>
        </div>
      </div>
    </div>
  );
};

export default AuditResult;