export interface ProfileInfo {
  fullName: string;
  initials: string;
  professionalTitle: string;
  institution: string;
  department: string;
  degree: string;
  academicStatus: string;
  hometown: string;
  currentLocation: string;
  email: string;
  linkedin: string;
  /**
   * Path or Data URL for the profile portrait.
   * To set a static file, place your image in /public/images/profile.jpg
   * and set this to '/images/profile.jpg' (or upload directly in the UI).
   */
  profilePhotoUrl: string | null;
  heroSummary: string;
}

export interface EducationItem {
  id: string;
  level: string;
  institution: string;
  degreeOrBoard: string;
  resultLabel: string;
  resultValue: string;
  statusNote: string;
}

export interface SkillCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  skills: string[];
}

export interface ProjectScreenshot {
  id: string;
  caption: string;
  imageUrl: string | null;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  overview: string;
  problemStatement: string;
  technologies: string[];
  objectives: string[];
  coverImageUrl: string;
  githubUrl: string;
  resultsNote: string;
  screenshots: ProjectScreenshot[];
}

export interface DigitalMarketingJourney {
  institution: string;
  area: string;
  description: string;
  visualUrl: string;
  focusTopics: string[];
  certificate: {
    fileName: string;
    fileType: 'image' | 'pdf';
    dataUrl: string;
  } | null;
}

export interface ActivityItem {
  id: string;
  organization: string;
  role: string;
  locationOrInstitution: string;
  description: string;
  photoUrl: string | null;
}

export type AchievementCategory =
  | 'Academic Achievements'
  | 'Training Certificates'
  | 'Project Recognition'
  | 'Volunteer Recognition'
  | 'Extracurricular Activities';

export interface AchievementItem {
  id: string;
  category: AchievementCategory;
  title: string;
  issuer: string;
  notes: string;
  isPlaceholder: boolean;
  attachment: {
    fileName: string;
    fileType: 'image' | 'pdf';
    dataUrl: string;
  } | null;
}

export interface ResumeDocument {
  fileName: string;
  uploadedAt: string;
  dataUrl: string;
}

export interface PortfolioData {
  profile: ProfileInfo;
  aboutParagraphs: string[];
  education: EducationItem[];
  skillCategories: SkillCategory[];
  projects: ProjectItem[];
  digitalMarketing: DigitalMarketingJourney;
  activities: ActivityItem[];
  achievements: AchievementItem[];
  resume: ResumeDocument | null;
}
