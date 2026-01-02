
import React, { useState } from 'react';
import AuditForm from './components/AuditForm';
import AuditResult from './components/AuditResult';
import { AuditRequest, AuditResponse, LoadingState } from './types';
import { generateUXAudit } from './services/geminiService';
import Button from './components/Button';

type ModalType = 'HOW_IT_WORKS' | 'RESOURCES' | 'ENTERPRISE' | null;

const App: React.FC = () => {
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [audit, setAudit] = useState<AuditResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const handleAuditSubmit = async (request: AuditRequest) => {
    setLoadingState(LoadingState.LOADING);
    setError(null);
    try {
      const result = await generateUXAudit(request);
      setAudit(result);
      setLoadingState(LoadingState.SUCCESS);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : "An unexpected error occurred during analysis.");
      setLoadingState(LoadingState.ERROR);
    }
  };

  const resetAudit = () => {
    setAudit(null);
    setLoadingState(LoadingState.IDLE);
    setError(null);
  };

  const renderModalContent = () => {
    switch (activeModal) {
      case 'HOW_IT_WORKS':
        return (
          <div className="space-y-8">
            <h2 className="text-3xl font-bold text-slate-900">How InsightPro Works</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="p-6 bg-slate-50 rounded-2xl">
                <div className="w-12 h-12 bg-teal-600 text-white rounded-xl flex items-center justify-center font-bold text-xl mb-4">1</div>
                <h3 className="font-bold text-lg mb-2">Provide Context</h3>
                <p className="text-slate-600 text-sm">Enter a URL, describe your users, or upload screenshots of your UI design.</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl">
                <div className="w-12 h-12 bg-teal-600 text-white rounded-xl flex items-center justify-center font-bold text-xl mb-4">2</div>
                <h3 className="font-bold text-lg mb-2">Expert Analysis</h3>
                <p className="text-slate-600 text-sm">Our expert design model scans for friction points, contrast issues, and usability gaps.</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl">
                <div className="w-12 h-12 bg-teal-600 text-white rounded-xl flex items-center justify-center font-bold text-xl mb-4">3</div>
                <h3 className="font-bold text-lg mb-2">Get Your Report</h3>
                <p className="text-slate-600 text-sm">Receive a professional PDF report with a prioritized checklist of high-impact fixes.</p>
              </div>
            </div>
          </div>
        );
      case 'RESOURCES':
        return (
          <div className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900">Design Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { title: 'WCAG 2.1 Accessibility Checklist', desc: 'Ensure your product is usable by everyone.' },
                { title: 'Visual Hierarchy Masterclass', desc: 'Guide users through your layout effectively.' },
                { title: 'Mobile Touch Target Standards', desc: 'Optimization guide for handheld devices.' },
                { title: 'Color Theory in Product Design', desc: 'Using psychology to drive user action.' },
              ].map((res, i) => (
                <div key={i} className="p-4 border border-slate-100 rounded-xl hover:bg-teal-50 transition-colors cursor-pointer group">
                  <h3 className="font-bold text-slate-800 group-hover:text-teal-600">{res.title}</h3>
                  <p className="text-slate-500 text-sm">{res.desc}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'ENTERPRISE':
        return (
          <div className="space-y-8 text-center py-6">
            <div className="inline-block px-4 py-1.5 bg-teal-100 text-teal-700 rounded-full font-bold text-xs uppercase tracking-wider mb-2">For Scaling Teams</div>
            <h2 className="text-4xl font-extrabold text-slate-900">InsightPro for Teams</h2>
            <p className="text-slate-600 max-w-lg mx-auto">Standardize UX quality across your entire organization with bulk auditing and custom design systems integration.</p>
            <div className="bg-white border-2 border-teal-600 rounded-3xl p-8 shadow-2xl relative overflow-hidden max-w-sm mx-auto">
              <div className="absolute top-4 right-4 text-xs font-bold text-teal-600">POPULAR</div>
              <div className="text-5xl font-extrabold text-slate-900 mb-2">$499<span className="text-lg font-medium text-slate-500">/mo</span></div>
              <ul className="text-left space-y-3 mb-8 text-slate-600">
                <li className="flex items-center gap-2">✅ Unlimited Audits</li>
                <li className="flex items-center gap-2">✅ Custom Design Guidelines</li>
                <li className="flex items-center gap-2">✅ API Access for CI/CD</li>
                <li className="flex items-center gap-2">✅ Priority Support</li>
              </ul>
              <Button className="w-full">Talk to Sales</Button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Modal Overlay */}
      {activeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10 no-print">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setActiveModal(null)} />
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl relative z-10 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            <button 
              onClick={() => setActiveModal(null)}
              className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="p-8 md:p-12 overflow-y-auto max-h-[85vh]">
              {renderModalContent()}
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100 no-print">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2" onClick={resetAudit} style={{ cursor: 'pointer' }}>
            <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-teal-200">
              U
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">Insight<span className="text-teal-600">Pro</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => setActiveModal('HOW_IT_WORKS')} className="text-slate-600 font-medium hover:text-teal-600 transition-colors">How it works</button>
            <button onClick={() => setActiveModal('RESOURCES')} className="text-slate-600 font-medium hover:text-teal-600 transition-colors">Resources</button>
            <button onClick={() => setActiveModal('ENTERPRISE')} className="bg-slate-900 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-slate-800 transition-all">
              Enterprise
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      {loadingState === LoadingState.IDLE && (
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6 leading-tight">
              Get Expert UX Feedback <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-emerald-500">Powered by Insights.</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
              Our professional design audit tool analyzes your interface for usability, accessibility, and visual excellence in seconds.
            </p>
          </div>
          <AuditForm onSubmit={handleAuditSubmit} isLoading={false} />
        </section>
      )}

      {/* Loading State */}
      {loadingState === LoadingState.LOADING && (
        <div className="flex flex-col items-center justify-center py-32 px-4 text-center">
          <div className="relative mb-8">
            <div className="w-24 h-24 border-4 border-teal-100 border-t-teal-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 bg-teal-50 rounded-full animate-pulse"></div>
            </div>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Analyzing Your Design...</h2>
          <div className="space-y-2 max-w-sm mx-auto">
             <p className="text-slate-500 animate-pulse">Evaluating visual hierarchy and contrast</p>
             <p className="text-slate-500 animate-pulse delay-75">Checking WCAG accessibility compliance</p>
             <p className="text-slate-500 animate-pulse delay-150">Scanning for navigation friction points</p>
          </div>
        </div>
      )}

      {/* Success State */}
      {loadingState === LoadingState.SUCCESS && audit && (
        <section className="py-12 px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <AuditResult audit={audit} onReset={resetAudit} />
        </section>
      )}

      {/* Error State */}
      {loadingState === LoadingState.ERROR && (
        <div className="max-w-xl mx-auto py-32 px-4 text-center">
          <div className="bg-rose-50 p-10 rounded-3xl border border-rose-100">
            <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-slate-800 mb-3">Audit Interrupted</h2>
            <p className="text-slate-600 mb-8">{error}</p>
            <Button variant="danger" onClick={resetAudit}>Try Again</Button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="py-12 border-t border-slate-100 bg-white no-print">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-6" onClick={resetAudit} style={{ cursor: 'pointer' }}>
            <div className="w-8 h-8 bg-slate-200 rounded-lg flex items-center justify-center text-slate-600 font-bold text-lg">
              U
            </div>
            <span className="text-lg font-bold text-slate-900 tracking-tight">InsightPro</span>
          </div>
          <p className="text-slate-400 text-sm">
            © {new Date().getFullYear()} InsightPro UX Auditing. Empowering teams to build better products.
          </p>
          <div className="flex justify-center gap-6 mt-6">
            <button onClick={() => setActiveModal('RESOURCES')} className="text-slate-400 hover:text-teal-600 transition-colors">Resources</button>
            <button onClick={() => setActiveModal('ENTERPRISE')} className="text-slate-400 hover:text-teal-600 transition-colors">Enterprise</button>
            <a href="#" className="text-slate-400 hover:text-teal-600 transition-colors">Terms</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;