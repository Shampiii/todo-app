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

export default {
    initStore,
}
