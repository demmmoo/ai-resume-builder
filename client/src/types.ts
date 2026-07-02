export interface PersonalInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  city: string
  desiredPosition: string
}

export interface ExperienceEntry {
  id: string
  company: string
  position: string
  startDate: string
  endDate: string
  current: boolean
  duties: string
  achievements: string
}

export interface EducationEntry {
  id: string
  institution: string
  specialty: string
  period: string
}

export interface LanguageEntry {
  id: string
  language: string
  level: string
}

export interface ResumeData {
  personal: PersonalInfo
  summary: string
  experience: ExperienceEntry[]
  education: EducationEntry[]
  skills: string
  languages: LanguageEntry[]
}

export const emptyPersonal: PersonalInfo = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  city: '',
  desiredPosition: '',
}

export const emptyResume: ResumeData = {
  personal: emptyPersonal,
  summary: '',
  experience: [],
  education: [],
  skills: '',
  languages: [],
}

export function makeId(): string {
  return Math.random().toString(36).slice(2, 10)
}
