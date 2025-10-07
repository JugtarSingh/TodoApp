const {TodoService} = require ('../service');
const { SuccessResponse , ErrorResponse } = require ('../utils/common');
const { StatusCodes } = require('http-status-codes');
async function createTodo (req,res){
    try {
        console.log("Request body", req.body);
    const todo = await TodoService.createTodo(req.body);
    // set data on the shared success response object
    SuccessResponse.data = todo;
        return res
        .status(StatusCodes.CREATED)
        .json(SuccessResponse);
    } catch (error) {
        ErrorResponse.error = error;
        return res
        .status(StatusCodes.INTERNAL_SERVER_ERROR)
        .json(ErrorResponse);
    }
}

module.exports = {
    createTodo
}
