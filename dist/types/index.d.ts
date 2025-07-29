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
    twitter: string;
    reddit: string;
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
    platform: string;
    postResponse(response: Response): Promise<PostResult>;
    getRateLimitInfo(): Promise<RateLimitInfo>;
    authenticate(): Promise<boolean>;
    monitorContent(): Promise<Content[]>;
    validateContent(response: Response): Promise<ValidationResult>;
    getEngagementMetrics(): Promise<EngagementMetrics>;
    checkModerationCompliance(response: Response): Promise<ModerationResult>;
    validateSubredditRules(subreddit: string, response: Response): Promise<ValidationResult>;
    getCommentKarma(): Promise<number>;
    startMonitoring(): Promise<MonitoringStatus>;
    filterRelevantContent(content: Content[]): Promise<Content[]>;
    getContentStream(): Promise<ContentStream>;
    prioritizeContent(content: Content[]): Promise<PrioritizedContent[]>;
    checkForDuplicateResponse(response: Response): Promise<boolean>;
    validatePrivacyCompliance(response: Response): Promise<PrivacyResult>;
    formatForPlatform(response: Response): Promise<string>;
    retryWithBackoff(response: Response): Promise<RetryResult>;
    validateBeforePosting(response: Response): Promise<ValidationResult>;
    getPostingStats(): Promise<PostingStats>;
    checkSpamRisk(response: Response): Promise<SpamCheck>;
    calculateBackoff(attempts: number): Promise<BackoffInfo>;
    queueResponse(response: Response): Promise<QueueResult>;
    calculatePriority(response: Response): Promise<string>;
    handleRateLimitReset(): Promise<ResetResult>;
    logRateLimitEvent(event: string): Promise<LogEntry>;
    handleNetworkError(error: Error): Promise<ErrorResult>;
    handleAuthError(error: Error): Promise<ErrorResult>;
    handleFilteringError(error: Error): Promise<ErrorResult>;
    handlePolicyViolation(violation: string): Promise<PolicyResult>;
    getCircuitBreakerStatus(): Promise<CircuitBreakerStatus>;
    logError(error: Error, context: string): Promise<LogEntry>;
}
export interface RateLimitInfo {
    remaining: number;
    reset: Date;
    limit: number;
}
export interface PostResult {
    success: boolean;
    platform: string;
    content: string;
    error?: string;
    attempts?: number;
}
export interface EngagementMetrics {
    replies: number;
    retweets: number;
    likes: number;
    shares: number;
}
export interface ModerationResult {
    isCompliant: boolean;
    warnings: string[];
    blocked: boolean;
}
export interface MonitoringStatus {
    isActive: boolean;
    interval: number;
    lastCheck: Date;
}
export interface ContentStream {
    isActive: boolean;
    bufferSize: number;
    content: Content[];
}
export interface PrioritizedContent extends Content {
    priority: "high" | "medium" | "low";
    severity: number;
}
export interface PrivacyResult {
    isCompliant: boolean;
    issues: string[];
}
export interface RetryResult {
    success: boolean;
    attempts: number;
    backoff: number;
}
export interface PostingStats {
    successRate: number;
    totalPosts: number;
    failedPosts: number;
}
export interface SpamCheck {
    isSpam: boolean;
    riskLevel: "low" | "medium" | "high";
    reasons: string[];
}
export interface BackoffInfo {
    delay: number;
    maxDelay: number;
    attempts: number;
}
export interface QueueResult {
    isQueued: boolean;
    position: number;
    estimatedWait: number;
}
export interface ResetResult {
    isReset: boolean;
    newLimit: number;
    resetTime: Date;
}
export interface LogEntry {
    timestamp: Date;
    event: string;
    error?: string;
    context?: string;
}
export interface ErrorResult {
    retry: boolean;
    backoff: number;
    reauthenticate?: boolean;
    success: boolean;
    skip?: boolean;
    logged?: boolean;
}
export interface PolicyResult {
    blocked: boolean;
    duration: number;
    reason: string;
}
export interface CircuitBreakerStatus {
    state: "closed" | "open" | "half-open";
    failureCount: number;
    lastFailure: Date;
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