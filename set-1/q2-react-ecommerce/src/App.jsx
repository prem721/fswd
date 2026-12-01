import React, { Component } from 'react';

// ---- Data ----
const products = [
  { id: 1, name: 'Running Shoes', price: 2000, discount: 20, image: '/images/p1.svg' },
  { id: 2, name: 'Smart Watch',   price: 5000, discount: 10, image: '/images/p2.svg' },
  { id: 3, name: 'Travel Bag',    price: 1500, discount: 25, image: '/images/p3.svg' },
];

// ---- a. Navbar (FUNCTIONAL component) ----
function Navbar({ username }) {
  return (
    <div className="navbar">
      <span>Home | Products | Cart</span>
      {/* ES6 template literal */}
      <span>{`Hello, ${username}!`}</span>
    </div>
  );
}

// ---- c. ProductItem (STATELESS component) ----
const ProductItem = ({ product }) => {
  // expression in JSX / JS to calculate discount price
  const discountPrice = product.price - (product.price * product.discount) / 100;
  return (
    <div className="card">
      {/* JSX attributes: src and alt */}
      <img src={product.image} alt={product.name} />
      <h3>{product.name}</h3>
      <p className="old">₹{product.price}</p>
      <p className="new">₹{discountPrice} ({product.discount}% off)</p>
      <button>Add to Cart</button>
    </div>
  );
};

// ---- b. ProductList (CLASS-BASED component) ----
class ProductList extends Component {
  render() {
    return (
      <div className="grid">
        {this.props.products.map((p) => (
          <ProductItem key={p.id} product={p} />
        ))}
      </div>
    );
  }
}

// ---- App ----
function EcommerceApp() {
  const username = 'Prem';

  // Header created using a JSX template
  const header = (
    <div className="header">
      <h1>My E-Commerce Store</h1>
      <p>Best deals on your favourite products</p>
    </div>
  );

  return (
    <div>
      {header}
      <Navbar username={username} />
      <ProductList products={products} />
    </div>
  );
}

export default EcommerceApp;
