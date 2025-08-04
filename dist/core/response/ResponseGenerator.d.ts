/**
 * Response Generator for DeRad Bot
 *
 * Generates evidence-based, respectful responses to radicalized content
 * with platform-specific formatting and safety validation.
 */
import { ResponseGenerator as IResponseGenerator, Response, DetectionResult, ValidationResult } from "../../types";
export declare class ResponseGenerator implements IResponseGenerator {
    private readonly evidenceSources;
    private readonly counterNarratives;
    /**
     * Generates a response based on detection results
     */
    generateResponse(detection: DetectionResult): Promise<Response>;
    /**
     * Validates a response for safety and quality
     */
    validateResponse(response: Response): Promise<ValidationResult>;
    /**
     * Generates evidence citations for the response
     */
    private generateEvidence;
    /**
     * Generates the main response content
     */
    private generateContent;
    /**
     * Formats response for different platforms
     */
    private formatForPlatforms;
}
//# sourceMappingURL=ResponseGenerator.d.ts.map