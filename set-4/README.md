# Set 4

## Q1 - Form with fieldset and legend (HTML + CSS)
Folder: `q1-fieldset-form/` (index.html, style.css)
Run: double-click `index.html`.
- Three groups using `<fieldset>` and `<legend>`
- Custom checkbox and radio using `appearance: none` and `:checked`
- Input focus style using `:focus`

## Q2 - Employee Payroll REST API (Node + Express)
Folder: `q2-payroll-api/` (main code: `app.js`)
```
cd q2-payroll-api
npm install
npm start
```
- Health check server (http module, port 4000): http://localhost:4000/health
- URL module extracts the employee ID: http://localhost:4000/employee/101
- Callback simulates payroll calculation (used by `GET /employees/:id`)
- Blocking vs non-blocking FS demo prints in the terminal at startup
- Express routes (port 3000): `GET /employees`, `POST /employees`, `GET /employees/:id`

Test POST (PowerShell):
```
Invoke-RestMethod -Uri http://localhost:3000/employees -Method Post -ContentType "application/json" -Body '{"name":"Kiran","basic":35000}'
```
