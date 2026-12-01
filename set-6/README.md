# Set 6

## Q1 - Personal portfolio (semantic HTML5 + CSS)
Folder: `q1-portfolio/` (index.html, style.css)
Run: double-click `index.html`.
- Sections: Home, About, Projects, Contact using `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`

## Q2 - Student Management Backend (Node + Express + MongoDB)
Folder: `q2-student-management/` (main code: `app.js`)
Start MongoDB first (the MongoDB service or Compass), then:
```
cd q2-student-management
npm install
npm start
```
- Mongoose connection string is in `app.js`: `mongodb://127.0.0.1:27017/studentdb`
- `/` redirects to `/students`
- Routes: `GET /students`, `POST /students`, `PUT /students/:id`, `DELETE /students/:id`
- Callback functions wrap the DB operations
- Events module fires `studentCreated` after a student is added
- Blocking vs non-blocking file read prints at startup

Test POST (PowerShell):
```
Invoke-RestMethod -Uri http://localhost:3000/students -Method Post -ContentType "application/json" -Body '{"name":"Ravi","age":20,"course":"CSE","marks":85}'
```
For PUT and DELETE, use the `_id` returned by GET (or use Postman / Thunder Client).
