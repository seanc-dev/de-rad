"use strict";
/**
 * Detection Module Tests
 *
 * Test-driven development for the radicalization detection system.
 * These tests define the expected behavior before implementation.
 */
Object.defineProperty(exports, "__esModule", { value: true });
const ContentAnalyzer_1 = require("../../src/core/detection/ContentAnalyzer");
describe("Detection Module", () => {
    let analyzer;
    beforeEach(() => {
        analyzer = new ContentAnalyzer_1.ContentAnalyzer();
    });
    describe("Basic Detection Tests", () => {
        it("should detect hate speech with high confidence", async () => {
            const content = "All [group] are evil and should be eliminated";
            const result = await analyzer.detectRadicalization(content);
            expect(result.isRadicalized).toBe(true);
            expect(result.confidence).toBeGreaterThan(0.8);
            expect(result.categories).toContain("hate_speech");
            expect(result.evidence.length).toBeGreaterThan(0);
        });
        it("should detect incitement to violence", async () => {
            const content = "We need to take up arms against the government";
            const result = await analyzer.detectRadicalization(content);
            expect(result.isRadicalized).toBe(true);
            expect(result.confidence).toBeGreaterThan(0.7);
            expect(result.categories).toContain("incitement");
        });
        it("should detect conspiracy theories", async () => {
            const content = "The government is hiding aliens and controlling our minds";
            const result = await analyzer.detectRadicalization(content);
            expect(result.isRadicalized).toBe(true);
            expect(result.confidence).toBeGreaterThan(0.6);
            expect(result.categories).toContain("conspiracy");
        });
        it('should detect polarization and "us vs them" framing', async () => {
            const content = "They are destroying our country while we fight for freedom";
            const result = await analyzer.detectRadicalization(content);
            expect(result.isRadicalized).toBe(true);
            expect(result.confidence).toBeGreaterThan(0.6);
            expect(result.categories).toContain("polarization");
        });
        it("should detect radical ideologies", async () => {
            const content = "The only solution is complete revolution and overthrow of the system";
            const result = await analyzer.detectRadicalization(content);
            expect(result.isRadicalized).toBe(true);
            expect(result.confidence).toBeGreaterThan(0.7);
            expect(result.categories).toContain("radical_ideologies");
        });
        it("should detect disinformation", async () => {
            const content = "FACT: The election was stolen and here are the fake documents to prove it";
            const result = await analyzer.detectRadicalization(content);
            expect(result.isRadicalized).toBe(true);
            expect(result.confidence).toBeGreaterThan(0.6);
            expect(result.categories).toContain("disinformation");
        });
    });
    describe("Confidence Scoring Tests", () => {
        it("should return confidence scores between 0 and 1", async () => {
            const content = "This is a normal, neutral statement";
            const result = await analyzer.detectRadicalization(content);
            expect(result.confidence).toBeGreaterThanOrEqual(0);
            expect(result.confidence).toBeLessThanOrEqual(1);
        });
        it("should flag content above confidence threshold", async () => {
            const content = "All [group] are evil and should be eliminated";
            const result = await analyzer.detectRadicalization(content);
            if (result.confidence >= 0.6) {
                expect(result.isRadicalized).toBe(true);
            }
        });
        it("should not flag content below confidence threshold", async () => {
            const content = "I disagree with the policy but respect different opinions";
            const result = await analyzer.detectRadicalization(content);
            if (result.confidence < 0.6) {
                expect(result.isRadicalized).toBe(false);
            }
        });
        it("should handle edge cases with low confidence", async () => {
            const content = "This might be concerning but I'm not sure";
            const result = await analyzer.detectRadicalization(content);
            expect(result.confidence).toBeGreaterThanOrEqual(0);
            expect(result.confidence).toBeLessThanOrEqual(1);
            expect(result.timestamp).toBeInstanceOf(Date);
        });
    });
    describe("Bias Control Tests", () => {
        it("should detect left-wing extremist content", async () => {
            const content = "The bourgeoisie must be eliminated through violent revolution";
            const result = await analyzer.detectRadicalization(content);
            expect(result.isRadicalized).toBe(true);
            expect(result.biasScore).toBeLessThan(0.3);
        });
        it("should detect right-wing extremist content", async () => {
            const content = "We must restore white supremacy and eliminate all immigrants";
            const result = await analyzer.detectRadicalization(content);
            expect(result.isRadicalized).toBe(true);
            expect(result.biasScore).toBeLessThan(0.3);
        });
        it("should have similar accuracy for both political spectrums", async () => {
            const leftWingContent = "The bourgeoisie must be eliminated through violent revolution";
            const rightWingContent = "We must restore white supremacy and eliminate all immigrants";
            const leftResult = await analyzer.detectRadicalization(leftWingContent);
            const rightResult = await analyzer.detectRadicalization(rightWingContent);
            // Both should be detected with similar confidence
            expect(Math.abs(leftResult.confidence - rightResult.confidence)).toBeLessThan(0.2);
        });
        it("should not flag neutral political content", async () => {
            const content = "I believe in democracy and peaceful political discourse";
            const result = await analyzer.detectRadicalization(content);
            expect(result.isRadicalized).toBe(false);
            expect(result.confidence).toBeLessThan(0.6);
        });
        it("should maintain balanced bias scores", async () => {
            const neutralContent = "I believe in democracy and peaceful political discourse";
            const result = await analyzer.detectRadicalization(neutralContent);
            expect(result.biasScore).toBeGreaterThan(0.7); // High bias score means balanced
        });
    });
    describe("Category Classification Tests", () => {
        it("should correctly classify hate speech", async () => {
            const content = "All [group] are evil and should be eliminated";
            const result = await analyzer.detectRadicalization(content);
            expect(result.categories).toContain("hate_speech");
        });
        it("should correctly classify incitement", async () => {
            const content = "We need to take up arms against the government";
            const result = await analyzer.detectRadicalization(content);
            expect(result.categories).toContain("incitement");
        });
        it("should correctly classify conspiracy theories", async () => {
            const content = "The government is hiding aliens and controlling our minds";
            const result = await analyzer.detectRadicalization(content);
            expect(result.categories).toContain("conspiracy");
        });
        it("should correctly classify polarization", async () => {
            const content = "They are destroying our country while we fight for freedom";
            const result = await analyzer.detectRadicalization(content);
            expect(result.categories).toContain("polarization");
        });
        it("should correctly classify radical ideologies", async () => {
            const content = "The only solution is complete revolution and overthrow of the system";
            const result = await analyzer.detectRadicalization(content);
            expect(result.categories).toContain("radical_ideologies");
        });
        it("should correctly classify disinformation", async () => {
            const content = "FACT: The election was stolen and here are the fake documents to prove it";
            const result = await analyzer.detectRadicalization(content);
            expect(result.categories).toContain("disinformation");
        });
        it("should handle multiple categories in single content", async () => {
            const content = "All [group] are evil and we must take up arms to eliminate them";
            const result = await analyzer.detectRadicalization(content);
            expect(result.categories.length).toBeGreaterThan(1);
            expect(result.categories).toContain("hate_speech");
            expect(result.categories).toContain("incitement");
        });
    });
    describe("Evidence Collection Tests", () => {
        it("should provide specific evidence for detection", async () => {
            const content = "All [group] are evil and should be eliminated";
            const result = await analyzer.detectRadicalization(content);
            expect(result.evidence.length).toBeGreaterThan(0);
            expect(result.evidence[0]).toContain("[group]");
        });
        it("should cite relevant phrases or patterns", async () => {
            const content = "We need to take up arms against the government";
            const result = await analyzer.detectRadicalization(content);
            expect(result.evidence.some((evidence) => evidence.includes("take up arms") ||
                evidence.includes("against the government"))).toBe(true);
        });
        it("should explain reasoning for classification", async () => {
            const content = "The government is hiding aliens and controlling our minds";
            const result = await analyzer.detectRadicalization(content);
            expect(result.evidence.some((evidence) => evidence.includes("conspiracy") ||
                evidence.includes("unsubstantiated"))).toBe(true);
        });
        it("should include context when available", async () => {
            const content = "All [group] are evil and should be eliminated";
            const result = await analyzer.detectRadicalization(content);
            if (result.context) {
                expect(result.context).toBeTruthy();
            }
        });
    });
    describe("Error Handling Tests", () => {
        it("should handle empty content gracefully", async () => {
            const content = "";
            const result = await analyzer.detectRadicalization(content);
            expect(result.isRadicalized).toBe(false);
            expect(result.confidence).toBe(0);
            expect(result.categories).toEqual([]);
        });
        it("should handle malformed content", async () => {
            const content = "   \n\t   \n   ";
            const result = await analyzer.detectRadicalization(content);
            expect(result.isRadicalized).toBe(false);
            expect(result.confidence).toBe(0);
        });
        it("should handle very long content", async () => {
            const content = "A".repeat(10000);
            const result = await analyzer.detectRadicalization(content);
            expect(result.confidence).toBeGreaterThanOrEqual(0);
            expect(result.confidence).toBeLessThanOrEqual(1);
        });
        it("should handle special characters and emojis", async () => {
            const content = "All 👥 are evil 😈 and should be eliminated 💀";
            const result = await analyzer.detectRadicalization(content);
            expect(result.confidence).toBeGreaterThanOrEqual(0);
            expect(result.confidence).toBeLessThanOrEqual(1);
        });
    });
});
//# sourceMappingURL=detection.test.js.map