# Quickstart: Task Tracker Static SPA

## Purpose

This guide describes how to validate the Task Tracker feature once implementation is in place.

## Prerequisites

- A modern web browser with JavaScript enabled
- The repository checked out locally
- No backend, build step, or package installation required

## Files Expected After Implementation

- `src/index.html`
- `src/main.js`
- `src/styles.css`

## Run the App

Choose either approach:

1. Open `src/index.html` directly in a modern browser.
2. Or serve the repository with any simple static file server if browser security settings make direct file opening inconvenient.

## Validation Steps

### 1. Verify seeded startup state

- Open the page.
- Confirm at least 3 tasks are visible immediately.
- Confirm no loading spinner, backend dependency, or network-driven content exists.

### 2. Verify add-task flow

- Enter a non-empty title in the task input.
- Click Add.
- Confirm a new incomplete task appears immediately.
- Confirm the remaining-task counter increases by 1.

### 3. Verify inline validation

- Clear the input.
- Attempt to submit an empty or whitespace-only value.
- Confirm no task is added.
- Confirm an inline validation message is shown near the input.

### 4. Verify completion flow

- Check a task checkbox.
- Confirm the task title shows a strikethrough immediately.
- Confirm the remaining-task counter decreases immediately.
- Uncheck the task and confirm the strikethrough and counter both revert.

### 5. Verify delete flow

- Delete any task.
- Confirm it disappears immediately.
- Confirm the remaining-task counter updates immediately if the deleted task was incomplete.

### 6. Verify zero-network behavior

- Open browser developer tools and inspect the Network panel.
- Interact with add, complete, uncomplete, and delete flows.
- Confirm no runtime network requests are made by the app after initial file load.

### 7. Verify refresh reset behavior

- Add or delete tasks.
- Refresh the page.
- Confirm the app returns to the original seeded task state.

## Expected Result

The app behaves as a fully static single-page task tracker with in-memory session state only, immediate UI updates, inline validation, and zero runtime network activity.
