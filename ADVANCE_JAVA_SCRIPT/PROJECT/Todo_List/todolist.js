let addTodoBtn = document.getElementById("addTodoBtn");
let todoInput = document.getElementById("todoInput");
let todoList = document.getElementById("todoList");
let clearCompletedBtn = document.getElementById("clearCompletedBtn");

// console.log(todoList);

// console.log(addTodoBtn);

addTodoBtn.addEventListener("click", (e) => {
  e.preventDefault();
  todoInput.focus();
  if (todoInput.value.length>= 1) {
    alert("Task Added Succsesfully");
    // todoList.style.display = "none";
  }
  // else if (todoInput.value.match(" ")) {
  //   alert("Do Not Add White Space !!!..");
  //   todoInput.focus();
  //   todoList.style.display = "none";
  // } 
  else if (todoInput.value.length <= 0) {
    alert("Do Not Enter Empty Task !...");
    todoInput.focus();
    todoList.style.display = "none";
  }

  let li = document.createElement("li");
  li.innerHTML = todoInput.value + `<button id="delate" >Delate</button>`;
  // console.log(li);

  todoList.appendChild(li);
  todoInput.value = "";

  let btn = document.querySelector("#delate");
  // console.log(btn);
  btn.addEventListener("click", () => {
    btn.parentElement.remove();
  });

  clearCompletedBtn.addEventListener("click", () => {
    // li.remove();  /  or using loop btn mai id put and use for each loop
    // todoList.style.display = "none";
    todoList.innerHTML = "";
  });
});

// clearCompletedBtn.addEventListener("click", () => {
// console.log(clearCompletedBtn);
// todoList.style.display = "none";});
