const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const itemsLeft = document.getElementById("items-left");
const clearCompleted = document.getElementById("clear-completed");
const filterBtns = document.querySelectorAll(".filter");

let todos = [];

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light-theme");
  const isLight = document.body.classList.contains("light-theme");
  themeIcon.src = isLight ? "./images/icon-moon.svg" : "./images/icon-sun.svg";
});

todoInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter" && todoInput.value.trim() !== "") {
    const newTodo = {
      id: Date.now(),
      text: todoInput.value,
      completed: false,
    };
    todos.push(newTodo);
    todoInput.value = "";
    renderTodos();
  }
});

function renderTodos(filter = "all") {
  todoList.innerHTML = "";
  let filtered = todos;

  if (filter === "active") filtered = todos.filter((t) => !t.completed);
  if (filter === "completed") filtered = todos.filter((t) => t.completed);

  filtered.forEach((todo) => {
    const li = document.createElement("li");
    li.className = todo.completed ? "completed" : "";
    li.innerHTML = `
            <div class="check-btn" onclick="toggleTodo(${todo.id})">
                ${todo.completed ? '<img src="./images/icon-check.svg">' : ""}
            </div>
            <span>${todo.text}</span>
            <img src="./images/icon-cross.svg" class="delete-icon" onclick="deleteTodo(${todo.id})">
        `;
    todoList.appendChild(li);
  });

  const active = todos.filter((t) => !t.completed).length;
  itemsLeft.innerText = `${active} items left`;
}

window.toggleTodo = (id) => {
  todos = todos.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t,
  );
  renderTodos();
};

window.deleteTodo = (id) => {
  todos = todos.filter((t) => t.id !== id);
  renderTodos();
};

clearCompleted.addEventListener("click", () => {
  todos = todos.filter((t) => !t.completed);
  renderTodos();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderTodos(btn.dataset.filter);
  });
});
