# Playwright Cucumber BDD Framework

## Technology Stack

- Playwright
- TypeScript
- Cucumber BDD
- Page Object Model

## Framework Structure

- features/: Gherkin feature files
- pages/: Page Object Model classes
- step-definitions/: Cucumber step definitions
- support/: Browser hooks and CustomWorld
- tests/: Native Playwright tests
- specs/: AI-generated test plans

## Coding Guidelines

1. Use Cucumber as the primary test runner.
2. Write business scenarios using Gherkin.
3. Store all application locators in page classes.
4. Reuse existing page object methods.
5. Reuse CustomWorld for scenario-specific objects.
6. Use existing hooks for browser management.
7. Use async and await for Playwright operations.
8. Use Playwright expect for assertions.
9. Avoid hardcoded waits.
10. Avoid duplicate step definitions.
11. Never hardcode real credentials.
12. Keep scenarios independent.
13. Do not skip failing scenarios without approval.
14. Do not weaken existing assertions.

## AI Agent Guidelines

Planner:
Explore the application and save test plans
under specs/.

Generator:
Generate native Playwright tests for reference.
When asked for BDD conversion, create feature files,
step definitions and reusable page objects.

Healer:
Analyze failures and propose minimal corrections.
Do not change expected business behavior.

Use npm test to validate Cucumber scenarios.
Use npm run typecheck to validate TypeScript.