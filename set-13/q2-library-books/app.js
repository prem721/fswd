const http = require('http');
const url = require('url');
const fs = require('fs');
const EventEmitter = require('events');
const express = require('express');

let books = [
  { id: 1, title: 'Node.js Basics', author: 'A. Kumar', issued: false },
  { id: 2, title: 'Learning React', author: 'B. Rao',   issued: false },
];
const loanHistory = [];

// ---------- EventEmitter: "Book Issued" ----------
const emitter = new EventEmitter();
emitter.on('Book Issued', (book) => {
  console.log(`Event: Book Issued -> ${book.title}`);
  loanHistory.push({ id: book.id, title: book.title, date: new Date().toISOString() });
});

// ---------- Callback-based loan history ----------
function getLoanHistory(callback) {
  setTimeout(() => callback(null, loanHistory), 300);
}

// ---------- FS module: create a daily report file ----------
function createDailyReport() {
  const today = new Date().toISOString().slice(0, 10);
  const fileName = `report-${today}.txt`;
  const content = `Daily Report ${today}\nTotal books: ${books.length}\nIssued: ${books.filter((b) => b.issued).length}\n`;
  fs.writeFile(fileName, content, (err) => {
    if (err) return console.log('Report error:', err);
    console.log('Daily report created:', fileName);
  });
}
createDailyReport();

// ---------- Blocking vs non-blocking FS ----------
console.log('--- Blocking ---');
console.log('Sync read:', fs.readFileSync('sample.txt', 'utf8').trim());
console.log('Runs after sync read');
console.log('--- Non-blocking ---');
fs.readFile('sample.txt', 'utf8', (err, data) => console.log('Async read:', data.trim()));
console.log('Runs BEFORE async read finishes');

// ---------- HTTP server (port 4000): /status and /search?title= ----------
http
  .createServer((req, res) => {
    const parsed = url.parse(req.url, true);
    if (parsed.pathname === '/status') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ status: 'Library server running' }));
    } else if (parsed.pathname === '/search') {
      const title = (parsed.query.title || '').toLowerCase();       // /search?title=react
      const found = books.filter((b) => b.title.toLowerCase().includes(title));
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(found));
    } else {
      res.writeHead(404);
      res.end('Not Found');
    }
  })
  .listen(4000, () => console.log('HTTP server on http://localhost:4000/status'));

// ---------- Express routes (port 3000) ----------
const app = express();
app.use(express.json());

app.get('/books', (req, res) => res.json(books));

app.post('/books/add', (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) return res.status(400).json({ message: 'title and author required' });
  const book = { id: books.length + 1, title, author, issued: false };
  books.push(book);
  res.status(201).json(book);
});

// PUT /books/:id  -> update book; send {"issued": true} to issue it
app.put('/books/:id', (req, res) => {
  const book = books.find((b) => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ message: 'Book not found' });
  const wasIssued = book.issued;
  Object.assign(book, req.body);
  if (!wasIssued && book.issued) emitter.emit('Book Issued', book);
  res.json(book);
});

app.get('/loan-history', (req, res) => {
  getLoanHistory((err, history) => res.json(history));
});

app.listen(3000, () => console.log('Library API on http://localhost:3000'));
