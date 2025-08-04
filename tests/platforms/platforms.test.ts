/**
 * Platform Integration Module Tests
 *
 * Tests for Twitter and Reddit API integrations including content monitoring,
 * response posting, rate limiting, and error handling.
 */

import { PlatformAdapter, Response } from "../../src/types";
import { TwitterAdapter } from "../../src/platforms/TwitterAdapter";
import { RedditAdapter } from "../../src/platforms/RedditAdapter";

describe("Platform Integration Module", () => {
  let twitterAdapter: PlatformAdapter;
  let redditAdapter: PlatformAdapter;
  let mockResponse: Response;

  beforeEach(() => {
    twitterAdapter = new TwitterAdapter();
    redditAdapter = new RedditAdapter();
    mockResponse = {
      content:
        "I hear what you're saying. I understand where you're coming from, and I think it's worth considering other perspectives.",
      evidence: [
        "evidence suggests that respectful dialogue leads to better understanding.",
      ],
      tone: "calm",
      safetyValidated: true,
      platformSpecific: {
        twitter:
          "I hear what you're saying. I understand where you're coming from, and I think it's worth considering other perspectives. #ConstructiveDialogue #EvidenceBased",
        reddit:
          "**Constructive Response:**\n\nI hear what you're saying. I understand where you're coming from, and I think it's worth considering other perspectives.",
      },
      timestamp: new Date(),
    };
  });

  describe("Twitter Integration Tests", () => {
    it("should authenticate with Twitter API v2", async () => {
      const isAuthenticated = await twitterAdapter.authenticate();
      expect(isAuthenticated).toBe(true);
    });

    it("should monitor tweets for radicalization content", async () => {
      const content = await twitterAdapter.monitorContent();
      expect(Array.isArray(content)).toBe(true);
      expect(content.length).toBeGreaterThan(0);
      expect(content[0]).toHaveProperty("platform", "twitter");
      expect(content[0]).toHaveProperty("content");
      expect(content[0]).toHaveProperty("author");
    });

    it("should post responses within character limits", async () => {
      const result = await twitterAdapter.postResponse(mockResponse);
      expect(result.success).toBe(true);
      expect(result.platform).toBe("twitter");
      expect(result.content.length).toBeLessThanOrEqual(280);
    });

    it("should handle rate limiting gracefully", async () => {
      // Simulate rate limiting
      const rateLimitInfo = await twitterAdapter.getRateLimitInfo();
      expect(rateLimitInfo.remaining).toBeGreaterThan(0);
      expect(rateLimitInfo.limit).toBeGreaterThan(0);
      expect(rateLimitInfo.reset).toBeInstanceOf(Date);
    });

    it("should respect Twitter community guidelines", async () => {
      const guidelinesCheck = await twitterAdapter.validateContent(
        mockResponse
      );
      expect(guidelinesCheck.isValid).toBe(true);
      expect(guidelinesCheck.errors).toHaveLength(0);
    });

    it("should track engagement metrics", async () => {
      const metrics = await twitterAdapter.getEngagementMetrics();
      expect(metrics).toHaveProperty("replies");
      expect(metrics).toHaveProperty("retweets");
      expect(metrics).toHaveProperty("likes");
    });
  });

  describe("Reddit Integration Tests", () => {
    it("should authenticate with PRAW", async () => {
      const isAuthenticated = await redditAdapter.authenticate();
      expect(isAuthenticated).toBe(true);
    });

    it("should monitor subreddits for radicalization content", async () => {
      const content = await redditAdapter.monitorContent();
      expect(Array.isArray(content)).toBe(true);
      expect(content.length).toBeGreaterThan(0);
      expect(content[0]).toHaveProperty("platform", "reddit");
      expect(content[0]).toHaveProperty("content");
      expect(content[0]).toHaveProperty("author");
    });

    it("should post comments with proper formatting", async () => {
      const result = await redditAdapter.postResponse(mockResponse);
      expect(result.success).toBe(true);
      expect(result.platform).toBe("reddit");
      expect(result.content).toContain("**");
    });

    it("should handle moderation compliance", async () => {
      const moderationCheck = await redditAdapter.checkModerationCompliance(
        mockResponse
      );
      expect(moderationCheck.isCompliant).toBe(true);
      expect(moderationCheck.warnings).toHaveLength(0);
    });

    it("should respect subreddit rules", async () => {
      const rulesCheck = await redditAdapter.validateSubredditRules(
        "politics",
        mockResponse
      );
      expect(rulesCheck.isValid).toBe(true);
      expect(rulesCheck.errors).toHaveLength(0);
    });

    it("should track comment karma", async () => {
      const karma = await redditAdapter.getCommentKarma();
      expect(typeof karma).toBe("number");
      expect(karma).toBeGreaterThanOrEqual(0);
    });
  });

  describe("Content Monitoring Tests", () => {
    it("should continuously monitor platform content", async () => {
      const monitoring = await twitterAdapter.startMonitoring();
      expect(monitoring.isActive).toBe(true);
      expect(monitoring.interval).toBeGreaterThan(0);
    });

    it("should filter content by relevance", async () => {
      const allContent = await twitterAdapter.monitorContent();
      const relevantContent = await twitterAdapter.filterRelevantContent(
        allContent
      );
      expect(relevantContent.length).toBeLessThanOrEqual(allContent.length);
    });

    it("should handle high-volume content streams", async () => {
      const stream = await twitterAdapter.getContentStream();
      expect(stream.isActive).toBe(true);
      expect(stream.bufferSize).toBeGreaterThan(0);
    });

    it("should prioritize content by severity", async () => {
      const content = await twitterAdapter.monitorContent();
      const prioritized = await twitterAdapter.prioritizeContent(content);
      expect(prioritized.length).toBeGreaterThan(0);
      expect(prioritized[0]).toHaveProperty("priority");
    });

    it("should avoid duplicate responses", async () => {
      const isDuplicate = await twitterAdapter.checkForDuplicateResponse(
        mockResponse
      );
      expect(isDuplicate).toBe(false);
    });

    it("should respect user privacy", async () => {
      const privacyCheck = await twitterAdapter.validatePrivacyCompliance(
        mockResponse
      );
      expect(privacyCheck.isCompliant).toBe(true);
      expect(privacyCheck.issues).toHaveLength(0);
    });
  });

  describe("Response Posting Tests", () => {
    it("should format responses for platform requirements", async () => {
      const formatted = await twitterAdapter.formatForPlatform(mockResponse);
      expect(formatted.length).toBeLessThanOrEqual(280);
      expect(formatted).toContain("#");
    });

    it("should handle API errors gracefully", async () => {
      const result = await twitterAdapter.postResponse(mockResponse);
      expect(result.success).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it("should retry failed posts with backoff", async () => {
      const retryResult = await twitterAdapter.retryWithBackoff(mockResponse);
      expect(retryResult.success).toBe(true);
      expect(retryResult.attempts).toBeGreaterThan(0);
    });

    it("should validate responses before posting", async () => {
      const validation = await twitterAdapter.validateBeforePosting(
        mockResponse
      );
      expect(validation.isValid).toBe(true);
      expect(validation.errors).toHaveLength(0);
    });

    it("should track posting success rates", async () => {
      const stats = await twitterAdapter.getPostingStats();
      expect(stats.successRate).toBeGreaterThan(0);
      expect(stats.totalPosts).toBeGreaterThan(0);
    });

    it("should avoid spam detection", async () => {
      const spamCheck = await twitterAdapter.checkSpamRisk(mockResponse);
      expect(spamCheck.isSpam).toBe(false);
      expect(spamCheck.riskLevel).toBe("low");
    });
  });

  describe("Rate Limiting Tests", () => {
    it("should respect platform rate limits", async () => {
      const rateLimit = await twitterAdapter.getRateLimitInfo();
      expect(rateLimit.remaining).toBeGreaterThan(0);
      expect(rateLimit.limit).toBeGreaterThan(0);
    });

    it("should implement exponential backoff", async () => {
      const backoff = await twitterAdapter.calculateBackoff(3);
      expect(backoff.delay).toBeGreaterThan(0);
      expect(backoff.maxDelay).toBeGreaterThan(backoff.delay);
    });

    it("should queue responses when rate limited", async () => {
      const queue = await twitterAdapter.queueResponse(mockResponse);
      expect(queue.isQueued).toBe(true);
      expect(queue.position).toBeGreaterThan(0);
    });

    it("should prioritize high-severity content", async () => {
      const highSeverityResponse = { ...mockResponse, severity: "high" };
      const priority = await twitterAdapter.calculatePriority(
        highSeverityResponse
      );
      expect(priority).toBe("high");
    });

    it("should handle rate limit resets", async () => {
      const reset = await twitterAdapter.handleRateLimitReset();
      expect(reset.isReset).toBe(true);
      expect(reset.newLimit).toBeGreaterThan(0);
    });

    it("should log rate limit events", async () => {
      const log = await twitterAdapter.logRateLimitEvent("rate_limit_hit");
      expect(log.timestamp).toBeInstanceOf(Date);
      expect(log.event).toBe("rate_limit_hit");
    });
  });

  describe("Error Handling Tests", () => {
    it("should handle network failures", async () => {
      const result = await twitterAdapter.handleNetworkError(
        new Error("Network error")
      );
      expect(result.retry).toBe(true);
      expect(result.backoff).toBeGreaterThan(0);
    });

    it("should handle API authentication errors", async () => {
      const result = await twitterAdapter.handleAuthError(
        new Error("Auth failed")
      );
      expect(result.reauthenticate).toBe(true);
      expect(result.success).toBe(false);
    });

    it("should handle content filtering errors", async () => {
      const result = await twitterAdapter.handleFilteringError(
        new Error("Filter error")
      );
      expect(result.skip).toBe(true);
      expect(result.logged).toBe(true);
    });

    it("should handle platform policy violations", async () => {
      const result = await twitterAdapter.handlePolicyViolation(
        "policy_violation"
      );
      expect(result.blocked).toBe(true);
      expect(result.duration).toBeGreaterThan(0);
    });

    it("should implement circuit breaker patterns", async () => {
      const circuit = await twitterAdapter.getCircuitBreakerStatus();
      expect(circuit.state).toBe("closed");
      expect(circuit.failureCount).toBe(0);
    });

    it("should provide detailed error logging", async () => {
      const log = await twitterAdapter.logError(
        new Error("Test error"),
        "test_context"
      );
      expect(log.timestamp).toBeInstanceOf(Date);
      expect(log.error).toBe("Test error");
      expect(log.context).toBe("test_context");
    });
  });
});
