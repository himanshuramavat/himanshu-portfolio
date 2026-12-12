/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.json",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#F8F7F4',
        ink: '#141413',
        stoneMuted: '#57534E',
        hairline: '#E7E5E0',
        slateAccent: '#3B5B84',
        lightHover: '#EFECE6',
        darkHover: '#1B1B19',
        darkTheme: '#141413',
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
    },
  },
  darkMode: 'selector',
  plugins: [],
};
