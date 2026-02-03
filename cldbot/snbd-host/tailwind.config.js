/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                brand: {
                    red: '#C10000',
                    'red-dim': 'rgba(193, 0, 0, 0.1)',
                    'red-glow': 'rgba(193, 0, 0, 0.5)',
                    'dark-red': '#8b0000',
                    highlight: '#FF4D4D',
                },
                bg: {
                    dark: '#050505',
                    surface: '#121212',
                    card: '#121212',
                    'card-hover': '#1c1c1c',
                    muted: '#2D2D2D',
                },
                text: {
                    primary: '#E0E0E0',
                    secondary: '#a1a1aa',
                    muted: '#71717a',
                    accent: '#FF4D4D',
                },
                border: {
                    DEFAULT: '#2D2D2D',
                    hover: '#3f3f46',
                    glow: '#C10000',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            },
            animation: {
                float: 'float 6s ease-in-out infinite',
                'pulse-glow': 'pulse-glow 3s infinite ease-in-out',
            }
        },
    },
    plugins: [],
}
