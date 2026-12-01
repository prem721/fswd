# Set 1

## Q1 - Product card with hover effects (HTML + CSS)
Folder: `q1-product-card/` (index.html, style.css, product.svg)
Run: double-click `index.html`.
- Image zoom on hover: `.card:hover .img-box img { transform: scale(1.2) }` (the box has `overflow: hidden`)
- Button colour change: `button:hover`

## Q2 - React E-Commerce SPA
Folder: `q2-react-ecommerce/` (main code: `src/App.jsx`)
```
cd q2-react-ecommerce
npm install
npm run dev
```
Open the link shown in the terminal (usually http://localhost:5173).
- Header made with a JSX template (`const header = (<div>...</div>)`)
- Product images with JSX attributes: `<img src={product.image} alt={product.name} />`
- Discount price calculated with an expression: `product.price - (product.price * product.discount) / 100`
- Template literal: `{`Hello, ${username}!`}` (change `username` in `App.jsx`)
- Components: **Navbar** (functional), **ProductList** (class-based), **ProductItem** (stateless arrow function)
