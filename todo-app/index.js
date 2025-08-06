const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');

const app = express();
const PORT = process.env.PORT || 3000;

const mongoHost = process.env.MONGO_HOST || 'service-mongodb';
const mongoPort = process.env.MONGO_PORT || '27017';
const username = process.env.ROOT_USERNAME || 'rootuser';
const password = process.env.ROOT_PASSWORD || 'rootpassword';

// Connect to MongoDB
const mongoURI = `mongodb://${username}:${password}@${mongoHost}:${mongoPort}/todoDB?authSource=admin`;

mongoose.connection.on('connected', () => console.log('DB connected'));
mongoose.connection.on('open', () => console.log('DB open'));
mongoose.connection.on('disconnected', () => console.log('DB disconnected'));
mongoose.connection.on('reconnected', () => console.log('DB reconnected'));
mongoose.connection.on('disconnecting', () => console.log('DB disconnecting'));
mongoose.connection.on('close', () => console.log('DB close'));
console.log('🔍 Connecting to:', mongoURI);

mongoose.connect(mongoURI)
  .then(() => console.log('✅ Mongo connected successfully'))
  .catch(err => console.error('❌ Mongo connection error:', err));


// Create a Mongoose model
const Todo = mongoose.model('Todo', {
    task: String,
    isDone: { type: Boolean, default: false }
});

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Routes
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});
app.put('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.post('/add-todo', async (req, res) => {
    const { task } = req.body;
    try {
        const newTodo = new Todo({ task: task });
        await newTodo.save();
        res.redirect('/');
    } catch (error) {
        res.status(500).send('Error adding todo');
    }
});

app.put('/todos/:id', async (req, res) => {
    const { id } = req.params;
    const { completed } = req.body;
    try {
        await Todo.findByIdAndUpdate(id, { isDone: completed });
        res.redirect('/');
        return res.status(200).json({ message: 'Todo updated successfully' });
    } catch (error) {
        res.status(500).send('Error updating todo');
    }
});

app.get('/todos', async (req, res) => {
    try {
        const todos = await Todo.find({});
        res.json(todos);
    } catch (error) {
        res.status(500).send('Error fetching todos');
    }
});

app.get('/exit', (req, res) => {
    res.send('Server stopped');
    process.exit(0); // This stops the server (not recommended)
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
