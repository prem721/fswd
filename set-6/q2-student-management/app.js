const express = require('express');
const mongoose = require('mongoose');
const fs = require('fs');
const EventEmitter = require('events');

const app = express();
app.use(express.json());

// ---------- MongoDB connection (Mongoose) ----------
mongoose
  .connect('mongodb://127.0.0.1:27017/studentdb')
  .then(() => console.log('MongoDB connected'))
  .catch((err) => console.log('MongoDB error:', err.message));

// ---------- Schema & Model ----------
const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: Number,
  course: String,
  marks: Number,
});
const Student = mongoose.model('Student', studentSchema);

// ---------- Events module ----------
const emitter = new EventEmitter();
emitter.on('studentCreated', (student) => {
  console.log('Student Created event fired for:', student.name);
});

// ---------- Callback-based DB operations ----------
function getAllStudents(callback) {
  Student.find().then((data) => callback(null, data)).catch((err) => callback(err));
}
function createStudent(data, callback) {
  Student.create(data).then((s) => callback(null, s)).catch((err) => callback(err));
}
function updateStudent(id, data, callback) {
  Student.findByIdAndUpdate(id, data, { new: true }).then((s) => callback(null, s)).catch((err) => callback(err));
}
function deleteStudent(id, callback) {
  Student.findByIdAndDelete(id).then((s) => callback(null, s)).catch((err) => callback(err));
}

// ---------- Blocking vs non-blocking file read ----------
function fileReadDemo() {
  console.log('--- Blocking ---');
  const data = fs.readFileSync('sample.txt', 'utf8');
  console.log('Sync read:', data.trim());
  console.log('This line runs after the sync read');

  console.log('--- Non-blocking ---');
  fs.readFile('sample.txt', 'utf8', (err, content) => console.log('Async read:', content.trim()));
  console.log('This line runs BEFORE the async read finishes');
}
fileReadDemo();

// ---------- Redirect: / -> /students ----------
app.get('/', (req, res) => res.redirect('/students'));

// ---------- CRUD routes ----------
app.get('/students', (req, res) => {
  getAllStudents((err, students) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(students);
  });
});

app.post('/students', (req, res) => {
  createStudent(req.body, (err, student) => {
    if (err) return res.status(400).json({ error: err.message });
    emitter.emit('studentCreated', student);
    res.status(201).json(student);
  });
});

app.put('/students/:id', (req, res) => {
  updateStudent(req.params.id, req.body, (err, student) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  });
});

app.delete('/students/:id', (req, res) => {
  deleteStudent(req.params.id, (err, student) => {
    if (err) return res.status(400).json({ error: err.message });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted' });
  });
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
