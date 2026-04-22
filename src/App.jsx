import React from 'react';
import ProductCard from './components/ProductCard/ProductCard';
import './App.css';

const products = [
  {
    id: 1,
    image: '/images/smartwatch.png',
    category: 'Wearables',
    title: 'Titanium Chronos Smartwatch',
    price: 399.99,
    rating: 4.8,
    reviews: 124,
    isNew: true
  },
  {
    id: 2,
    image: '/images/headphones.png',
    category: 'Audio',
    title: 'Precision ANC Studio Headphones',
    price: 249.50,
    rating: 4.9,
    reviews: 89,
    isNew: false
  },
  {
    id: 3,
    image: '/images/camera.png',
    category: 'Photography',
    title: 'Lumina X1 Mirrorless Camera',
    price: 1299.00,
    rating: 4.7,
    reviews: 56,
    isNew: true
  },
  {
    id: 4,
    image: '/images/mouse.png',
    category: 'Gaming',
    title: 'HyperGrid RGB Gaming Mouse',
    price: 79.99,
    rating: 4.6,
    reviews: 210,
    isNew: false
  }
];

function App() {
  const handleAddToCart = (title) => {
    console.log(`Added ${title} to cart`);
    alert(`${title} added to cart!`);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1 className="main-title">Premium Gear</h1>
        <p className="subtitle">Discover the future of high-performance technology.</p>
      </header>
      
      <main className="product-grid">
        {products.map(product => (
          <ProductCard 
            key={product.id}
            {...product}
            onAddToCart={() => handleAddToCart(product.title)}
          />
        ))}
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 Antigravity Premium Store. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
