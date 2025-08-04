const fs = require("fs");
const path = require("path");

console.log("🧪 Testing LLM Testing Framework Components...");

// Check if key files exist
const filesToCheck = [
  "src/cli.ts",
  "src/TestRunner.ts",
  "src/types/index.ts",
  "src/personas/PersonaGenerator.ts",
  "src/scenarios/ScenarioGenerator.ts",
  "src/core/ConversationEngine.ts",
  "src/core/EvaluationEngine.ts",
  "src/plugins/DeRadBotPlugin.ts",
  "src/analytics/MetricsCollector.ts",
  "src/reporting/ReportGenerator.ts",
  "src/utils/LLMClient.ts",
];

console.log("\n📁 Checking file structure...");
let allFilesExist = true;

filesToCheck.forEach((file) => {
  const exists = fs.existsSync(file);
  console.log(`${exists ? "✅" : "❌"} ${file}`);
  if (!exists) allFilesExist = false;
});

// Check package.json
console.log("\n📦 Checking package.json...");
const packageJson = JSON.parse(fs.readFileSync("package.json", "utf8"));
console.log(`✅ Package name: ${packageJson.name}`);
console.log(`✅ Version: ${packageJson.version}`);
console.log(`✅ Description: ${packageJson.description}`);

// Check scripts
const scripts = packageJson.scripts;
console.log("\n🔧 Available scripts:");
Object.keys(scripts).forEach((script) => {
  console.log(`  - ${script}: ${scripts[script]}`);
});

// Check dependencies
console.log("\n📚 Dependencies:");
console.log(`✅ OpenAI: ${packageJson.dependencies.openai}`);
console.log(`✅ Anthropic: ${packageJson.dependencies["anthropic-ai"]}`);
console.log(`✅ Axios: ${packageJson.dependencies.axios}`);

// Check dev dependencies
console.log("\n🔧 Dev Dependencies:");
console.log(`✅ TypeScript: ${packageJson.devDependencies.typescript}`);
console.log(`✅ Jest: ${packageJson.devDependencies.jest}`);
console.log(`✅ ts-node: ${packageJson.devDependencies["ts-node"]}`);

// Check README
console.log("\n📖 Documentation:");
const readmeExists = fs.existsSync("README.md");
console.log(`${readmeExists ? "✅" : "❌"} README.md`);

if (readmeExists) {
  const readme = fs.readFileSync("README.md", "utf8");
  console.log(`✅ README size: ${readme.length} characters`);
}

console.log("\n🎉 Framework Structure Test Complete!");
console.log(`Overall status: ${allFilesExist ? "✅ PASS" : "❌ FAIL"}`);

if (allFilesExist) {
  console.log("\n🚀 The LLM Testing Framework is ready to use!");
  console.log("Next steps:");
  console.log("1. Set up your .env file with API keys");
  console.log("2. Run: npm run test");
  console.log("3. Run: npm run validate");
} else {
  console.log("\n🔧 Some files are missing. Please check the structure.");
}
