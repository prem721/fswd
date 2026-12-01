import React from 'react';

// ---- Child component: receives product details through props ----
function ProductDetails(props) {
  return (
    <div className="card">
      <img src={props.image} alt={props.name} />
      <h3>{props.name}</h3>
      <p>Price: ₹{props.price}</p>
      <p>Category: {props.category}</p>
      <p>{props.inStock ? 'In Stock' : 'Out of Stock'}</p>
    </div>
  );
}

// ---- Parent component: holds the data and passes it to the child ----
function ProductProps() {
  const products = [
    { id: 1, name: 'Running Shoes', price: 1999, category: 'Footwear',    image: '/images/p1.svg', inStock: true },
    { id: 2, name: 'Smart Watch',   price: 4500, category: 'Electronics', image: '/images/p2.svg', inStock: true },
    { id: 3, name: 'Travel Bag',    price: 1200, category: 'Accessories', image: '/images/p3.svg', inStock: false },
  ];

  return (
    <div>
      <div className="header"><h1>Products (Props Demo)</h1></div>
      <div className="grid">
        {products.map((p) => (
          <ProductDetails
            key={p.id}
            name={p.name}
            price={p.price}
            category={p.category}
            image={p.image}
            inStock={p.inStock}
          />
        ))}
      </div>
    </div>
  );
}

export default ProductProps;
