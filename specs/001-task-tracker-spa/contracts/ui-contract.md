# UI Contract: Task Tracker Static SPA

## Overview

This contract defines the user-visible interface and interaction expectations for the static single-page Task Tracker application.

## Page-Level Contract

- The app is delivered as a single page.
- No backend communication or runtime network requests are permitted.
- All visible task data originates from static JavaScript seed data.
- Refreshing the page resets the UI to the original seeded state.

## Required Interface Regions

### 1. Task Entry Region

The page must provide:
- one text input for entering a task title
- one Add action control
- one inline validation region associated with the input

#### Interaction Rules

- Submitting a non-empty trimmed title creates a new incomplete task.
- Submitting an empty or whitespace-only title does not create a task.
- Validation feedback appears inline without leaving the page.

### 2. Task List Region

The page must render a visible list of tasks.

Each task item must expose:
- the task title
- one checkbox that reflects completion state
- one delete action control

#### Interaction Rules

- Checking the checkbox marks the task complete.
- Unchecking the checkbox marks the task incomplete.
- Deleting removes the task from the visible list immediately.
- Completed tasks display their title with strikethrough styling.

### 3. Remaining Counter Region

The page must display a live count of incomplete tasks.

#### Interaction Rules

- The count is derived from the current in-memory task list.
- The count updates immediately after every add, complete, uncomplete, and delete action.
- The count may display zero when no incomplete tasks remain.

### 4. Empty State Region

The page must provide an empty-state presentation when no tasks exist.

#### Interaction Rules

- The empty state appears when the current task list is empty.
- The remaining counter continues to reflect zero incomplete tasks.

## Accessibility Contract

- Interactive elements must use semantic HTML controls.
- The add-task input must have an accessible label.
- The inline validation message must be programmatically associated with the input.
- Delete controls must have an accessible name that identifies the related task.
- Completion state must be conveyed by both checkbox state and visible styling, not color alone.

## Data Contract

The UI consumes the following task shape:

```js
{
  id: number,
  title: string,
  completed: boolean
}
```

## Non-Functional Contract

- Runtime behavior must generate zero network requests after the static app files are loaded.
- The interface must remain usable without any build output or external dependency.
- All state changes occur in memory only for the current page session.
