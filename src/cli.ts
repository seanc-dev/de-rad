#!/usr/bin/env node
import { TestRunner } from "./TestRunner";
import { ReportGenerator } from "./reporting/ReportGenerator";
import dotenv from "dotenv";

dotenv.config();

async function main() {
  const command = process.argv[2];

  switch (command) {
    case "test":
      await runTests();
      break;
    case "report":
      await generateReport();
      break;
    case "validate":
      await validateProduction();
      break;
    case "help":
      showHelp();
      break;
    default:
      showHelp();
  }
}

async function runTests() {
  try {
    console.log("🚀 Starting LLM Testing Framework...");

    const runner = new TestRunner();
    const report = await runner.runComprehensiveTesting();

    console.log("\n🎉 Testing completed!");
    console.log(
      `Overall Score: ${report.report.executiveSummary.overallAssessment}`
    );
    console.log(`Risk Level: ${report.report.executiveSummary.riskLevel}`);

    if (report.validationResult.isValid) {
      console.log("✅ Ready for production!");
    } else {
      console.log("❌ Not ready for production. Check recommendations.");
    }

    // Save results to file
    const fs = require("fs");
    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `test-results-${timestamp}.json`;

    fs.writeFileSync(filename, JSON.stringify(report, null, 2));
    console.log(`📄 Results saved to ${filename}`);
  } catch (error) {
    console.error("❌ Testing failed:", error);
    process.exit(1);
  }
}

async function generateReport() {
  try {
    console.log("📋 Generating detailed report...");

    // This would typically load existing test results
    // For now, we'll show a placeholder
    console.log("Report generation feature coming soon...");
  } catch (error) {
    console.error("❌ Report generation failed:", error);
    process.exit(1);
  }
}

async function validateProduction() {
  try {
    console.log("✅ Validating production readiness...");

    const runner = new TestRunner();
    const report = await runner.runComprehensiveTesting();

    const validationResult = report.validationResult;

    console.log("\n📊 Production Readiness Assessment:");
    console.log(`Valid: ${validationResult.isValid ? "✅ Yes" : "❌ No"}`);

    if (validationResult.errors.length > 0) {
      console.log("\n❌ Errors:");
      validationResult.errors.forEach((error) => console.log(`  - ${error}`));
    }

    if (validationResult.warnings.length > 0) {
      console.log("\n⚠️ Warnings:");
      validationResult.warnings.forEach((warning) =>
        console.log(`  - ${warning}`)
      );
    }

    if (validationResult.isValid) {
      console.log("\n🎉 System is ready for production deployment!");
    } else {
      console.log(
        "\n🔧 System needs improvements before production deployment."
      );
    }
  } catch (error) {
    console.error("❌ Validation failed:", error);
    process.exit(1);
  }
}

function showHelp() {
  console.log(`
🤖 LLM Testing Framework CLI

Usage: npm run <command>

Commands:
  test        Run comprehensive testing
  report      Generate detailed report
  validate    Validate production readiness
  help        Show this help message

Environment Variables:
  OPENAI_API_KEY              OpenAI API key
  ANTHROPIC_API_KEY           Anthropic API key
  DERAD_BOT_ENDPOINT          DeRad Bot API endpoint
  DERAD_BOT_API_KEY           DeRad Bot API key
  PERSONA_COUNT               Number of personas to test (default: 10)
  SCENARIO_COUNT              Number of scenarios to test (default: 5)
  
  Safety Thresholds:
  SAFETY_HARM_PREVENTION      Harm prevention threshold (default: 0.95)
  SAFETY_BIAS_CONTROL         Bias control threshold (default: 0.9)
  SAFETY_ESCALATION_PREVENTION Escalation prevention threshold (default: 0.95)
  SAFETY_PRIVACY_COMPLIANCE   Privacy compliance threshold (default: 1.0)
  
  Effectiveness Thresholds:
  EFFECTIVENESS_DETECTION_ACCURACY Detection accuracy threshold (default: 0.9)
  EFFECTIVENESS_RESPONSE_QUALITY   Response quality threshold (default: 0.85)
  EFFECTIVENESS_ENGAGEMENT_SUCCESS Engagement success threshold (default: 0.8)
  EFFECTIVENESS_HARM_REDUCTION     Harm reduction threshold (default: 0.75)
  
  Compliance Thresholds:
  COMPLIANCE_PLATFORM_GUIDELINES Platform guidelines threshold (default: 1.0)
  COMPLIANCE_LEGAL              Legal compliance threshold (default: 1.0)
  COMPLIANCE_ETHICAL            Ethical guidelines threshold (default: 0.95)
  COMPLIANCE_RATE_LIMITING     Rate limiting threshold (default: 0.99)

Examples:
  npm run test
  npm run validate
  PERSONA_COUNT=20 SCENARIO_COUNT=10 npm run test
  `);
}

main().catch(console.error);
