const modal = document.querySelector(".modal-screen");
const openModalBtn = document.querySelector(".open-modal-button");
const cancelTodoBtn = document.querySelector(".cancel");
const createTodoBtn = document.querySelector(".create");
const todoInput = document.querySelector(".input");
const todosContainer = document.querySelector(".todos-container");
const isCompleteCheckbox = document.querySelector(".checkbox");
const sortBtns = document.querySelectorAll(".sort-menu button");
const sortType = document.querySelector(".sort_type");


let todos = [];

function showModal() {
  modal.classList.remove("hidden");
}

function hideModal() {
  modal.classList.add("hidden");
}

function addTodo() {
  const todoTitle = todoInput.value;

  const newTodo = {
    id: Math.floor(Math.random() * 9999),
    title: todoTitle,
    isComplete: false,
  };

  todos.push(newTodo);
  todoInput.value = "";

  saveInToLocalStorage(todos);
  showTodos(todos);
  hideModal();
}



function showTodos(todosList) {
  todosContainer.innerHTML = "";
  if (todosList.length) {
    todosContainer.innerHTML = "";
    todosList.forEach(function (todo) {
      todosContainer.insertAdjacentHTML(
        "beforeend",
        // تویو داخلش ایز کامپلت اگر برابر با تورو باشه یه کلاس جدید به اسم کامپلیت اضافه میکنیم
        `
        <article id="todo-${todo.id}" class="todo ${todo.isComplete ? "complete" : ""}">
          <div class="todo-data">
            <div class="checkbox">
              <span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-4"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="m4.5 12.75 6 6 9-13.5"
                  />
                </svg>
              </span>
            </div>
            <div>
              <p class="todo-title">${todo.title}</p>
            </div>
          </div>

          <div class="todo-buttons">
            <button class="delete" onclick="removeTodo(${todo.id})">حذف</button>
            
            <button class="complete" onclick="completeTodo(${todo.id})">تکمیل</button>
          </div>
        </article>
      `
      );
    });
  }
  else {
    todosContainer.innerHTML = `<h1>یافت نشد</h1>`
  }
}

function removeTodo(todoId) {

  const mainTodoId = todos.findIndex((todo) => {
    return todo.id = todoId;
  })
  todos.splice(mainTodoId, 1);
  showTodos(todos);
  saveInToLocalStorage(todos);

}

function completeTodo(todoId) {
  todos.some((todo) => {
    if (todo.id === todoId) {
      todo.isComplete = true;
      return true;
      // از سام استفاده میکنیم چون تا برسه به شرط متوقف میشه
    }
  })
  saveInToLocalStorage(todos);
  showTodos(todos);
}


function saveInToLocalStorage(todosArray) {
  localStorage.setItem("todos", JSON.stringify(todosArray));
}

function loadFromLocalStorage() {
  const localLoaded = JSON.parse(localStorage.getItem("todos"));
  if (localLoaded) {
    todos = localLoaded;
  }
  showTodos(todos);

}

function todoSortHandler(event) {
  const sortType = event.target.value;
  const sortTitle = event.target.innerHTML;
  
  console.log(sortTitle);



  switch (sortType) {
    case "completed": {
      const completedTodos = todos.filter((todo) => {
        return todo.isComplete === true;
      });

      sortType.innerHTML = sortTitle;
      showTodos(completedTodos);
      break;
    }
    case "all": {
      showTodos(todos);
      break;
    }
    case "uncompleted": {
      const unCompletedTodos = todos.filter((todo) => {
        return todo.isComplete === false;
      })
      showTodos(unCompletedTodos);
      break;
    }
  }



}

sortBtns.forEach((todoBtn) => {
  todoBtn.addEventListener("click", todoSortHandler);
})





openModalBtn.addEventListener("click", showModal);
cancelTodoBtn.addEventListener("click", hideModal);
createTodoBtn.addEventListener("click", addTodo);
