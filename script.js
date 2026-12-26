const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const count = document.querySelector("#task-count");

let tasks = loadTasks();

function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem("task-planner")) ?? [];
  } catch {
    return [];
  }
}

function saveTasks() {
  localStorage.setItem("task-planner", JSON.stringify(tasks));
}

function updateCount() {
  const remaining = tasks.filter((task) => !task.completed).length;
  count.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} remaining`;
}

function renderTasks() {
  list.replaceChildren();

  tasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = `task-item${task.completed ? " completed" : ""}`;

    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", `Mark "${task.title}" complete`);

    const title = document.createElement("span");
    title.textContent = task.title;

    checkbox.addEventListener("change", () => {
      task.completed = checkbox.checked;
      saveTasks();
      renderTasks();
    });

    label.append(checkbox, title);

    const removeButton = document.createElement("button");
    removeButton.type = "button";
    removeButton.className = "remove-task";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove "${task.title}"`);
    removeButton.addEventListener("click", () => {
      tasks = tasks.filter((candidate) => candidate.id !== task.id);
      saveTasks();
      renderTasks();
    });

    item.append(label, removeButton);
    list.append(item);
  });

  updateCount();
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = input.value.trim();
  if (!title) {
    return;
  }

  tasks.push({
    id: crypto.randomUUID(),
    title,
    completed: false,
  });

  input.value = "";
  saveTasks();
  renderTasks();
  input.focus();
});

renderTasks();
