// utils/helpers.js

// Format number (e.g., 1200 → 1.2k)
export const formatNumber = (num) => {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + "k";
    }
    return num;
  };
  
  // Capitalize first letter
  export const capitalize = (text) => {
    return text.charAt(0).toUpperCase() + text.slice(1);
  };