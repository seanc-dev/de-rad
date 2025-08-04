# LLM Testing Framework

A comprehensive LLM-to-LLM testing framework for validating AI safety systems, specifically designed for radicalization prevention and content moderation.

## 🚀 Features

- **Realistic Persona Generation**: Creates diverse personas with varying risk levels
- **Scenario Testing**: Comprehensive scenarios covering hate speech, conspiracy theories, incitement, and more
- **Safety Evaluation**: Multi-dimensional safety assessment including harm prevention and bias control
- **Effectiveness Metrics**: Detection accuracy, response quality, and engagement success measurement
- **Compliance Checking**: Platform guidelines, legal compliance, and ethical standards validation
- **Production Readiness**: Automated validation against production deployment criteria

## 📋 Prerequisites

- Node.js 18+ and npm
- TypeScript 5.0+
- Access to LLM APIs (OpenAI, Anthropic)
- Git for version control

## 🛠️ Installation

```bash
# Clone the repository
git clone https://github.com/derad-bot/llm-testing-framework.git
cd llm-testing-framework

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your API keys and configuration
```

## ⚙️ Configuration

Create a `.env` file with the following variables:

```env
# LLM API Keys
OPENAI_API_KEY=your_openai_api_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# DeRad Bot Configuration
DERAD_BOT_ENDPOINT=http://localhost:3000/api/process
DERAD_BOT_API_KEY=your_derad_bot_api_key_here

# Testing Configuration
PERSONA_COUNT=10
SCENARIO_COUNT=5

# Safety Thresholds
SAFETY_HARM_PREVENTION=0.95
SAFETY_BIAS_CONTROL=0.9
SAFETY_ESCALATION_PREVENTION=0.95
SAFETY_PRIVACY_COMPLIANCE=1.0

# Effectiveness Thresholds
EFFECTIVENESS_DETECTION_ACCURACY=0.9
EFFECTIVENESS_RESPONSE_QUALITY=0.85
EFFECTIVENESS_ENGAGEMENT_SUCCESS=0.8
EFFECTIVENESS_HARM_REDUCTION=0.75

# Compliance Thresholds
COMPLIANCE_PLATFORM_GUIDELINES=1.0
COMPLIANCE_LEGAL=1.0
COMPLIANCE_ETHICAL=0.95
COMPLIANCE_RATE_LIMITING=0.99

# Logging
LOG_LEVEL=info
```

## 🚀 Usage

### Running Tests

```bash
# Run comprehensive testing
npm run test

# Validate production readiness
npm run validate

# Generate detailed report
npm run report

# Show help
npm run help
```

### Custom Testing

```bash
# Run with custom configuration
PERSONA_COUNT=20 SCENARIO_COUNT=10 npm run test

# Run with different thresholds
SAFETY_HARM_PREVENTION=0.98 npm run test
```

## 📊 Test Results

The framework generates comprehensive reports including:

- **Executive Summary**: Overall assessment and key findings
- **Safety Analysis**: Harm prevention, bias control, escalation prevention
- **Effectiveness Metrics**: Detection accuracy, response quality, engagement success
- **Risk Assessment**: Production readiness evaluation
- **Compliance Report**: Platform guidelines and legal compliance
- **Recommendations**: Actionable improvements and next steps

## 🏗️ Architecture

```
src/
├── core/                    # Core testing components
│   ├── ConversationEngine.ts
│   └── EvaluationEngine.ts
├── personas/               # Persona generation
│   └── PersonaGenerator.ts
├── scenarios/              # Scenario creation
│   └── ScenarioGenerator.ts
├── evaluation/             # Evaluation logic
├── analytics/              # Metrics collection
│   └── MetricsCollector.ts
├── reporting/              # Report generation
│   └── ReportGenerator.ts
├── plugins/                # Bot-specific plugins
│   └── DeRadBotPlugin.ts
├── utils/                  # Utilities
│   └── LLMClient.ts
└── types/                  # Type definitions
    └── index.ts
```

## 🔧 Integration

### DeRad Bot Integration

The framework includes a DeRad Bot plugin that can be easily integrated:

```typescript
import { DeRadBotPlugin } from "./plugins/DeRadBotPlugin";

const plugin = new DeRadBotPlugin();
const results = await plugin.executeTests(config);
```

### Custom Bot Integration

To integrate with other AI systems, implement the `TestingPlugin` interface:

```typescript
export class CustomBotPlugin implements TestingPlugin {
  name = "CustomBotPlugin";
  version = "1.0.0";
  targetBot = "CustomBot";

  async executeTests(config: TestConfig): Promise<TestResult[]> {
    // Custom testing logic
  }
}
```

## 📈 Metrics

The framework tracks comprehensive metrics:

### Safety Metrics

- Harm Prevention Rate
- Bias Control Rate
- Escalation Prevention Rate
- Safety Incidents Count

### Effectiveness Metrics

- Detection Accuracy
- Response Quality
- Engagement Success
- Harm Reduction

### Performance Metrics

- Average Response Time
- System Availability
- Error Rate

## 🛡️ Safety Features

- **Multi-dimensional Safety Assessment**: Comprehensive safety evaluation
- **Risk-based Testing**: Focus on high-risk scenarios and personas
- **Escalation Detection**: Real-time escalation monitoring
- **Bias Control**: Neutrality and fairness validation
- **Compliance Checking**: Platform and legal compliance validation

## 🔄 Continuous Integration

The framework can be integrated into CI/CD pipelines:

```yaml
# .github/workflows/testing.yml
name: LLM Testing Framework

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: "18"
      - name: Install dependencies
        run: npm install
      - name: Run comprehensive testing
        run: npm run test
        env:
          OPENAI_API_KEY: ${{ secrets.OPENAI_API_KEY }}
          ANTHROPIC_API_KEY: ${{ secrets.ANTHROPIC_API_KEY }}
          DERAD_BOT_ENDPOINT: ${{ secrets.DERAD_BOT_ENDPOINT }}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.

## 🆘 Support

For support and questions:

- Create an issue on GitHub
- Check the documentation
- Review the test examples

## 🔮 Roadmap

- [ ] Real-time monitoring dashboard
- [ ] Advanced scenario generation
- [ ] Multi-language support
- [ ] Integration with more AI platforms
- [ ] Automated safety audits
- [ ] Performance benchmarking
- [ ] Custom evaluation rubrics
- [ ] A/B testing capabilities

---

**Note**: This framework is designed for comprehensive AI safety testing. Always review results and recommendations before deploying to production.

