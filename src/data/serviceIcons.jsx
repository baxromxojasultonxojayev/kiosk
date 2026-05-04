import React from 'react';

export const serviceIcons = {
  // Stable Command Identifiers (Slugs)
  "WATER_ON": () => (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 21.5C14.7614 21.5 17 19.2614 17 16.5C17 13.5 12 7 12 7C12 7 7 13.5 7 16.5C7 19.2614 9.23858 21.5 12 21.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  "TURBO_WATER_ON": () => (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M13 10V3L4 14H11V21L20 10H13Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  "CHEMISTRY_ON": () => (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M10 2V4.5M14 2V4.5M7 3H17M14 11.5L14 17M10 11.5L10 17M8.5 22H15.5C18.5 22 19 20 19 18C19 12 16.5 7 15.5 5.5C15 4.5 14 4.5 13.5 4.5H10.5C10 4.5 9 4.5 8.5 5.5C7.5 7 5 12 5 18C5 20 5.5 22 8.5 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  "SHAMPOO_ON": () => (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="7" cy="7" r="3" stroke="currentColor" strokeWidth="2"/>
      <circle cx="17" cy="5" r="2" stroke="currentColor" strokeWidth="2"/>
      <circle cx="12" cy="14" r="4" stroke="currentColor" strokeWidth="2"/>
      <circle cx="19" cy="16" r="3" stroke="currentColor" strokeWidth="2"/>
    </svg>
  ),
  "WAX_ON": () => (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 8V16M8 12H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
    </svg>
  ),
  "OSMOSIS_ON": () => (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 21.5C14.7614 21.5 17 19.2614 17 16.5C17 13.5 12 7 12 7C12 7 7 13.5 7 16.5C7 19.2614 9.23858 21.5 12 21.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M12 12V17M9 14.5H15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  "WARM_WATER_ON": () => (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 21.5C14.7614 21.5 17 19.2614 17 16.5C17 13.5 12 7 12 7C12 7 7 13.5 7 16.5C7 19.2614 9.23858 21.5 12 21.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M8 10C8 10 9 9 12 9C15 9 16 10 16 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M9 13C9 13 10 12 12 12C14 12 15 13 15 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  ),
  "THRESHOLD_WASH_ON": () => (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M2 17H22L19 11H5L2 17Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      <circle cx="7" cy="19" r="2" stroke="currentColor" strokeWidth="2"/>
      <circle cx="17" cy="19" r="2" stroke="currentColor" strokeWidth="2"/>
    </svg>
  ),
  "SERVICE_MODE": () => (
    <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.5 19C18.8807 19 20 17.8807 20 16.5C20 15.1193 18.8807 14 17.5 14C17.3006 14 17.1075 14.0233 16.9231 14.0673C16.4851 12.3025 14.8911 11 13 11C12.1856 11 11.4394 11.2462 10.8207 11.6695C10.0456 10.0526 8.40191 9 6.5 9C4.01472 9 2 11.0147 2 13.5C2 13.6706 2.00947 13.839 2.02796 14.0049C1.40696 14.3986 1 15.1017 1 15.9C1 17.0598 1.9402 18 3.1 18C3.23842 18 3.37255 17.9866 3.50193 17.9611C4.0886 19.167 5.30573 20 6.72222 20H17.5V19Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),

  // Fallbacks for translatable names (Backward compatibility)
  "Вода": () => serviceIcons["WATER_ON"](),
  "Турбо-вода": () => serviceIcons["TURBO_WATER_ON"](),
  "Активная химия": () => serviceIcons["CHEMISTRY_ON"](),
  "Нано-шампунь": () => serviceIcons["SHAMPOO_ON"](),
  "Воск": () => serviceIcons["WAX_ON"](),
  "Осмос": () => serviceIcons["OSMOSIS_ON"](),
  "Тёплая вода": () => serviceIcons["WARM_WATER_ON"](),
  "Мойка порогов": () => serviceIcons["THRESHOLD_WASH_ON"](),
  "Пена": () => serviceIcons["SERVICE_MODE"](),
};



