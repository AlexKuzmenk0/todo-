"use strick";

import {saveTodoIntoLocalStorage, getTodoIntoLocalStorage, getDateRepresentation} from "./utils.js";

const addTodoInput = document.querySelector("[data-add-todo-input]");
const addTodoBtn = document.querySelector("[data-add-todo-btn]");
const todoContainer = document.querySelector("[data-todo-container]");
const todoTemplate = document.querySelector("[data-todo-template]");
const searchTodoInput = document.querySelector("[data-search-todo-input]");

let todoList = getTodoIntoLocalStorage(); // массив в который будем складывать todo а потом получать с него инф.
let filteredTodoList = [];

addTodoBtn.addEventListener("click", () => {
	if (addTodoInput.value.trim()) {
		const newTodo = {
			id: Date.now(), // получаем id
			text: addTodoInput.value.trim(), // получаем введеные данные
			completed: false, // если галочка задтверждения
			createdAt: getDateRepresentation(new Date()), // дата создания 
		};
		todoList.push(newTodo);
		addTodoInput.value = "";

		saveTodoIntoLocalStorage(todoList);
		renderTodo(); 
	};
});

addTodoInput.addEventListener("input", () => {
	if (searchTodoInput.value.trim()) {
		searchTodoInput.value = "";
		renderTodo();
	};
});

searchTodoInput.addEventListener("input", (e) => {
	const searchValue = e.target.value.trim();

	filterAndRenderFilterTodo(searchValue);
});

const filterAndRenderFilterTodo = (searchValue) => {
	filteredTodoList = todoList.filter((t) => t.text.includes(searchValue));

	renderFilterTodo();
};

const creatTodoLayout = (todo) => {
	const todoElem = document.importNode(todoTemplate.content, true);

	const checkbox = todoElem.querySelector('[data-todo-checkbox]');
	checkbox.checked = todo.completed;

	const todoText = todoElem.querySelector("[data-todo-text]");
	todoText.textContent = todo.text;

	const todoCreatedDate = todoElem.querySelector("[data-todo-date]");
	todoCreatedDate.textContent = todo.createdAt;

	const removeTodoBtn = todoElem.querySelector("[data-remove-todo-btn]");
	removeTodoBtn.disabled = !todo.completed;

	checkbox.addEventListener("change", (e) => {
		todoList = todoList.map((t) => {
			if (t.id === todo.id) {
				t.completed = e.target.checked;
			};
			return t;
		});

		saveTodoIntoLocalStorage(todoList);

		if (searchTodoInput.value.trim()) {
			filterAndRenderFilterTodo(searchTodoInput.value.trim());
		} else {
			renderTodo();
		};
	});

	// removeTodoBtn.addEventListener("click", () => {
	// 	todoList = todoList.filter((t) => {
	// 		if (t.id !== todo.id) {
	// 			return t;
	// 		};
	// 	});
	// 	saveTodoIntoLocalStorage(todoList);

	// 	if (searchTodoInput.value.trim()) {
	// 		filterAndRenderFilterTodo(searchTodoInput.value.trim());
	// 	} else {
	// 		renderTodo();
	// 	};
	// });
	removeTodoBtn.addEventListener("click", () => {
	const todoElement = removeTodoBtn.closest('.todo');
	todoElement.classList.add('removing');
	todoElement.addEventListener('animationend', () => {
		todoList = todoList.filter((t) => t.id !== todo.id);
		saveTodoIntoLocalStorage(todoList);

		if (searchTodoInput.value.trim()) {
			filterAndRenderFilterTodo(searchTodoInput.value.trim());
		} else {
			renderTodo();
		}
	}, { once: true });
});
	return todoElem;
};

const renderTodo = () => {
	todoContainer.innerHTML = "";
	
	if (todoList.length === 0) {
		todoContainer.innerHTML = "<h3>No todo..</h3>";
		return;
	}

	todoList.forEach((todo) => {
		const todoElem = creatTodoLayout(todo);
		todoContainer.append(todoElem);

	});
};

const renderFilterTodo = () => {
	todoContainer.innerHTML = "";
	
	if (filteredTodoList.length === 0) {
		todoContainer.innerHTML = "<h3>No todo found..</h3>";
	}

	filteredTodoList.forEach((todo) => {
		const todoElem = creatTodoLayout(todo);
		todoContainer.append(todoElem);

		return;
	});
};

renderTodo();