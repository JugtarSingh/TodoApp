const { StatusCodes } = require('http-status-codes');
const {TodoRepository} = require('../repositories');

const AppError = require('../utils/error/app-error');
const todoRepository = new TodoRepository();

async function createTodo(data){
    try {
        const todo = await todoRepository.create(data);
        return todo;
    } catch (error) {
        console.log(error);
        throw new AppError('Cannot create a new todo',StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

async function getAllTodos(){
    try {
        // CrudRepository defines getAll(), so call that
        const todos = await todoRepository.getAll();
        return todos;
    } catch (error) {
        throw new AppError('Cannot retrieve todos', StatusCodes.INTERNAL_SERVER_ERROR);
    }
}

module.exports = {
    createTodo,
    getAllTodos
}