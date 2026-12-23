require('dotenv').config();
const express = require('express');
const app = express();
app.use(express.json()); // Parse JSON bodies

let todos = [
  { id: 1, task: 'Learn Node.js', completed: false },
  { id: 2, task: 'Learn Common JS', completed: true },
  { id: 3, task: 'Build CRUD API', completed: false },
  { id: 4, task: 'Watched Video Guides', completed: true }
];

// GET All – Read
app.get('/todos', (req, res) => {
  res.status(200).json(todos); // Send array as JSON
});

// GET One Todo By Id
app.get('/todos/:id', (req, res) => {
  const todoId = Number(req.params.id);
  if (!Number.isInteger(todoId)) {
    return res.status(400).json({ message: 'Invalid todo ID' });
  }

  const matchingTodo = todos.find((todo) => todo.id === todoId);
  if (!matchingTodo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  res.status(200).json(matchingTodo);
});

// Create New Todo
app.post('/todos', (req, res) => {
  const { task, completed } = req.body;

  if (task === undefined) {
    return res.status(400).json({ message: "Task field is required" });
  }

  if (typeof task !== "string") {
    return res.status(400).json({ message: "Task field must be a string" });
  }

  if (completed !== undefined && typeof completed !== 'boolean') {
    return res.status(400).json({ message: 'Completed field must be a boolean' });
  }

  const newTodo = {
    id: todos.length + 1,
    task,
    completed: completed ?? false,
  }; // Auto-ID
  todos.push(newTodo);
  res.status(201).json(newTodo); // Echo back
});

// PATCH Update – Partial
app.patch('/todos/:id', (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id)); // Array.find()
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  Object.assign(todo, req.body); // Merge: e.g., {completed: true}
  res.status(200).json(todo);
});

// DELETE Remove
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = todos.length;
  todos = todos.filter((t) => t.id !== id); // Array.filter() – non-destructive
  if (todos.length === initialLength)
    return res.status(404).json({ error: 'Not found' });
  res.status(204).send(); // Silent success
});

app.get('/todos/completed', (req, res) => {
  res.json(todos.filter((todo) => todo.completed));
});

app.get('/todos/active', (req, res) => {
  res.json(todos.filter((todo) => !todo.completed));
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: 'Server error!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));
