const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { v4: uuidv4 } = require('uuid');

const app = express();
const PORT = process.env.PORT || 5000;
const DB_FILE = path.join(__dirname, 'database.json');

app.use(cors());
app.use(express.json());

// Helper to read database
const readDB = () => {
  try {
    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    return { tasks: [] };
  }
};

// Helper to write database
const writeDB = (data) => {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
};

// Custom delay utility for simulating slow API
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// GET /api/tasks - Fetch all tasks with 2-second delay
app.get('/api/tasks', async (req, res) => {
  try {
    await sleep(2000); // Simulate API latency per requirements
    const db = readDB();
    res.json(db.tasks);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch tasks' });
  }
});

// POST /api/tasks - Add a new task
app.post('/api/tasks', (req, res) => {
  try {
    const { title, column } = req.body;
    if (!title) return res.status(400).json({ error: 'Title is required' });

    const newTask = {
      id: uuidv4(),
      title,
      column: column || 'To Do' // Default to "To Do"
    };

    const db = readDB();
    db.tasks.push(newTask);
    writeDB(db);

    res.status(201).json(newTask);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add task' });
  }
});

// PUT /api/tasks/:id - Update a task (e.g., changing column)
app.put('/api/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;
    const { title, column } = req.body;

    const db = readDB();
    const taskIndex = db.tasks.findIndex(t => t.id === id);

    if (taskIndex === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }

    // Update fields if provided
    if (title) db.tasks[taskIndex].title = title;
    if (column) db.tasks[taskIndex].column = column;

    writeDB(db);
    res.json(db.tasks[taskIndex]);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update task' });
  }
});

// DELETE /api/tasks/:id - Delete a task
app.delete('/api/tasks/:id', (req, res) => {
  try {
    const { id } = req.params;
    
    const db = readDB();
    const initialLength = db.tasks.length;
    db.tasks = db.tasks.filter(t => t.id !== id);

    if (db.tasks.length === initialLength) {
      return res.status(404).json({ error: 'Task not found' });
    }

    writeDB(db);
    res.json({ success: true, id });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete task' });
  }
});

app.listen(PORT, () => {
  console.log(`Backend server running on http://localhost:${PORT}`);
});
