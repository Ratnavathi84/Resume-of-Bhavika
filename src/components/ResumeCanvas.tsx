/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useRef } from "react";
import { ResumeData, TimelineLayout } from "../types";
import { Mail, Phone, Linkedin, Github, MapPin, Printer, ExternalLink, Image, AlertCircle, Eye, EyeOff, GraduationCap, Briefcase, Award, Cpu, Globe, Languages, BookOpen, Sparkles } from "lucide-react";

interface ResumeCanvasProps {
  data: ResumeData;
  layout: TimelineLayout;
  showPhoto: boolean;
  setShowPhoto: (show: boolean) => void;
}

export default function ResumeCanvas({ data, layout, showPhoto, setShowPhoto }: ResumeCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);

  const triggerPrint = () => {
    window.print();
  };

  // Extract contact links for displaying cleanly
  const displayUrl = (url: string) => {
    return url.replace(/^(https?:\/\/)?(www\.)?/, "");
  };

  return (
    <div className="space-y-4">
      
      {/* Top Banner Control Panel (Hidden during printing) */}
      <div className="no-print bg-white p-4 rounded-xl border border-slate-100 flex flex-wrap gap-4 items-center justify-between shadow-xs select-none">
        <div className="flex items-center space-x-3">
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-xs text-slate-500 font-medium">
            A4 Print Canvas is fully calibrated. Try editing details to live preview.
          </span>
        </div>
        
        <div className="flex items-center space-x-3">
          {/* Photo visual toggle (Only applicable in modern/executive) */}
          {layout !== "ats" && data.personalInfo.photoUrl && (
            <button
              onClick={() => setShowPhoto(!showPhoto)}
              className="flex items-center space-x-1.5 px-2.5 py-1.5 border border-slate-250 hover:bg-slate-50 rounded-lg text-xs font-semibold text-slate-600 transition-colors"
            >
              {showPhoto ? <EyeOff size={13} /> : <Eye size={13} />}
              <span>{showPhoto ? "Hide Portrait" : "Show Portrait"}</span>
            </button>
          )}

          {/* Quick Print Button */}
          <button
            onClick={triggerPrint}
            className="flex items-center space-x-2 px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold shadow-xs hover:shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <Printer size={14} className="animate-bounce" />
            <span>Print or Export to PDF</span>
          </button>
        </div>
      </div>

      {layout === "ats" && (
        <div className="no-print p-3 bg-amber-50 rounded-lg border border-amber-200/50 flex items-start space-x-2 text-[11px] text-amber-800 select-none">
          <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
          <p>
            <span className="font-semibold">Corporate ATS Mode Option Selected:</span> Self-portrait images and graphical accent grids are dynamically skipped. This guarantees parser compatibility for FAANG systems and limits structural filtering.
          </p>
        </div>
      )}

      {/* Render core print canvas */}
      <div 
        ref={canvasRef} 
        id="resume-printable-area" 
        className="print-page bg-white text-slate-900 shadow-xl border border-slate-200 rounded-2xl pt-5 pb-7 px-7 mx-auto min-h-[1123px] max-w-[794px] select-text transition-all duration-300 relative font-sans text-xs leading-relaxed"
        style={{ width: "100%", wordBreak: "break-word" }}
      >
        {/* LAYOUT REPRESENTATION 1: Traditional Harvard ATS style */}
        {layout === "ats" && (
          <div className="space-y-5">
            {/* Header section (ATS Optimized) */}
            <div className="text-center space-y-1.5 border-b border-slate-300 pb-4">
              <h1 className="text-2xl font-bold tracking-tight text-slate-950 uppercase">{data.personalInfo.name}</h1>
              <p className="text-sm font-semibold tracking-wide text-slate-800 uppercase">{data.personalInfo.headline}</p>
              
              {/* Clean Contact Row */}
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-slate-600 text-[11px] mt-2 font-mono">
                <span className="flex items-center gap-1">
                  <MapPin size={11} /> {data.personalInfo.location}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Phone size={11} /> {data.personalInfo.phone}
                </span>
                <span>•</span>
                <a href={`mailto:${data.personalInfo.email}`} className="flex items-center gap-1 underline hover:text-slate-950">
                  <Mail size={11} /> {data.personalInfo.email}
                </a>
                <span>•</span>
                <a href={`https://${data.personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 underline hover:text-slate-950">
                  <Linkedin size={11} /> {displayUrl(data.personalInfo.linkedin)}
                </a>
                <span>•</span>
                <a href={`https://${data.personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 underline hover:text-slate-950">
                  <Github size={11} /> {displayUrl(data.personalInfo.github)}
                </a>
              </div>
            </div>

            {/* Section 1: Professional Summary */}
            <div className="space-y-1">
              <h2 className="text-xs font-bold tracking-wider text-slate-950 uppercase border-b border-slate-950 pb-0.5">Professional Summary</h2>
              <p className="text-slate-700 text-justify leading-relaxed pt-1">{data.professionalSummary}</p>
            </div>

            {/* Section 2: Education */}
            <div className="space-y-1">
              <h2 className="text-xs font-bold tracking-wider text-slate-950 uppercase border-b border-slate-950 pb-0.5">Education</h2>
              <div className="space-y-3 pt-1">
                {data.education.map((edu) => (
                  <div key={edu.id} className="space-y-0.5">
                    <div className="flex justify-between items-baseline font-semibold text-slate-950">
                      <span>{edu.institution}</span>
                      <span className="font-mono text-[11px] font-normal">{edu.endYear}</span>
                    </div>
                    <div className="flex justify-between items-baseline text-slate-700">
                      <span>{edu.degree}{edu.fieldOfStudy ? ` in ${edu.fieldOfStudy}` : ""}</span>
                      <span className="font-medium text-slate-900 text-[11px]">{edu.scoreLabel}: {edu.score}</span>
                    </div>
                    {edu.location && <p className="text-[10px] text-slate-500">{edu.location}</p>}
                  </div>
                ))}
              </div>
            </div>

            {/* Section 3: Technical Skills */}
            <div className="space-y-1">
              <h2 className="text-xs font-bold tracking-wider text-slate-950 uppercase border-b border-slate-950 pb-0.5">Technical Skills</h2>
              <div className="space-y-1.5 pt-1">
                {data.skills.map((category) => (
                  <div key={category.id} className="text-slate-700 leading-normal">
                    <strong className="text-slate-950 font-semibold">{category.categoryName}: </strong>
                    <span>{category.skills.join(", ")}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 4: Projects */}
            <div className="space-y-1">
              <h2 className="text-xs font-bold tracking-wider text-slate-950 uppercase border-b border-slate-950 pb-0.5">Projects</h2>
              <div className="space-y-3 pt-1">
                {data.projects.map((proj) => (
                  <div key={proj.id} className="space-y-1">
                    <div className="flex justify-between items-baseline">
                      <span className="font-bold text-slate-950">
                        {proj.title} {proj.technologies && proj.technologies.length > 0 && (
                          <span className="font-mono text-[10px] text-slate-600 font-normal ml-1 border-l border-slate-350 pl-1">
                            [{proj.technologies.join(", ")}]
                          </span>
                        )}
                      </span>
                      <span className="font-mono text-[11px] text-slate-600">{proj.date || ""}</span>
                    </div>
                    {proj.role && <p className="text-[11px] italic text-slate-700 font-medium">{proj.role}</p>}
                    <ul className="list-disc pl-4 space-y-1 ml-1 text-slate-700 text-justify text-[11px] leading-relaxed">
                      {proj.descriptionPoints.map((pt, index) => (
                        <li key={index}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Section 5: Certifications */}
            {data.certifications && data.certifications.length > 0 && (
              <div className="space-y-1">
                <h2 className="text-xs font-bold tracking-wider text-slate-950 uppercase border-b border-slate-950 pb-0.5">Certifications</h2>
                <ul className="list-disc pl-4 space-y-0.5 pt-1 ml-1 text-slate-700 text-[11px]">
                  {data.certifications.map((cert) => (
                    <li key={cert.id}>
                      <strong className="text-slate-900 font-semibold">{cert.name}</strong> – {cert.issuer} <span className="font-mono text-[10px] text-slate-500">({cert.year})</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Section 6: Achievements & Leadership */}
            {data.achievements && data.achievements.length > 0 && (
              <div className="space-y-1">
                <h2 className="text-xs font-bold tracking-wider text-slate-950 uppercase border-b border-slate-950 pb-0.5">Achievements & Leadership</h2>
                <div className="space-y-2 pt-1">
                  {data.achievements.map((ach) => (
                    <div key={ach.id} className="space-y-0.5">
                      <div className="flex justify-between items-baseline font-semibold text-slate-950">
                        <span>{ach.role} – {ach.organization}</span>
                        <span className="font-mono text-[11px] text-slate-500 font-normal">{ach.year}</span>
                      </div>
                      <p className="text-slate-750 text-[11px] leading-snug">{ach.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Section 7: Extracurricular Activities */}
            {data.extracurriculars && data.extracurriculars.length > 0 && (
              <div className="space-y-1">
                <h2 className="text-xs font-bold tracking-wider text-slate-950 uppercase border-b border-slate-950 pb-0.5">Extracurricular Activities</h2>
                <ul className="list-disc pl-4 space-y-0.5 pt-1 ml-1 text-slate-700 text-[11px]">
                  {data.extracurriculars.map((act, index) => (
                    <li key={index} className="leading-snug">{act}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Section 8: Languages */}
            {data.languages && data.languages.length > 0 && (
              <div className="space-y-1">
                <h2 className="text-xs font-bold tracking-wider text-slate-950 uppercase border-b border-slate-950 pb-0.5">Languages Known</h2>
                <p className="text-slate-700 pt-1 text-[11px]">{data.languages.join(" • ")}</p>
              </div>
            )}
          </div>
        )}

        {/* LAYOUT REPRESENTATION 2: Modern Tech (Premium Royal/Navy Two-Column layout) */}
        {layout === "modern" && (
          <div className="space-y-4 text-slate-800">
            
            {/* Premium Header: White and Navy-Blue Corporate Style */}
            <div className="p-5 pl-7 bg-white rounded-2xl border border-slate-200 shadow-xs relative overflow-hidden flex flex-col md:flex-row gap-5 items-center justify-between select-text">
              {/* Premium left decoration line in deep brand navy to brand royal */}
              <div className="absolute left-0 top-0 bottom-0 w-[5px] bg-gradient-to-b from-brand-navy via-brand-navy-light to-brand-royal" />
              
              <div className="text-center md:text-left space-y-2 flex-1">
                <h1 className="font-display font-extrabold text-[23px] tracking-tight text-brand-navy leading-tight">
                  {data.personalInfo.name}
                </h1>
                
                {/* Styled Professional Title */}
                <p className="font-display font-bold text-[10.5px] uppercase tracking-wider text-brand-royal leading-relaxed">
                  {data.personalInfo.headline}
                </p>

                {/* Inline Contact Details inside header for high-density elegance */}
                <div className="flex flex-wrap gap-x-3 gap-y-1 pt-1 text-[9.5px] text-slate-500 font-medium justify-center md:justify-start font-mono">
                  <span className="flex items-center gap-1">
                    <MapPin size={11} className="text-brand-royal" />
                    <span>{data.personalInfo.location}</span>
                  </span>
                  <span className="hidden sm:inline text-slate-300">•</span>
                  <span className="flex items-center gap-1">
                    <Phone size={11} className="text-brand-royal" />
                    <span>{data.personalInfo.phone}</span>
                  </span>
                  <span className="hidden sm:inline text-slate-300">•</span>
                  <a href={`mailto:${data.personalInfo.email}`} className="flex items-center gap-1 text-slate-600 hover:text-brand-royal underline transition-all">
                    <Mail size={11} className="text-brand-royal" />
                    <span>{data.personalInfo.email}</span>
                  </a>
                </div>
              </div>

              {/* Styled Portrait Picture */}
              {showPhoto && data.personalInfo.photoUrl && (
                <div className="flex-shrink-0 relative group">
                  {/* Subtle glowing ring/border accent background */}
                  <div className="absolute -inset-0.5 bg-gradient-to-tr from-brand-navy to-brand-royal rounded-xl blur-xs opacity-20 group-hover:opacity-30 transition-opacity duration-300" />
                  <img
                    src={data.personalInfo.photoUrl}
                    alt={data.personalInfo.name}
                    className="relative w-22 h-22 rounded-xl object-cover object-top border border-slate-205 shadow-sm hover:scale-102 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                </div>
              )}
            </div>

            {/* Split Column Design */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
              
              {/* Left Sidebar Content (col-span-4) */}
              <div className="md:col-span-4 space-y-4">
                
                {/* 1. Contact Info Card */}
                <div className="p-3.5 bg-white rounded-xl border border-slate-100 shadow-3xs space-y-2.5">
                  <h3 className="font-display font-bold text-[10px] text-brand-navy uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-150 pb-1.5">
                    <span className="w-1 h-3.5 bg-brand-royal rounded-xs" />
                    <span>Contact Details</span>
                  </h3>
                  
                  <div className="space-y-2 text-[10px]">
                    {/* Location */}
                    <div className="flex items-center gap-2 text-slate-600">
                      <div className="w-5 h-5 rounded-md bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 text-brand-royal">
                        <MapPin size={10.5} />
                      </div>
                      <span className="truncate" title={data.personalInfo.location}>{data.personalInfo.location}</span>
                    </div>

                    {/* Phone */}
                    <div className="flex items-center gap-2 text-slate-600">
                      <div className="w-5 h-5 rounded-md bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 text-brand-royal">
                        <Phone size={10.5} />
                      </div>
                      <span className="font-mono">{data.personalInfo.phone}</span>
                    </div>

                    {/* Email */}
                    <div className="flex items-center gap-2 text-slate-600">
                      <div className="w-5 h-5 rounded-md bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 text-brand-royal">
                        <Mail size={10.5} />
                      </div>
                      <a href={`mailto:${data.personalInfo.email}`} className="font-mono hover:text-brand-royal hover:underline transition-all truncate">
                        {data.personalInfo.email}
                      </a>
                    </div>

                    {/* LinkedIn */}
                    {data.personalInfo.linkedin && (
                      <div className="flex items-center gap-2 text-slate-600">
                        <div className="w-5 h-5 rounded-md bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 text-brand-royal">
                          <Linkedin size={10.5} />
                        </div>
                        <a href={`https://${data.personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="font-mono hover:text-brand-royal hover:underline transition-all truncate">
                          {displayUrl(data.personalInfo.linkedin)}
                        </a>
                      </div>
                    )}

                    {/* GitHub */}
                    {data.personalInfo.github && (
                      <div className="flex items-center gap-2 text-slate-600">
                        <div className="w-5 h-5 rounded-md bg-slate-50 border border-slate-100 flex items-center justify-center flex-shrink-0 text-brand-royal">
                          <Github size={10.5} />
                        </div>
                        <a href={`https://${data.personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="font-mono hover:text-brand-royal hover:underline transition-all truncate">
                          {displayUrl(data.personalInfo.github)}
                        </a>
                      </div>
                    )}
                  </div>
                </div>

                {/* 2. Technical Stack Badges */}
                <div className="p-3.5 bg-white rounded-xl border border-slate-100 shadow-3xs space-y-2.5">
                  <h3 className="font-display font-bold text-[10px] text-brand-navy uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-150 pb-1.5">
                    <span className="w-1 h-3.5 bg-brand-royal rounded-xs" />
                    <span>Skills Portfolio</span>
                  </h3>
                  
                  <div className="space-y-2.5">
                    {data.skills.map((category) => (
                      <div key={category.id} className="space-y-1">
                        <div className="font-semibold text-slate-700 text-[9.5px]/[11px] flex items-center gap-1">
                          <span className="w-1 h-1 rounded-full bg-brand-royal-light" />
                          <span>{category.categoryName}</span>
                        </div>
                        <div className="flex flex-wrap gap-0.5 pr-0.5">
                          {category.skills.map((s, sIdx) => (
                            <span 
                              key={sIdx} 
                              className="text-[9px]/[12px] font-medium bg-brand-royal-tint border border-blue-100/50 text-brand-royal rounded px-1.5 py-0.5 inline-block cursor-default hover:bg-brand-royal hover:text-white transition-colors"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Certifications Card */}
                {data.certifications && data.certifications.length > 0 && (
                  <div className="p-3.5 bg-white rounded-xl border border-slate-100 shadow-3xs space-y-2.5">
                    <h3 className="font-display font-bold text-[10px] text-brand-navy uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-150 pb-1.5">
                      <span className="w-1 h-3.5 bg-brand-royal rounded-xs" />
                      <span>Certifications</span>
                    </h3>
                    
                    <div className="space-y-2">
                      {data.certifications.map((cert) => (
                        <div key={cert.id} className="text-xs leading-normal flex gap-1.5">
                          <Award size={11} className="text-brand-royal-light flex-shrink-0 mt-0.5" />
                          <div className="space-y-0.5">
                            <div className="font-semibold text-slate-850 text-[10px]">{cert.name}</div>
                            <div className="text-[9px] text-slate-500 font-medium font-mono">
                              {cert.issuer} ({cert.year})
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. Languages */}
                {data.languages && data.languages.length > 0 && (
                  <div className="p-3.5 bg-white rounded-xl border border-slate-100 shadow-3xs space-y-2">
                    <h3 className="font-display font-bold text-[10px] text-brand-navy uppercase tracking-wider flex items-center gap-1.5 border-b border-slate-150 pb-1.5">
                      <span className="w-1 h-3.5 bg-brand-royal rounded-xs" />
                      <span>Languages Known</span>
                    </h3>
                    
                    <div className="grid grid-cols-1 gap-1.5 pt-0.5">
                      {data.languages.map((l, idx) => {
                        const match = l.match(/^([^(]+)(?:\(([^)]+)\))?$/);
                        const langName = match ? match[1].trim() : l;
                        const proficiency = match && match[2] ? match[2].trim() : "Fluent";
                        
                        return (
                          <div key={idx} className="flex justify-between items-center text-[10px]">
                            <span className="font-semibold text-slate-655">{langName}</span>
                            <span className="text-[8.5px] font-bold font-mono px-1.5 py-0.5 bg-slate-50 border border-slate-200 text-slate-500 rounded">
                              {proficiency}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

              </div>

              {/* Right Main Body Content (col-span-8) */}
              <div className="md:col-span-8 space-y-4">
                
                {/* 1. Professional Summary Card */}
                <div className="p-3.5 bg-white rounded-xl border border-slate-100 shadow-3xs space-y-1.5">
                  <h3 className="font-display font-bold text-[11px] text-brand-navy uppercase tracking-wider flex items-center gap-2">
                    <div className="w-4 h-4 rounded-md bg-brand-royal/10 flex items-center justify-center text-brand-royal">
                      <Sparkles size={11} />
                    </div>
                    <span>Professional Summary</span>
                  </h3>
                  <p className="text-slate-600 text-[10px] sm:text-[10.5px] leading-relaxed text-justify">
                    {data.professionalSummary}
                  </p>
                </div>

                {/* 2. Education Section with Modern Timeline Styling */}
                <div className="p-3.5 bg-white rounded-xl border border-slate-100 shadow-3xs space-y-2.5">
                  <h3 className="font-display font-bold text-[11px] text-brand-navy uppercase tracking-wider flex items-center gap-2 border-b border-slate-50 pb-1">
                    <div className="w-4 h-4 rounded-md bg-brand-royal/10 flex items-center justify-center text-brand-royal">
                      <GraduationCap size={11} />
                    </div>
                    <span>Education Timeline</span>
                  </h3>
                  
                  {/* Vertical Timeline container */}
                  <div className="relative border-l-1.5 border-slate-200 ml-2 pl-4 py-1 space-y-3">
                    {data.education.map((edu) => (
                      <div key={edu.id} className="relative group">
                        
                        {/* Circle bullet connector */}
                        <div className="absolute -left-[21.5px] top-1 w-2.5 h-2.5 rounded-full bg-brand-royal border-2 border-white group-hover:scale-130 transition-transform shadow-xs" />
                        
                        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                          <div>
                            <span className="font-display font-bold text-[11px] text-brand-navy line-clamp-1">{edu.institution}</span>
                            <div className="text-[10px] text-slate-550 font-medium">
                              {edu.degree} {edu.fieldOfStudy ? `in ${edu.fieldOfStudy}` : ""}
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-1.5 flex-shrink-0">
                            <span className="text-[9.5px]/[12px] font-bold font-mono text-slate-400">Class of {edu.endYear}</span>
                            <div className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-brand-royal-tint border border-royal/10 text-brand-royal text-[9px]/[12px] font-bold rounded">
                              {edu.score}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Featured Engineering Projects */}
                <div className="p-3.5 bg-white rounded-xl border border-slate-100 shadow-3xs space-y-3">
                  <h3 className="font-display font-bold text-[11px] text-brand-navy uppercase tracking-wider flex items-center gap-2">
                    <div className="w-4 h-4 rounded-md bg-brand-royal/10 flex items-center justify-center text-brand-royal">
                      <Cpu size={11} />
                    </div>
                    <span>Featured Engineering Projects</span>
                  </h3>
                  
                  <div className="space-y-3">
                    {data.projects.map((proj) => (
                      <div 
                        key={proj.id} 
                        className="p-3 bg-gradient-to-br from-white to-slate-50/20 rounded-xl border border-slate-205 border-l-[3px] border-l-brand-royal shadow-3xs select-text hover:shadow-2xs transition-all duration-250 relative overflow-hidden"
                      >
                        <div className="flex justify-between items-baseline gap-2">
                          <h4 className="font-display font-bold text-brand-navy text-[11px]">{proj.title}</h4>
                          <span className="text-[9px]/[12px] font-bold text-slate-400 font-mono flex-shrink-0">{proj.date || ""}</span>
                        </div>
                        
                        {proj.role && <p className="text-[9px] font-bold text-brand-royal uppercase tracking-wider mt-0.5">{proj.role}</p>}
                        
                        {/* Technologies Tags */}
                        {proj.technologies && proj.technologies.length > 0 && (
                          <div className="flex flex-wrap gap-0.5 mt-1.5 pb-1 max-w-full">
                            {proj.technologies.map((tech, tIdx) => (
                              <span key={tIdx} className="text-[8.5px]/[11px] font-bold font-mono px-2 py-0.5 rounded bg-slate-100 hover:bg-brand-royal-tint text-slate-600 hover:text-brand-royal transition-all">
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}

                        <ul className="mt-1.5 space-y-1.5 text-[10px] text-slate-655 leading-relaxed">
                          {proj.descriptionPoints.map((pt, index) => (
                            <li key={index} className="text-justify flex items-start gap-1.5">
                              <span className="text-brand-royal-light font-bold flex-shrink-0 mt-0.5">▸</span>
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. Leadership & Achievements Section */}
                {data.achievements && data.achievements.length > 0 && (
                  <div className="p-3.5 bg-white rounded-xl border border-slate-100 shadow-3xs space-y-2.5">
                    <h3 className="font-display font-bold text-[11px] text-brand-navy uppercase tracking-wider flex items-center gap-2">
                      <div className="w-4 h-4 rounded-md bg-brand-royal/10 flex items-center justify-center text-brand-royal">
                        <Award size={11} />
                      </div>
                      <span>Leadership & Achievements</span>
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {data.achievements.map((ach) => (
                        <div key={ach.id} className="p-2.5 bg-slate-50/40 hover:bg-slate-50/80 rounded-xl border border-slate-100 space-y-1 transition-colors">
                          <div className="flex justify-between items-baseline gap-1">
                            <span className="font-bold text-slate-800 text-[10px] leading-tight line-clamp-1">{ach.role}</span>
                            <span className="text-[8.5px] font-mono text-slate-400 font-bold flex-shrink-0">{ach.year}</span>
                          </div>
                          <p className="text-[9px] font-semibold text-brand-royal leading-tight italic">{ach.organization}</p>
                          <p className="text-slate-600 text-[9.5px] leading-normal text-justify">{ach.description}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. Extracurricular Participations */}
                {data.extracurriculars && data.extracurriculars.length > 0 && (
                  <div className="p-3.5 bg-white rounded-xl border border-slate-100 shadow-3xs space-y-2">
                    <h3 className="font-display font-bold text-[11px] text-brand-navy uppercase tracking-wider flex items-center gap-2">
                      <div className="w-4 h-4 rounded-md bg-brand-royal/10 flex items-center justify-center text-brand-royal">
                        <BookOpen size={11} />
                      </div>
                      <span>Extracurricular Highlights</span>
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-0.5">
                      {data.extracurriculars.map((e, idx) => (
                        <div key={idx} className="p-2 bg-slate-50/30 rounded-lg border border-slate-150/60 leading-normal flex items-start gap-1 text-[9px]/[12px] text-slate-500 font-medium">
                          <span className="text-brand-royal-light font-bold flex-shrink-0">•</span>
                          <span>{e}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </div>
          </div>
        )}

        {/* LAYOUT REPRESENTATION 3: Minimal Executive Layout */}
        {layout === "executive" && (
          <div className="space-y-6">
            
            {/* Elegant Header with Letter Spacing */}
            <div className="border-b border-slate-200 pb-5 flex justify-between items-center">
              <div className="space-y-1 flex-1">
                <h1 className="text-2xl font-bold tracking-widest text-slate-900 border-b border-slate-100 pb-1 font-mono">{data.personalInfo.name}</h1>
                <p className="text-xs tracking-wider text-slate-500 uppercase font-medium">{data.personalInfo.headline}</p>
                
                {/* Centered clean contacts */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-500 text-[11px] font-mono pt-1.5">
                  <span className="flex items-center gap-1">
                    <MapPin size={11} className="text-slate-400" /> {data.personalInfo.location}
                  </span>
                  <span>/</span>
                  <span className="flex items-center gap-1">
                    <Phone size={11} className="text-slate-400" /> {data.personalInfo.phone}
                  </span>
                  <span>/</span>
                  <a href={`mailto:${data.personalInfo.email}`} className="flex items-center gap-1 underline hover:text-indigo-600 transition-colors">
                    <Mail size={11} className="text-slate-400" /> {data.personalInfo.email}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-400 text-[10px] font-mono">
                  <a href={`https://${data.personalInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 underline hover:text-indigo-605">
                    LinkedIn: {displayUrl(data.personalInfo.linkedin)}
                  </a>
                  <span>/</span>
                  <a href={`https://${data.personalInfo.github}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 underline hover:text-indigo-605">
                    GitHub: {displayUrl(data.personalInfo.github)}
                  </a>
                </div>
              </div>

              {/* Portrait Switch inside visual design */}
              {showPhoto && data.personalInfo.photoUrl && (
                <div className="hidden sm:block ml-4 flex-shrink-0">
                  <img
                    src={data.personalInfo.photoUrl}
                    alt={data.personalInfo.name}
                    className="w-18 h-18 rounded-full object-cover border border-slate-300 shadow-inner"
                  />
                </div>
              )}
            </div>

            {/* Summary details */}
            <div className="space-y-1.5">
              <h3 className="text-xs font-bold tracking-widest text-slate-800 uppercase font-mono">I. Summary Description</h3>
              <p className="text-slate-600 text-justify leading-relaxed text-xs">{data.professionalSummary}</p>
            </div>

            {/* Academic Track */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold tracking-widest text-slate-800 uppercase font-mono">II. Academic Education</h3>
              <div className="grid grid-cols-1 gap-2.5">
                {data.education.map((edu) => (
                  <div key={edu.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800 leading-tight">{edu.institution}</span>
                      <span className="text-slate-500 font-medium">{edu.degree} in {edu.fieldOfStudy}</span>
                    </div>
                    <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center w-full sm:w-auto font-mono text-[10px] text-slate-400 pt-1 sm:pt-0">
                      <span className="text-slate-500 text-xs sm:mb-0.5">{edu.scoreLabel}: {edu.score}</span>
                      <span className="hidden sm:inline">Pass: {edu.endYear}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Capability Stack */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold tracking-widest text-slate-800 uppercase font-mono">III. Core Competencies</h3>
              <div className="grid grid-cols-2 gap-3 pt-0.5">
                {data.skills.map((category) => (
                  <div key={category.id} className="text-xs border-l border-slate-200 pl-3">
                    <div className="font-bold text-slate-800 mb-0.5 text-[11px]">{category.categoryName}</div>
                    <div className="text-slate-500 text-[11px] leading-relaxed">{category.skills.join(", ")}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Engineering Implementations */}
            <div className="space-y-2">
              <h3 className="text-xs font-bold tracking-widest text-slate-800 uppercase font-mono">IV. Technical Projects</h3>
              <div className="space-y-3">
                {data.projects.map((proj) => (
                  <div key={proj.id} className="space-y-1">
                    <div className="flex justify-between items-baseline font-bold text-slate-800">
                      <span>{proj.title} <span className="font-mono text-[10px] font-normal text-slate-400">({proj.technologies.slice(0, 3).join(", ")})</span></span>
                      <span className="font-mono text-[10px] text-slate-400 font-normal">{proj.date}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 font-mono tracking-tight">{proj.role}</p>
                    <ul className="list-disc pl-4 space-y-1 text-slate-600 text-justify text-[11px] leading-normal pt-1">
                      {proj.descriptionPoints.map((pt, idx) => (
                        <li key={idx}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications and Activities Combined */}
            <div className={`grid grid-cols-1 ${data.certifications && data.certifications.length > 0 ? "sm:grid-cols-2" : "grid-cols-1"} gap-5 pt-1.5 border-t border-slate-100`}>
              
              {data.certifications && data.certifications.length > 0 && (
                <div className="space-y-1.5">
                  <h4 className="text-xs font-bold tracking-widest text-slate-800 uppercase font-mono">V. Certifications</h4>
                  <ul className="space-y-1.5 text-xs text-slate-600 list-disc pl-4">
                    {data.certifications.map((cert) => (
                      <li key={cert.id}>
                        <span className="font-semibold text-slate-800">{cert.name}</span> – {cert.issuer} ({cert.year})
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="space-y-1.5">
                <h4 className="text-xs font-bold tracking-widest text-slate-800 uppercase font-mono">
                  {data.certifications && data.certifications.length > 0 ? "VI. Contributions & Languages" : "V. Contributions & Languages"}
                </h4>
                <ul className="space-y-1 text-xs text-slate-600 list-disc pl-4">
                  {data.achievements.map((ach) => (
                    <li key={ach.id}>
                      <span className="font-semibold text-slate-800">{ach.role}</span> – {ach.organization}
                    </li>
                  ))}
                  <li>
                    <span className="font-semibold text-slate-800">Languages:</span> {data.languages.join(", ")}
                  </li>
                </ul>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
