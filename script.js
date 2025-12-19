// ===== Goal Tracker =====
let goals = JSON.parse(localStorage.getItem("goals")) || [];

const goalForm = document.getElementById("goalForm");
const goalTitle = document.getElementById("goalTitle");
const goalCategory = document.getElementById("goalCategory");
const goalsList = document.getElementById("goalsList");

function renderGoals() {
  goalsList.innerHTML = "";
  goals.forEach((goal, index) => {
    const div = document.createElement("div");
    div.classList.add("goalItem", "mb-1", "p-2", "border");
    div.innerHTML = `
      <span>
        <input type="checkbox" ${
          goal.completed ? "checked" : ""
        } data-index="${index}">
        ${goal.title} (${goal.category})
      </span>
      <span>
        <button data-edit="${index}" class="btn btn-sm btn-warning">Edit</button>
        <button data-delete="${index}" class="btn btn-sm btn-danger">Delete</button>
      </span>
    `;
    goalsList.appendChild(div);
  });
  updateProgress();
}

goalForm.addEventListener("submit", (e) => {
  e.preventDefault();
  goals.push({
    title: goalTitle.value,
    category: goalCategory.value,
    completed: false,
  });
  localStorage.setItem("goals", JSON.stringify(goals));
  goalTitle.value = "";
  renderGoals();
});

goalsList.addEventListener("click", (e) => {
  const index = e.target.dataset.index;
  if (e.target.tagName === "INPUT") {
    goals[index].completed = e.target.checked;
    localStorage.setItem("goals", JSON.stringify(goals));
    renderGoals();
  } else if (e.target.dataset.edit !== undefined) {
    const newTitle = prompt("Edit goal title", goals[index].title);
    if (newTitle) {
      goals[index].title = newTitle;
      localStorage.setItem("goals", JSON.stringify(goals));
      renderGoals();
    }
  } else if (e.target.dataset.delete !== undefined) {
    goals.splice(index, 1);
    localStorage.setItem("goals", JSON.stringify(goals));
    renderGoals();
  }
});

function updateProgress() {
  const total = goals.length;
  const completed = goals.filter((g) => g.completed).length;
  document.getElementById("goalProgress").value =
    total === 0 ? 0 : (completed / total) * 100;
}

renderGoals();

// ===== To-Do List =====
let todos = JSON.parse(localStorage.getItem("todos")) || [];

const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

function renderTodos() {
  todoList.innerHTML = "";
  todos.forEach((task, index) => {
    const li = document.createElement("li");
    li.className =
      "list-group-item d-flex justify-content-between align-items-center";
    li.innerHTML = `
      <span>
        <input type="checkbox" ${
          task.completed ? "checked" : ""
        } data-index="${index}"> ${task.title}
      </span>
      <button data-delete="${index}" class="btn btn-sm btn-danger">Delete</button>
    `;
    todoList.appendChild(li);
  });
}

todoForm.addEventListener("submit", (e) => {
  e.preventDefault();
  todos.push({ title: todoInput.value, completed: false });
  localStorage.setItem("todos", JSON.stringify(todos));
  todoInput.value = "";
  renderTodos();
});

todoList.addEventListener("click", (e) => {
  const index = e.target.dataset.index;
  if (e.target.tagName === "INPUT") {
    todos[index].completed = e.target.checked;
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
  } else if (e.target.dataset.delete !== undefined) {
    todos.splice(index, 1);
    localStorage.setItem("todos", JSON.stringify(todos));
    renderTodos();
  }
});
renderTodos();
