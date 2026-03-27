# Data Model: Task Tracker Static SPA

## Entity: Task

Represents one user-visible task item rendered in the single-page tracker.

### Fields

| Field | Type | Required | Rules |
|------|------|----------|-------|
| `id` | number | Yes | Must be a unique numeric identifier within the current in-memory session. Seeded values should be normalized so new tasks can use `max(id) + 1`. |
| `title` | string | Yes | Must be non-empty after trimming leading and trailing whitespace. Displayed as plain text in the task list. |
| `completed` | boolean | Yes | `true` when the task is complete; `false` when the task is still incomplete. |

### Validation Rules

- `id` must be unique across all active tasks in memory.
- `title` cannot be empty or whitespace-only.
- `completed` must always be a boolean value.

### State Transitions

- `Seeded` → `Incomplete`: seeded task with `completed: false`.
- `Seeded` → `Complete`: seeded task with `completed: true`.
- `Incomplete` ↔ `Complete`: toggled via checkbox interaction.
- `Incomplete` or `Complete` → `Deleted`: removed from the in-memory task list.
- `New` → `Incomplete`: created by a valid add-task submission.

## Supporting Runtime Structure: AppState

Represents the full in-memory state required to render and update the page.

### Fields

| Field | Type | Required | Rules |
|------|------|----------|-------|
| `tasks` | `Task[]` | Yes | Ordered list used to render the task items shown on the page. |
| `nextId` | number | Yes | Monotonic counter used to assign the next numeric task ID. |
| `validationMessage` | string | No | Inline feedback shown when task submission fails validation. Empty or absent when there is no validation error. |

### Derived Values

| Derived Value | Source | Purpose |
|--------------|--------|---------|
| `remainingCount` | `tasks.filter(task => !task.completed).length` | Drives the live counter of incomplete tasks. |
| `hasTasks` | `tasks.length > 0` | Determines whether the empty state or task list should be shown. |

## Relationships

- `AppState.tasks` contains zero or more `Task` entities.
- `remainingCount` is derived from `Task.completed` values and is not stored independently.

## Initialization Rules

- The app starts from static JavaScript seed data.
- If seed data is missing or invalid, initialization falls back to an empty task array.
- Duplicate seeded IDs must be normalized before interaction logic depends on them.
- Refreshing the page resets `AppState` to the original seed data.
