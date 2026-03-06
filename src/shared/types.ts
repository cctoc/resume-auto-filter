export interface Resume {
  id?: number;
  name: string;
  version: number;
  isDefault: boolean;
  basicInfo: {
    name: string;
    gender: string;
    age: number;
    dateOfBirth: string;
    workYears: number;
    email: string;
    phone: string;
    city: string;
    hometownCity: string;
    photo: string;
    maritalStatus: string;
    politicalStatus: string;
    ethnicity: string;
    height: number;
    weight: number;
    idNumber: string;
    contactAddress: string;
    healthStatus: string;
    emergencyContact: string;
    emergencyPhone: string;
    partyJoinDate: string;
    professionalTitle: string;
    povertyCertificate: string;
    registeredResidence: string;
    livingAddress: string;
    expectedSalary: {
      min: number;
      max: number;
      currency: string;
    };
    [key: string]: any;
  };
  education: Array<{
    id: string;
    school: string;
    degree: string;
    major: string;
    educationType: string;
    startDate: string;
    endDate: string;
    degreeType: string;
    studyForm: string;
    admissionPath: string;
    technicalTitle: string;
    professionalExpertise: string;
  }>;
  workExperience: Array<{
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
    reasonForLeaving: string;
    isCurrentJob: boolean;
  }>;
  internshipExperience: Array<{
    id: string;
    company: string;
    position: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  projects: Array<{
    id: string;
    name: string;
    role: string;
    techStack: string[];
    description: string;
    url: string;
    startDate: string;
    endDate: string;
  }>;
  skills: Array<{
    id: string;
    name: string;
    level: string;
  }>;
  languageSkills: Array<{
    id: string;
    language: string;
    level: string;
  }>;
  certificates: Array<{
    id: string;
    name: string;
    issueDate: string;
    issuer: string;
  }>;
  trainingExperience: Array<{
    id: string;
    name: string;
    organization: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  socialActivities: Array<{
    id: string;
    name: string;
    role: string;
    startDate: string;
    endDate: string;
    description: string;
  }>;
  others: {
    selfIntroduction: string;
    awards: string[];
    hobbies: string[];
    references: Array<{
      name: string;
      position: string;
      company: string;
      contact: string;
    }>;
    keyAchievements: string;
    rewardsAndPunishments: string;
    interestsAndSpecialties: string;
    hasMilitaryService: string;
    pendingMatters: string;
    familyMembers: Array<{
      name: string;
      relationship: string;
      occupation: string;
      contact: string;
    }>;
    otherIllnesses: string;
    [key: string]: any;
  };
  createdAt: number;
  updatedAt: number;
}

export interface DeliveryRecord {
  id?: number;
  positionName: string;
  companyName: string;
  url: string;
  salary?: string;
  location?: string;
  deliveryTime: number;
  status: 'pending' | 'success' | 'failed';
  notes?: string;
}

export interface Position {
  id: string;
  name: string;
  company: string;
  url: string;
  salary?: string;
  location?: string;
  requirements?: string[];
}

export interface AppSettings {
  aiApiKey: string;
  aiProvider: 'openai' | 'claude' | 'aliyun' | 'deepseek';
  aiModel: string;
  aiApiUrl: string;
  autoSubmit: boolean;
  showNotifications: boolean;
  theme: 'light' | 'dark' | 'system';
}

export interface Message {
  action: string;
  payload?: unknown;
}

export interface MessageResponse {
  success: boolean;
  data?: unknown;
  error?: string;
}
