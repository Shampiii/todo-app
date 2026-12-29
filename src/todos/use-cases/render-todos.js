import todoStore from "../../store/todo.store";
import { Todo } from "../models/todo.model"
import { createTodoHTML } from "./";


/**
 * 
 * @param {Todo} todo 
 */

let element;


export const renderTodos = (elementId, todos = []) => {

    if (!element)
        element = document.querySelector(elementId)

    if (!element) throw new Error(`Element ${elementId} not found`)

    element.innerHTML = '';

    // const element = document.querySelector(elementId);

    todos.forEach(todo => {
        element.append(createTodoHTML(todo))
    })

}