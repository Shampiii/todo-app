import { Todo } from "../models/todo.model"

export const createTodoHTML = (todo) => {
    if (!todo) throw new Error('un TODO object es requerido')

    const html = `<h1>${todo.description}</h1>`

    const liElement = document.querySelector('li')
    liElement.innerHTML = html

    return
}