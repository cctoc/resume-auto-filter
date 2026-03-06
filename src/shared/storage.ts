interface BasicInfo {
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
}

interface Education {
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
}

interface WorkExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
  reasonForLeaving: string;
  isCurrentJob: boolean;
}

interface InternshipExperience {
  id: string;
  company: string;
  position: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface Project {
  id: string;
  name: string;
  role: string;
  techStack: string[];
  description: string;
  url: string;
  startDate: string;
  endDate: string;
}

interface Skill {
  id: string;
  name: string;
  level: string;
}

interface LanguageSkill {
  id: string;
  language: string;
  level: string;
}

interface Certificate {
  id: string;
  name: string;
  issueDate: string;
  issuer: string;
}

interface TrainingExperience {
  id: string;
  name: string;
  organization: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface SocialActivity {
  id: string;
  name: string;
  role: string;
  startDate: string;
  endDate: string;
  description: string;
}

interface Reference {
  name: string;
  position: string;
  company: string;
  contact: string;
}

interface FamilyMember {
  name: string;
  relationship: string;
  occupation: string;
  contact: string;
}

interface Others {
  selfIntroduction: string;
  awards: string[];
  hobbies: string[];
  references: Reference[];
  keyAchievements: string;
  rewardsAndPunishments: string;
  interestsAndSpecialties: string;
  hasMilitaryService: string;
  pendingMatters: string;
  familyMembers: FamilyMember[];
  otherIllnesses: string;
}

export interface Resume {
  id?: number;
  name: string;
  version: number;
  isDefault: boolean;
  basicInfo: BasicInfo;
  education: Education[];
  workExperience: WorkExperience[];
  internshipExperience: InternshipExperience[];
  projects: Project[];
  skills: Skill[];
  languageSkills: LanguageSkill[];
  certificates: Certificate[];
  trainingExperience: TrainingExperience[];
  socialActivities: SocialActivity[];
  others: Others;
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

export interface AppSettings {
  aiApiKey: string;
  aiProvider: 'openai' | 'claude' | 'aliyun' | 'deepseek';
  aiModel: string;
  aiApiUrl: string;
  autoSubmit: boolean;
  showNotifications: boolean;
  theme: 'light' | 'dark' | 'system';
}

const DEFAULT_SETTINGS: AppSettings = {
  aiApiKey: '',
  aiProvider: 'openai',
  aiModel: 'gpt-3.5-turbo',
  aiApiUrl: 'https://api.openai.com/v1/chat/completions',
  autoSubmit: false,
  showNotifications: true,
  theme: 'system',
};

const DEFAULT_RESUME: Resume = {
  name: '默认简历',
  version: 1,
  isDefault: true,
  basicInfo: {
    name: '',
    gender: '',
    age: 0,
    dateOfBirth: '',
    workYears: 0,
    email: '',
    phone: '',
    city: '',
    hometownCity: '',
    photo: '',
    maritalStatus: '',
    politicalStatus: '',
    ethnicity: '',
    height: 0,
    weight: 0,
    idNumber: '',
    contactAddress: '',
    healthStatus: '',
    emergencyContact: '',
    emergencyPhone: '',
    partyJoinDate: '',
    professionalTitle: '',
    povertyCertificate: '',
    registeredResidence: '',
    livingAddress: '',
    expectedSalary: {
      min: 0,
      max: 0,
      currency: 'CNY',
    },
  },
  education: [],
  workExperience: [],
  internshipExperience: [],
  projects: [],
  skills: [],
  languageSkills: [],
  certificates: [],
  trainingExperience: [],
  socialActivities: [],
  others: {
    selfIntroduction: '',
    awards: [],
    hobbies: [],
    references: [],
    keyAchievements: '',
    rewardsAndPunishments: '',
    interestsAndSpecialties: '',
    hasMilitaryService: '',
    pendingMatters: '',
    familyMembers: [],
    otherIllnesses: '',
  },
  createdAt: Date.now(),
  updatedAt: Date.now(),
};

const STORAGE_KEYS = {
  RESUMES: 'resumes',
  SETTINGS: 'settings',
  DELIVERY_RECORDS: 'delivery_records',
};

class LocalStorageDB {
  private get<T>(key: string): Promise<T | null> {
    return new Promise((resolve) => {
      chrome.storage.local.get(key, (result) => {
        if (chrome.runtime.lastError) {
          console.error('Error getting data:', chrome.runtime.lastError);
          resolve(null);
          return;
        }
        const data = result[key];
        if (!data) {
          resolve(null);
          return;
        }
        try {
          resolve(data as T);
        } catch {
          resolve(null);
        }
      });
    });
  }

  private set<T>(key: string, value: T): Promise<void> {
    return new Promise((resolve) => {
      chrome.storage.local.set({ [key]: value }, () => {
        if (chrome.runtime.lastError) {
          console.error('Error setting data:', chrome.runtime.lastError);
        }
        resolve();
      });
    });
  }

  async getResumes(): Promise<Resume[]> {
    const data = await this.get<Resume[]>(STORAGE_KEYS.RESUMES);
    return data || [];
  }

  async saveResume(resume: Resume): Promise<number> {
    const resumes = await this.getResumes();
    if (resume.id) {
      const index = resumes.findIndex(r => r.id === resume.id);
      if (index >= 0) {
        resumes[index] = { ...resume, updatedAt: Date.now() };
      }
    } else {
      resume.id = Date.now();
      resume.createdAt = Date.now();
      resume.updatedAt = Date.now();
      resumes.push(resume);
    }
    await this.set(STORAGE_KEYS.RESUMES, resumes);
    return resume.id!;
  }

  async getResume(id: number): Promise<Resume | undefined> {
    const resumes = await this.getResumes();
    return resumes.find(r => r.id === id);
  }

  async getDefaultResume(): Promise<Resume | undefined> {
    const resumes = await this.getResumes();
    return resumes.find(r => r.isDefault);
  }

  async deleteResume(id: number): Promise<void> {
    const resumes = await this.getResumes();
    const filteredResumes = resumes.filter(r => r.id !== id);
    await this.set(STORAGE_KEYS.RESUMES, filteredResumes);
  }

  async setDefaultResume(id: number): Promise<void> {
    const resumes = await this.getResumes();
    const updatedResumes = resumes.map(r => ({
      ...r,
      isDefault: r.id === id
    }));
    await this.set(STORAGE_KEYS.RESUMES, updatedResumes);
  }

  async getDeliveryRecords(limit = 100): Promise<DeliveryRecord[]> {
    const records = await this.get<DeliveryRecord[]>(STORAGE_KEYS.DELIVERY_RECORDS);
    const recordsArray = records || [];
    return recordsArray
      .sort((a, b) => b.deliveryTime - a.deliveryTime)
      .slice(0, limit);
  }

  async addDeliveryRecord(record: DeliveryRecord): Promise<number> {
    const records = await this.getDeliveryRecords(1000);
    record.id = Date.now();
    records.unshift(record);
    await this.set(STORAGE_KEYS.DELIVERY_RECORDS, records);
    return record.id;
  }

  async updateDeliveryRecord(id: number, updates: Partial<DeliveryRecord>): Promise<void> {
    const records = await this.getDeliveryRecords(1000);
    const index = records.findIndex(r => r.id === id);
    if (index >= 0) {
      records[index] = { ...records[index], ...updates };
      await this.set(STORAGE_KEYS.DELIVERY_RECORDS, records);
    }
  }

  async deleteDeliveryRecord(id: number): Promise<void> {
    const records = await this.getDeliveryRecords(1000);
    const filteredRecords = records.filter(r => r.id !== id);
    await this.set(STORAGE_KEYS.DELIVERY_RECORDS, filteredRecords);
  }

  async clearDeliveryRecords(): Promise<void> {
    await this.set(STORAGE_KEYS.DELIVERY_RECORDS, []);
  }

  async getSettings(): Promise<AppSettings> {
    const settings = await this.get<AppSettings>(STORAGE_KEYS.SETTINGS);
    return settings || DEFAULT_SETTINGS;
  }

  async saveSettings(settings: Partial<AppSettings>): Promise<void> {
    const current = await this.getSettings();
    await this.set(STORAGE_KEYS.SETTINGS, { ...current, ...settings });
  }

  async exportData(): Promise<string> {
    const resumes = await this.getResumes();
    const records = await this.getDeliveryRecords(1000);
    const settings = await this.getSettings();
    return JSON.stringify({
      resumes,
      records,
      settings,
    }, null, 2);
  }

  async importData(jsonData: string): Promise<void> {
    try {
      const data = JSON.parse(jsonData);
      if (data.resumes) {
        await this.set(STORAGE_KEYS.RESUMES, data.resumes);
      }
      if (data.records) {
        await this.set(STORAGE_KEYS.DELIVERY_RECORDS, data.records);
      }
      if (data.settings) {
        await this.set(STORAGE_KEYS.SETTINGS, data.settings);
      }
    } catch (e) {
      console.error('Import failed:', e);
      throw new Error('Invalid data format');
    }
  }
}

const db = new LocalStorageDB();

export const storage = {
  getResumes: () => db.getResumes(),
  getResume: (id: number) => db.getResume(id),
  saveResume: (resume: Resume) => db.saveResume(resume),
  deleteResume: (id: number) => db.deleteResume(id),
  getDefaultResume: () => db.getDefaultResume(),
  setDefaultResume: (id: number) => db.setDefaultResume(id),
  getDeliveryRecords: (limit?: number) => db.getDeliveryRecords(limit),
  addDeliveryRecord: (record: DeliveryRecord) => db.addDeliveryRecord(record),
  updateDeliveryRecord: (id: number, updates: Partial<DeliveryRecord>) => db.updateDeliveryRecord(id, updates),
  deleteDeliveryRecord: (id: number) => db.deleteDeliveryRecord(id),
  clearDeliveryRecords: () => db.clearDeliveryRecords(),
  getSettings: () => db.getSettings(),
  saveSettings: (settings: Partial<AppSettings>) => db.saveSettings(settings),
  exportData: () => db.exportData(),
  importData: (jsonData: string) => db.importData(jsonData),
};

export { DEFAULT_SETTINGS, DEFAULT_RESUME };
