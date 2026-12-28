import React, { useEffect, useRef } from 'react';
import './TopControls.css';
import { themeConfig } from '../data/themeConfig';
import { useTranslation } from '../hooks/useTranslation';

const TopControls = ({ 
  currentTheme, 
  isAccordionOpen, 
  onAccordionToggle, 
  isMuted, 
  onMuteToggle, 
  isHidden = false,
}) => {
  const { t, currentLanguage } = useTranslation('common');
  const accordionRef = useRef(null);

  // The theme text is a popup: close it with a click outside or the Esc key
  useEffect(() => {
    if (!isAccordionOpen) return undefined;
    const onDown = (event) => {
      if (accordionRef.current && !accordionRef.current.contains(event.target)) {
        onAccordionToggle();
      }
    };
    const onKey = (event) => {
      if (event.key === 'Escape') onAccordionToggle();
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [isAccordionOpen, onAccordionToggle]);

  const getThemeDescription = (themeName) => {
    const theme = themeConfig.find(t => t.name === themeName);
    
    if ((currentLanguage === 'ko' || currentLanguage === 'ko-KR') && theme?.koreanDescription) {
      return theme.koreanDescription;
    }
    return theme?.description || "Experience the authentic Korean dining atmosphere.";
  };

  const getThemeDisplayName = (themeName) => {
    const theme = themeConfig.find(t => t.name === themeName);
    if (!theme) return themeName;
    if (currentLanguage === 'ko' || currentLanguage === 'ko-KR') {
      return theme.koreanName || theme.name;
    }
    return theme.name;
  };

  return (
    <div className={`top-controls ${isHidden ? 'top-controls--hidden' : ''}`}>
      <div className="top-controls-group">
        <div className="theme-accordion" ref={accordionRef}>
          <button 
            className="theme-accordion-button"
            onClick={onAccordionToggle}
            aria-label={`${isAccordionOpen ? t('accessibility.collapse') : t('accessibility.expand')} ${t('accessibility.themeInfo')}`}
            aria-expanded={isAccordionOpen}
          >
            <div className="theme-title-section">
              <img src="/icons/jeena-logo.svg" alt="" className="theme-title-logo" />
              <h2 className="theme-title">{getThemeDisplayName(currentTheme.name)}</h2>
            </div>
          </button>
          
          <div className={`theme-description ${isAccordionOpen ? 'open' : ''}`} role="dialog" aria-hidden={!isAccordionOpen}>
            <button
              type="button"
              className="theme-description-close"
              onClick={onAccordionToggle}
              aria-label="Close"
              tabIndex={isAccordionOpen ? 0 : -1}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
            <h3 className="theme-description-title">{getThemeDisplayName(currentTheme.name)}</h3>
            <p>{getThemeDescription(currentTheme.name)}</p>
          </div>
        </div>

        <button
          type="button"
          className={`sound-toggle ${isMuted ? 'muted' : ''}`}
          onClick={() => onMuteToggle(!isMuted)}
          aria-label={isMuted ? t('buttons.unmute') : t('buttons.mute')}
          aria-pressed={!isMuted}
        >
          {isMuted ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/>
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/>
            </svg>
          )}
        </button>
      </div>
    </div>
  );
};

export default TopControls;
