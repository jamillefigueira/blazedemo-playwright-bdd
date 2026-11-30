# BlazeDemo - Playwright BDD Automation

End-to-end test automation project using **Playwright**, **BDD**, **Gherkin**, and **Page Object Model (POM)** to validate the flight booking process on the [BlazeDemo](https://blazedemo.com/) application.

The project demonstrates data-driven testing and cross-browser execution using Chromium, Firefox, and WebKit.

## Technologies

- **JavaScript** – Programming language
- **Playwright** – Browser automation and end-to-end testing
- **playwright-bdd** – BDD integration with Playwright
- **Gherkin** – Behavior-driven test scenarios
- **Page Object Model (POM)** – Test code organization
- **Node.js / npm** – Runtime and package management

## Project Structure

```text
BlazeDemoTest/
├── features/
│   └── purchase.feature
├── fixtures/
│   └── test.js
├── pages/
│   ├── ConfirmationPage.js
│   ├── HomePage.js
│   ├── PurchasePage.js
│   └── ReservePage.js
├── steps/
│   └── purchase.steps.js
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.js
```

## Test Scenario

The project automates the flight purchase workflow:

1. Navigate to the BlazeDemo homepage.
2. Select departure and destination cities.
3. Search for available flights.
4. Choose a flight.
5. Fill in passenger and payment information.
6. Confirm the purchase.
7. Validate the purchase confirmation message.

### Data-Driven Testing

The purchase scenario uses Gherkin's `Scenario Outline` and `Examples` to execute the same test with different sets of data.

Currently, the scenario contains **4 test data sets**.

## Cross-Browser Testing

The tests are configured to run on:

- Chromium
- Firefox
- WebKit

Each data set is executed across all three browser projects.

**Total: 12 test executions (4 data sets × 3 browsers).**

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/jamillefigueira/blazedemo-playwright-bdd.git
```

Navigate to the project directory:

```bash
cd blazedemo-playwright-bdd
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Running the Tests

Generate the Playwright tests from the Gherkin feature files:

```bash
npx bddgen
```

Run all tests:

```bash
npx playwright test
```

Run tests in Chromium only:

```bash
npx playwright test --project=chromium
```

## HTML Test Report

After test execution, open the HTML report:

```bash
npx playwright show-report
```

The report provides an overview of test results, execution details, and failure information.

## Project Goals

- Practice end-to-end test automation with Playwright.
- Apply BDD principles using Gherkin.
- Implement the Page Object Model pattern.
- Practice data-driven testing.
- Validate application behavior across multiple browsers.
- Build practical QA automation skills.

---

**Author:** [Jamille Figueira](https://github.com/jamillefigueira)

**Repository:** [blazedemo-playwright-bdd](https://github.com/jamillefigueira/blazedemo-playwright-bdd)