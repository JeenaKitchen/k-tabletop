import React, { useEffect, useRef, useState } from 'react';
import SearchDropdown from './SearchDropdown';
import searchService from '../services/searchService';
import { useTranslation } from '../hooks/useTranslation';

// Search button for the Recipes page: an icon button that grows into a search bar when it is clicked.
const RecipeSearch = () => {
  const { t } = useTranslation('common');
  const [isOpen, setIsOpen] = useState(false); // is the bar grown?
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const containerRef = useRef(null);
  const inputRef = useRef(null);
  const timeoutRef = useRef(null);

  const close = () => {
    setIsOpen(false);
    setIsDropdownOpen(false);
    setQuery('');
    setResults([]);
    setSelectedIndex(-1);
  };

  const runSearch = async (value) => {
    if (!value.trim()) {
      setResults([]);
      setIsDropdownOpen(false);
      return;
    }
    setIsSearching(true);
    setIsDropdownOpen(true);
    try {
      const found = await searchService.searchRecipes(value);
      setResults(found);
      setSelectedIndex(-1);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (!value.trim()) {
      setResults([]);
      setIsDropdownOpen(false);
      setIsSearching(false);
      return;
    }
    setIsSearching(true);
    setIsDropdownOpen(true);
    timeoutRef.current = setTimeout(() => runSearch(value), 300);
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      runSearch(query);
    } else if (e.key === 'Escape') {
      close();
    } else if (e.key === 'ArrowDown' && isDropdownOpen && results.length > 0) {
      e.preventDefault();
      setSelectedIndex((prev) => (prev < results.length - 1 ? prev + 1 : prev));
    } else if (e.key === 'ArrowUp' && isDropdownOpen && results.length > 0) {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
    }
  };

  const handleButtonClick = () => {
    if (isOpen) {
      if (query.trim()) runSearch(query);
      else close();
    } else {
      setIsOpen(true);
      // wait until the bar has started to grow, then put the cursor in it
      window.setTimeout(() => inputRef.current && inputRef.current.focus(), 60);
    }
  };

  // Click outside: close the results, and shrink the bar when it is empty
  useEffect(() => {
    if (!isOpen) return undefined;
    const onDown = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
        if (!query.trim()) close();
      }
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, [isOpen, query]);

  useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    []
  );

  return (
    <div className={`recipe-search${isOpen ? ' is-open' : ''}`} ref={containerRef}>
      <div className="recipe-search__bar">
        <button
          type="button"
          className="recipe-search__button"
          onClick={handleButtonClick}
          aria-label={t('accessibility.searchRecipes')}
          aria-expanded={isOpen}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
        </button>
        <input
          ref={inputRef}
          type="text"
          className="recipe-search__input"
          placeholder={t('search.placeholder')}
          value={query}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          aria-label={t('accessibility.searchRecipes')}
          tabIndex={isOpen ? 0 : -1}
        />
      </div>
      <SearchDropdown
        results={results}
        isLoading={isSearching}
        isOpen={isOpen && isDropdownOpen}
        onClose={() => setIsDropdownOpen(false)}
        onResultClick={close}
        selectedIndex={selectedIndex}
      />
    </div>
  );
};

export default RecipeSearch;
