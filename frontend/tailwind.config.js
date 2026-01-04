/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF6B35',    // Bright Orange
        secondary: '#06FFA5',  // Fresh Green  
        accent: '#FF006E',     // Hot Pink
        warning: '#FFD23F',    // Sunny Yellow
        success: '#10B981',    // Bright Green
        danger: '#EF4444',     // Bright Red
      }
    }
  },
  plugins: [],
}

