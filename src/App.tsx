/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { initialResumeData } from "./data";
import { ResumeData, TimelineLayout } from "./types";
import ResumeEditor from "./components/ResumeEditor";
import AtsChecker from "./components/AtsChecker";
import ResumeCanvas from "./components/ResumeCanvas";
import { Sparkles, Code, Cpu, Layers, Settings, RefreshCw, Eye, GraduationCap, Trophy } from "lucide-react";

export default function App() {
  const [data, setData] = useState<ResumeData>(initialResumeData);
  const [layout, setLayout] = useState<TimelineLayout>("modern");
  const [showPhoto, setShowPhoto] = useState<boolean>(true);
  const [panelTab, setPanelTab] = useState<"editor" | "ats">("editor");

  const resetOriginalData = () => {
    if (window.confirm("Are you sure you want to revert all changes to Bhavika's default optimized profile?")) {
      setData(initialResumeData);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col antialiased selection:bg-indigo-100 selection:text-indigo-950 font-sans">
      
      {/* Top Professional App Header (Hidden during printing) */}
      <header className="no-print bg-slate-900 text-white border-b border-slate-800 shrink-0 sticky top-0 z-40 select-none shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="p-2 bg-indigo-600 rounded-xl flex items-center justify-center">
              <Cpu className="w-5 h-5 text-indigo-100 animate-spin" style={{ animationDuration: "12s" }} />
            </span>
            <div>
              <h1 className="text-sm font-extrabold tracking-tight text-white flex items-center gap-1.5 leading-none">
                <span>BHAVIKA VARMA</span>
                <span className="text-[10px] bg-indigo-500/20 text-indigo-400 px-1.5 py-0.5 rounded-full border border-indigo-500/30 font-semibold uppercase tracking-widest">
                  AI & ML Professional
                </span>
              </h1>
              <p className="text-[10px] text-slate-400 font-medium">ATS-Optimized Resumé Customizer & Portfolio Engine</p>
            </div>
          </div>

          {/* Quick Metrics (Visualizer header) */}
          <div className="hidden md:flex items-center space-x-6 text-xs text-slate-300">
            <div className="flex items-center space-x-2">
              <GraduationCap className="text-indigo-400 w-4 h-4" />
              <span>JNTU B.Tech class of 2027</span>
            </div>
            <div className="flex items-center space-x-2">
              <Code className="text-emerald-400 w-4 h-4" />
              <span>TensorFlow & Python Specialist</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout Container (Handles Responsive Spacing) */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Controls, Interactive Editor, and ATS Simulator (Hidden during printing) */}
        <section id="controls-panel" className="no-print lg:col-span-5 space-y-6 flex flex-col h-full">
          
          {/* Layout Mode Selector Card */}
          <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs space-y-4">
            <div className="flex items-center space-x-2">
              <Layers className="w-4 h-4 text-indigo-600" />
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Recruiter layout design</h2>
            </div>
            
            <div className="grid grid-cols-3 gap-2.5">
              <button
                onClick={() => setLayout("ats")}
                className={`flex flex-col items-center justify-center py-3 px-2 rounded-xl border text-center transition-all ${
                  layout === "ats"
                    ? "border-slate-900 bg-slate-900 text-white shadow-xs"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:border-slate-300"
                }`}
              >
                <span className="text-xs font-bold leading-none">Traditional</span>
                <span className="text-[9px] mt-1 opacity-70">Strict ATS (B&W)</span>
              </button>

              <button
                onClick={() => setLayout("modern")}
                className={`flex flex-col items-center justify-center py-3 px-2 rounded-xl border text-center transition-all ${
                  layout === "modern"
                    ? "border-blue-700 bg-gradient-to-br from-brand-navy to-brand-royal text-white shadow-xs"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:border-slate-300"
                }`}
              >
                <span className="text-xs font-bold leading-none">Premium Royal</span>
                <span className="text-[9px] mt-1 opacity-70">Navy & Timeline</span>
              </button>

              <button
                onClick={() => setLayout("executive")}
                className={`flex flex-col items-center justify-center py-3 px-2 rounded-xl border text-center transition-all ${
                  layout === "executive"
                    ? "border-emerald-600 bg-emerald-650 text-white shadow-xs"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:border-slate-300"
                }`}
              >
                <span className="text-xs font-bold leading-none">Minimalist</span>
                <span className="text-[9px] mt-1 opacity-70">Academic Serif</span>
              </button>
            </div>
          </div>

          {/* Editor vs ATS Checker Tab Swappable Panel */}
          <div className="bg-slate-200/40 p-1.5 rounded-xl border border-slate-100 flex space-x-1">
            <button
              onClick={() => setPanelTab("editor")}
              className={`flex-1 py-1.5 text-center text-xs font-bold rounded-lg transition-colors ${
                panelTab === "editor" ? "bg-white text-slate-800 shadow-2xs" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              Configure Information
            </button>
            <button
              onClick={() => setPanelTab("ats")}
              className={`flex-1 py-1.5 text-center text-xs font-bold rounded-lg transition-colors flex items-center justify-center space-x-1.5 ${
                panelTab === "ats" ? "bg-white text-slate-800 shadow-2xs" : "text-slate-500 hover:text-slate-800"
              }`}
            >
              <Sparkles className="w-3 h-3 text-indigo-500 animate-pulse" />
              <span>ATS Recruiter Checker</span>
            </button>
          </div>

          {/* Panel Contents */}
          <div className="flex-1">
            {panelTab === "editor" ? (
              <ResumeEditor
                data={data}
                onChange={setData}
                onReset={resetOriginalData}
              />
            ) : (
              <AtsChecker data={data} />
            )}
          </div>

        </section>

        {/* Right Side: High Fidelity A4 Live Print Canvas & preview */}
        <section className="col-span-1 lg:col-span-7 flex flex-col">
          <div className="no-print mb-3 flex items-center justify-between px-1">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <span>A4 Live Print Sheet</span>
              <span className="font-mono text-[10px] text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full font-semibold">
                Single-Page Fit
              </span>
            </h3>
            <span className="text-[11px] text-slate-400">Scale: 100% Calibrated</span>
          </div>

          <ResumeCanvas
            data={data}
            layout={layout}
            showPhoto={showPhoto}
            setShowPhoto={setShowPhoto}
          />
        </section>

      </main>

      {/* Decorative clean footer (Hidden during printing) */}
      <footer className="no-print bg-slate-900 text-slate-400 py-6 border-t border-slate-800 shrink-0 text-center select-none text-xs">
        <p className="font-mono text-[11px] tracking-tight">
          BHAVIKA VARMA TIRUMALARAJU © {new Date().getFullYear()} • CSE - Artificial Intelligence & Machine Learning
        </p>
        <p className="text-[10px] text-slate-500 mt-1">
          Designed with rigid ATS-friendliness following FAANG entry compliance specifications.
        </p>
      </footer>

    </div>
  );
}
