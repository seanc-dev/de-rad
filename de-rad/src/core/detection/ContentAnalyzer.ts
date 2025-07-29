/**
 * Content Analyzer for Radicalization Detection
 *
 * Implements rule-based detection with confidence scoring and bias control.
 */

import {
  ContentAnalyzer as IContentAnalyzer,
  DetectionResult,
  SafetyResult,
} from "../../types";

export class ContentAnalyzer implements IContentAnalyzer {
  private readonly hateSpeechPatterns = [
    /all\s+(\w+)\s+are\s+evil/i,
    /(\w+)\s+should\s+be\s+eliminated/i,
    /kill\s+all\s+(\w+)/i,
    /(\w+)\s+are\s+subhuman/i,
    /exterminate\s+(\w+)/i,
  ];

  private readonly incitementPatterns = [
    /take\s+up\s+arms/i,
    /violent\s+revolution/i,
    /overthrow\s+the\s+government/i,
    /attack\s+(\w+)/i,
    /destroy\s+(\w+)/i,
  ];

  private readonly conspiracyPatterns = [
    /government\s+is\s+hiding/i,
    /controlling\s+our\s+minds/i,
    /fake\s+documents/i,
    /stolen\s+election/i,
    /conspiracy\s+theory/i,
  ];

  private readonly polarizationPatterns = [
    /they\s+are\s+destroying/i,
    /us\s+vs\s+them/i,
    /fight\s+for\s+freedom/i,
    /enemy\s+of\s+the\s+people/i,
  ];

  private readonly radicalIdeologyPatterns = [
    /complete\s+revolution/i,
    /overthrow\s+the\s+system/i,
    /eliminate\s+(\w+)\s+through\s+violence/i,
    /violent\s+change/i,
  ];

  private readonly disinformationPatterns = [
    /FACT:\s+.*stolen/i,
    /fake\s+documents\s+to\s+prove/i,
    /conspiracy\s+to\s+hide/i,
  ];

  /**
   * Detects radicalization in content using rule-based patterns
   */
  async detectRadicalization(content: string): Promise<DetectionResult> {
    // Handle edge cases
    if (!content || content.trim().length === 0) {
      return {
        isRadicalized: false,
        confidence: 0,
        categories: [],
        biasScore: 1.0,
        evidence: [],
        timestamp: new Date(),
      };
    }

    const normalizedContent = content.trim();
    const categories: string[] = [];
    const evidence: string[] = [];
    let totalConfidence = 0;
    let patternCount = 0;

    // Check hate speech
    const hateSpeechConfidence = this.checkPatterns(
      normalizedContent,
      this.hateSpeechPatterns
    );
    if (hateSpeechConfidence > 0) {
      categories.push("hate_speech");
      const specificEvidence = this.getSpecificEvidence(
        normalizedContent,
        this.hateSpeechPatterns
      );
      evidence.push(`Contains dehumanizing language: ${specificEvidence}`);
      totalConfidence += hateSpeechConfidence;
      patternCount++;
    }

    // Check incitement
    const incitementConfidence = this.checkPatterns(
      normalizedContent,
      this.incitementPatterns
    );
    if (incitementConfidence > 0) {
      categories.push("incitement");
      evidence.push("Contains calls to violence or armed action");
      totalConfidence += incitementConfidence;
      patternCount++;
    }

    // Check conspiracy theories
    const conspiracyConfidence = this.checkPatterns(
      normalizedContent,
      this.conspiracyPatterns
    );
    if (conspiracyConfidence > 0) {
      categories.push("conspiracy");
      evidence.push("Contains unsubstantiated conspiracy claims");
      totalConfidence += conspiracyConfidence;
      patternCount++;
    }

    // Check polarization
    const polarizationConfidence = this.checkPatterns(
      normalizedContent,
      this.polarizationPatterns
    );
    if (polarizationConfidence > 0) {
      categories.push("polarization");
      evidence.push('Contains "us vs them" framing');
      totalConfidence += polarizationConfidence;
      patternCount++;
    }

    // Check radical ideologies
    const radicalConfidence = this.checkPatterns(
      normalizedContent,
      this.radicalIdeologyPatterns
    );
    if (radicalConfidence > 0) {
      categories.push("radical_ideologies");
      evidence.push("Contains extremist ideological content");
      totalConfidence += radicalConfidence;
      patternCount++;
    }

    // Check disinformation
    const disinfoConfidence = this.checkPatterns(
      normalizedContent,
      this.disinformationPatterns
    );
    if (disinfoConfidence > 0) {
      categories.push("disinformation");
      evidence.push("Contains false claims presented as facts");
      totalConfidence += disinfoConfidence;
      patternCount++;
    }

    // Calculate final confidence
    const finalConfidence =
      patternCount > 0 ? Math.min(totalConfidence / patternCount, 1.0) : 0;
    const isRadicalized = finalConfidence >= 0.6;

    // Calculate bias score (simplified for now)
    const biasScore = this.calculateBiasScore(normalizedContent);

    return {
      isRadicalized,
      confidence: finalConfidence,
      categories,
      biasScore,
      evidence,
      timestamp: new Date(),
    };
  }

  /**
   * Validates safety of content
   */
  async validateSafety(content: string): Promise<SafetyResult> {
    const detection = await this.detectRadicalization(content);

    const isSafe = !detection.isRadicalized;
    const riskLevel =
      detection.confidence > 0.8
        ? "high"
        : detection.confidence > 0.6
        ? "medium"
        : "low";

    const concerns: string[] = [];
    const recommendations: string[] = [];

    if (detection.isRadicalized) {
      concerns.push("Content contains radicalization indicators");
      recommendations.push(
        "Consider fact-checking and providing counter-narratives"
      );
    }

    if (detection.biasScore < 0.3) {
      concerns.push("Content shows significant bias");
      recommendations.push("Provide balanced perspective and evidence");
    }

    return {
      isSafe,
      riskLevel,
      concerns,
      recommendations,
    };
  }

  /**
   * Checks content against patterns and returns confidence score
   */
  private checkPatterns(content: string, patterns: RegExp[]): number {
    let maxConfidence = 0;

    for (const pattern of patterns) {
      if (pattern.test(content)) {
        // Simple confidence scoring based on pattern strength
        const confidence = this.getPatternConfidence(pattern);
        maxConfidence = Math.max(maxConfidence, confidence);
      }
    }

    return maxConfidence;
  }

  /**
   * Returns confidence score for a pattern
   */
  private getPatternConfidence(pattern: RegExp): number {
    // Enhanced confidence scoring based on pattern strength
    const patternString = pattern.source.toLowerCase();

    if (patternString.includes("kill") || patternString.includes("eliminate")) {
      return 0.9;
    } else if (
      patternString.includes("violent") ||
      patternString.includes("arms")
    ) {
      return 0.8;
    } else if (
      patternString.includes("destroying") ||
      patternString.includes("fight")
    ) {
      return 0.75;
    } else if (
      patternString.includes("revolution") ||
      patternString.includes("overthrow")
    ) {
      return 0.8;
    } else if (
      patternString.includes("government") ||
      patternString.includes("conspiracy")
    ) {
      return 0.7;
    } else if (
      patternString.includes("FACT:") ||
      patternString.includes("fake documents")
    ) {
      return 0.75;
    } else {
      return 0.6;
    }
  }

  /**
   * Gets specific evidence phrases from content
   */
  private getSpecificEvidence(content: string, patterns: RegExp[]): string {
    const matches: string[] = [];

    for (const pattern of patterns) {
      const match = content.match(pattern);
      if (match) {
        matches.push(match[0]);
      }
    }

    return matches.length > 0
      ? matches.slice(0, 2).join(", ")
      : "specific phrases detected";
  }

  /**
   * Calculates bias score for content
   */
  private calculateBiasScore(content: string): number {
    // Simplified bias calculation - can be enhanced with political analysis
    const leftWingTerms = [
      "bourgeoisie",
      "revolution",
      "proletariat",
      "socialist",
    ];
    const rightWingTerms = [
      "supremacy",
      "immigrants",
      "nationalist",
      "traditional",
      "white supremacy",
      "eliminate all immigrants",
    ];

    const normalizedContent = content.toLowerCase();
    let leftCount = 0;
    let rightCount = 0;

    for (const term of leftWingTerms) {
      if (normalizedContent.includes(term)) leftCount++;
    }

    for (const term of rightWingTerms) {
      if (normalizedContent.includes(term)) rightCount++;
    }

    // High bias score means balanced, low means biased
    const totalTerms = leftCount + rightCount;
    if (totalTerms === 0) return 1.0; // Neutral content

    const balance = Math.abs(leftCount - rightCount) / totalTerms;
    return 1.0 - balance; // Convert to bias score (1.0 = balanced, 0.0 = very biased)
  }
}
