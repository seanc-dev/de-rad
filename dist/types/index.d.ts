/**
 * Core interfaces for the DeRad Bot system
 */
export interface DetectionResult {
    isRadicalized: boolean;
    confidence: number;
    categories: string[];
    biasScore: number;
    evidence: string[];
    context?: string;
    timestamp: Date;
}
export interface SafetyResult {
    isSafe: boolean;
    riskLevel: "low" | "medium" | "high";
    concerns: string[];
    recommendations: string[];
}
export interface Response {
    content: string;
    evidence: string[];
    tone: "calm" | "neutral" | "supportive";
    safetyValidated: boolean;
    platformSpecific: PlatformResponse;
    timestamp: Date;
}
export interface PlatformResponse {
    platform: "twitter" | "reddit";
    content: string;
    metadata?: Record<string, unknown>;
}
export interface ValidationResult {
    isValid: boolean;
    errors: string[];
    warnings: string[];
}
export interface Content {
    id: string;
    platform: "twitter" | "reddit";
    author: string;
    content: string;
    timestamp: Date;
    metadata?: Record<string, unknown>;
}
export interface ContentAnalyzer {
    detectRadicalization(content: string): Promise<DetectionResult>;
    validateSafety(content: string): Promise<SafetyResult>;
}
export interface ResponseGenerator {
    generateResponse(detection: DetectionResult): Promise<Response>;
    validateResponse(response: Response): Promise<ValidationResult>;
}
export interface PlatformAdapter {
    monitorContent(): Promise<Content[]>;
    postResponse(response: Response): Promise<void>;
    getRateLimitInfo(): Promise<RateLimitInfo>;
}
export interface RateLimitInfo {
    remaining: number;
    reset: Date;
    limit: number;
}
export interface Config {
    detection: DetectionConfig;
    platforms: PlatformConfig;
    safety: SafetyConfig;
    response: ResponseConfig;
    logging: LoggingConfig;
    monitoring: MonitoringConfig;
}
export interface DetectionConfig {
    confidence_threshold: number;
    bias_threshold: number;
    categories: string[];
    context_awareness: boolean;
    user_history_weight: number;
}
export interface PlatformConfig {
    twitter: TwitterConfig;
    reddit: RedditConfig;
}
export interface TwitterConfig {
    rate_limit: number;
    max_replies_per_hour: number;
    monitor_keywords: string[];
}
export interface RedditConfig {
    subreddits: string[];
    rate_limit: number;
    max_comments_per_hour: number;
}
export interface SafetyConfig {
    harm_prevention: boolean;
    content_filtering: boolean;
    ethical_guidelines: boolean;
    response_validation: boolean;
    tone_validation: boolean;
}
export interface ResponseConfig {
    max_length: number;
    evidence_required: boolean;
    tone: string;
    include_facts: boolean;
    counter_narrative: boolean;
}
export interface LoggingConfig {
    level: string;
    format: string;
    file: string;
}
export interface MonitoringConfig {
    metrics_enabled: boolean;
    alerting_enabled: boolean;
    dashboard_url: string;
}
//# sourceMappingURL=index.d.ts.map