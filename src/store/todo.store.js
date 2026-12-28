// Un store (almacén) es un solo lugar donde guardas los datos de tu app y las funciones para consultarlos o cambiarlos
import { Todo } from '../todos/models/todo.model'

const Filters = {
    All: 'All',
    Completed: 'Completed',
    Pending: 'Pending'
}

const state = {
    todos: [
        new Todo('piedras1'),
        new Todo('piedras2'),
        new Todo('piedras3'),
        new Todo('piedras4'),
        new Todo('piedras5')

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


const getTodos = (filter = Filters.All) => {

    switch (filter) {
        case Filters.All:
            return [...state.todos];

        case Filters.Completed:
            return state.todos.filter(todo => todo.done === true)

        case Filters.Pending:
            return state.todos.filter(todo => todo.done === false)

        default:
            throw new Error(`Option ${filter} is not valid.`)
    }

}

const addTodo = (description) => {

    if (!description) throw new Error('es requerida una descripción');
    state.todos.push(new Todo(description));

}

const toggleTodo = (todoId) => {

    state.todos = state.todos.map(todo => {
        if (todo.id === todoId) {
            todo.done = !todo.done;
        }
        return todo;
    })


}

const deleteTodo = (todoId) => {

    state.todos = state.todos.filter(todo => todo.id !== todoId)


}

const deleteCompleted = () => {

    state.todos = state.todos.filter(todo => todo.done)



}

const setFilter = (newFilter = Filters.All) => {

    state.filter = newFilter;


}

const getCurrentFilter = () => {

    return state.filter;

}


export default {
    loadStore,
    getTodos,
    addTodo,
    deleteCompleted,
    deleteTodo,
    getCurrentFilter,
    initStore,
    setFilter,
    toggleTodo,
}
