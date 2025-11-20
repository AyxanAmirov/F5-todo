let addForm = document.getElementById("add");
let addInput = document.getElementById("addInput");
let todos = document.getElementById("todos");
let allTodos = [];
let removeAll = document.getElementById("removeAll");
let search = document.querySelector("#search");
let not = document.getElementById("not");

window.addEventListener("DOMContentLoaded", () => {
  let savedTodo = JSON.parse(localStorage.getItem("todo"));
  if (savedTodo !== null) {
    allTodos = savedTodo;
    allTodos.forEach((e) => {
      addUi(e);
    });
    removeAll.classList.remove("hidden");
    not.classList.add("hidden");
  }

  if (allTodos.length == 0) {
    not.classList.remove("hidden");
  }
});
addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  let val = addInput.value;
  if (val && val.trim() !== "") {
    allTodos.push(val);
    localStorage.setItem("todo", JSON.stringify(allTodos));
    addUi(val);
    addInput.value = "";
    removeAll.classList.add("block");
         not.classList.add("hidden")

  }
});

function addUi(val) {
  todos.innerHTML += `
  <div class="flex gap-[10px] items-center">
            <li class=" py-[10px] rounded-[5px] px-[10px] bg-[whitesmoke] border-[1px] border-solid border-[midnightblue] text-[midnightblue] w-full" type="disc" style="list-style-position: inside;">${val}</li><i class="fa-solid fa-x text-[midnightblue] cursor-pointer" onclick="removeTodo('${val}')"></i>
        </div>
  `;
}

removeAll.addEventListener("click", () => {
  todos.innerHTML = "";
  allTodos = [];
  localStorage.removeItem("todo");
  removeAll.classList.remove("block");
  removeAll.classList.add("hidden");
  not.classList.remove("hidden");
});

function removeTodo(v) {
  console.log(v);
  allTodos = allTodos.filter((e) => e !== v);
  localStorage.setItem("todo", JSON.stringify(allTodos));
  todos.innerHTML = "";

  allTodos.forEach((e) => {
    addUi(e);
  });
  if (allTodos.length == 0) {
    removeAll.classList.remove("block");
    removeAll.classList.add("hidden");
     not.classList.remove("hidden");
  }
}

search.addEventListener("keyup", (e) => {
  let val = e.target.value.toUpperCase().trim();
  let filtiredTodo = allTodos.filter((t) => t.toUpperCase().includes(val));
  todos.innerHTML = "";
  filtiredTodo.forEach((t) => {
    addUi(t);
  });
  if (filtiredTodo.length == 0) {
    not.classList.remove("hidden");
    removeAll.classList.add("hidden");
  } else {
    not.classList.add("hidden");
    removeAll.classList.remove("hidden");
  }
});
