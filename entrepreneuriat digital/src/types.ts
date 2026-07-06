export interface Video {
  id: string;
  title: string;
  duration: string;
  views: number;
  date: string;
  category: string;
  thumbnail?: string;
  youtubeId?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  sector: string;
  goal: number;
  raised: number;
  daysLeft: number;
  status: 'submitted' | 'review' | 'funded' | 'rejected';
  author: string;
  location: string;
}

export interface FundingOpportunity {
  id: string;
  title: string;
  organization: string;
  type: 'grant' | 'investor' | 'call';
  amount: string;
  deadline: string;
  sector: string;
  description: string;
  link: string;
}
