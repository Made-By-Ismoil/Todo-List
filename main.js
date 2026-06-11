let fullday = document.getElementById("full-day");
let hourT = document.getElementById("hour");
let minuteT = document.getElementById("minute");
let secondT = document.getElementById("second");
let form = document.getElementById("form-create");
let input = document.getElementById("input-create");
let errorT = document.getElementById("message-create");
let list = document.getElementById("list-group-todo");
let todos = JSON.parse(localStorage.getItem("user")) || [];
setInterval(ShowTodos, 1000);
function ShowTodos() {
  const months = [
    "Yanvar",
    "Fevral",
    "Mart",
    "Aprel",
    "May",
    "Iyun",
    "Iyul",
    "Avgust",
    "Sentabr",
    "Oktabr",
    "Noyabr",
    "Dekabr",
  ];
  const now = new Date();
  const hour = now.getHours().toString().padStart(2, "0");
  const minute = now.getMinutes().toString().padStart(2, "0");
  const second = now.getSeconds().toString().padStart(2, "0");
  const month = now.getMonth();
  const day = now.getDate().toString().padStart(2, "0");
  const year = now.getFullYear().toString().padStart(2, "0");
  fullday.textContent = `${months[month]} ${day} ${year}`;
  hourT.textContent = `${hour}`;
  minuteT.textContent = `${minute}`;
  secondT.textContent = `${second}`;
  list.innerHTML = "";
  todos.forEach((element, index) => {
    list.innerHTML += `
    <li ondblclick='completedTodos(${index})' class="list-group-item d-flex justify-content-between ${element.completed === true ? "completed" : ""}">
${index + 1}) ${element.text}
    <div class="todos-icons">
        <span class="me-2"></span>
        <i 
           class="fa-solid fa-pen-to-square ms-2"
           style="color: rgb(255, 212, 59)"></i>
        <i onclick="deleteTodo(${index})"
           class="fa-solid fa-trash ms-2"
           style="color: rgb(255, 59, 59)"></i>
    </div>
</li>
`;
  });
}
function error(where, messege) {
  document.querySelector(`${where}`).textContent = messege;
  setInterval(() => {
    document.querySelector(`${where}`).textContent = ``;
  }, 2000);
}
function todosF() {
  localStorage.setItem("user", JSON.stringify(todos));
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let Ivalue = input.value.trim();
  form.reset();
  if (Ivalue.length) {
    todos.push({ text: Ivalue, time: `06/06/2026`, completed: false });
    todosF();
    ShowTodos();
  } else {
    error(`message-create`, `*Iltimos, moydoni to'ldiring!`);
  }
});
function completedTodos(index) {
  todos = todos.map((item, id) => {
    if (index === id) {
      return { ...item, completed: item.completed === true ? false : true };
    } else {
      return { ...item };
    }
  });
}
function deleteTodo(index) {
  todos = todos.filter((element, i) => i !== index);
  todosF();
  ShowTodos();
}