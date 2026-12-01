const http = require('http');
const url = require('url');
const fs = require('fs');
const express = require('express');

// ---------- Data ----------
let employees = [
  { id: 1, name: 'Ravi',  basic: 30000 },
  { id: 2, name: 'Anita', basic: 45000 },
];

// ---------- Callback: simulate payroll calculation ----------
function calculatePayroll(emp, callback) {
  setTimeout(() => {
    const hra = emp.basic * 0.2;
    const da = emp.basic * 0.1;
    const pf = emp.basic * 0.12;
    const net = emp.basic + hra + da - pf;
    callback(null, { hra, da, pf, netSalary: net });
  }, 500);                       // simulates a delay
}

// ---------- 1. HTTP module: separate health check server (port 4000) ----------
const healthServer = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);       // URL module
  const path = parsed.pathname;

  if (path === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ status: 'OK', uptime: process.uptime() }));
  }
  // URL module: extract employee ID from /employee/101
  else if (path.startsWith('/employee/')) {
    const id = path.split('/')[2];
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ extractedEmployeeId: id }));
  } else {
    res.writeHead(404);
    res.end('Not Found');
  }
});
healthServer.listen(4000, () => console.log('Health server running on http://localhost:4000/health'));

// ---------- Blocking vs Non-blocking FS ----------
function fsDemo() {
  console.log('--- Blocking (readFileSync) ---');
  console.log('Start');
  const data = fs.readFileSync('sample.txt', 'utf8');   // blocks everything until finished
  console.log('File content:', data.trim());
  console.log('End (printed AFTER file read)');

  console.log('--- Non-blocking (readFile) ---');
  console.log('Start');
  fs.readFile('sample.txt', 'utf8', (err, content) => {  // does not block
    console.log('File content (async):', content.trim());
  });
  console.log('End (printed BEFORE file content)');
}
fsDemo();

// ---------- Express app (port 3000) ----------
const app = express();
app.use(express.json());

app.get('/employees', (req, res) => res.json(employees));

app.post('/employees', (req, res) => {
  const { name, basic } = req.body;
  if (!name || !basic) return res.status(400).json({ message: 'name and basic are required' });
  const emp = { id: employees.length + 1, name, basic };
  employees.push(emp);
  res.status(201).json(emp);
});

app.get('/employees/:id', (req, res) => {
  const emp = employees.find((e) => e.id === parseInt(req.params.id));
  if (!emp) return res.status(404).json({ message: 'Employee not found' });

  calculatePayroll(emp, (err, payroll) => {            // callback used here
    res.json({ ...emp, payroll });
  });
});

app.listen(3000, () => console.log('Payroll API running on http://localhost:3000'));
