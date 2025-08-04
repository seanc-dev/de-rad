/**
 * DeRad Bot - End-to-End Integration
 *
 * Orchestrates the complete DeRad Bot workflow, connecting detection,
 * response generation, and platform integration into a seamless system.
 */
import { Content, WorkflowStatus, ProcessingResult, PerformanceMetrics, SystemHealth, DetectionAnalytics, ResponseEngagement, Alert, AnalyticsReport, ABTest, FallbackStrategy, DataConsistency, ErrorLog, RetryResult, BackpressureStatus, RealTimeStatus, ApiStats, ScalingNeeds, Configuration, FeatureFlags, ConfigurationValidation, ConfigurationReload, ConfigurationDocs, CircuitBreakerStatus } from "../types";
export declare class DeRadBot {
    private contentAnalyzer;
    private responseGenerator;
    private twitterAdapter;
    private redditAdapter;
    private cache;
    private workflows;
    private errorLogs;
    private startTime;
    constructor();
    processContent(content: Content, config?: any): Promise<ProcessingResult>;
    processContentBatch(contentBatch: Content[]): Promise<ProcessingResult[]>;
    createWorkflow(_content: Content): Promise<WorkflowStatus>;
    getWorkflowStatus(workflowId: string): Promise<WorkflowStatus>;
    queueContent(content: Content): Promise<void>;
    getNextContent(): Promise<Content>;
    getRealTimeStatus(): Promise<RealTimeStatus>;
    getBackpressureStatus(): Promise<BackpressureStatus>;
    getPerformanceMetrics(): Promise<PerformanceMetrics>;
    getDetectionAnalytics(): Promise<DetectionAnalytics>;
    getResponseEngagement(): Promise<ResponseEngagement>;
    getSystemHealth(): Promise<SystemHealth>;
    getActiveAlerts(): Promise<Alert[]>;
    generateAnalyticsReport(): Promise<AnalyticsReport>;
    createABTest(config: {
        name: string;
        variants: string[];
        trafficSplit: number;
    }): Promise<ABTest>;
    processContentWithFallback(content: Content): Promise<ProcessingResult>;
    retryWithBackoff<T>(operation: () => Promise<T>): Promise<RetryResult>;
    getFallbackStrategy(_component: string): Promise<FallbackStrategy>;
    checkDataConsistency(): Promise<DataConsistency>;
    getErrorLogs(): Promise<ErrorLog[]>;
    getCircuitBreakerStatus(): Promise<Record<string, CircuitBreakerStatus>>;
    loadConfiguration(environment?: string): Promise<Configuration>;
    getFeatureFlags(): Promise<FeatureFlags>;
    validateConfiguration(): Promise<ConfigurationValidation>;
    reloadConfiguration(): Promise<ConfigurationReload>;
    getConfigurationDocs(): Promise<ConfigurationDocs>;
    getApiStats(): Promise<ApiStats>;
    checkScalingNeeds(): Promise<ScalingNeeds>;
    private logError;
}
//# sourceMappingURL=DeRadBot.d.ts.map