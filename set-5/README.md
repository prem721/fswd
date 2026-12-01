# Set 5

## Q1 - Restaurant Online Orders backend (Node, no Express)
Folder: `q1-restaurant-orders/` (main code: `app.js`)
```
cd q1-restaurant-orders
node app.js
```
No `npm install` needed.
- http module serves the about page: http://localhost:3000/about
- url module parses queries: http://localhost:3000/menu?category=pizza
- Callback calculates the bill (subtotal, GST, total)
- EventEmitter fires `orderReceived` (printed in the terminal)

Test POST (PowerShell):
```
Invoke-RestMethod -Uri http://localhost:3000/order -Method Post -ContentType "application/json" -Body '{"items":[{"name":"Margherita","price":250,"qty":2}]}'
```

## Q2 - Simple calculator (JavaScript)
File: `q2-calculator.html`
Run: double-click it. Enter two numbers and click Add, Subtract, Multiply or Divide (divide by zero is handled).
