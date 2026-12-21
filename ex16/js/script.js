(() => {
  const INITIAL_TASKS = [
    { text: "Đọc chương HTML5 cơ bản", done: true },
    { text: "Làm bài tập CSS Grid", done: false },
    { text: "Quay video OBS nộp bài", done: false }
  ];

  const form = document.getElementById("todo-form");
  const taskInput = document.getElementById("task-input");
  const formError = document.getElementById("form-error");
  const todoList = document.getElementById("todo-list");
  const remainingText = document.getElementById("remaining-text");

  function updateRemaining() {
    const total = todoList.querySelectorAll(".todo-item").length;
    const remaining = todoList.querySelectorAll(".todo-item:not(.done)").length;

    if (total === 0) {
      remainingText.textContent = "Chưa có công việc nào trong danh sách.";
    } else if (remaining === 0) {
      remainingText.textContent = "Đã hoàn thành tất cả công việc!";
    } else {
      remainingText.textContent = `Còn ${remaining} việc chưa hoàn thành`;
    }
  }

  function createTaskItem(text, isDone = false) {
    const item = document.createElement("li");
    item.className = "todo-item";
    if (isDone) {
      item.classList.add("done");
    }

    const label = document.createElement("label");
    label.className = "todo-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.checked = isDone;

    const span = document.createElement("span");
    span.className = "todo-text";
    span.textContent = text;

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Xoá";
    deleteBtn.setAttribute("aria-label", `Xoá công việc: ${text}`);

    checkbox.addEventListener("change", () => {
      item.classList.toggle("done", checkbox.checked);
      updateRemaining();
    });

    deleteBtn.addEventListener("click", () => {
      item.remove();
      updateRemaining();
    });

    label.append(checkbox, span);
    item.append(label, deleteBtn);
    return item;
  }

  function showError(message) {
    formError.textContent = message;
    formError.hidden = false;
  }

  function clearError() {
    formError.textContent = "";
    formError.hidden = true;
  }

  taskInput.addEventListener("input", () => {
    if (!formError.hidden && taskInput.value.trim()) {
      clearError();
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const text = taskInput.value.trim();

    if (!text) {
      showError("Vui lòng nhập nội dung công việc trước khi thêm.");
      taskInput.focus();
      return;
    }

    clearError();
    todoList.append(createTaskItem(text, false));
    taskInput.value = "";
    taskInput.focus();
    updateRemaining();
  });

  INITIAL_TASKS.forEach((task) => {
    todoList.append(createTaskItem(task.text, task.done));
  });

  updateRemaining();
})();
