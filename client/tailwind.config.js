/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#2563EB', // Blue 600
                secondary: '#1E40AF', // Blue 800
                accent: '#3B82F6', // Blue 500
                background: '#F8FAFC', // Slate 50
                surface: '#FFFFFF',
                text: '#0F172A', // Slate 900
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
