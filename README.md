# AI QA Engineering Platform

**An evolving AI-powered Quality Engineering platform built with Playwright, JavaScript and intelligent automation.**

[![Playwright](https://img.shields.io/badge/Playwright-Automation-2EAD33?logo=playwright)](https://playwright.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?logo=node.js)](https://nodejs.org/)
[![Status](https://img.shields.io/badge/Project-In%20Development-orange)]()

## Overview

AI QA Engineering Platform is a personal engineering project focused on building a modern, scalable test automation and intelligent quality engineering solution.

The project starts with a reusable Playwright automation framework and will progressively evolve into a platform capable of generating test scenarios, executing automated tests, analysing failures and producing actionable quality reports.

The long-term objective is to combine traditional test automation with AI-assisted quality engineering.

## Current Features

- Playwright browser automation.
- Page Object Model (POM).
- Reusable test fixtures.
- External JSON test data.
- Login test scenarios.
- Inventory test scenarios.
- Chromium and WebKit browser execution.
- HTML test reporting.
- Allure reporting integration.
- Screenshots, video and trace capture on test failures.

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Node.js | Runtime environment |
| Playwright | Browser automation |
| Playwright Test | Test execution |
| Allure | Test reporting |
| JSON | External test data |
| Git & GitHub | Version control |

## Current Test Coverage

The existing framework contains:

| Module | Scenarios |
|---|---:|
| Application launch | 1 |
| Login | 3 |
| Inventory | 4 |
| **Total** | **8** |

Latest baseline execution:

- Total executions: 16
- Passed: 16
- Failed: 0
- Browsers: Chromium and WebKit
- Execution time: 5.3 seconds

These results represent the initial baseline run.

## Project Structure

```text
playwright-bdd-agents-lab/
│
├── fixtures/
│   └── testFixtures.js
│
├── pages/
│   ├── LoginPage.js
│   └── InventoryPage.js
│
├── test-data/
│   └── users.json
│
├── tests/
│   ├── first-test.spec.js
│   └── ui/
│       ├── login.spec.js
│       └── inventory.spec.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.js
```

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/humayunrashid786/playwright-bdd-agents-lab.git
```

Navigate to the project:

```bash
cd playwright-bdd-agents-lab
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

### Run Tests

Execute all tests:

```bash
npx playwright test
```

Run Chromium only:

```bash
npx playwright test --project=chromium
```

Run WebKit only:

```bash
npx playwright test --project=webkit
```

Open the HTML report:

```bash
npx playwright show-report reports/html
```

## Development Roadmap

### Phase 1 — Core Automation Framework

- [x] Playwright configuration
- [x] Page Object Model
- [x] Reusable fixtures
- [x] Login automation
- [x] Inventory automation
- [x] Multi-browser execution
- [x] Allure integration
- [x] GitHub repository setup
- [ ] Cart automation
- [ ] Checkout automation
- [ ] API testing

### Phase 2 — Advanced Quality Engineering

- [ ] Improved framework architecture
- [ ] API and UI integration testing
- [ ] CI/CD integration with GitHub Actions
- [ ] Advanced reporting
- [ ] Test execution analytics

### Phase 3 — AI-Powered QA Engineering

- [ ] AI test-case generation
- [ ] Natural-language-to-test conversion
- [ ] AI-assisted failure analysis
- [ ] Screenshot and trace analysis
- [ ] Intelligent test reporting
- [ ] Human-reviewed AI-generated test execution

### Phase 4 — SaaS Platform

- [ ] Web-based QA dashboard
- [ ] Project management
- [ ] Test execution management
- [ ] User authentication
- [ ] Multi-project support
- [ ] Cloud-based test execution

*Roadmap items are planned capabilities, not currently implemented features.*

## Project Vision

The long-term vision is to build an AI-assisted Quality Engineering platform that helps software teams:

1. Reduce repetitive manual test design.
2. Generate automation scenarios from requirements.
3. Execute reliable browser and API tests.
4. Understand failures faster.
5. Improve software quality through intelligent reporting.

## Author

**Md Humayun Rashid**

Software Quality Engineering | Test Automation | Playwright | AI Engineering

GitHub: [@humayunrashid786](https://github.com/humayunrashid786)

---

*This project is actively under development as an independent engineering portfolio project.*