<p align="center">
  <img src="https://s3-eu-west-1.amazonaws.com/tpd/logos/67f54010eacabd25e35835e7/0x0.png" width="200" alt="Domipago Logo" />
</p>

  <p align="center">Anchor integration for cross-border payments</p>

## Table of Contents

- [Architecture diagrams](#architecture-diagrams)
  - [C4-L1 Diagram](#c4-l1-diagram)
  - [C4-L2 Diagram](#c4-l2-diagram)
- [Previous Setup](#previous-setup)
  - [Installation](#installation)
  - [Docker](#docker)
  - [Environment Variables](#environment-variables)
- [How to run the application](#how-to-run-the-application)
- [How to run the Tests](#how-to-run-the-tests)
- [How to run Migrations](#how-to-run-migrations)
- [Useful commands](#useful-commands)
- [Technology Stack](#technology-stack)
  - [Database](#database)
  - [Frameworks](#frameworks)
  - [Testing](#testing)
- [Integrations](#integrations)
  - [CI-CD](#ci-cd)

## Architecture diagrams

### C4-L1 Diagram

<img src="data/docs/DomiPago-C4-L1-v1.drawio.png">

### C4-L2 Diagram

<img src="data/docs/DomiPago-C4-L2-v2.drawio.png">

---

## Previous Setup

### Installation

```bash
# install dependencies
$ npm install
# husky pre-commit & pre-push hook
$ npm run prepare
```

---

### Docker

```bash
$ docker-compose up
```

---

## Environment Variables

### Server

| Variable   | Description                                  |
| ---------- | -------------------------------------------- |
| `PORT`     | Server Port.                                 |
| `NODE_ENV` | Application environment (e.g.`development`). |

### Database

| Variable      | Description           |
| ------------- | --------------------- |
| `DB_PORT`     | Database port number. |
| `DB_PASSWORD` | Database password.    |
| `DB_NAME`     | Database name.        |
| `DB_HOST`     | Database hostname.    |
| `DB_USERNAME` | Database username.    |

### Sentry

Variable | Description
-----|------------
`SENTRY_ENABLED` | `boolean` to enable Sentry monitoring.
`SENTRY_ORG` | Organization name.
`SENTRY_PROJECT` | Project name in Sentry organization.
`SENTRY_AUTH_TOKEN` | Authorization token for Sentry permissions and scopes.

### SonarQube

Variable | Description
-----|------------
`SONAR_TOKEN` | Project token to perform code quality analysis.

### Snyk

Variable | Description
-----|------------
`SNYK_TOKEN` | Token to allow snyk project scan.
---

## How to run the application

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

---

## How to run the Tests

```bash
# unit tests
$ npm run test

# test coverage
$ npm run test:cov
```

---

## How to run Migrations

Migrations solve the common problem of having to manually update a local database schema when pulling in changes from source control.

```bash
# Creates a new migration file in `./data/migrations`.
npm run migrate:create

# Uses TypeORM to automatically generate migration files with schema changes you made.
npm run migrate:generate

# This runs all migrations that was never run before, updating your database.
npm run migrate:run

# This reverts all the changes made with migrations to your database.
npm run migrate:revert
```

---

## Useful commands

```bash
# Execute eslint in all the project and solves any fixable problem.
npm run lint

# It uses prettier to solves any formatting issue that it fixable.
npm run format

# Builds the app for production to the dist folder.
# The build is minified and optimized. This make the app ready to be deployed.
npm run build
```

```bash
# Execute snyk test.
npx snyk test

# Add ignore to .snyk ignore file.
npx snyk ignore --id=[SNYK-ID] --reason=[REASON] --expiry=[EXPIRATION]

# Builds the app for production to the dist folder.
# The build is minified and optimized. This make the app ready to be deployed.
npm run build
```

---

## Technology Stack

### Database

#### PostgreSQL Database:

PostgreSQL is an open-source, object-relational database management system known for its robustness, extensibility, and SQL compliance. It is widely used for storing and managing structured data.  
Purpose: serves as the primary database for storing and managing all structured data, ensuring data integrity and supporting complex queries and transactions.

---

---

### Frameworks

#### NestJS

Nest (NestJS) is a framework for building efficient, scalable Node.js server-side applications. It uses progressive JavaScript, is built with and fully supports TypeScript (yet still enables developers to code in pure JavaScript) and combines elements of OOP (Object Oriented Programming), FP (Functional Programming), and FRP (Functional Reactive Programming).
Under the hood, Nest makes use of robust HTTP Server frameworks like Express.  
Purpose: main framework for building server-side application, providing a structured and scalable architecture, and integrating with other technologies and services.

---

---

### Testing

#### Supertest

Supertest is a JavaScript library that provides a high-level abstraction for testing HTTP servers. It is built on top of Superagent and is often used with testing frameworks like Jest.  
Purpose: used to perform integration testing of our API endpoints, ensuring they behave as expected under various conditions.

#### Jest

Jest is a JavaScript testing framework, designed to ensure the correctness of any JavaScript codebase. It is widely used for unit testing and provides a great developer experience with features like snapshot testing and an interactive watch mode.  
Purpose: Jest is used for writing and running unit tests, ensuring the correctness of our application logic and catching bugs early in the development process.

---

## Integrations

### CI-CD

Integration | Purpose
------------|-------------
`Sonarqube` | SonarQube is used to ensure high code quality and maintainability by continuously analyzing the code for potential issues, helping to catch and fix them early in the development process.  
`Github Workflow` | GitHub Workflow is used to automate the build, test, and deployment processes. This ensures that code is consistently tested and deployed, reducing the chances of human error and speeding up the development lifecycle.
`Snyk` | Snyk is a security platform for developers that helps find and fix vulnerabilities in code, dependencies, containers, and infrastructure as code.
`Sentry` | Sentry is an open source platform for monitoring and managing errors in applications.
---
