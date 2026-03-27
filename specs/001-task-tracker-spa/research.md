# Phase 0 Research: Task Tracker Static SPA

## Decision 1: Use a single in-memory application state with seeded tasks copied into runtime state

- Decision: Represent runtime data as an in-memory `state` object containing a `tasks` array and a `nextId` counter initialized from seeded task data.
- Rationale: A single state source prevents DOM/state drift, keeps behavior deterministic for a small static app, and satisfies the requirement that all data originate from JavaScript seed data with no persistence.
- Alternatives considered:
  - Direct DOM mutation without a state object: simpler initially, but error-prone once add/complete/delete/counter updates must stay synchronized.
  - `Map`-based storage: improves random access but adds complexity without meaningful benefit for a small ordered list.
  - Random or UUID identifiers: unnecessary for a session-only app and less deterministic than a monotonic numeric counter.

## Decision 2: Use semantic HTML with delegated events and deterministic section re-rendering

- Decision: Render the task list, remaining counter, validation message, and empty state from state-derived values, using semantic controls (`form`, `input`, `button`, `checkbox`, `ul`, `li`) and delegated listeners on stable containers.
- Rationale: Semantic HTML gives correct keyboard and accessibility behavior by default, while delegated events keep the JavaScript small and resilient as task items are added or removed.
- Alternatives considered:
  - Per-item event listeners: workable but adds setup and teardown overhead for each re-render.
  - Full root re-render on every interaction: acceptable for tiny apps, but risks focus loss and makes accessibility behavior harder to control.
  - Manual micro-updates of many DOM nodes: tends to create scattered logic and synchronization bugs in plain JavaScript apps.

## Decision 3: Validate task creation by trimming input and showing inline feedback

- Decision: Treat task titles as invalid when empty after trimming whitespace and surface an inline validation message near the add-task input.
- Rationale: This directly satisfies the feature requirement, avoids meaningless tasks, and keeps the feedback immediate and understandable.
- Alternatives considered:
  - Browser-only default validation bubbles: low effort, but inconsistent presentation and weaker control over inline messaging.
  - Silently ignoring invalid submissions: fails usability expectations because users receive no explanation.
  - Allowing whitespace-only titles: conflicts with the acceptance criteria and results in poor task quality.

## Decision 4: Keep completion, deletion, and remaining count fully derived from current state

- Decision: Compute remaining incomplete tasks from the current `tasks` array after every mutation and render completion state through checkbox state plus strikethrough styling.
- Rationale: Derived UI ensures the counter and visual completion state update immediately after add, toggle, and delete operations without duplicating logic.
- Alternatives considered:
  - Maintaining a separate mutable counter: simpler in isolation, but risks counter drift if any mutation path forgets to update it.
  - Moving completed tasks into a separate collection: not required by the spec and adds unnecessary complexity.

## Decision 5: Validate behavior through manual browser checks and optional lightweight function assertions

- Decision: Use manual browser validation as the primary test strategy, with optional console or harness-based assertions for pure state helper functions if extra verification is desired.
- Rationale: The constitution prohibits a build step and runtime dependencies, and the spec does not require automated tests. Manual validation in a modern browser is sufficient for this feature size and interaction surface.
- Alternatives considered:
  - Introducing a full testing framework: disproportionate for a no-build static page and not required by the feature scope.
  - Skipping structured validation entirely: would make regressions in counter updates, inline validation, and completion styling too easy to miss.

## Decision 6: Normalize seed edge cases during initialization

- Decision: On startup, treat missing/invalid seed data as an empty list, detect duplicate IDs, and ensure `nextId` is set to one greater than the highest numeric task ID.
- Rationale: This keeps initialization deterministic and prevents broken add/toggle/delete behavior even if seed data is accidentally malformed.
- Alternatives considered:
  - Hard-failing on malformed seed data: strict, but creates a worse user experience for a lightweight browser app.
  - Ignoring duplicate IDs: unsafe because DOM actions keyed by ID may target the wrong task.
