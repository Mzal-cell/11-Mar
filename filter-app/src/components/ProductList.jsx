// Product List with Search

// Goal: Build a product grid with a live search input.
// Concepts: Controlled input, .filter() + .map(), keys, empty state, conditional badges.
// Data: Each product has id, title, price, category, inStock.
// Stretch: Add an "In Stock Only" checkbox that filters alongside the search text.

import React, { useState } from 'react';

const ProductList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [inStockOnly, setInStockOnly] = useState(false);

    const products = [
    { id: 1, title: 'Laptop', price: 35000, category: 'Electronics', inStock: true },
    { id: 2, title: 'Headphones', price: 2000, category: 'Electronics', inStock: false },
    { id: 3, title: 'Coffee Maker', price: 5700, category: 'Home Appliances', inStock: true },
    { id: 4, title: 'Smartphone', price: 25000, category: 'Electronics', inStock: true },
    { id: 5, title: 'Blender', price: 3200, category: 'Home Appliances', inStock: false },
  ];

    const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStock = inStockOnly ? product.inStock : true;
    return matchesSearch && matchesStock;
  });

  return (
    <div>
      <h2>Product List</h2>
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={(e) => setInStockOnly(e.target.checked)}
        />
        In Stock Only
      </label>
      <div>
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product.id}>
              <h3>{product.title}</h3>
              <p>Price: Ksh{product.price.toFixed(2)}</p>
              <p>Category: {product.category}</p>
              {product.inStock ? (
                <span style={{ color: 'green' }}>In Stock</span>
              ) : (
                <span style={{ color: 'red' }}>Out of Stock</span>
              )}
            </div>
          ))
        ) : (
          <p>No products found.</p>
        )}
      </div>
    </div>
  );
};

// Styling

export default ProductList;