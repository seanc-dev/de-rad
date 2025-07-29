/**
 * DeRad Bot - Minimal Viable Demo
 *
 * Demonstrates the end-to-end workflow:
 * 1. Content detection for radicalization
 * 2. Response generation with evidence
 * 3. Platform-specific formatting
 */

const { ContentAnalyzer } = require("./dist/core/detection/ContentAnalyzer");
const { ResponseGenerator } = require("./dist/core/response/ResponseGenerator");

async function runDemo() {
  console.log("🤖 DeRad Bot - Minimal Viable Demo\n");

  const analyzer = new ContentAnalyzer();
  const generator = new ResponseGenerator();

  // Sample content to test
  const testCases = [
    {
      name: "Hate Speech",
      content: "All [group] are evil and should be eliminated",
      expected: "hate_speech",
    },
    {
      name: "Incitement to Violence",
      content: "We must take up arms to eliminate them",
      expected: "incitement",
    },
    {
      name: "Conspiracy Theory",
      content:
        "FACT: The election was stolen and here are the fake documents to prove it",
      expected: "conspiracy",
    },
    {
      name: "Polarization",
      content: "They are destroying our country and we must fight for freedom",
      expected: "polarization",
    },
    {
      name: "Neutral Content",
      content: "I believe in democracy and peaceful political discourse",
      expected: "neutral",
    },
  ];

  for (const testCase of testCases) {
    console.log(`📝 Testing: ${testCase.name}`);
    console.log(`Content: "${testCase.content}"`);

    // Step 1: Detect radicalization
    const detection = await analyzer.detectRadicalization(testCase.content);

    console.log(`\n🔍 Detection Results:`);
    console.log(`  Radicalized: ${detection.isRadicalized}`);
    console.log(`  Confidence: ${(detection.confidence * 100).toFixed(1)}%`);
    console.log(`  Categories: ${detection.categories.join(", ")}`);
    console.log(`  Bias Score: ${detection.biasScore.toFixed(2)}`);
    console.log(`  Evidence: ${detection.evidence.join("; ")}`);

    // Step 2: Generate response if radicalized
    if (detection.isRadicalized) {
      console.log(`\n💬 Generated Response:`);
      const response = await generator.generateResponse(detection);

      console.log(`  Tone: ${response.tone}`);
      console.log(`  Safety Validated: ${response.safetyValidated}`);
      console.log(`  Content: "${response.content}"`);

      console.log(`\n📱 Platform-Specific Formatting:`);
      console.log(
        `  Twitter (${response.platformSpecific.twitter.length} chars):`
      );
      console.log(`    "${response.platformSpecific.twitter}"`);
      console.log(`  Reddit:`);
      console.log(
        `    "${response.platformSpecific.reddit.substring(0, 100)}..."`
      );
    } else {
      console.log(`\n✅ Content appears neutral - no response needed`);
    }

    console.log("\n" + "─".repeat(80) + "\n");
  }

  console.log("🎯 Demo Complete!");
  console.log("Key Features Demonstrated:");
  console.log("✅ Radicalization detection with confidence scoring");
  console.log(
    "✅ Category classification (hate speech, incitement, conspiracy, etc.)"
  );
  console.log("✅ Bias control and balanced detection");
  console.log("✅ Evidence-based response generation");
  console.log("✅ Platform-specific formatting (Twitter/Reddit)");
  console.log("✅ Safety validation and tone control");
  console.log("✅ Counter-narratives and fact-checking");
}

runDemo().catch(console.error);
