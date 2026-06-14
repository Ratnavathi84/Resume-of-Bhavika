/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ResumeData, EducationEntry, ProjectEntry, SkillCategory, CertificationEntry, LeadershipEntry } from "../types";
import { Edit2, Plus, Trash2, RotateCcw, AlertCircle, FileText, User, Briefcase, Award, Languages, Image } from "lucide-react";

interface ResumeEditorProps {
  data: ResumeData;
  onChange: (newData: ResumeData) => void;
  onReset: () => void;
}

export default function ResumeEditor({ data, onChange, onReset }: ResumeEditorProps) {
  const [activeTab, setActiveTab] = useState<"contact" | "education" | "skills" | "projects" | "achievements" | "misc">("contact");

  // Helper to handle simple top-level changes
  const updatePersonalInfo = (field: keyof typeof data.personalInfo, value: string) => {
    onChange({
      ...data,
      personalInfo: {
        ...data.personalInfo,
        [field]: value
      }
    });
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        updatePersonalInfo("photoUrl", reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removePhoto = () => {
    updatePersonalInfo("photoUrl", "");
  };

  // Education helpers
  const handleEduChange = (index: number, field: keyof EducationEntry, value: string) => {
    const updated = [...data.education];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, education: updated });
  };

  const addEdu = () => {
    const newEdu: EducationEntry = {
      id: `edu-${Date.now()}`,
      institution: "New College Name",
      degree: "B.Tech / High School",
      fieldOfStudy: "Specialization",
      location: "City, AP",
      endYear: "2027",
      score: "70.0%",
      scoreLabel: "Aggregate Score"
    };
    onChange({ ...data, education: [...data.education, newEdu] });
  };

  const removeEdu = (index: number) => {
    const updated = data.education.filter((_, i) => i !== index);
    onChange({ ...data, education: updated });
  };

  // Skills helpers
  const handleSkillsChange = (index: number, valueString: string) => {
    const updated = [...data.skills];
    updated[index] = {
      ...updated[index],
      skills: valueString.split(",").map(s => s.trim()).filter(Boolean)
    };
    onChange({ ...data, skills: updated });
  };

  const handleSkillCatLabelChange = (index: number, label: string) => {
    const updated = [...data.skills];
    updated[index] = { ...updated[index], categoryName: label };
    onChange({ ...data, skills: updated });
  };

  const addSkillCategory = () => {
    const newCat: SkillCategory = {
      id: `skill-cat-${Date.now()}`,
      categoryName: "New Competency Category",
      skills: ["Skill A", "Skill B"]
    };
    onChange({ ...data, skills: [...data.skills, newCat] });
  };

  const removeSkillCategory = (index: number) => {
    const updated = data.skills.filter((_, i) => i !== index);
    onChange({ ...data, skills: updated });
  };

  // Projects helpers
  const handleProjChange = (index: number, field: keyof ProjectEntry, value: any) => {
    const updated = [...data.projects];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, projects: updated });
  };

  const updateProjBullet = (projIndex: number, bulletIndex: number, value: string) => {
    const updatedProjects = [...data.projects];
    const updatedBullets = [...updatedProjects[projIndex].descriptionPoints];
    updatedBullets[bulletIndex] = value;
    updatedProjects[projIndex] = { ...updatedProjects[projIndex], descriptionPoints: updatedBullets };
    onChange({ ...data, projects: updatedProjects });
  };

  const addProjBullet = (projIndex: number) => {
    const updatedProjects = [...data.projects];
    const updatedBullets = [...updatedProjects[projIndex].descriptionPoints, "New project result achieved, improving performance metrics by 10%"];
    updatedProjects[projIndex] = { ...updatedProjects[projIndex], descriptionPoints: updatedBullets };
    onChange({ ...data, projects: updatedProjects });
  };

  const removeProjBullet = (projIndex: number, bulletIndex: number) => {
    const updatedProjects = [...data.projects];
    const updatedBullets = updatedProjects[projIndex].descriptionPoints.filter((_, i) => i !== bulletIndex);
    updatedProjects[projIndex] = { ...updatedProjects[projIndex], descriptionPoints: updatedBullets };
    onChange({ ...data, projects: updatedProjects });
  };

  const addProject = () => {
    const newProj: ProjectEntry = {
      id: `proj-${Date.now()}`,
      title: "New AI/ML System integration",
      role: "System Engineer",
      date: "2025",
      technologies: ["Python", "TensorFlow", "Scikit-Learn"],
      descriptionPoints: [
        "Architected an innovative solution for predictive modeling, increasing analytics capability by 15%.",
        "Streamlined data intake flows to build automated ML pipelines under rigorous constraints."
      ]
    };
    onChange({ ...data, projects: [...data.projects, newProj] });
  };

  const removeProject = (index: number) => {
    const updated = data.projects.filter((_, i) => i !== index);
    onChange({ ...data, projects: updated });
  };

  // Certifications Helpers
  const handleCertChange = (index: number, field: keyof CertificationEntry, value: string) => {
    const updated = [...data.certifications];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, certifications: updated });
  };

  const addCert = () => {
    const newCert: CertificationEntry = {
      id: `cert-${Date.now()}`,
      name: "Professional Cloud DevOps Practitioner",
      issuer: "Amazon Web Services (AWS)",
      year: "2025"
    };
    onChange({ ...data, certifications: [...data.certifications, newCert] });
  };

  const removeCert = (index: number) => {
    const updated = data.certifications.filter((_, i) => i !== index);
    onChange({ ...data, certifications: updated });
  };

  // Achievements Helpers
  const handleAchChange = (index: number, field: keyof LeadershipEntry, value: string) => {
    const updated = [...data.achievements];
    updated[index] = { ...updated[index], [field]: value };
    onChange({ ...data, achievements: updated });
  };

  const addAch = () => {
    const newAch: LeadershipEntry = {
      id: `ach-${Date.now()}`,
      role: "Technical Team Lead Coordinator",
      organization: "Institutional CSE Association",
      year: "2025",
      description: "Spearheaded technical bootcamps, managing multi-tier labs and mentoring student participants."
    };
    onChange({ ...data, achievements: [...data.achievements, newAch] });
  };

  const removeAch = (index: number) => {
    const updated = data.achievements.filter((_, i) => i !== index);
    onChange({ ...data, achievements: updated });
  };

  // Extracurriculars helpers
  const handleExtraChange = (index: number, value: string) => {
    const updated = [...data.extracurriculars];
    updated[index] = value;
    onChange({ ...data, extracurriculars: updated });
  };

  const addExtra = () => {
    onChange({ ...data, extracurriculars: [...data.extracurriculars, "Organized campus community outreach projects"] });
  };

  const removeExtra = (index: number) => {
    onChange({ ...data, extracurriculars: data.extracurriculars.filter((_, i) => i !== index) });
  };

  // Languages helpers
  const handleLanguageChange = (index: number, value: string) => {
    const updated = [...data.languages];
    updated[index] = value;
    onChange({ ...data, languages: updated });
  };

  const addLanguage = () => {
    onChange({ ...data, languages: [...data.languages, "Hindi (Conversational)"] });
  };

  const removeLanguage = (index: number) => {
    onChange({ ...data, languages: data.languages.filter((_, i) => i !== index) });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full min-h-[640px]">
      
      {/* Editor Header */}
      <div className="p-6 bg-slate-50/50 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center space-x-2.5">
          <Edit2 className="w-5 h-5 text-indigo-600" />
          <div>
            <h3 className="font-semibold text-slate-800 tracking-tight">Configure Resume Details</h3>
            <p className="text-xs text-slate-500">Live-edit terms & values for immediate print updating</p>
          </div>
        </div>
        <button
          onClick={onReset}
          className="flex items-center space-x-1.5 px-3 py-1.5 border border-slate-200 text-slate-600 rounded-lg text-xs font-semibold hover:bg-slate-100 active:scale-95 transition-all"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Original</span>
        </button>
      </div>

      {/* Tabs list */}
      <div className="flex border-b border-slate-100 overflow-x-auto text-xs font-semibold select-none scrollbar-none bg-slate-50/20">
        <button
          onClick={() => setActiveTab("contact")}
          className={`flex-1 py-3.5 px-4 text-center border-b-2 whitespace-nowrap flex items-center justify-center space-x-1.5 ${
            activeTab === "contact" ? "border-indigo-600 text-indigo-600 bg-white" : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
          }`}
        >
          <User className="w-3.5 h-3.5" />
          <span>General Info</span>
        </button>
        <button
          onClick={() => setActiveTab("education")}
          className={`flex-1 py-3.5 px-4 text-center border-b-2 whitespace-nowrap flex items-center justify-center space-x-1.5 ${
            activeTab === "education" ? "border-indigo-600 text-indigo-600 bg-white" : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Academics</span>
        </button>
        <button
          onClick={() => setActiveTab("skills")}
          className={`flex-1 py-3.5 px-4 text-center border-b-2 whitespace-nowrap flex items-center justify-center space-x-1.5 ${
            activeTab === "skills" ? "border-indigo-600 text-indigo-600 bg-white" : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          <span>Skills Core</span>
        </button>
        <button
          onClick={() => setActiveTab("projects")}
          className={`flex-1 py-3.5 px-4 text-center border-b-2 whitespace-nowrap flex items-center justify-center space-x-1.5 ${
            activeTab === "projects" ? "border-indigo-600 text-indigo-600 bg-white" : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
          }`}
        >
          <Briefcase className="w-3.5 h-3.5" />
          <span>Projects</span>
        </button>
        <button
          onClick={() => setActiveTab("achievements")}
          className={`flex-1 py-3.5 px-4 text-center border-b-2 whitespace-nowrap flex items-center justify-center space-x-1.5 ${
            activeTab === "achievements" ? "border-indigo-600 text-indigo-600 bg-white" : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          <span>Leadership</span>
        </button>
        <button
          onClick={() => setActiveTab("misc")}
          className={`flex-1 py-3.5 px-4 text-center border-b-2 whitespace-nowrap flex items-center justify-center space-x-1.5 ${
            activeTab === "misc" ? "border-indigo-600 text-indigo-600 bg-white" : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"
          }`}
        >
          <Languages className="w-3.5 h-3.5" />
          <span>Extra & Langs</span>
        </button>
      </div>

      {/* Editor Body */}
      <div className="p-6 flex-1 overflow-y-auto space-y-5 select-text">

        {/* 1. Contact / General tab */}
        {activeTab === "contact" && (
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Primary Identity</h4>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Full Name</label>
                <input
                  type="text"
                  value={data.personalInfo.name}
                  onChange={(e) => updatePersonalInfo("name", e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:border-indigo-500 focus:outline-hidden"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Professional Headline</label>
                <input
                  type="text"
                  value={data.personalInfo.headline}
                  onChange={(e) => updatePersonalInfo("headline", e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:border-indigo-500 focus:outline-hidden"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Candidate Email</label>
                <input
                  type="email"
                  value={data.personalInfo.email}
                  onChange={(e) => updatePersonalInfo("email", e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:border-indigo-500 focus:outline-hidden"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">Active Mobile</label>
                <input
                  type="text"
                  value={data.personalInfo.phone}
                  onChange={(e) => updatePersonalInfo("phone", e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:border-indigo-500 focus:outline-hidden"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">LinkedIn Username / Link</label>
                <input
                  type="text"
                  value={data.personalInfo.linkedin}
                  onChange={(e) => updatePersonalInfo("linkedin", e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:border-indigo-500 focus:outline-hidden"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-600">GitHub Handle / Link</label>
                <input
                  type="text"
                  value={data.personalInfo.github}
                  onChange={(e) => updatePersonalInfo("github", e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:border-indigo-500 focus:outline-hidden"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-600">Location (City, State, Country)</label>
              <input
                type="text"
                value={data.personalInfo.location}
                onChange={(e) => updatePersonalInfo("location", e.target.value)}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm bg-slate-50 focus:bg-white focus:border-indigo-500 focus:outline-hidden"
              />
            </div>

            {/* Profile Photo Uploader */}
            <div className="space-y-2 border border-slate-100 bg-slate-50/50 rounded-xl p-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-600">
                <Image className="w-4 h-4 text-slate-500" />
                <span>Candidate Professional Portrait</span>
              </div>
              <p className="text-[11px] text-slate-400">
                Optional: Upload a clean business headshot (like the attached recruiter blazer photo) and choose/toggle "Modern Layout" to exhibit your biography photo. Traditional layouts will omit pictures for strict technical parsing.
              </p>
              
              <div className="flex items-center space-x-4 pt-1">
                {data.personalInfo.photoUrl ? (
                  <div className="relative">
                    <img
                      src={data.personalInfo.photoUrl}
                      alt="Uploaded face portrait"
                      className="w-14 h-14 rounded-full object-cover border-2 border-indigo-100 shadow-inner"
                    />
                    <button
                      onClick={removePhoto}
                      className="absolute -top-1.5 -right-1.5 p-0.5 bg-red-100 text-red-600 rounded-full hover:bg-red-200 shadow-xs transition-colors"
                      title="Delete photograph"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <div className="w-14 h-14 rounded-full border border-dashed border-slate-350 bg-white flex flex-col items-center justify-center text-slate-400">
                    <User className="w-6 h-6 animate-pulse" />
                  </div>
                )}
                
                <div className="flex-1">
                  <label className="inline-block px-3 py-1.5 bg-white border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-600 text-xs font-semibold rounded-lg cursor-pointer transition-colors active:scale-95">
                    Browse Portrait Image File
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                  <span className="block text-[10px] text-slate-400 mt-1">Supports PNG, JPG, JPEG up to 3MB</span>
                </div>
              </div>
            </div>

            <div className="space-y-1.5 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">Professional Summary</label>
                <div className="text-[10px] text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full font-semibold">Recruiter Grade</div>
              </div>
              <textarea
                value={data.professionalSummary}
                onChange={(e) => onChange({ ...data, professionalSummary: e.target.value })}
                rows={5}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-xs leading-relaxed bg-slate-50 focus:bg-white focus:border-indigo-500 focus:outline-hidden text-slate-600"
                placeholder="Write a clear, strong action-driven professional summary..."
              />
            </div>
          </div>
        )}

        {/* 2. Education Tab */}
        {activeTab === "education" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Education Milestones</h4>
              <button
                onClick={addEdu}
                className="flex items-center space-x-1 text-indigo-600 hover:text-indigo-800 text-xs font-semibold bg-indigo-50/50 hover:bg-indigo-50 px-2 py-1 rounded-md transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Degree</span>
              </button>
            </div>

            <div className="space-y-4">
              {data.education.map((edu, idx) => (
                <div key={edu.id} className="p-4 border border-slate-200 rounded-xl relative bg-slate-50/30 space-y-3">
                  <button
                    onClick={() => removeEdu(idx)}
                    className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Institution / University</label>
                    <input
                      type="text"
                      value={edu.institution}
                      onChange={(e) => handleEduChange(idx, "institution", e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm bg-white focus:border-indigo-500 focus:outline-hidden"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Degree</label>
                      <input
                        type="text"
                        value={edu.degree}
                        onChange={(e) => handleEduChange(idx, "degree", e.target.value)}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Field of Study</label>
                      <input
                        type="text"
                        value={edu.fieldOfStudy || ""}
                        onChange={(e) => handleEduChange(idx, "fieldOfStudy", e.target.value)}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Location</label>
                      <input
                        type="text"
                        value={edu.location || ""}
                        onChange={(e) => handleEduChange(idx, "location", e.target.value)}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Year of Passing</label>
                      <input
                        type="text"
                        value={edu.endYear}
                        onChange={(e) => handleEduChange(idx, "endYear", e.target.value)}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Score (CGPA/%)</label>
                      <input
                        type="text"
                        value={edu.score}
                        onChange={(e) => handleEduChange(idx, "score", e.target.value)}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 3. Skills Tab */}
        {activeTab === "skills" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Technical skill categories</h4>
              <button
                onClick={addSkillCategory}
                className="flex items-center space-x-1 text-indigo-600 hover:text-indigo-800 text-xs font-semibold bg-indigo-50/50 hover:bg-indigo-50 px-2 py-1 rounded-md transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Category</span>
              </button>
            </div>

            <div className="space-y-4">
              {data.skills.map((category, idx) => (
                <div key={category.id} className="p-4 border border-slate-200 rounded-xl relative bg-slate-50/30 space-y-3">
                  <button
                    onClick={() => removeSkillCategory(idx)}
                    className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Category Title</label>
                    <input
                      type="text"
                      value={category.categoryName}
                      onChange={(e) => handleSkillCatLabelChange(idx, e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm bg-white font-semibold focus:border-indigo-500 focus:outline-hidden"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Keywords (Comma Separated)</label>
                      <span className="text-[10px] text-slate-400 italic">Separate with commas</span>
                    </div>
                    <textarea
                      value={category.skills.join(", ")}
                      onChange={(e) => handleSkillsChange(idx, e.target.value)}
                      rows={2}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs leading-relaxed bg-white focus:border-indigo-500 focus:outline-hidden text-slate-600"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. Projects Tab */}
        {activeTab === "projects" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Research & Technology Projects</h4>
              <button
                onClick={addProject}
                className="flex items-center space-x-1 text-indigo-600 hover:text-indigo-800 text-xs font-semibold bg-indigo-50/50 hover:bg-indigo-50 px-2 py-1 rounded-md transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Project</span>
              </button>
            </div>

            <div className="space-y-5">
              {data.projects.map((proj, projIdx) => (
                <div key={proj.id} className="p-4 border border-slate-200 rounded-xl relative bg-slate-50/30 space-y-3">
                  <button
                    onClick={() => removeProject(projIdx)}
                    className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Project Title</label>
                    <input
                      type="text"
                      value={proj.title}
                      onChange={(e) => handleProjChange(projIdx, "title", e.target.value)}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm bg-white font-semibold focus:border-indigo-500 focus:outline-hidden"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2 space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Role / Responsibility</label>
                      <input
                        type="text"
                        value={proj.role || ""}
                        onChange={(e) => handleProjChange(projIdx, "role", e.target.value)}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Timeline Date</label>
                      <input
                        type="text"
                        value={proj.date || ""}
                        onChange={(e) => handleProjChange(projIdx, "date", e.target.value)}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-white"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[11px] font-bold text-slate-500 uppercase">Core Stack (Comma Separated)</label>
                    <input
                      type="text"
                      value={proj.technologies.join(", ")}
                      onChange={(e) => handleProjChange(projIdx, "technologies", e.target.value.split(",").map(t => t.trim()).filter(Boolean))}
                      className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-white"
                    />
                  </div>

                  {/* High-impact description bullet points */}
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Impact Bullet Points (ATS Friendly)</label>
                      <button
                        onClick={() => addProjBullet(projIdx)}
                        className="flex items-center space-x-1 text-xs text-indigo-600 font-semibold"
                      >
                        <Plus className="w-3 h-3" />
                        <span>Add Bullet</span>
                      </button>
                    </div>

                    <div className="space-y-2">
                      {proj.descriptionPoints.map((bullet, bulletIdx) => (
                        <div key={bulletIdx} className="flex items-start space-x-2">
                          <span className="text-slate-400 text-sm mt-1.5 font-bold">•</span>
                          <textarea
                            value={bullet}
                            onChange={(e) => updateProjBullet(projIdx, bulletIdx, e.target.value)}
                            rows={2}
                            className="flex-1 px-2 py-1.5 border border-slate-200 rounded-lg text-xs leading-normal bg-white focus:border-indigo-500 focus:outline-hidden"
                          />
                          <button
                            onClick={() => removeProjBullet(projIdx, bulletIdx)}
                            className="p-1 px-1.5 text-slate-400 hover:text-red-500 rounded-lg mt-1"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. Achievements / Leadership Tab */}
        {activeTab === "achievements" && (
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Leadership & Academic Contributions</h4>
              <button
                onClick={addAch}
                className="flex items-center space-x-1 text-indigo-600 hover:text-indigo-800 text-xs font-semibold bg-indigo-50/50 hover:bg-indigo-50 px-2 py-1 rounded-md transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Milestone</span>
              </button>
            </div>

            <div className="space-y-4">
              {data.achievements.map((ach, idx) => (
                <div key={ach.id} className="p-4 border border-slate-200 rounded-xl relative bg-slate-50/30 space-y-3">
                  <button
                    onClick={() => removeAch(idx)}
                    className="absolute top-3 right-3 p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Role / Position Title</label>
                      <input
                        type="text"
                        value={ach.role}
                        onChange={(e) => handleAchChange(idx, "role", e.target.value)}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm bg-white font-semibold"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Organization / Institution</label>
                      <input
                        type="text"
                        value={ach.organization}
                        onChange={(e) => handleAchChange(idx, "organization", e.target.value)}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-sm bg-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-3">
                    <div className="col-span-2 space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Activity Bullet Description</label>
                      <textarea
                        value={ach.description}
                        onChange={(e) => handleAchChange(idx, "description", e.target.value)}
                        rows={2}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs leading-normal bg-white"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[11px] font-bold text-slate-500 uppercase">Active Year</label>
                      <input
                        type="text"
                        value={ach.year}
                        onChange={(e) => handleAchChange(idx, "year", e.target.value)}
                        className="w-full px-3 py-1.5 border border-slate-200 rounded-lg text-xs bg-white"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. Extra Curricular, Certifications, Languages */}
        {activeTab === "misc" && (
          <div className="space-y-5">
            
            {/* Certifications Sub-Section */}
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Professional Certifications</h4>
                <button
                  onClick={addCert}
                  className="flex items-center space-x-1 text-indigo-600 hover:text-indigo-850 text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Cert</span>
                </button>
              </div>

              <div className="space-y-3">
                {data.certifications.map((cert, idx) => (
                  <div key={cert.id} className="flex gap-2 items-center bg-slate-50/50 p-2.5 rounded-lg border border-slate-200">
                    <input
                      type="text"
                      value={cert.name}
                      onChange={(e) => handleCertChange(idx, "name", e.target.value)}
                      placeholder="Certificate Course Title"
                      className="flex-1 px-2 py-1 border border-slate-200 rounded bg-white text-xs"
                    />
                    <input
                      type="text"
                      value={cert.issuer}
                      onChange={(e) => handleCertChange(idx, "issuer", e.target.value)}
                      placeholder="Issuer"
                      className="w-1/3 px-2 py-1 border border-slate-200 rounded bg-white text-xs"
                    />
                    <input
                      type="text"
                      value={cert.year}
                      onChange={(e) => handleCertChange(idx, "year", e.target.value)}
                      placeholder="Year"
                      className="w-16 px-2 py-1 border border-slate-200 rounded bg-white text-xs text-center"
                    />
                    <button
                      onClick={() => removeCert(idx)}
                      className="text-slate-400 hover:text-red-500 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Extracurriculars Sub-Section */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Extracurricular Activities</h4>
                <button
                  onClick={addExtra}
                  className="flex items-center space-x-1 text-indigo-600 hover:text-indigo-850 text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Item</span>
                </button>
              </div>

              <div className="space-y-2">
                {data.extracurriculars.map((e, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <span className="text-slate-400 font-bold">•</span>
                    <input
                      type="text"
                      value={e}
                      onChange={(eObj) => handleExtraChange(idx, eObj.target.value)}
                      className="flex-1 px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white text-xs"
                    />
                    <button
                      onClick={() => removeExtra(idx)}
                      className="text-slate-400 hover:text-red-500 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages Sub-Section */}
            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Languages (Recruiter format)</h4>
                <button
                  onClick={addLanguage}
                  className="flex items-center space-x-1 text-indigo-600 hover:text-indigo-850 text-xs font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Lang</span>
                </button>
              </div>

              <div className="space-y-2">
                {data.languages.map((l, idx) => (
                  <div key={idx} className="flex gap-2 items-center">
                    <input
                      type="text"
                      value={l}
                      onChange={(eObj) => handleLanguageChange(idx, eObj.target.value)}
                      placeholder="e.g. English (Fluent)"
                      className="flex-1 px-2.5 py-1.5 border border-slate-200 rounded-lg bg-white text-xs"
                    />
                    <button
                      onClick={() => removeLanguage(idx)}
                      className="text-slate-400 hover:text-red-500 p-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

      </div>

      {/* Quick Recruiter compliance info footer */}
      <div className="p-4 bg-amber-50/50 border-t border-slate-100 flex items-start space-x-2.5 text-[11px] text-amber-700 select-none">
        <AlertCircle className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <span className="font-semibold">Recruiter Guideline:</span> AI algorithms parse headers in numerical/topological order. Keep structural content clean, aligned, and utilize high-impact action verbs.
        </p>
      </div>

    </div>
  );
}
