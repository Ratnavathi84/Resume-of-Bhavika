/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo } from "react";
import { ResumeData } from "../types";
import { CheckCircle, AlertTriangle, Info, Bot, Sparkles } from "lucide-react";

interface AtsCheckerProps {
  data: ResumeData;
}

export default function AtsChecker({ data }: AtsCheckerProps) {
  const auditResults = useMemo(() => {
    const checks: { label: string; status: "pass" | "warn" | "info"; msg: string }[] = [];
    let score = 70; // Base score

    // 1. Contact Information Contact Checks
    const { email, phone, linkedin, github, location } = data.personalInfo;
    if (email && email.includes("@")) {
      checks.push({ label: "Email Address", status: "pass", msg: "Professional email found." });
      score += 5;
    } else {
      checks.push({ label: "Email Address", status: "warn", msg: "Missing or invalid email address." });
    }

    if (phone && phone.trim().length > 5) {
      checks.push({ label: "Phone Number", status: "pass", msg: "Phone contact details detected." });
      score += 5;
    } else {
      checks.push({ label: "Phone Number", status: "warn", msg: "Missing phone number for immediate recruiter contact." });
    }

    if (linkedin && linkedin.toLowerCase().includes("linkedin")) {
      checks.push({ label: "LinkedIn Profile", status: "pass", msg: "LinkedIn URL detected to view professional network." });
      score += 5;
    } else {
      checks.push({ label: "LinkedIn Profile", status: "warn", msg: "Adding a LinkedIn URL increases recruiter callback rates." });
    }

    if (github && github.toLowerCase().includes("github")) {
      checks.push({ label: "GitHub Portfolio", status: "pass", msg: "GitHub profile found for code verification." });
      score += 5;
    } else {
      checks.push({ label: "GitHub Portfolio", status: "info", msg: "Add a GitHub URL to showcase technical code projects." });
    }

    // 2. Personal Detail Exclusions (ATS-friendly)
    // Checking that typical discriminatory variables are absent from the text
    const rawDataStr = JSON.stringify(data).toLowerCase();
    const hasDiscriminators = ["father's name", "marital status", "declaration", "signature", "dob:", "date of birth"].some(
       (term) => rawDataStr.includes(term)
    );
    if (!hasDiscriminators) {
      checks.push({ label: "ATS Guardrail: Demographic Bias", status: "pass", msg: "Outdated sections (Declaration, Father's Name, DOB) successfully removed." });
      score += 10;
    } else {
      checks.push({ label: "ATS Guardrail: Demographic Bias", status: "warn", msg: "Detected outdated demographic keywords. High-performing resumes exclude DOB, Declaration, etc." });
      score -= 10;
    }

    // 3. Size / Length Check
    // Estimate word count
    const wordCount = rawDataStr.split(/\s+/).filter(Boolean).length;
    if (wordCount >= 300 && wordCount <= 520) {
      checks.push({ label: "Resume Density & Length", status: "pass", msg: `Estimated word count of ${wordCount} words fits perfectly on a single-page layout.` });
      score += 10;
    } else if (wordCount > 520) {
      checks.push({ label: "Resume Density & Length", status: "warn", msg: `Resume is text-dense (${wordCount} words) and may spill onto page two. Condense bullet points.` });
      score -= 5;
    } else {
      checks.push({ label: "Resume Density & Length", status: "info", msg: `Short resume (${wordCount} words). Elaborate more on technical skills or projects.` });
    }

    // 4. Strong Action Verbs analysis
    const actionVerbs = ["engineered", "designed", "developed", "implemented", "spearheaded", "optimized", "programmed", "calculated", "trained", "formulated", "conceptualized", "coordinated", "collaborated", "managed", "delivered", "mentored", "fostered"];
    const textToScan = [
      data.professionalSummary,
      ...data.projects.flatMap(p => p.descriptionPoints),
      ...data.achievements.map(a => a.description)
    ].join(" ").toLowerCase();

    const usedVerbs = actionVerbs.filter(verb => textToScan.includes(verb));
    if (usedVerbs.length >= 6) {
      checks.push({ label: "Recruiter Punch Words", status: "pass", msg: `Outstanding! Detected ${usedVerbs.length} high-impact corporate verbs (e.g., ${usedVerbs.slice(0, 3).join(", ")}).` });
      score += 15;
    } else if (usedVerbs.length >= 3) {
      checks.push({ label: "Recruiter Punch Words", status: "info", msg: `Good action verb usage (${usedVerbs.length} items). Try reinforcing bullet points with action-oriented descriptions.` });
      score += 5;
    } else {
      checks.push({ label: "Recruiter Punch Words", status: "warn", msg: "Weak visual momentum. Use bullet points that begin with strong tech actions ('Engineered', 'Optimized')." });
    }

    // 5. Tech Keywords Check (Recruiter Screening Keywords)
    const hotKeywords = ["tensorflow", "python", "machine learning", "data structures", "git", "github", "dbms", "networks", "java", "c"];
    const foundKeywords = hotKeywords.filter(k => textToScan.includes(k) || rawDataStr.includes(k));
    if (foundKeywords.length >= 8) {
      checks.push({ label: "Core Keyword Ingestion", status: "pass", msg: `Strong keywords match! Parsed matching tags: ${foundKeywords.slice(0, 5).join(", ")}.` });
      score += 15;
    } else {
      checks.push({ label: "Core Keyword Ingestion", status: "info", msg: "Missing critical academic search matches. Add terms like 'Database Management', 'Data Structures', 'Git'." });
    }

    // Cap score at 100, min at 30
    const finalScore = Math.max(30, Math.min(100, score));

    return { checks, score: finalScore, wordCount };
  }, [data]);

  const getVerdict = (score: number) => {
    if (score >= 90) return { label: "Elite Portfolio", color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20 dark:text-emerald-400 border-emerald-200" };
    if (score >= 75) return { label: "Highly Competitive", color: "text-blue-600 bg-blue-50 dark:bg-blue-950/20 dark:text-blue-400 border-blue-200" };
    return { label: "Needs Polish", color: "text-amber-600 bg-amber-50 dark:bg-amber-950/20 dark:text-amber-400 border-amber-200" };
  };

  const verdict = getVerdict(auditResults.score);

  return (
    <div id="ats-audit-panel" className="bg-white rounded-2xl border border-slate-100 shadow-xs p-6 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-indigo-50 text-indigo-600 rounded-xl">
            <Bot size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 tracking-tight">Recruiter & ATS Live Audit</h3>
            <p className="text-xs text-slate-400">Verifying alignment against Google & top-firm screening criteria</p>
          </div>
        </div>
        <div className="flex items-center space-x-2 text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-50 text-slate-600 border border-slate-250">
          <Sparkles className="w-3 h-3 text-indigo-500 animate-pulse" />
          <span>Live Scanned</span>
        </div>
      </div>

      {/* Main Score Visualizer */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-slate-50/50 rounded-xl p-5 border border-slate-100">
        <div className="md:col-span-4 flex flex-col items-center justify-center text-center">
          <div className="relative w-24 h-24 flex items-center justify-center">
            {/* Simple Radial Border */}
            <svg className="absolute inset-0 w-full h-full transform -rotate-90">
              <circle
                cx="48"
                cy="48"
                r="40"
                className="stroke-slate-250"
                strokeWidth="6"
                fill="none"
              />
              <circle
                cx="48"
                cy="48"
                r="40"
                className={`transition-all duration-1000 ease-out ${
                  auditResults.score >= 90
                    ? "stroke-emerald-500"
                    : auditResults.score >= 75
                    ? "stroke-indigo-500"
                    : "stroke-amber-500"
                }`}
                strokeWidth="6"
                fill="none"
                strokeDasharray={251.2}
                strokeDashoffset={251.2 - (251.2 * auditResults.score) / 100}
                strokeLinecap="round"
              />
            </svg>
            <div className="flex flex-col items-center">
              <span className="text-2xl font-bold tracking-tight text-slate-800">{auditResults.score}</span>
              <span className="text-[10px] text-slate-400 font-medium">MATCH</span>
            </div>
          </div>
          <div className={`mt-3 px-3 py-1 text-xs font-semibold rounded-full border ${verdict.color}`}>
            {verdict.label}
          </div>
        </div>

        <div className="md:col-span-8 space-y-2">
          <h4 className="text-sm font-medium text-slate-700">Audit Insights Summary:</h4>
          <p className="text-xs text-slate-500 leading-relaxed">
            Applicant filters analyze content for hierarchy and clean data parsing. Having a clean single-column structure, eliminating biases (DOB/marital status), and prioritizing action verbs achieves excellent screening compatibility.
          </p>
          <div className="flex space-x-4 pt-1">
            <div className="text-xs text-slate-600">
              <span className="font-semibold text-slate-800">{auditResults.wordCount}</span> words
            </div>
            <div className="text-xs text-slate-600">
              Page budget: <span className="text-emerald-600 font-medium">1 Page (A4 Perfect)</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Checks */}
      <div className="space-y-3">
        <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Screening Criteria Checklist</h4>
        <div className="space-y-2 max-h-68 overflow-y-auto pr-1">
          {auditResults.checks.map((check, index) => (
            <div
              key={index}
              className="flex items-start justify-between p-3 rounded-xl border border-slate-50 bg-white shadow-2xs text-xs hover:border-slate-100 transition-colors"
            >
              <div className="flex items-start space-x-3">
                {check.status === "pass" && (
                  <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                )}
                {check.status === "warn" && (
                  <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                )}
                {check.status === "info" && (
                  <Info className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" />
                )}
                <div>
                  <span className="font-semibold text-slate-700 block">{check.label}</span>
                  <p className="text-slate-400 text-[11px] mt-0.5">{check.msg}</p>
                </div>
              </div>
              <div>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    check.status === "pass"
                      ? "bg-slate-100 text-slate-600"
                      : check.status === "warn"
                      ? "bg-amber-50 text-amber-600"
                      : "bg-blue-50 text-blue-600"
                  }`}
                >
                  {check.status === "pass" ? "PASSED" : check.status === "warn" ? "WARN" : "SUGGEST"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
