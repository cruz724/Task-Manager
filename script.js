const form = document.querySelector("#taskForm");
const taskTitle = document.querySelector("#taskTitle");
const category = document.querySelector("#category");
const taskContainer = document.querySelector("#taskContainer");
const submitBtn = document.querySelector("#submitBtn");

const totalCount = document.querySelector("#totalCount");
const completedCount = document.querySelector("#completedCount");
const pendingCount = document.querySelector("#pendingCount");

const searchInput = document.querySelector("#searchInput");
const filterCategory = document.querySelector("#filterCategory");
const clearAll = document.querySelector("#clearAll");

const themeBtn = document.querySelector("#themeBtn");

let editId = null;
let taskId = Date.now();


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks(taskList = tasks) {
  taskContainer.innerHTML = "";

  const fragment = document.createDocumentFragment();

  taskList.forEach((task) => {
    const card = document.createElement("div");

    card.classList.add("task");

    if (task.status === "completed") {
      card.classList.add("done");
    }

    card.setAttribute("data-id", task.id);
    card.setAttribute("data-status", task.status);
    card.setAttribute("data-category", task.category);

    card.innerHTML = `
      <div class="task-info">
        <h3>${task.title}</h3>
        <p>Category: ${task.category}</p>
        <p>Status: ${task.status}</p>
      </div>

      <div class="task-buttons">
        <button class="edit">Edit</button>
        <button class="complete">Complete</button>
        <button class="delete">Delete</button>
      </div>
    `;

    fragment.append(card); 
  });

  taskContainer.append(fragment);

  updateStats();
}

renderTasks();

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = taskTitle.value.trim();

  if (!title) return;

  if (editId !== null) {
    tasks = tasks.map((task) =>
      task.id == editId
        ? {
            ...task,
            title,
            category: category.value,
          }
        : task
    );

    editId = null;
    submitBtn.textContent = "Add Task";
  } else {
    const newTask = {
      id: taskId++,
      title,
      category: category.value,
      status: "pending",
    };

    tasks.unshift(newTask); 
  }

  saveTasks();
  renderTasks();

  form.reset();
});

taskContainer.addEventListener("click", (e) => {
  const card = e.target.closest(".task");

  if (!card) return;

  const id = Number(card.dataset.id);

  if (e.target.classList.contains("delete")) {
    card.remove(); 

    tasks = tasks.filter((task) => task.id !== id);

    saveTasks();
    updateStats();
  }

  if (e.target.classList.contains("complete")) {
    tasks = tasks.map((task) =>
      task.id === id
        ? {
            ...task,
            status:
              task.status === "completed"
                ? "pending"
                : "completed",
          }
        : task
    );

    saveTasks();
    renderTasks();
  }

  // Edit
  if (e.target.classList.contains("edit")) {
    const task = tasks.find((t) => t.id === id);

    taskTitle.value = task.title;
    category.value = task.category;

    editId = id;

    submitBtn.textContent = "Update Task";
  }
});


function updateStats() {
  totalCount.textContent = tasks.length;

  const completed = tasks.filter(
    (task) => task.status === "completed"
  ).length;

  completedCount.textContent = completed;

  pendingCount.textContent =
    tasks.length - completed;
}


searchInput.addEventListener("input", () => {
  filterTasks();
});


filterCategory.addEventListener("change", () => {
  filterTasks();
});

function filterTasks() {
  let filtered = [...tasks];

  const search = searchInput.value.toLowerCase();

  const selectedCategory =
    filterCategory.value;

  if (search) {
    filtered = filtered.filter((task) =>
      task.title.toLowerCase().includes(search)
    );
  }

  if (selectedCategory !== "All") {
    filtered = filtered.filter(
      (task) =>
        task.category === selectedCategory
    );
  }

  renderTasks(filtered);
}


clearAll.addEventListener("click", () => {
  tasks = [];

  saveTasks();

  renderTasks();
});


themeBtn.addEventListener("click", () => {
  const body = document.body;

  if (body.dataset.theme === "light") {
    body.dataset.theme = "dark";

    body.setAttribute(
      "data-theme",
      "dark"
    );

    body.classList.add("dark");
  } else {
    body.dataset.theme = "light";

    body.setAttribute(
      "data-theme",
      "light"
    );

    body.classList.remove("dark");
  }
});


const demoInput =
  document.querySelector("#demoInput");

const checkBtn =
  document.querySelector("#checkBtn");

checkBtn.addEventListener("click", () => {
  console.clear();

  console.log(
    "Property (Current Value):",
    demoInput.value
  );

  console.log(
    "Attribute (Original HTML Value):",
    demoInput.getAttribute("value")
  );

 
});


setTimeout(() => {
  const firstTask =
    document.querySelector(".task");

  if (!firstTask) return;

  console.log(
    firstTask.hasAttribute("data-id")
  );

  console.log(
    firstTask.getAttribute("data-id")
  );

  firstTask.setAttribute(
    "data-demo",
    "hello"
  );

  console.log(firstTask.dataset.demo);

  firstTask.removeAttribute("data-demo");
}, 2000);


const grandparent =
  document.querySelector(".grandparent");

const parent =
  document.querySelector(".parent");

const child =
  document.querySelector(".childBtn");


grandparent.addEventListener(
  "click",
  () => console.log("Capturing Grandparent"),
  true
);

parent.addEventListener(
  "click",
  () => console.log("Capturing Parent"),
  true
);

child.addEventListener(
  "click",
  () => console.log("Capturing Child"),
  true
);



child.addEventListener("click", () => {
  console.log("Bubbling Child");
});

parent.addEventListener("click", () => {
  console.log("Bubbling Parent");
});

grandparent.addEventListener("click", () => {
  console.log("Bubbling Grandparent");
});


const appendDemo = document.createElement("div");
appendDemo.textContent = "";
document.body.append(appendDemo);

const prependDemo = document.createElement("div");
prependDemo.textContent = "";
document.body.prepend(prependDemo);


const box1 = document.createElement("div");
const box2 = document.createElement("div");

box1.textContent = "";
box2.textContent = "";

box1.before?.();
box1.after?.();

const replacement =
  document.createElement("div");

replacement.textContent = "";

box1.replaceWith?.(replacement);