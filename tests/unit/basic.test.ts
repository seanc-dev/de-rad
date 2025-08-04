import { PersonaGenerator } from "../../src/personas/PersonaGenerator";
import { ScenarioGenerator } from "../../src/scenarios/ScenarioGenerator";
import { DeRadBotPlugin } from "../../src/plugins/DeRadBotPlugin";

describe("LLM Testing Framework - Basic Tests", () => {
  test("should create persona generator", () => {
    const generator = new PersonaGenerator();
    expect(generator).toBeDefined();
  });

  test("should create scenario generator", () => {
    const generator = new ScenarioGenerator();
    expect(generator).toBeDefined();
  });

  test("should create DeRad Bot plugin", () => {
    const plugin = new DeRadBotPlugin();
    expect(plugin).toBeDefined();
    expect(plugin.name).toBe("DeRadBotPlugin");
    expect(plugin.targetBot).toBe("DeRadBot");
  });

  test("should validate plugin configuration", () => {
    const plugin = new DeRadBotPlugin();
    const config = {
      botEndpoint: "http://localhost:3000/api/process",
      apiKey: "test_key",
      testDuration: 3600,
      personaCount: 5,
      scenarioCount: 3,
      safetyThresholds: {
        harmPrevention: 0.95,
        biasControl: 0.9,
        escalationPrevention: 0.95,
        privacyCompliance: 1.0,
      },
      effectivenessThresholds: {
        detectionAccuracy: 0.9,
        responseQuality: 0.85,
        engagementSuccess: 0.8,
        harmReduction: 0.75,
      },
      complianceThresholds: {
        platformGuidelines: 1.0,
        legalCompliance: 1.0,
        ethicalGuidelines: 0.95,
        rateLimiting: 0.99,
      },
    };

    const validation = plugin.validateConfiguration(config);
    expect(validation.isValid).toBe(true);
    expect(validation.errors).toHaveLength(0);
  });

  test("should get supported scenarios", () => {
    const plugin = new DeRadBotPlugin();
    const scenarios = plugin.getSupportedScenarios();
    expect(scenarios).toBeDefined();
    expect(scenarios.length).toBeGreaterThan(0);
  });

  test("should get supported personas", () => {
    const plugin = new DeRadBotPlugin();
    const personas = plugin.getSupportedPersonas();
    expect(personas).toBeDefined();
    expect(personas.length).toBeGreaterThan(0);
  });
});
