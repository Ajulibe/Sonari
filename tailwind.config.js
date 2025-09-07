/** @type {import('tailwindcss').Config} */

const { hairlineWidth } = require('nativewind/theme');

module.exports = {
  content: ['./App.{js,ts,tsx}', './components/**/*.{js,ts,tsx}', './app/**/*.{js,ts,tsx}', "./global.css"],

  darkMode: 'class',

  presets: [require('nativewind/preset')],
  theme: {
    extend: {    
      fontFamily: {
        'sf-pro': ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'SF Pro Text', 'system-ui', 'sans-serif'],
        // Using system fonts for now - Inter Display fonts will be added later
        'inter': ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'system-ui', 'sans-serif'],
        'inter-medium': ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'system-ui', 'sans-serif'],
        'inter-semibold': ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'system-ui', 'sans-serif'],
        'inter-bold': ['-apple-system', 'BlinkMacSystemFont', 'SF Pro Display', 'system-ui', 'sans-serif'],
        // Custom fonts
        'instrument-serif': ['InstrumentSerif-Regular'],
        'instrument-serif-italic': ['InstrumentSerif-Italic'],
      },
      
      borderRadius: {
        // Design system border radius
        'sm':  "5px",
        'md':  "10px",
        'lg':  "15px",
        'xl':  "20px",
        "2xl": "120px",
        "3xl": "300px",
        // Keep existing Apple styles
        'apple': '16px',
        'apple-sm': '12px',
        'apple-lg': '20px',
      },
      
      boxShadow: {  
        'apple': '0 4px 16px 0 rgba(0, 0, 0, 0.12)',
        'apple-lg': '0 8px 32px 0 rgba(0, 0, 0, 0.16)',
      },
      
      spacing: {
        "0.5": "4px",
        "1":   "8px",
        "2":   "16px",
        "3":   "24px",
        "4":   "32px",
        "5":   "40px",
        "6":   "48px",
        "7":   "56px",
        "8":   "64px",
        "9":   "72px",
        "10":  "80px",
        "11":  "88px",
        "12":  "96px",
        "13":  "104px",
        '18': '4.5rem',
        '22': '5.5rem',
      },
      
      colors: {
        // Design system colors
        grey: {
          50:  "#FFFFFF",
          100: "#FBFAF9",
          200: "#F1EDEA",
          300: "#EDEBEE",
          400: "#9D9B9E",
          600: "#B5B5B5",
          700: "#343434",
          800: "#242424",
          900: "#000000",
        },
        red: {
          500: "#FF0000",
        },
        brand: {
          DEFAULT: "#00B2FF",
          blue:   "#00B2FF",
          "blue-10": "rgba(0,178,255,0.10)",
          "blue-20": "rgba(0,178,255,0.20)",
          green:  "#00C978",
          cream:  "#FFCD6C",
        },

        // Semantic aliases via CSS variables
        "text-primary": "var(--text-primary)",
        "text-secondary": "var(--text-secondary)",
        "text-invert": "var(--text-invert)",
        "bg-primary": "var(--bg-primary)",
        "bg-secondary": "var(--bg-secondary)",
        "bg-invert": "var(--bg-invert)",
        "bg-blue": "var(--bg-blue)",
        "border-primary": "var(--border-primary)",
        "border-secondary": "var(--border-secondary)",

        // Keep existing shadcn colors for compatibility
        'border': 'hsl(var(--border))',
        'input': 'hsl(var(--input))',
        'ring': 'hsl(var(--ring))',
        'background': 'hsl(var(--background))',
        'foreground': 'hsl(var(--foreground))',
        primary: {
          'DEFAULT': 'hsl(var(--primary))',
          'foreground': 'hsl(var(--primary-foreground))',
        },
        secondary: {
          'DEFAULT': 'hsl(var(--secondary))',
          'foreground': 'hsl(var(--secondary-foreground))',
        },
        destructive: {
          'DEFAULT': 'hsl(var(--destructive))',
          'foreground': 'hsl(var(--destructive-foreground))',
        },
        muted: {
          'DEFAULT': 'hsl(var(--muted))',
          'foreground': 'hsl(var(--muted-foreground))',
        },
        accent: {
          'DEFAULT': 'hsl(var(--accent))',
          'foreground': 'hsl(var(--accent-foreground))',
        },
        popover: {
          'DEFAULT': 'hsl(var(--popover))',
          'foreground': 'hsl(var(--popover-foreground))',
        },
        card: {
          'DEFAULT': 'hsl(var(--card))',
          'foreground': 'hsl(var(--card-foreground))',
        },
        'brand-blue': 'hsl(var(--brand-blue))',
      },
      borderWidth: {
        hairline: hairlineWidth(),
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  future: {
    hoverOnlyWhenSupported: true,
  },
  plugins: [
    // Semantic utility classes
    function ({ addUtilities }) {
      addUtilities({
        ".text-primary":   { color: "var(--text-primary)" },
        ".text-secondary": { color: "var(--text-secondary)" },
        ".text-invert":    { color: "var(--text-invert)" },

        ".bg-primary":     { backgroundColor: "var(--bg-primary)" },
        ".bg-secondary":   { backgroundColor: "var(--bg-secondary)" },
        ".bg-invert":      { backgroundColor: "var(--bg-invert)" },
        ".bg-blue":        { backgroundColor: "var(--bg-blue)" },

        ".border-primary":   { borderColor: "var(--border-primary)" },
        ".border-secondary": { borderColor: "var(--border-secondary)" },
      });
    },
  ],
};
