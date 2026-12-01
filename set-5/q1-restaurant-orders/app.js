const http = require('http');
const url = require('url');
const EventEmitter = require('events');

const menu = [
  { name: 'Margherita', category: 'pizza',  price: 250 },
  { name: 'Pepperoni',  category: 'pizza',  price: 350 },
  { name: 'Veg Burger', category: 'burger', price: 150 },
  { name: 'Coke',       category: 'drinks', price: 50 },
];

// ---------- EventEmitter ----------
const emitter = new EventEmitter();
emitter.on('orderReceived', (order) => {
  console.log(`Event fired: orderReceived -> ${order.items.length} item(s), total = ${order.total}`);
});

// ---------- Callback for bill calculation ----------
function calculateBill(items, callback) {
  setTimeout(() => {
    let total = 0;
    items.forEach((i) => (total += i.price * i.qty));
    const gst = total * 0.05;
    callback({ subtotal: total, gst, total: total + gst });
  }, 300);
}

const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);          // true -> query becomes an object
  const path = parsed.pathname;

  // /about page
  if (path === '/about' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>About Us</h1><p>Welcome to Tasty Bites Restaurant. Order online!</p>');
  }
  // /menu?category=pizza
  else if (path === '/menu' && req.method === 'GET') {
    const category = parsed.query.category;
    const result = category ? menu.filter((m) => m.category === category) : menu;
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(result));
  }
  // POST /order   body: { "items": [ { "name":"Margherita","price":250,"qty":2 } ] }
  else if (path === '/order' && req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      const { items } = JSON.parse(body);
      calculateBill(items, (bill) => {
        emitter.emit('orderReceived', { items, total: bill.total });
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Order received', bill }));
      });
    });
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Page not found');
  }
});

server.listen(3000, () => console.log('Restaurant server running on http://localhost:3000'));
