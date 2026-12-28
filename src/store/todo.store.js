// Un store (almacén) es un solo lugar donde guardas los datos de tu app y las funciones para consultarlos o cambiarlos
import { Todo } from '../todos/models/todo.model'

const Filters = {
    All: 'all',
    Completed: 'Completed',
    Pending: 'Pending'
}

const state = {
    todos: [
        new Todo('piedras'),
        new Todo('piedras2'),
        new Todo('piedras3')
    ],
    filter: Filters.All
}

const initStore = () => {
    console.log(state)
    console.log('Initstore 🌸')
}

const loadStore = () => {
    throw new Error('no implementado...')
}

/**
 * 
 * @param {String} description 
 * @param {String} todoId 
 * 
 */

const addTodo = (description) => {

    throw new Error('no implementado...')

}

const toggleTodo = (todoId) => {

    throw new Error('no implementado...')


}

const deleteTodo = (todoId) => {

    throw new Error('no implementado...')


}

const deleteCompleted = () => {

    throw new Error('no implementado...')


}

const setFilter = (newFilter = Filters.All) => {

    throw new Error('no implementado...')


}

const getCurrentFilter = () => {

    throw new Error('no implementado...')


}


export default {
    addTodo,
    deleteCompleted,
    deleteTodo,
    getCurrentFilter,
    initStore,
    setFilter,
    toggleTodo,
}
