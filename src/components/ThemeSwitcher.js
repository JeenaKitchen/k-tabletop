import React from 'react';
import './ThemeSwitcher.css';

const ThemeSwitcher = ({ onThemeChange, currentIndex, totalThemes }) => {
  return (
    <div className="theme-switcher">
      <button 
        className="theme-arrow theme-arrow-left"
        onClick={() => onThemeChange('prev')}
        aria-label="Previous theme"
      >
        ‹
      </button>
      
      <div
        className="theme-indicator"
        role="img"
        aria-label={`Theme ${currentIndex + 1} of ${totalThemes}`}
      >
        {Array.from({ length: totalThemes }, (_, index) => (
          <span
            key={index}
            className={`theme-dot${index === currentIndex ? ' is-active' : ''}`}
          />
        ))}
      </div>
      
      <button 
        className="theme-arrow theme-arrow-right"
        onClick={() => onThemeChange('next')}
        aria-label="Next theme"
      >
        ›
      </button>
    </div>
  );
};

export default ThemeSwitcher;
