# Set 15

## Q1 - Employee Payroll REST API (same as Set 4 Q2)
Folder: `q1-payroll-api/` (main code: `app.js`)
```
cd q1-payroll-api
npm install
npm start
```
- Separate health check server (http module): http://localhost:4000/health
- URL module extracts the employee ID: http://localhost:4000/employee/101
- Callback simulates payroll calculation (`GET http://localhost:3000/employees/1`)
- Also has the Express routes `GET /employees`, `POST /employees`, `GET /employees/:id`

## Q2 - Hospital Patient Record API (Node, no Express)
Folder: `q2-hospital-records/` (main code: `app.js`)
```
cd q2-hospital-records
node app.js
```
No `npm install` needed. Stop the Q1 server first (both use port 3000).
- http server: http://localhost:3000/health-check
- url module filters patients: http://localhost:3000/patients?room=101&type=ICU
- Callback-based admission and `patientAdmitted` event (printed in the terminal):
```
Invoke-RestMethod -Uri http://localhost:3000/admit -Method Post -ContentType "application/json" -Body '{"name":"Sneha","room":"103","type":"General"}'
```
