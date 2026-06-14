/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  location?: string;
  startYear?: string;
  endYear: string;
  score: string;
  scoreLabel: string; // e.g. "CGPA", "Percentage", "GPA"
}

export interface ProjectEntry {
  id: string;
  title: string;
  technologies: string[];
  descriptionPoints: string[];
  role?: string;
  date?: string;
}

export interface SkillCategory {
  id: string;
  categoryName: string;
  skills: string[];
}

export interface CertificationEntry {
  id: string;
  name: string;
  issuer: string;
  year: string;
}

export interface LeadershipEntry {
  id: string;
  role: string;
  organization: string;
  year: string;
  description: string;
}

export interface PersonalInfo {
  name: string;
  headline: string;
  email: string;
  phone: string;
  linkedin: string;
  github: string;
  location: string;
  photoUrl?: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  professionalSummary: string;
  education: EducationEntry[];
  skills: SkillCategory[];
  projects: ProjectEntry[];
  certifications: CertificationEntry[];
  achievements: LeadershipEntry[];
  extracurriculars: string[];
  languages: string[];
}

export type TimelineLayout = "ats" | "modern" | "executive";
