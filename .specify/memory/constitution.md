<!--
Sync Impact Report
- Version change: template-placeholder → 1.0.0
- Modified principles:
	- N/A → I. Static-Only Web Architecture
	- N/A → II. Zero-Dependency Runtime
	- N/A → III. Deterministic In-Memory Data
	- N/A → IV. Simple, Modular JavaScript
	- N/A → V. File Layout and Entry Points Are Contractual
- Added sections:
	- Technical Constraints & Architecture
	- Development Workflow & Quality Gates
- Removed sections:
	- None
- Templates requiring updates:
	- ✅ .specify/templates/plan-template.md
	- ✅ .specify/templates/spec-template.md
	- ✅ .specify/templates/tasks-template.md
	- ⚠ pending (directory not present): .specify/templates/commands/*.md
	- ✅ runtime guidance check complete (no README.md, docs/quickstart.md, or agent guidance files found)
- Follow-up TODOs:
	- None
-->

# Task Tracker App Constitution

## Core Principles

### I. Static-Only Web Architecture
The application MUST be a static single-page web app built with plain HTML5, plain JavaScript
(ES2020), and one plain CSS stylesheet. The project MUST NOT introduce TypeScript, build tools,
transpilers, bundlers, backend services, API calls, or server-side runtime logic. Rationale:
this keeps setup friction near zero and guarantees local-open execution in any modern browser.

### II. Zero-Dependency Runtime
Runtime code MUST NOT depend on npm packages, CDN libraries, or any external third-party script
or stylesheet. Browser-native APIs are the only allowed runtime platform dependencies. Dev-only
tooling MAY be added only if it does not alter runtime artifacts or require a build output.
Rationale: predictable execution, offline resilience, and minimal supply-chain risk.

### III. Deterministic In-Memory Data
All application data MUST be static seed data defined in JavaScript source files. The app MUST
NOT perform network fetching, remote persistence, or backend synchronization. Features that imply
mutation MUST operate against in-memory state for the page session only. Rationale: deterministic
behavior and reproducible demos without infrastructure.

### IV. Simple, Modular JavaScript
Code MUST prefer `const` over `let` unless reassignment is required. Logic MUST be organized into
small, single-responsibility functions. Every exported function MUST include JSDoc describing
purpose, parameters, and return value. Rationale: clarity, maintainability, and ease of review in
a no-framework codebase.

### V. File Layout and Entry Points Are Contractual
All source files MUST reside under `src/`. The HTML shell MUST be `src/index.html`, the JavaScript
entry point MUST be `src/main.js`, and the sole stylesheet MUST be `src/styles.css`. The project
MUST NOT add `dist/` or checked-in build artifacts. Rationale: uniform project navigation and
elimination of generated-file drift.

## Technical Constraints & Architecture

- Target architecture: static SPA rendered in the browser.
- Approved language/runtime: JavaScript ES2020 in modern browsers.
- Approved assets: HTML5 and one global stylesheet.
- Prohibited additions: backend code, API integrations, runtime package managers, external CDNs,
	build pipelines that generate deploy artifacts, and parallel source trees outside `src/`.
- Data model source of truth: seed constants in JavaScript files under `src/`.

## Development Workflow & Quality Gates

- Each change MUST include a constitution compliance check in planning and review artifacts.
- Feature specs MUST state how functionality is validated without backend or network dependencies.
- Implementation plans MUST keep paths and architecture aligned with the required `src/` layout.
- Task plans MUST group work into independently testable user stories and preserve static-only
	constraints.
- Pull requests MUST fail review if they introduce prohibited technologies or violate file layout,
	data, or coding standards defined above.

## Governance

This constitution is the authoritative engineering policy for this repository. In case of conflict,
this document supersedes informal practices and template defaults.

Amendment procedure:
1. Propose change with explicit rationale and impact summary.
2. Update dependent templates and guidance files in the same change.
3. Record version bump rationale using semantic versioning rules.
4. Obtain maintainer approval before merge.

Versioning policy:
- MAJOR: Removing or redefining a core principle in a backward-incompatible way.
- MINOR: Adding a new principle or materially expanding governance requirements.
- PATCH: Clarifications, wording improvements, and non-semantic refinements.

Compliance review expectations:
- Every plan, spec, task list, and pull request MUST demonstrate constitutional compliance.
- Reviewers MUST document any exceptions and require an approved amendment for permanent changes.

**Version**: 1.0.0 | **Ratified**: 2026-03-27 | **Last Amended**: 2026-03-27
