export interface News {
  id?: number;
  title: string;
  description: string;
  category: string;
  source: string;
  language: string;
  newsUrl?: string;
  imageUrl?: string;
  publishedDate?: string;
}

export interface ItJob {
  id?: number;
  companyName: string;
  jobTitle: string;
  location: string;
  experienceRequired: string;
  employmentType: string;
  applyLink: string;
  postedDate?: string;
}

export interface GovJob {
  id?: number;
  jobTitle: string;
  organization: string;
  qualification: string;
  location: string;
  lastDate: string;
  applyLink: string;
  postedDate?: string;
}
