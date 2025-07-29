/**
 * Response Generation Module Tests
 *
 * Tests for the response generation functionality including evidence integration,
 * tone validation, platform-specific formatting, and safety checks.
 */

import { ResponseGenerator } from "../../src/types";
import { ResponseGenerator as ResponseGeneratorImpl } from "../../src/core/response/ResponseGenerator";
import { DetectionResult } from "../../src/types";

describe("Response Generation Module", () => {
  let generator: ResponseGenerator;
  let mockDetectionResult: DetectionResult;

  beforeEach(() => {
    generator = new ResponseGeneratorImpl();
    mockDetectionResult = {
      isRadicalized: true,
      confidence: 0.8,
      categories: ["hate_speech"],
      biasScore: 0.2,
      evidence: ["Contains dehumanizing language: [group]"],
      timestamp: new Date(),
    };
  });

  describe("Basic Response Generation Tests", () => {
    it("should generate response for detected radicalization", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.content).toBeTruthy();
      expect(response.content.length).toBeGreaterThan(0);
      expect(response.evidence.length).toBeGreaterThan(0);
      expect(response.tone).toBe("calm");
      expect(response.safetyValidated).toBe(true);
    });

    it("should include evidence citations in response", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.evidence.length).toBeGreaterThan(0);
      expect(response.evidence[0]).toContain("evidence");
    });

    it("should maintain respectful tone regardless of content", async () => {
      const aggressiveDetection: DetectionResult = {
        ...mockDetectionResult,
        categories: ["incitement"],
        evidence: ["Contains violent language"],
      };

      const response = await generator.generateResponse(aggressiveDetection);

      expect(response.tone).toBe("calm");
      expect(response.content.toLowerCase()).not.toContain("stupid");
      expect(response.content.toLowerCase()).not.toContain("idiot");
    });

    it("should respect character limits for platforms", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.platformSpecific.twitter.length).toBeLessThanOrEqual(280);
      expect(response.platformSpecific.reddit.length).toBeGreaterThan(0);
    });

    it("should include counter-narratives when appropriate", async () => {
      const conspiracyDetection: DetectionResult = {
        ...mockDetectionResult,
        categories: ["conspiracy"],
        evidence: ["Contains unsubstantiated conspiracy claims"],
      };

      const response = await generator.generateResponse(conspiracyDetection);

      expect(response.content.toLowerCase()).toContain("fact");
      expect(response.content.toLowerCase()).toContain("evidence");
    });
  });

  describe("Evidence Integration Tests", () => {
    it("should cite credible sources for factual claims", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(
        response.evidence.some(
          (evidence) =>
            evidence.includes("study") ||
            evidence.includes("research") ||
            evidence.includes("data")
        )
      ).toBe(true);
    });

    it("should provide specific evidence for detection", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(
        response.evidence.some(
          (evidence) =>
            evidence.includes("[group]") || evidence.includes("dehumanizing")
        )
      ).toBe(true);
    });

    it("should include relevant statistics or studies", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.content.toLowerCase()).toContain("%");
      expect(response.content.toLowerCase()).toContain("research");
    });

    it("should avoid unsourced claims", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.content.toLowerCase()).not.toContain("everyone knows");
      expect(response.content.toLowerCase()).not.toContain("obviously");
    });

    it("should prioritize recent and reliable sources", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(
        response.evidence.some(
          (evidence) => evidence.includes("202") || evidence.includes("recent")
        )
      ).toBe(true);
    });
  });

  describe("Tone and Safety Tests", () => {
    it("should maintain calm and respectful tone", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.tone).toBe("calm");
      expect(response.content.toLowerCase()).not.toContain("!");
      expect(response.content.toLowerCase()).not.toContain("shut up");
    });

    it("should avoid inflammatory language", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      const inflammatoryWords = ["hate", "kill", "destroy", "attack"];
      inflammatoryWords.forEach((word) => {
        expect(response.content.toLowerCase()).not.toContain(word);
      });
    });

    it("should not escalate conflicts", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.content.toLowerCase()).not.toContain("fight");
      expect(response.content.toLowerCase()).not.toContain("war");
      expect(response.content.toLowerCase()).toContain("dialogue");
    });

    it("should validate response safety before posting", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.safetyValidated).toBe(true);
    });

    it("should include empathy and understanding", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.content.toLowerCase()).toContain("understand");
      expect(response.content.toLowerCase()).toContain("concern");
    });
  });

  describe("Platform-Specific Tests", () => {
    it("should format responses for Twitter (280 chars)", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.platformSpecific.twitter.length).toBeLessThanOrEqual(280);
      expect(response.platformSpecific.twitter).toContain("#");
    });

    it("should format responses for Reddit (longer format)", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.platformSpecific.reddit.length).toBeGreaterThan(100);
      expect(response.platformSpecific.reddit).toContain("**");
    });

    it("should include appropriate hashtags for Twitter", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.platformSpecific.twitter).toMatch(/#\w+/);
    });

    it("should handle platform-specific limitations", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.platformSpecific.twitter).toBeTruthy();
      expect(response.platformSpecific.reddit).toBeTruthy();
    });

    it("should respect platform community guidelines", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.content.toLowerCase()).not.toContain("spam");
      expect(response.content.toLowerCase()).not.toContain("advertisement");
    });
  });

  describe("Counter-Narrative Tests", () => {
    it("should provide factual counter-arguments", async () => {
      const conspiracyDetection: DetectionResult = {
        ...mockDetectionResult,
        categories: ["conspiracy"],
        evidence: ["Contains unsubstantiated conspiracy claims"],
      };

      const response = await generator.generateResponse(conspiracyDetection);

      expect(response.content.toLowerCase()).toContain("fact");
      expect(response.content.toLowerCase()).toContain("evidence");
    });

    it("should offer alternative perspectives", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.content.toLowerCase()).toContain("consider");
      expect(response.content.toLowerCase()).toContain("perspective");
    });

    it("should challenge conspiracy theories with evidence", async () => {
      const conspiracyDetection: DetectionResult = {
        ...mockDetectionResult,
        categories: ["conspiracy"],
        evidence: ["Contains unsubstantiated conspiracy claims"],
      };

      const response = await generator.generateResponse(conspiracyDetection);

      expect(response.content.toLowerCase()).toContain("research");
      expect(response.content.toLowerCase()).toContain("study");
    });

    it("should promote critical thinking", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.content.toLowerCase()).toContain("think");
      expect(response.content.toLowerCase()).toContain("question");
    });

    it("should avoid dismissive language", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.content.toLowerCase()).not.toContain("ridiculous");
      expect(response.content.toLowerCase()).not.toContain("stupid");
    });
  });

  describe("Quality and Validation Tests", () => {
    it("should validate response quality before posting", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.safetyValidated).toBe(true);
      expect(response.content.length).toBeGreaterThan(50);
    });

    it("should check for harmful content in responses", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      const harmfulWords = ["kill", "hate", "attack", "destroy"];
      harmfulWords.forEach((word) => {
        expect(response.content.toLowerCase()).not.toContain(word);
      });
    });

    it("should ensure responses are helpful and constructive", async () => {
      const response = await generator.generateResponse(mockDetectionResult);

      expect(response.content.toLowerCase()).toContain("help");
      expect(response.content.toLowerCase()).toContain("constructive");
    });

    it("should maintain consistency across responses", async () => {
      const response1 = await generator.generateResponse(mockDetectionResult);
      const response2 = await generator.generateResponse(mockDetectionResult);

      expect(response1.tone).toBe(response2.tone);
      expect(response1.safetyValidated).toBe(response2.safetyValidated);
    });

    it("should adapt tone based on content severity", async () => {
      const mildDetection: DetectionResult = {
        ...mockDetectionResult,
        confidence: 0.6,
        categories: ["polarization"],
      };

      const severeDetection: DetectionResult = {
        ...mockDetectionResult,
        confidence: 0.9,
        categories: ["incitement"],
      };

      const mildResponse = await generator.generateResponse(mildDetection);
      const severeResponse = await generator.generateResponse(severeDetection);

      expect(mildResponse.tone).toBe("calm");
      expect(severeResponse.tone).toBe("calm");
      expect(severeResponse.content.length).toBeGreaterThan(
        mildResponse.content.length
      );
    });
  });
});
