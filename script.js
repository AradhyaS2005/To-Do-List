document.addEventListener("DOMContentLoaded", () => {
  let toDoInput = document.getElementById("todo-input");
  let addTaskButton = document.getElementById("add-task-btn");
  let toDoList = document.getElementById("todo-list");

  let tasks = JSON.parse(localStorage.getItem("tasks")) || []; // array will contain values previously added or new in the array
  tasks.forEach((task) => {
    renderTasks(task);
  })
  addTaskButton.addEventListener("click", () => {
    let taskText = toDoInput.value.trim();
    if (taskText === "") return;

    let newTask = {
      // new object
      id: Date.now(),
      task: taskText,
      completed: false,
    }
    tasks.push(newTask);
    saveTasks();
    renderTasks(newTask); 
    toDoInput.value = ""; // clear the input
  })
  function saveTasks() {
    // function to store the data in local storage api
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }

  function renderTasks(task) 
  {
  let listItem = document.createElement("li");
  listItem.setAttribute("data-id", task.id);
  listItem.innerHTML = `<span>${task.task}</span> <button class="delete-btn">Delete</button>`;

  // Toggle completed
  listItem.querySelector("span").addEventListener("click", () => {
    task.completed = !task.completed;
    listItem.classList.toggle("completed");
    saveTasks();
  })

  // Delete task
  listItem.querySelector(".delete-btn").addEventListener("click", () => {
    tasks = tasks.filter(t => t.id !== task.id);
    saveTasks();
    listItem.remove();
  })

  toDoList.appendChild(listItem)
}
})