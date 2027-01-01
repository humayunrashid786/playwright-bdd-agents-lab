
# AI QA Engineering Platform

**A JavaScript-based Quality Engineering framework combining Playwright UI automation, REST API testing, schema validation, cross-browser execution, and CI/CD integration.**

[![Playwright](https://img.shields.io/badge/Playwright-Automation-2EAD33?logo=playwright)](https://playwright.dev/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-yellow?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-24-green?logo=node.js)](https://nodejs.org/)
[![GitHub Actions](https://img.shields.io/badge/CI-GitHub%20Actions-blue?logo=githubactions)](https://github.com/features/actions)
[![Zod](https://img.shields.io/badge/Validation-Zod-3E67B1)](https://zod.dev/)

## Overview

This project is an evolving Quality Engineering platform designed to demonstrate modern software testing and automation practices.

It currently supports browser-based UI automation, REST API testing, reusable automation components, API response schema validation, cross-browser execution, and continuous integration using GitHub Actions.

The long-term objective is to evolve this framework into an AI-powered QA Engineering platform with intelligent test generation, failure analysis, and locator healing capabilities.

## Key Features

### UI Automation
- Playwright-based browser automation.
- Page Object Model (POM) architecture.
- Reusable page classes and test fixtures.
- Login and authentication scenarios.
- Inventory and product sorting validation.
- Shopping cart operations.
- End-to-end checkout workflows.
- Positive and negative test scenarios.

### API Automation
- REST API testing using Playwright APIRequest.
- Reusable API client implementation.
- GET, POST, PUT and DELETE operations.
- API response validation.
- Zod-based schema validation.
- Negative API testing.
- HTTP status and content-type validation.
- API response-time checks.

### Cross-Browser Testing
- Chromium execution.
- WebKit execution.
- Configurable parallel test execution.
- Failure diagnostics.

### CI/CD Integration
- GitHub Actions workflow.
- Automatic execution on pushes to main.
- Pull request validation.
- Manual workflow execution.
- Automated test report artifact uploads.

### Test Reporting
- Playwright HTML reports.
- Allure test results.
- Screenshots on failure.
- Video recording on failure.
- Trace collection on failure.

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Node.js | Runtime environment |
| Playwright | UI and API automation |
| Playwright Test | Test execution |
| Zod | API schema validation |
| Allure | Test reporting |
| GitHub Actions | CI/CD |
| Git | Version control |
| VS Code | Development environment |

## Architecture Diagram

[View the complete architecture diagram](docs/architecture.md)

## Project Architecture

```text
playwright-bdd-agents-lab/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── api/
│   └── ApiClient.js
│
├── fixtures/
│   └── testFixtures.js
│
├── pages/
│   ├── LoginPage.js
│   ├── InventoryPage.js
│   ├── CartPage.js
│   └── CheckoutPage.js
│
├── schemas/
│   └── postSchema.js
│
├── test-data/
│   └── users.json
│
├── tests/
│   ├── ui/
│   │   ├── login.spec.js
│   │   ├── inventory.spec.js
│   │   ├── cart.spec.js
│   │   └── checkout.spec.js
│   │
│   ├── api/
│   │   ├── api-basics.spec.js
│   │   ├── api-client.spec.js
│   │   ├── api-crud.spec.js
│   │   ├── api-negative.spec.js
│   │   └── api-schema.spec.js
│   │
│   └── first-test.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Test Coverage

### UI Test Scenarios

| Test IDs | Coverage |
|---|---|
| TC001–TC003 | Successful login, invalid login and locked-out user |
| TC004–TC007 | Inventory, product sorting and cart operations |
| TC008–TC010 | Cart validation, item removal and checkout navigation |
| TC011–TC013 | Checkout validation and successful purchase |

**Total UI scenarios: 14**, including the initial application launch test.

### API Test Scenarios

| Test IDs | Coverage |
|---|---|
| API001–API002 | GET requests |
| API003–API005 | POST, PUT and DELETE operations |
| API006 | Zod schema validation |
| API007–API008 | Reusable API client |
| API009–API011 | Negative and response validation |

**Total API scenarios: 11**

### Latest Recorded Local Test Execution

| Metric | Result |
|---|---:|
| Total scenarios | 25 |
| Browser projects | 2 |
| Total executions | 50 |
| Passed | 50 |
| Failed | 0 |

Browsers: Chromium and WebKit.

*These figures represent the latest recorded local test run and are not a guarantee of future execution results.*

## Installation and Setup

### Prerequisites

- Node.js 24 or compatible version.
- npm.
- Git.
- Visual Studio Code.

### 1. Clone the repository

```bash
git clone https://github.com/humayunrashid786/playwright-bdd-agents-lab.git
```

### 2. Navigate to the project

```bash
cd playwright-bdd-agents-lab
```

### 3. Install dependencies

```bash
npm ci
```

### 4. Install Playwright browsers

```bash
npx playwright install chromium webkit
```

## Running Tests

### Execute all tests

```bash
npm test
```

### Execute UI tests

```bash
npm run test:ui
```

### Execute API tests

```bash
npm run test:api
```

### Execute Chromium tests

```bash
npm run test:chromium
```

### Execute WebKit tests

```bash
npm run test:webkit
```

### Execute tests in headed mode

```bash
npm run test:headed
```

### Debug tests

```bash
npm run test:debug
```

### Open Playwright HTML report

```bash
npm run report
```

## CI/CD Pipeline

This project uses GitHub Actions for continuous integration.

Workflow location:

`.github/workflows/playwright.yml`

The pipeline supports:

- Push events to the main branch.
- Pull requests targeting main.
- Manual execution through GitHub Actions.

### CI Pipeline Execution Steps

1. Checkout source code.
2. Configure Node.js 24.
3. Install project dependencies.
4. Install Chromium and WebKit browsers.
5. Execute UI and API automation tests.
6. Upload Playwright HTML and Allure test reports as artifacts.

[View GitHub Actions](https://github.com/humayunrashid786/playwright-bdd-agents-lab/actions)

## Test Applications and API

**UI application:** [SauceDemo](https://www.saucedemo.com/)

**API testing service:** [JSONPlaceholder](https://jsonplaceholder.typicode.com/)

Note: JSONPlaceholder is a demo REST API. Write operations are simulated and do not provide persistent database updates.

## Roadmap

The following capabilities are planned enhancements and are not yet implemented.

### Phase 1 – Advanced Automation
- Gherkin-based BDD implementation.
- Advanced test data management.
- Test tagging and execution strategies.
- Enhanced API validation.

### Phase 2 – AI-Powered Testing
- AI-powered test case generation.
- Natural-language-to-Playwright test generation.
- AI failure analysis.
- Intelligent locator healing suggestions.
- Human-approved automated fixes.

### Phase 3 – AI QA Engineering Platform
- Web-based QA dashboard.
- Test execution analytics.
- AI test management capabilities.
- Centralized reporting.
- Scalable automation execution.

## Project Objective

The goal is to build a modern AI-powered Quality Engineering platform that brings together:

- UI automation.
- API automation.
- Intelligent test generation.
- AI-assisted debugging.
- Automated failure diagnostics.
- Quality engineering analytics.

This project is being developed as an independent engineering portfolio and practical learning initiative.

## Repository

**GitHub:**  
https://github.com/humayunrashid786/playwright-bdd-agents-lab

---

**Built with JavaScript, Playwright and a focus on modern Quality Engineering.**
