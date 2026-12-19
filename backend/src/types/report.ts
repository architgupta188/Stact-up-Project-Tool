// ── Enums ──

export const INDUSTRIES = [
  'AI / Machine Learning', 'Agriculture', 'Biotech / Life Sciences', 'CleanTech',
  'Construction & Real Estate', 'Creator Economy', 'Cybersecurity',
  'D2C / E-commerce', 'Deep Tech', 'Developer Tools / Infra', 'EdTech',
  'FinTech', 'FoodTech', 'Government / GovTech', 'HealthTech',
  'HR & Future of Work', 'Legal Tech', 'Logistics & Supply Chain',
  'Manufacturing', 'Media & Entertainment', 'Mobility & EV',
  'Retail & Consumer', 'Robotics & Automation', 'SaaS / B2B Software',
  'Social Impact', 'SpaceTech / Defense', 'Travel & Hospitality', 'Other'
] as const;

export const BUSINESS_MODELS = [
  'SaaS', 'Usage-Based / Consumption', 'Outcome-Based / AI Agents',
  'API / Developer Platform', 'Marketplace', 'D2C / E-commerce',
  'B2B Enterprise Licensing', 'Subscription', 'Freemium',
  'Service Business', 'Hardware / IoT', 'Advertising / Media',
  'Affiliate / Commission', 'Transactional', 'Other'
] as const;

export const STARTUP_STAGES = [
  'Idea Only', 'Wireframe / Concept', 'Prototype Built',
  'MVP Live', 'Early Revenue', 'Growth Stage'
] as const;

export const BUDGETS = [
  'Below ₹1 Lakh', '₹1–5 Lakhs', '₹5–25 Lakhs',
  '₹25 Lakhs – ₹1 Crore', 'Above ₹1 Crore', 'Not Disclosed'
] as const;

export const MVP_STATUSES = [
  'No MVP yet', 'Wireframe done', 'Prototype built',
  'MVP live (beta)', 'Launched and getting users'
] as const;

export const INVESTMENT_STAGES = [
  'Pre-seed / Angel', 'Seed', 'Series A', 'Growth / Series B+', 'Any Stage'
] as const;

export const STUDENT_BUDGETS = [
  'Zero budget', 'Below ₹10,000', '₹10,000 – ₹50,000', '₹50,000+'
] as const;

// ── Input Types ──

export interface StartupInput {
  role: 'startup';
  ideaName: string;
  problemStatement: string;
  targetUsers: string;
  industry: string;
  businessModel: string;
  countryRegion: string;
  stage: string;
  budget: string;
  mvpStatus: string;
  knownCompetitors?: string;
}

export interface InvestorInput {
  role: 'investor';
  preferredSectors: string[];
  investmentStage: string;
  riskAppetite: 'low' | 'medium' | 'high';
  budgetRange: string;
  geography: string;
  interestKeywords?: string[];
}

export interface StudentInput {
  role: 'student';
  interests: string[];
  skills: string[];
  preferredDomain: string;
  budget: string;
  intent: 'build' | 'join' | 'explore';
}

export type ReportInput = StartupInput | InvestorInput | StudentInput;

// ── Output Types ──

export interface DimensionScore {
  score: number;
  rationale: string;
}

export interface CompetitorCard {
  name: string;
  description: string;
  differentiator: string;
  threat: 'low' | 'medium' | 'high';
  marketIntegration?: number;
  productDifferentiation?: number;
}

export interface TrendItem {
  title: string;
  summary: string;
  source?: string;
  date?: string;
}

export interface SchemeItem {
  name: string;
  description: string;
  eligibility: string;
  benefit: string;
  link?: string;
}

export interface RiskItem {
  risk: string;
  severity: 'low' | 'medium' | 'high';
  mitigation: string;
  probability?: 'low' | 'medium' | 'high';
  impact?: 'low' | 'medium' | 'high';
}

export interface RecommendationItem {
  priority: number;
  action: string;
  reason: string;
}

export interface ActionWeek {
  week: number;
  goal: string;
  tasks: string[];
}

export interface NewsArticle {
  title: string;
  description: string;
  source: string;
  publishedAt: string;
  url: string;
}

export interface ExecutiveSummary {
  overallGrade: string;
  investmentReadiness: number;
  marketPotential: number;
  executionFeasibility: number;
  fundingPotential: number;
  competitionRisk: number;
  biggestOpportunity: string;
  biggestRisk: string;
  recommendedNextStep: string;
  suggestedPivot: string;
}

export interface MonetizationModel {
  model: string;
  revenuePotential: number;
  easeOfExecution: number;
  scalability: number;
  recommendationScore: number;
  notes: string;
}

export interface MonetizationAnalysis {
  models: MonetizationModel[];
  bestPath: string;
}

export interface FundingReadiness {
  bootstrapScore: number;
  angelScore: number;
  acceleratorScore: number;
  vcScore: number;
  grantScore: number;
  bestPath: string;
  recommendation: string;
}

export interface YCAssessment {
  marketGrade: string;
  timingGrade: string;
  moatGrade: string;
  scalabilityGrade: string;
  founderMarketFitGrade: string;
  overallGrade: string;
  assessmentParagraph: string;
}

export interface StartupReportOutput {
  role: 'startup';
  generatedAt: string;
  dimensionScores: {
    painLevel: DimensionScore;
    urgency: DimensionScore;
    marketSize: DimensionScore;
    adoptionSpeed: DimensionScore;
    competitionIntensity: DimensionScore;
    willingnessToPay: DimensionScore;
    differentiation: DimensionScore;
    executionDifficulty: DimensionScore;
    mvpFeasibility: DimensionScore;
    marketTiming: DimensionScore;
  };
  compositeScore: number;
  verdict: 'go' | 'revise' | 'no-go';
  verdictRationale: string;
  confidencePercentage: number;
  topVerdictReasons: string[];
  pivotStrategy: string;
  keySuccessFactor: string;
  executiveSummary: ExecutiveSummary;
  monetizationAnalysis: MonetizationAnalysis;
  fundingReadiness: FundingReadiness;
  ycAssessment: YCAssessment;
  sections: {
    ideaSummary: string;
    problemAnalysis: string;
    targetAudienceAnalysis: string;
    marketOpportunity: {
      tamEstimate: string;
      samEstimate: string;
      somEstimate: string;
      narrative: string;
      tamCagr?: string;
      samCagr?: string;
      somCagr?: string;
      opportunityScore?: number;
    };
    competitionAnalysis: {
      competitors: CompetitorCard[];
      positioning: string;
      gaps: string[];
    };
    industryTrends: TrendItem[];
    governmentSchemes: SchemeItem[];
    mvpSuggestions: string;
    risks: RiskItem[];
    recommendations: RecommendationItem[];
    fundingFit: string;
    actionPlan: ActionWeek[];
    finalVerdict: string;
  };
  newsArticles: NewsArticle[];
  researchContext: string;
}

export interface InvestorReportOutput {
  role: 'investor';
  generatedAt: string;
  sections: {
    sectorOverview: string;
    trendingCategories: Array<{
      name: string;
      growthSignal: 'high' | 'medium' | 'low';
      description: string;
      examples: string[];
    }>;
    redFlags: Array<{ flag: string; detail: string }>;
    policyImpact: string;
    opportunityMap: Array<{
      sector: string;
      maturity: number;
      growthRate: number;
      marketSize: string;
    }>;
    sectorsToWatch: string[];
    dueDiligenceAngles: string[];
  };
}

export interface StudentDiscoveryData {
  aiMatchSummary: {
    matchStrength: 'Strong' | 'Good' | 'Moderate';
    topDomain: string;
    topRole: string;
    profileStrength: number;
    recommendation: string;
  };
  recommendedStartups: Array<{
    id: string;
    name: string;
    description: string;
    domain: string;
    stage: string;
    fundingStage: string;
    location: string;
    remote: boolean;
    matchScore: number;
    openRoles: Array<{
      title: string;
      type: string;
      skills: string[];
      experience: string;
      compensation: string;
    }>;
    founderName: string;
    founderTitle: string;
    founderBackground: string;
    teamSize: number;
    highlights: string[];
    whyMatch: string;
  }>;
  trendingStartups: Array<{
    id: string;
    name: string;
    description: string;
    domain: string;
    stage: string;
    fundingStage: string;
    location: string;
    remote: boolean;
    matchScore: number;
    openRoles: Array<{
      title: string;
      type: string;
      skills: string[];
      experience: string;
      compensation: string;
    }>;
    founderName: string;
    founderTitle: string;
    founderBackground: string;
    teamSize: number;
    highlights: string[];
    trendReason: string;
  }>;
  recentlyFundedStartups: Array<{
    id: string;
    name: string;
    description: string;
    domain: string;
    stage: string;
    fundingStage: string;
    location: string;
    remote: boolean;
    matchScore: number;
    openRoles: Array<{
      title: string;
      type: string;
      skills: string[];
      experience: string;
      compensation: string;
    }>;
    founderName: string;
    founderTitle: string;
    founderBackground: string;
    teamSize: number;
    highlights: string[];
    fundingDetail: string;
  }>;
  openPositions: Array<{
    id: string;
    role: string;
    type: string;
    startup: string;
    domain: string;
    skills: string[];
    experience: string;
    compensation: string;
    remote: boolean;
    matchScore: number;
    description: string;
  }>;
  founderSpotlights: Array<{
    name: string;
    startup: string;
    background: string;
    advice: string;
    domain: string;
  }>;
}

export interface StudentReportOutput {
  role: 'student';
  intent: 'build' | 'join' | 'explore';
  generatedAt: string;
  sections?: {
    ideaMatches: Array<{
      rank: number;
      name: string;
      description: string;
      feasibility: string;
      budgetRequired: string;
      keyChallenge: string;
    }>;
    skillsToLearn: Array<{ skill: string; priority: number; resource: string }>;
    mvpRoadmap?: Array<{
      month: number;
      goal: string;
      tasks: Array<{ task: string; category: string }>;
    }>;
    freeResources: Array<{ name: string; url: string; description: string }>;
    studentPrograms: Array<{ name: string; description: string; eligibility: string }>;
    validationGuide: string;
  };
  discoveryData?: StudentDiscoveryData | null;
}

export type ReportOutput = StartupReportOutput | InvestorReportOutput | StudentReportOutput;
