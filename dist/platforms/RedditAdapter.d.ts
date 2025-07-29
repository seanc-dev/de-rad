/**
 * Reddit Platform Adapter
 *
 * Handles Reddit API integration using PRAW for content monitoring and response posting.
 * Implements moderation compliance, subreddit rules, and karma tracking.
 */
import { PlatformAdapter, Response, Content, PostResult, RateLimitInfo, ValidationResult, EngagementMetrics, MonitoringStatus, ContentStream, PrioritizedContent, PrivacyResult, RetryResult, PostingStats, SpamCheck, BackoffInfo, QueueResult, ResetResult, LogEntry, ErrorResult, PolicyResult, CircuitBreakerStatus, ModerationResult } from "../types";
export declare class RedditAdapter implements PlatformAdapter {
    platform: string;
    private rateLimitInfo;
    private postingStats;
    private circuitBreaker;
    private commentKarma;
    authenticate(): Promise<boolean>;
    monitorContent(): Promise<Content[]>;
    postResponse(response: Response): Promise<PostResult>;
    getRateLimitInfo(): Promise<RateLimitInfo>;
    validateContent(response: Response): Promise<ValidationResult>;
    getEngagementMetrics(): Promise<EngagementMetrics>;
    checkModerationCompliance(response: Response): Promise<ModerationResult>;
    validateSubredditRules(subreddit: string, response: Response): Promise<ValidationResult>;
    getCommentKarma(): Promise<number>;
    startMonitoring(): Promise<MonitoringStatus>;
    filterRelevantContent(content: Content[]): Promise<Content[]>;
    getContentStream(): Promise<ContentStream>;
    prioritizeContent(content: Content[]): Promise<PrioritizedContent[]>;
    checkForDuplicateResponse(_response: Response): Promise<boolean>;
    validatePrivacyCompliance(_response: Response): Promise<PrivacyResult>;
    formatForPlatform(response: Response): Promise<string>;
    retryWithBackoff(_response: Response): Promise<RetryResult>;
    validateBeforePosting(response: Response): Promise<ValidationResult>;
    getPostingStats(): Promise<PostingStats>;
    checkSpamRisk(_response: Response): Promise<SpamCheck>;
    calculateBackoff(attempts: number): Promise<BackoffInfo>;
    queueResponse(_response: Response): Promise<QueueResult>;
    calculatePriority(_response: Response): Promise<string>;
    handleRateLimitReset(): Promise<ResetResult>;
    logRateLimitEvent(event: string): Promise<LogEntry>;
    handleNetworkError(_error: Error): Promise<ErrorResult>;
    handleAuthError(_error: Error): Promise<ErrorResult>;
    handleFilteringError(_error: Error): Promise<ErrorResult>;
    handlePolicyViolation(violation: string): Promise<PolicyResult>;
    getCircuitBreakerStatus(): Promise<CircuitBreakerStatus>;
    logError(error: Error, context: string): Promise<LogEntry>;
}
//# sourceMappingURL=RedditAdapter.d.ts.map