import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import './CategoryCard.css';

const CategoryCard = ({ category }) => {
  return (
    <div className="category-card-container">
      <Link to={`/${category.slug}`} className="category-card-link">
        <div className="category-image-wrapper">
          <img src={category.image} alt={category.name} className="category-img" />
          <div className="category-overlay-dark"></div>
        </div>
        
        <div className="category-info-overlay">
          <div className="category-content-box">
            <h3 className="category-title">{category.name}</h3>
            <span className="category-link-text">
              Lihat Koleksi <ArrowRight size={14} className="arrow-icon" />
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default CategoryCard;
