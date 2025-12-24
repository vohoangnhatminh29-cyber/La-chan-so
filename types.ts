
export enum RiskLevel {
  LOW = 'THẤP',
  MEDIUM = 'TRUNG BÌNH',
  HIGH = 'CAO'
}

export interface AnalysisResult {
  riskLevel: RiskLevel;
  explanation: string;
  isScam: boolean;
  patternsFound: string[];
  recommendations: string[];
  locationInfo?: {
    region: string;
    details: string;
    mapUri?: string;
    isInternational?: boolean;
    originCountry?: string;
  };
}

export interface ScamScenario {
  id: string;
  title: string;
  category: string;
  description: string;
  signs: string[];
  prevention: string;
  targetAudience?: string[];
}

export interface ScamNews {
  title: string;
  url: string;
  source: string;
  date: string;
  snippet: string;
}

export interface ScamVideo {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
  source: string;
  description: string;
}

export interface SafetyRule {
  id: string;
  title: string;
  content: string;
  icon: string;
}

export interface HandlingStep {
  condition: string;
  actions: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface CommunityReport {
  platform: string;
  target: string;
  description: string;
}

export interface ScamAlert {
  id: string;
  type: 'URGENT' | 'COMMUNITY' | 'HOT';
  timestamp: string;
  content: string;
}
