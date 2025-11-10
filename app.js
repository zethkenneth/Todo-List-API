const express = require('express')
const app = express()
const port = 3000

app.use(express.json());

let todos = [
  {
    id: 1,
    todo: "Wake Up Early!", 
    completed: true
  },
  {
    id: 2,
    todo: "Brush Teeth!",
    completed: false
  },
  {
    id: 3,
    todo: "Sleep 10pm",
    completed: true
  }
];

// CREATE
app.post('/todos', (req, res) =>{
  const { todo } = req.body;

  // adding a todo to with the length of the array with the default completed = "false"
  todos.push({
    id: todos ?  todos.length + 1 : todos.length,
    todo: todo,
    completed: false
  });

  return res.status(200).json({
    statusCode: 200,
    data: todos
  })
});

// READ
app.get('/todos', (req, res) => {
  let statusCode = 200;
  let result = {
    statusCode: statusCode,
    data: todos
  }
  return res.status(statusCode).json(result);
})

// UPDATE
app.put('/todos', (req, res) =>{
  let { id } = req.query;
  let body = req.body;

  //Searching the id first and update it 
  const newTodos = todos.map((todo)=>{
    return todo.id == id ? { ...todo, todo: body.todo , completed: body.completed} : todo;
  })

  // instantiate the new Array
  todos = newTodos;

  let statusCode = 200;
  let result = {
    statusCode: statusCode,
    data: newTodos
  }

  return res.status(statusCode).json(result);
})

// DELETE
app.delete('/todos  ', (req, res) =>{
  let { id } = req.query;

  //delete the specific todo
  const deleteTodo = todos.filter(todo => todo.id != id);
  
  // instantiate the new Array
  todos = deleteTodo;

  let statusCode = 200;
  let result = {
    statusCode: statusCode,
    data: todos
  }

  return res.status(statusCode).json(result);
})

// SEARCH 
app.get('/todos/search', (req, res) => {
  const searchItem = req.query;
  let resultSearch = [];

  // Search by id
  if(searchItem.id){
    resultSearch = todos.find((todo) => todo.id === parseInt(searchItem.id))
  }

  if(searchItem.todo){
    resultSearch = todos.filter((todo) => todo.todo.toLowerCase().includes(searchItem.todo.toLowerCase()) )
  }

  let statusCode = 200;
  let result = {
    statusCode: statusCode,
    data: resultSearch
  }

  return res.status(statusCode).json(result);
})


//STATS
app.get('/todos/stats', (req, res) =>{
  const stats = todos.reduce(  (acc, todo) => {
    todo.completed ? acc.completed++ : acc.pending++;
    return acc;
  }, {completed: 0, pending: 0})


  let statusCode = 200;
  let result = {
    statusCode: statusCode,
    data: stats
  }

  return res.status(statusCode).json(result);

})

// Check if All or Some Todos Are Completed
app.get('/todos/status', (req, res) => {

  const allCompleted = todos.every(todo => todo.completed);
  const anyCompleted = todos.some(todo => todo.completed);
  
  let statusCode = 200;
  let result = {
    statusCode: statusCode,
    data: {
      allCompleted,
      anyCompleted
    }
  }

  return res.status(statusCode).json(result);
})


// Completed all
app.put('/todos/completed', (req, res) =>{

  const completedAll = todos.map(todo => ({ ...todo, completed: true }));
  
  // instantiate the new Array
  todos = completedAll;

  let statusCode = 200;
  let result = {
    statusCode: statusCode,
    data: todos
  }

  return res.status(statusCode).json(result);
})


// Completed 
app.delete('/todos/completed', (req, res) =>{

  const deleteCompletedAll = todos.filter(todo => !todo.completed);
  
  // instantiate the new Array
  todos = deleteCompletedAll;

  let statusCode = 200;
  let result = {
    statusCode: statusCode,
    data: todos
  }

  return res.status(statusCode).json(result);
})

app.listen(port, () => {
  console.log(`listening on port ${port}`)
})