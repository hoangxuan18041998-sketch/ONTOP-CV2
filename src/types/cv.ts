export interface PersonalInfo {
  fullName: string;
  dob: string;
  gender: string;
  position: string;
  phone: string;
  nationality: string;
  ethnicity: string;
  address: string;
}

export interface EducationItem {
  level: string;
  school: string;
}

export interface ExperienceItem {
  time: string;
  company: string;
  role: string;
  desc: string;
}

export interface CvData {
  avatar: string;
  personal: PersonalInfo;
  education: EducationItem[];
  experience: ExperienceItem[];
}

export const DEFAULT_CV_DATA: CvData = {
  avatar: '',
  personal: {
    fullName: '',
    dob: '',
    gender: '',
    position: '',
    phone: '',
    nationality: '',
    ethnicity: '',
    address: '',
  },
  education: [
    {
      level: '',
      school: '',
    },
  ],
  experience: [
    {
      time: '',
      company: '',
      role: '',
      desc: '',
    },
    {
      time: '',
      company: '',
      role: '',
      desc: '',
    },
  ],
};
