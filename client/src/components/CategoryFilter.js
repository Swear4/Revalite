import React, { useState } from 'react';

function CategoryFilter({ selectedTag, setSelectedTag, allTags }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const selectCategory = (tag) => {
    setSelectedTag(tag);
    setIsOpen(false);
  };

  return (
    <div className={`category-dropdown ${isOpen ? 'open' : ''}`}> {/* Ajoutez la classe 'open' conditionnellement */}
      <button 
        className="category-button" 
        onClick={toggleDropdown}
      >
        {selectedTag || 'Toutes les Catégories'} 
        <svg className="arrow-icon" viewBox="0 0 20 20" fill="currentColor">
          <path 
            fillRule="evenodd" 
            d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" 
            clipRule="evenodd"
          />
        </svg>
      </button>
      {isOpen && (
        <div className="category-menu">
          <div 
            className={`category-option ${selectedTag === '' ? 'selected' : ''}`}
            onClick={() => selectCategory('')}
          >
            Toutes les Catégories
          </div>
          {allTags.map((tag) => (
            <div
              key={tag}
              className={`category-option ${selectedTag === tag ? 'selected' : ''}`}
              onClick={() => selectCategory(tag)}
            >
              {tag}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CategoryFilter;