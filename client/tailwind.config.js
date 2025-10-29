import daisyui from "daisyui";

/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      backgroundImage: {
        'gradient-purple-blue': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'gradient-purple-pink': 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'gradient-cosmic': 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #ff6b6b 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        'gradient-dark-purple': 'linear-gradient(135deg, #2d1b69 0%, #11998e 100%)',
        'btn-primary': 'linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%)',
        'btn-secondary': 'linear-gradient(135deg, #6b7280 0%, #4b5563 100%)',
        'btn-danger': 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      },
    },
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        notepad: {
          "primary": "#8b5cf6",
          "secondary": "#a855f7", 
          "accent": "#c084fc",
          "neutral": "#1f2937",
          "base-100": "#111827",
          "base-200": "#1f2937",
          "base-300": "#374151",
          "base-content": "#f9fafb",
          "info": "#60a5fa",
          "success": "#34d399", 
          "warning": "#fbbf24",
          "error": "#f87171",
        },
      },
    ],
  },
}

