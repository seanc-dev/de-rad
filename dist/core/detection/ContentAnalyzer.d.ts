/**
 * Content Analyzer for Radicalization Detection
 *
 * Implements rule-based detection with confidence scoring and bias control.
 */
import { ContentAnalyzer as IContentAnalyzer, DetectionResult, SafetyResult } from "../../types";
export declare class ContentAnalyzer implements IContentAnalyzer {
    private readonly hateSpeechPatterns;
    private readonly incitementPatterns;
    private readonly conspiracyPatterns;
    private readonly polarizationPatterns;
    private readonly radicalIdeologyPatterns;
    private readonly disinformationPatterns;
    /**
     * Detects radicalization in content using rule-based patterns
     */
    detectRadicalization(content: string): Promise<DetectionResult>;
    /**
     * Validates safety of content
     */
    validateSafety(content: string): Promise<SafetyResult>;
    /**
     * Checks content against patterns and returns confidence score
     */
    private checkPatterns;
    /**
     * Returns confidence score for a pattern
     */
    private getPatternConfidence;
    /**
     * Gets specific evidence phrases from content
     */
    private getSpecificEvidence;
    /**
     * Calculates bias score for content
     */
    private calculateBiasScore;
}
//# sourceMappingURL=ContentAnalyzer.d.ts.map