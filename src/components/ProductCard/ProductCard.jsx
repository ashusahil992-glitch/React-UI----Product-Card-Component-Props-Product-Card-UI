import React from 'react';
import './ProductCard.css';

/**
 * ProductCard Component
 * @param {Object} props
 * @param {string} props.image - Product image URL
 * @param {string} props.category - Product category
 * @param {string} props.title - Product title
 * @param {number} props.price - Product price
 * @param {number} props.rating - Product rating (0-5)
 * @param {number} props.reviews - Number of reviews
 * @param {boolean} props.isNew - Show "New" badge
 * @param {Function} props.onAddToCart - Action handler
 */
const ProductCard = ({ 
  image, 
  category, 
  title, 
  price, 
  rating, 
  reviews, 
  isNew,
  onAddToCart 
}) => {
  return (
    <div className="product-card glass">
      {isNew && <span className="badge-new">New Arrival</span>}
      
      <div className="product-image-container">
        <img src={image} alt={title} className="product-image" />
        <div className="product-overlay">
          <button className="quick-view-btn">Quick View</button>
        </div>
      </div>

      <div className="product-info">
        <span className="product-category">{category}</span>
        <h3 className="product-title">{title}</h3>
        
        <div className="product-rating">
          <div className="stars">
            {[...Array(5)].map((_, i) => (
              <span key={i} className={i < Math.floor(rating) ? "star filled" : "star"}>★</span>
            ))}
          </div>
          <span className="review-count">({reviews} reviews)</span>
        </div>

        <div className="product-footer">
          <div className="product-price">
            <span className="currency">$</span>
            <span className="amount">{price}</span>
          </div>
          <button className="add-to-cart-btn" onClick={onAddToCart}>
            <span className="icon">+</span>
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
