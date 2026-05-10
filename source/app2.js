const modal = document.querySelector(".modal-screen");
const openModalBtn = document.querySelector(".open-modal-button");
const cancelTodoBtn = document.querySelector(".cancel");
const createTodoBtn = document.querySelector(".create");
const todoInput = document.querySelector(".input");
const todosContainer = document.querySelector(".todos-container");
const isCompleteCheckbox = document.querySelector(".checkbox");

let todos = [];

const showModal = () => {
  modal.classList.remove("hidden");
}

const hideModal = () => {
  modal.classList.add("hidden");
}

const addTodo = () => {
  const userInput = todoInput.value;
  if (!userInput) {
    alert("مقداری وارد کنید");
  }

  else {
    const newTodo = {
      id: Math.floor(Math.random() * 9999),
      title: userInput,
      isComplete: false,
    }
    todos.push(newTodo);
    todoInput.value = "";
    showTodos(todos);
    hideModal();
    saveInToLocalStorage(todos);

  }

}


const showTodos = (todoList) => {
  if (todoList.length) {
    todosContainer.innerHTML = "";
    todoList.forEach((todo) => {
      todosContainer.insertAdjacentHTML("beforeend",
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
            
            <button class="complete" onclick="setComplete(${todo.id})">تکمیل</button>
          </div>
        </article>
        `
      )
    })
  }
}

const removeTodo = (todoId) => {
  const mainTodo = todos.findIndex((todo) => {
    return todo.id === todoId;
  })
  todos.splice(mainTodo, 1);
  showTodos(todos);
  saveInToLocalStorage();

}

const setComplete = (todoId) => {
  todos.some((todo) => {
    if (todo.id === todoId) {
      todo.isComplete = true;
      console.log(todo);
    }
  })
  saveInToLocalStorage(todos);
  showTodos(todos);
}

function saveInToLocalStorage(todosArray) {
  localStorage.setItem("todos", JSON.stringify(todosArray));
}

const loadFromLocalStorage = () => {
  const localLoaded = JSON.parse(localStorage.getItem("todos"));
  if (localLoaded) {
    todos = localLoaded;
  }
  showTodos(todos);

}

openModalBtn.addEventListener("click", showModal);
cancelTodoBtn.addEventListener("click", hideModal);
createTodoBtn.addEventListener("click", addTodo);