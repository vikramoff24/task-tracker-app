---
description: "Task list for Task Tracker Static SPA feature implementation"
---

# Tasks: Task Tracker Static SPA

**Input**: Design documents from `/specs/001-task-tracker-spa/`  
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/, quickstart.md

**Tests**: Manual browser validation (no automated testing framework required per feature spec and constitutional constraints).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependencies)
- **[Story]**: Which user story this task belongs to (e.g., US-01, US-02, etc.)
- Include exact file paths in descriptions

## Path Conventions

- **Static SPA**: `src/` at repository root (`index.html`, `main.js`, `styles.css`)
- Do not create `dist/`, `build/`, `backend/`, or `api/` directories

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [X] T001 Create `src/` directory with empty `src/index.html`, `src/main.js`, and `src/styles.css`
- [X] T002 Add static seed data (at least 3 tasks) as a module-level constant in `src/main.js`
- [X] T003 [P] Add HTML5 boilerplate and semantic structure to `src/index.html` (form for add, list for tasks, counter region, empty state)

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [X] T004 Define `Task` shape and validation helpers (e.g., `isValidTaskTitle()`) in `src/main.js`
- [X] T005 [P] Implement `initializeState(seedData)` to copy seed tasks into in-memory `state` and compute `nextId` in `src/main.js`
- [X] T006 [P] Implement `render(state)` function to re-render task list, counter, validation message, and empty state in `src/main.js`
- [X] T007 [P] Create DOM query helpers (e.g., `getTaskListElement()`, `getAddInput()`) in `src/main.js`
- [X] T008 Implement delegated event listener setup on stable container (e.g., task list `change` and `click` delegation) in `src/main.js`
- [X] T009 Add JSDoc comments to all exported functions and prefer `const` throughout `src/main.js`
- [X] T010 Add global reset stylesheet and semantic element styling to `src/styles.css`

**Checkpoint**: Foundation ready - user story implementation can now begin in parallel

---

## Phase 3: User Story 1 - US-01 View tasks on load (Priority: P1) 🎯 MVP

**Goal**: Render pre-seeded task list on initial page load with proper completion state styling.

**Independent Test**: Open `src/index.html` in a browser; verify at least 3 tasks appear immediately without user input; confirm completed tasks show strikethrough.

### Implementation for User Story 1

- [X] T011 [P] [US-01] Implement `renderTaskList(state)` helper in `src/main.js` that builds task item HTML with `data-id` attributes, checkboxes, titles, and delete buttons
- [X] T012 [P] [US-01] Implement `computeRemainingCount(state)` helper in `src/main.js` that returns count of incomplete tasks
- [X] T013 [P] [US-01] Implement `renderCounter(state)` helper in `src/main.js` that updates the remaining task count display
- [X] T014 [P] [US-01] Add CSS rules for task list layout, strikethrough styling for `.completed` tasks, and empty-state display in `src/styles.css`
- [X] T015 [US-01] Call `initializeState(seedData)` and `render(state)` on page load in `src/main.js` (module initialization code)
- [X] T016 [US-01] Add visual feedback styling for task items (hover state, focus, spacing) in `src/styles.css`

**Manual Verification (US-01)**:
1. Open `src/index.html` in a browser.
2. Confirm at least 3 seeded tasks are displayed.
3. Confirm completed tasks show strikethrough.
4. Confirm the remaining counter matches the number of incomplete tasks.

**Checkpoint**: User Story 1 is fully functional; users can view seeded tasks with correct visual state.

---

## Phase 4: User Story 2 - US-02 Add a task (Priority: P2)

**Goal**: Allow users to add new tasks by entering a title and clicking Add.

**Independent Test**: Enter "Buy milk" and click Add; verify new task appears in list; verify counter increments; refresh page and confirm seed state is restored.

### Implementation for User Story 2

- [X] T017 [P] [US-02] Implement `addTask(state, title)` pure function in `src/main.js` that validates, trims input, and appends new task to `state.tasks`
- [X] T018 [P] [US-02] Implement `isValidTaskTitle(title)` helper in `src/main.js` that returns boolean for non-empty trimmed strings
- [X] T019 [P] [US-02] Implement `clearValidationMessage(state)` helper in `src/main.js` to reset inline error feedback
- [X] T020 [US-02] Implement form submission handler in `src/main.js` that calls `addTask()`, re-renders, and clears the input field
- [X] T021 [US-02] Add CSS for the add-task form section and button styling in `src/styles.css`
- [X] T022 [US-02] Implement `renderValidationMessage(state)` helper in `src/main.js` to show/hide inline validation feedback

**Manual Verification (US-02)**:
1. Open the app and type a valid task title.
2. Click Add; confirm new task appears and counter increments.
3. Try submitting empty input; confirm validation message appears.
4. Try submitting whitespace-only input; confirm validation message appears.
5. Refresh the page; confirm seed state is restored and added task is gone.

**Checkpoint**: User Story 1 AND 2 both work independently; add workflow is complete.

---

## Phase 5: User Story 3 - US-03 Mark task complete (Priority: P3)

**Goal**: Allow users to toggle task completion state via checkbox; update styling and counter immediately.

**Independent Test**: Check a task checkbox; confirm strikethrough appears and counter decrements; uncheck; confirm strikethrough disappears and counter increments.

### Implementation for User Story 3

- [X] T023 [P] [US-03] Implement `toggleTaskComplete(state, taskId)` pure function in `src/main.js` that flips `task.completed` boolean
- [X] T024 [P] [US-03] Wire delegated checkbox `change` listener in `src/main.js` to call `toggleTaskComplete()` and re-render
- [X] T025 [US-03] Update `renderTaskList()` to set checkbox `checked` attribute based on `task.completed` in `src/main.js`
- [X] T026 [US-03] Ensure strikethrough styling is applied via `.completed` class in `src/styles.css` (already added in US-01, verify connection)

**Manual Verification (US-03)**:
1. Open the app.
2. Check an incomplete task; confirm strikethrough appears immediately and counter decrements.
3. Uncheck the task; confirm strikethrough disappears and counter increments.
4. Repeat for multiple tasks.

**Checkpoint**: User Stories 1, 2, AND 3 all work independently.

---

## Phase 6: User Story 4 - US-04 Delete a task (Priority: P4)

**Goal**: Allow users to delete tasks via a delete button; remove immediately and update counter.

**Independent Test**: Click delete on a task; confirm it disappears and counter updates immediately.

### Implementation for User Story 4

- [X] T027 [P] [US-04] Implement `deleteTask(state, taskId)` pure function in `src/main.js` that removes task from `state.tasks` array
- [X] T028 [P] [US-04] Wire delegated delete button `click` listener in `src/main.js` to call `deleteTask()` and re-render
- [X] T029 [P] [US-04] Update `renderTaskList()` to include delete button in each task item HTML with accessible label in `src/main.js`
- [X] T030 [US-04] Add CSS styling for delete button (color, hover state, focus) in `src/styles.css`

**Manual Verification (US-04)**:
1. Open the app.
2. Click delete on any task; confirm it disappears and counter updates immediately.
3. Delete a completed task; confirm counter remains unchanged (it was already not counted).
4. Delete an incomplete task; confirm counter decrements.

**Checkpoint**: All user stories 1–4 work independently.

---

## Phase 7: User Story 5 - US-05 See remaining counter (Priority: P5)

**Goal**: Display live incomplete task count that updates after every add, complete, uncomplete, and delete action.

**Independent Test**: Add, toggle completion, and delete tasks; verify counter updates immediately after each action.

### Implementation for User Story 5

- [X] T031 [P] [US-05] Implement `renderCounter(state)` to display `computeRemainingCount(state)` in a dedicated counter region in `src/main.js`
- [X] T032 [P] [US-05] Ensure `render(state)` calls `renderCounter(state)` after every add, toggle, and delete in `src/main.js`
- [X] T033 [US-05] Add CSS styling for counter display (size, color, positioning) in `src/styles.css`
- [X] T034 [US-05] Add edge-case messaging when counter reaches zero (e.g., "0 tasks left") in `src/main.js` and style in `src/styles.css`

**Manual Verification (US-05)**:
1. Open the app and note the initial counter value.
2. Add a task; confirm counter updates.
3. Complete a task; confirm counter decrements.
4. Uncomplete a task; confirm counter increments.
5. Delete an incomplete task; confirm counter decrements.
6. Delete a completed task; confirm counter stays the same.
7. Complete all remaining tasks; confirm counter shows zero.

**Checkpoint**: All user stories 1–5 are independently functional.

---

## Phase 8: Polish & Cross-Cutting Concerns

**Purpose**: Final refinement, accessibility, responsive design, and constitutional compliance verification.

- [X] T035 [P] Verify responsive layout on mobile and desktop widths in `src/index.html` and `src/styles.css`
- [X] T036 [P] Ensure all interactive elements have visible focus indicators in `src/styles.css`
- [X] T037 [P] Verify form input has associated `<label>` and add button has accessible text in `src/index.html`
- [X] T038 [P] Test keyboard-only navigation (Tab, Enter, Space, Delete) in browser
- [X] T039 [P] Test in multiple browsers (Chrome, Firefox, Safari) for rendering consistency
- [X] T040 Verify browser developer tools show zero network requests during all app interactions
- [X] T041 Verify no console errors or warnings are logged
- [X] T042 Verify code style: all exported functions have JSDoc, prefer `const`, single-responsibility functions in `src/main.js`
- [X] T043 Update [specs/001-task-tracker-spa/quickstart.md](specs/001-task-tracker-spa/quickstart.md) with any final validation notes
- [X] T044 Verify constitutional compliance: no TypeScript, build step, backend code, API calls, runtime npm dependencies, or external CDN libraries

**Checkpoint**: Feature is complete, tested, and ready for demo.

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phases 3–7)**: All depend on Foundational phase completion
  - User stories can proceed in parallel (if staffed) or sequentially in priority order
- **Polish (Phase 8)**: Depends on all user stories being complete

### User Story Dependencies

- **US-01 (P1)**: Can start after Foundational (Phase 2) - **MVP baseline**; no dependencies on other stories
- **US-02 (P2)**: Can start after US-01 is complete - independently testable
- **US-03 (P3)**: Can start after Foundational (Phase 2) - independently testable
- **US-04 (P4)**: Can start after Foundational (Phase 2) - independently testable
- **US-05 (P5)**: Can start after Foundational (Phase 2) - independently testable; relies on counter helpers shared with other stories

### Within Each User Story

- Helper functions before event wiring
- Core implementation before CSS styling
- Story complete and manually verified before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational is complete, US-03, US-04, US-05 can be started in parallel (US-02 depends on US-01)
- All Polish tasks marked [P] can run in parallel

---

## Parallel Example: US-03 + US-04 + US-05 (after Foundational + US-01 + US-02)

```text
Developer A: US-03 Mark task complete
  - T023: Implement toggleTaskComplete()
  - T024: Wire checkbox change listener
  - T025: Update renderTaskList()
  - T026: Verify strikethrough CSS

Developer B: US-04 Delete a task
  - T027: Implement deleteTask()
  - T028: Wire delete button listener
  - T029: Update renderTaskList() with delete button
  - T030: Add delete button CSS

Developer C: US-05 See remaining counter
  - T031: Implement renderCounter()
  - T032: Wire render() to call counter update
  - T033: Add counter CSS
  - T034: Handle zero-task messaging
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup
2. Complete Phase 2: Foundational
3. Complete Phase 3: US-01
4. **STOP and VALIDATE**: Verify US-01 independently in browser (seeded tasks appear with correct visual state)
5. Deploy/demo if ready

### Incremental Delivery

1. Complete Setup + Foundational → Foundation ready
2. Add US-01 → Test independently (seed load works)
3. Add US-02 → Test independently (add task works)
4. Add US-03 → Test independently (toggle completion works)
5. Add US-04 → Test independently (delete works)
6. Add US-05 → Test independently (counter updates on all actions)
7. Complete Polish → Ready for final review

### Team Workflow (if parallelizing US-03, US-04, US-05)

1. All developers complete Phase 1 + Phase 2 + Phase 3 together
2. Once US-01 verified:
   - Developer A starts US-02
   - Developer B starts US-03
   - Developer C starts US-04 (can overlap with B after T022)
3. Developer D can start US-05 after T022 (it shares counter helpers)
4. Reconvene for Phase 8: Polish

---

## Notes

- **[P] tasks** = different files, no dependencies; safe to parallelize
- **[Story] labels** = task belongs to that user story for traceability
- Each user story should be independently completable and testable by opening the app in a browser
- Manual browser validation is the primary verification method (no automated testing framework required)
- Verify tests fail before implementing; verify they pass after
- Commit after each user story checkpoint
- Stop at any checkpoint to validate story independently
- Avoid: vague tasks, same file conflicts, cross-story dependencies that break independence
