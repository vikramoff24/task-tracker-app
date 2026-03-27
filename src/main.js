/**
 * Task Tracker Static SPA
 * Core state management, mutation functions, and rendering pipeline
 */

// ============================================================================
// Seed Data (T002)
// ============================================================================

const seedTasks = [
  { id: 1, title: "Review project roadmap", completed: false },
  { id: 2, title: "Update team documentation", completed: true },
  { id: 3, title: "Fix critical bug in main branch", completed: false },
];

// ============================================================================
// Application State (T004, T005)
// ============================================================================

/** @type {{ tasks: Array<{id: number, title: string, completed: boolean}>, nextId: number, validationMessage: string }} */
let state = {};

/**
 * Initialize application state from seed data
 * @param {Array<{id: number, title: string, completed: boolean}>} seedData - Seed tasks to copy
 * @returns {void}
 */
function initializeState(seedData) {
  // Deep copy seed data to prevent mutations of seed constant
  const tasksCopy = seedData.map((task) => ({ ...task }));

  // Compute nextId as max existing id + 1
  const maxId =
    tasksCopy.length > 0 ? Math.max(...tasksCopy.map((t) => t.id)) : 0;

  state = {
    tasks: tasksCopy,
    nextId: maxId + 1,
    validationMessage: "",
  };
}

// ============================================================================
// Validation Helpers (T004, T018)
// ============================================================================

/**
 * Validate if a string is a valid task title
 * @param {string} title - Title to validate
 * @returns {boolean} True if title is non-empty after trimming
 */
function isValidTaskTitle(title) {
  return typeof title === "string" && title.trim().length > 0;
}

// ============================================================================
// Mutation Functions (T023, T017, T027)
// ============================================================================

/**
 * Add a new task to state
 * @param {string} title - Task title to add
 * @returns {void}
 */
function addTask(title) {
  if (!isValidTaskTitle(title)) {
    state.validationMessage = "Task title cannot be empty";
    return;
  }

  const trimmedTitle = title.trim();

  // Create new task
  const newTask = {
    id: state.nextId,
    title: trimmedTitle,
    completed: false,
  };

  // Add to state and increment nextId
  state.tasks.push(newTask);
  state.nextId += 1;
  state.validationMessage = "";
}

/**
 * Toggle the completion state of a task
 * @param {number} taskId - ID of task to toggle
 * @returns {void}
 */
function toggleTaskComplete(taskId) {
  const task = state.tasks.find((t) => t.id === taskId);
  if (task) {
    task.completed = !task.completed;
  }
  state.validationMessage = "";
}

/**
 * Delete a task from state
 * @param {number} taskId - ID of task to delete
 * @returns {void}
 */
function deleteTask(taskId) {
  state.tasks = state.tasks.filter((t) => t.id !== taskId);
  state.validationMessage = "";
}

// ============================================================================
// Computed Values (T012)
// ============================================================================

/**
 * Compute the count of remaining (incomplete) tasks
 * @returns {number} Count of tasks with completed: false
 */
function computeRemainingCount() {
  return state.tasks.filter((t) => !t.completed).length;
}

// ============================================================================
// DOM Query Helpers (T007)
// ============================================================================

/**
 * Get the task list container element
 * @returns {HTMLUListElement|null}
 */
function getTaskListElement() {
  return document.getElementById("task-list");
}

/**
 * Get the add task input element
 * @returns {HTMLInputElement|null}
 */
function getAddInput() {
  return document.getElementById("add-input");
}

/**
 * Get the add task form element
 * @returns {HTMLFormElement|null}
 */
function getAddForm() {
  return document.getElementById("add-form");
}

/**
 * Get the counter display element
 * @returns {HTMLElement|null}
 */
function getCounterElement() {
  return document.getElementById("counter");
}

/**
 * Get the validation message element
 * @returns {HTMLElement|null}
 */
function getValidationMessageElement() {
  return document.getElementById("validation-message");
}

/**
 * Get the empty state element
 * @returns {HTMLElement|null}
 */
function getEmptyStateElement() {
  return document.getElementById("empty-state");
}

// ============================================================================
// Rendering Helpers (T006, T011, T013, T022)
// ============================================================================

/**
 * Render the task list HTML with task items, checkboxes, and delete buttons
 * @returns {string} HTML string of task list items
 */
function renderTaskList() {
  return state.tasks
    .map(
      (task) => `
      <li class="task-item ${task.completed ? "completed" : ""}">
        <input 
          type="checkbox" 
          class="task-checkbox" 
          ${task.completed ? "checked" : ""} 
          data-id="${task.id}"
          aria-label="Mark '${task.title}' as ${task.completed ? "incomplete" : "complete"}"
        />
        <span class="task-title">${escapeHtml(task.title)}</span>
        <button 
          class="task-delete" 
          data-id="${task.id}"
          aria-label="Delete '${task.title}'"
        >
          Delete
        </button>
      </li>
    `,
    )
    .join("");
}

/**
 * Render the counter display text
 * @returns {string} Text showing remaining task count
 */
function renderCounterText() {
  const remaining = computeRemainingCount();
  return remaining === 1 ? "1 task left" : `${remaining} tasks left`;
}

/**
 * Render validation message HTML (or empty string if no message)
 * @returns {string} HTML of validation message or empty
 */
function renderValidationMessage() {
  if (!state.validationMessage) {
    return "";
  }
  return `<p class="validation-message" role="alert">${escapeHtml(state.validationMessage)}</p>`;
}

/**
 * Escape HTML special characters to prevent injection
 * @param {string} text - Text to escape
 * @returns {string} Escaped text safe for HTML insertion
 */
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

// ============================================================================
// Full Render Pipeline (T006)
// ============================================================================

/**
 * Re-render entire application UI from current state
 * @returns {void}
 */
function render() {
  const taskListElement = getTaskListElement();
  const counterElement = getCounterElement();
  const validationElement = getValidationMessageElement();
  const emptyStateElement = getEmptyStateElement();

  // Update task list
  if (taskListElement) {
    if (state.tasks.length === 0) {
      taskListElement.innerHTML = "";
    } else {
      taskListElement.innerHTML = renderTaskList();
    }
  }

  // Update counter
  if (counterElement) {
    counterElement.textContent = renderCounterText();
  }

  // Update validation message
  if (validationElement) {
    validationElement.innerHTML = renderValidationMessage();
  }

  // Update empty state visibility
  if (emptyStateElement) {
    emptyStateElement.style.display =
      state.tasks.length === 0 ? "block" : "none";
  }
}

// ============================================================================
// Event Handlers (T008, T020, T024, T028)
// ============================================================================

/**
 * Handle form submission for adding a task
 * @param {Event} event - Form submit event
 * @returns {void}
 */
function handleAddFormSubmit(event) {
  event.preventDefault();

  const input = getAddInput();
  if (!input) return;

  addTask(input.value);
  input.value = "";
  input.focus();
  render();
}

/**
 * Handle checkbox change for task completion toggle
 * @param {Event} event - Checkbox change event
 * @returns {void}
 */
function handleTaskCheckboxChange(event) {
  if (event.target.classList.contains("task-checkbox")) {
    const taskId = parseInt(event.target.dataset.id, 10);
    toggleTaskComplete(taskId);
    render();
  }
}

/**
 * Handle delete button click
 * @param {Event} event - Button click event
 * @returns {void}
 */
function handleDeleteButtonClick(event) {
  if (event.target.classList.contains("task-delete")) {
    const taskId = parseInt(event.target.dataset.id, 10);
    deleteTask(taskId);
    render();
  }
}

// ============================================================================
// Event Delegation Setup (T008)
// ============================================================================

/**
 * Set up delegated event listeners on stable container elements
 * @returns {void}
 */
function setupEventListeners() {
  const taskListElement = getTaskListElement();
  const addForm = getAddForm();

  // Delegated listeners for task list (checkboxes and delete buttons)
  if (taskListElement) {
    taskListElement.addEventListener("change", handleTaskCheckboxChange);
    taskListElement.addEventListener("click", handleDeleteButtonClick);
  }

  // Add form submission
  if (addForm) {
    addForm.addEventListener("submit", handleAddFormSubmit);
  }
}

// ============================================================================
// Page Initialization (T015)
// ============================================================================

/**
 * Initialize application on page load
 * @returns {void}
 */
function initializeApp() {
  // Initialize state from seed data
  initializeState(seedTasks);

  // Set up event listeners
  setupEventListeners();

  // Render initial UI
  render();
}

// Start app when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeApp);
} else {
  // DOM already loaded (e.g., script at end of body)
  initializeApp();
}
