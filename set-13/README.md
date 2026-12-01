# Set 13

## Q1 - Largest number in an array (JavaScript)
File: `q1-largest-number.html`
Run: double-click it, enter numbers separated by commas and click Find Largest.

## Q2 - Library Books Management backend (Node + Express)
Folder: `q2-library-books/` (main code: `app.js`)
```
cd q2-library-books
npm install
npm start
```
- fs module creates `report-<date>.txt` at startup
- http server (port 4000): http://localhost:4000/status and http://localhost:4000/search?title=react (url module)
- EventEmitter fires `Book Issued` when a book's `issued` becomes true
- Callback-based loan history: `GET /loan-history`
- Blocking vs non-blocking FS example prints at startup
- Express routes (port 3000): `GET /books`, `POST /books/add`, `PUT /books/:id`

Test (PowerShell):
```
Invoke-RestMethod -Uri http://localhost:3000/books/add -Method Post -ContentType "application/json" -Body '{"title":"Python Basics","author":"C. Das"}'
Invoke-RestMethod -Uri http://localhost:3000/books/1 -Method Put -ContentType "application/json" -Body '{"issued":true}'
```
