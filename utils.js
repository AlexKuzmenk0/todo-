"use strict";

export const saveTodoIntoLocalStorage = (todos) => {
	localStorage.setItem("todos", JSON.stringify(todos)); // отправляем в локальный сервер браузера
};

export const getTodoIntoLocalStorage = () => {
	return JSON.parse(localStorage.getItem("todos")) || []; // отправляем в локальный сервер браузера
};

export const getDateRepresentation = (todoCreatedDate) => {
	return Intl.DateTimeFormat("pl-PL", {
		day: "numeric",
		month: "numeric",
		year: "numeric"
	}).format(todoCreatedDate);
};	