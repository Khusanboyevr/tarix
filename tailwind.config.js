/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'history-gold': '#C5A059',
                'history-burgundy': '#4A0E0E',
                'history-slate': '#2C3E50',
                'history-parchment': '#FDF5E6',
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'],
                sans: ['Inter', 'sans-serif'],
            },
            backgroundImage: {
                'parchment-texture': "url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')",
            }
        },
    },
    plugins: [],
}
