/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}"
  ],
  darkMode: false,
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-montserrat)']
      },
      colors: {
        // Semantic theme tokens (mapped to CSS variables)
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))"
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))"
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--foreground))"
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))"
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))"
        },
        border: "hsl(var(--border))",
        ring: "hsl(var(--ring))",

        // Backwards-compat/legacy tokens (kept for now; can be removed after refactor)
        primaryDark: "#004499",
        success: "#00a86b", // enterprise success green
        // Enterprise brand palette
        brand: {
          navy: "#1a237e",
          slate: "#44546a",
          blue: "#0052cc",
          peach: "#F2CAA7",
          brown: "#59362E"
        }
      },
      boxShadow: {
        soft: "0 8px 20px rgba(0, 0, 0, 0.06)",
        card: "0 10px 24px rgba(0, 0, 0, 0.08)"
      },
      backgroundImage: {
        'app-gradient': 'linear-gradient(135deg, #1E2940 0%, #101726 100%)',
        'hero-gradient': 'linear-gradient(135deg, #1E2940 0%, #101726 100%)',
        'cta-gradient': 'linear-gradient(135deg, #1E2940 0%, #101726 100%)'
      },
      keyframes: {
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        'pulse-glow': {
          '0%, 100%': { 
            boxShadow: '0 0 20px rgba(30, 41, 64, 0.4), 0 0 40px rgba(30, 41, 64, 0.2)' 
          },
          '50%': { 
            boxShadow: '0 0 30px rgba(30, 41, 64, 0.6), 0 0 60px rgba(30, 41, 64, 0.4)' 
          }
        },
        'slide-in-right': {
          'from': { 
            opacity: '0',
            transform: 'translateX(100px)'
          },
          'to': { 
            opacity: '1',
            transform: 'translateX(0)'
          }
        }
      },
      animation: {
        'float': 'float 3s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'slide-in-right': 'slide-in-right 0.6s ease-out'
      }
    }
  },
  plugins: []
};


