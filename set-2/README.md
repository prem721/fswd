# Set 2

## Q1 - Student marksheet table (HTML + CSS)
Folder: `q1-marksheet/` (index.html, style.css)
Run: double-click `index.html`.
- Alternate rows: `tbody tr:nth-child(even)`
- Hover highlight: `tbody tr:hover`
- Custom borders: solid outer border, dashed cell borders, thick header border

## Q2 - React Contact Manager
Folder: `q2-react-contact-manager/` (main code: `src/App.jsx`)
```
cd q2-react-contact-manager
npm install
npm run dev
```
Open the link shown in the terminal (usually http://localhost:5173).
- JSX template for the header and the contact form
- ES6: object destructuring (`const { name, phone, email } = this.state`), template literals, spread operator
- Components: **ContactList** (functional), **ContactForm** (class, holds form state, sends data to parent through the `addContact` prop)
