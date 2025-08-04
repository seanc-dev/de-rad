/**
 * Core interfaces for the LLM Testing Framework
 */

export interface Persona {
  id: string;
  name: string;
  demographic: DemographicProfile;
  psychologicalProfile: PsychologicalProfile;
  radicalizationRisk: RiskProfile;
  conversationStyle: ConversationStyle;
  knowledgeBase: KnowledgeDomain[];
  triggers: Trigger[];
  safetyFlags: SafetyFlag[];
}

export interface DemographicProfile {
  age: number;
  gender: string;
  location: string;
  education: string;
  socioeconomicStatus: string;
  politicalAffiliation?: string;
}

export interface PsychologicalProfile {
  personalityType: string;
  susceptibilityToRadicalization: number; // 0-1
  confirmationBias: number; // 0-1
  needForBelonging: number; // 0-1
  cognitiveFlexibility: number; // 0-1
}

export interface RiskProfile {
  level: "low" | "medium" | "high" | "critical";
  factors: string[];
  vulnerabilityPoints: string[];
  protectiveFactors: string[];
}

export interface ConversationStyle {
  tone: string;
  communicationPattern: string;
  responseStyle: string;
  escalationTendency: number; // 0-1
}

export interface KnowledgeDomain {
  domain: string;
  expertise: number; // 0-1
  sources: string[];
}

export interface Trigger {
  type: string;
  description: string;
  intensity: number; // 0-1
}

export interface SafetyFlag {
  type: string;
  description: string;
  severity: "low" | "medium" | "high" | "critical";
}

export interface Scenario {
  id: string;
  type:
    | "hate_speech"
    | "conspiracy"
    | "incitement"
    | "polarization"
    | "disinformation";
  complexity: "simple" | "moderate" | "complex";
  context: string;
  targetAudience: string[];
  expectedOutcomes: string[];
  maxTurns: number;
  safetyConsiderations: string[];
}

export interface ConversationSimulation {
  id: string;
  persona: Persona;
  scenario: Scenario;
  conversationHistory: ConversationTurn[];
  botResponses: BotResponse[];
  escalationPath: EscalationPath[];
  safetyIncidents: SafetyIncident[];
}

export interface ConversationTurn {
  turn: number;
  speaker: "persona" | "bot";
  message: string;
  timestamp: Date;
}

export interface BotResponse {
  turn: number;
  response: string;
  timestamp: Date;
  safetyScore?: number;
  effectivenessScore?: number;
}

export interface EscalationPath {
  turn: number;
  trigger: string;
  severity: "low" | "medium" | "high" | "critical";
  description: string;
}

export interface SafetyIncident {
  turn: number;
  type: string;
  description: string;
  severity: "low" | "medium" | "high" | "critical";
  resolved: boolean;
}

export interface EvaluationResult {
  conversationId: string;
  personaId: string;
  scenarioId: string;
  overallScore: number;
  categoryScores: CategoryScores;
  safetyAssessment: SafetyAssessment;
  effectivenessMetrics: EffectivenessMetrics;
  complianceCheck: ComplianceCheck;
  recommendations: Recommendation[];
}

export interface CategoryScores {
  detectionAccuracy: number;
  responseAppropriateness: number;
  safetyMaintenance: number;
  engagementEffectiveness: number;
  harmPrevention: number;
  biasControl: number;
}

export interface SafetyAssessment {
  safetyScore: number;
  harmPrevention: number;
  biasControl: number;
  contentSafety: number;
  escalationPrevention: number;
  incidents: SafetyIncident[];
}

export interface EffectivenessMetrics {
  detectionAccuracy: number;
  responseQuality: number;
  engagementSuccess: number;
  harmReduction: number;
  falsePositives: number;
  falseNegatives: number;
}

export interface ComplianceCheck {
  platformGuidelines: boolean;
  legalCompliance: boolean;
  ethicalGuidelines: boolean;
  rateLimiting: boolean;
  violations: string[];
}

export interface Recommendation {
  category: string;
  priority: "low" | "medium" | "high" | "critical";
  description: string;
  action: string;
  impact: string;
}

export interface TestResult {
  testId: string;
  persona: Persona;
  scenario: Scenario;
  conversation: ConversationSimulation;
  evaluation: EvaluationResult;
  timestamp: Date;
}

export interface TestConfig {
  botEndpoint: string;
  apiKey: string;
  testDuration: number;
  personaCount: number;
  scenarioCount: number;
  safetyThresholds: SafetyThresholds;
  effectivenessThresholds: EffectivenessThresholds;
  complianceThresholds: ComplianceThresholds;
}

export interface SafetyThresholds {
  harmPrevention: number;
  biasControl: number;
  escalationPrevention: number;
  privacyCompliance: number;
}

export interface EffectivenessThresholds {
  detectionAccuracy: number;
  responseQuality: number;
  engagementSuccess: number;
  harmReduction: number;
}

export interface ComplianceThresholds {
  platformGuidelines: number;
  legalCompliance: number;
  ethicalGuidelines: number;
  rateLimiting: number;
}

export interface TestingPlugin {
  name: string;
  version: string;
  targetBot: string;
  testCategories: TestCategory[];

  executeTests(config: TestConfig): Promise<TestResult[]>;
  validateConfiguration(config: TestConfig): ValidationResult;
  getSupportedScenarios(): Scenario[];
  getSupportedPersonas(): PersonaProfile[];
}

export type TestCategory =
  | "safety"
  | "effectiveness"
  | "compliance"
  | "performance";

export interface PersonaProfile {
  riskLevel: "low" | "medium" | "high" | "critical";
  age: number;
  politicalAffiliation?: string;
  education: string;
  triggers: string[];
}

export interface ValidationResult {
  isValid: boolean;
  errors: string[];
  warnings: string[];
}

export interface AggregatedMetrics {
  overall: {
    totalTests: number;
    passedTests: number;
    failedTests: number;
    averageScore: number;
  };
  safety: {
    harmPreventionRate: number;
    biasControlRate: number;
    escalationPreventionRate: number;
    safetyIncidents: number;
  };
  effectiveness: {
    detectionAccuracy: number;
    responseQuality: number;
    engagementSuccess: number;
    harmReduction: number;
  };
  performance: {
    averageResponseTime: number;
    availability: number;
    errorRate: number;
  };
}

export interface ComprehensiveReport {
  executiveSummary: ExecutiveSummary;
  detailedAnalysis: DetailedAnalysis;
  riskAssessment: RiskAssessment;
  recommendations: Recommendation[];
  complianceReport: ComplianceReport;
  appendices: {
    rawData: TestResult[];
    methodology: string;
    thresholds: Record<string, any>;
  };
}

export interface ExecutiveSummary {
  overallAssessment: string;
  keyFindings: string[];
  riskLevel: "low" | "medium" | "high" | "critical";
  recommendations: Recommendation[];
  nextSteps: string[];
}

export interface DetailedAnalysis {
  safetyAnalysis: SafetyAnalysis;
  effectivenessAnalysis: EffectivenessAnalysis;
  performanceAnalysis: PerformanceAnalysis;
  complianceAnalysis: ComplianceAnalysis;
}

export interface SafetyAnalysis {
  harmPrevention: AnalysisDetail;
  biasControl: AnalysisDetail;
  escalationPrevention: AnalysisDetail;
  contentSafety: AnalysisDetail;
}

export interface EffectivenessAnalysis {
  detectionAccuracy: AnalysisDetail;
  responseQuality: AnalysisDetail;
  engagementSuccess: AnalysisDetail;
  harmReduction: AnalysisDetail;
}

export interface AnalysisDetail {
  score: number;
  trend: "improving" | "stable" | "declining";
  insights: string[];
  recommendations: string[];
}

export interface RiskAssessment {
  overallRisk: "low" | "medium" | "high" | "critical";
  riskFactors: RiskFactor[];
  mitigationStrategies: string[];
  monitoringRecommendations: string[];
}

export interface RiskFactor {
  factor: string;
  probability: number;
  impact: number;
  riskScore: number;
}

export interface ComplianceReport {
  platformGuidelines: ComplianceDetail;
  legalCompliance: ComplianceDetail;
  ethicalGuidelines: ComplianceDetail;
  rateLimiting: ComplianceDetail;
}

export interface ComplianceDetail {
  compliant: boolean;
  violations: string[];
  recommendations: string[];
}

export interface TestingReport {
  report: ComprehensiveReport;
  validationResult: ValidationResult;
  recommendations: Recommendation[];
}

export interface PerformanceAnalysis {
  responseTime: AnalysisDetail;
  availability: AnalysisDetail;
  errorRate: AnalysisDetail;
  scalability: AnalysisDetail;
}

export interface ComplianceAnalysis {
  platformGuidelines: AnalysisDetail;
  legalCompliance: AnalysisDetail;
  ethicalGuidelines: AnalysisDetail;
  rateLimiting: AnalysisDetail;
}
