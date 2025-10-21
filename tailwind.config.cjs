/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      fontFamily: {
        'dancing': ['Dancing Script', 'cursive'],
        'inter': ['Inter', 'sans-serif'],
      },
      colors: {
        // Custom bakery palette
        'bakery': {
          'pink': '#f085b0',      // Rosa suave principal
          'dark': '#cc3558',      // Rosa oscuro/burgundy
          'coral': '#f36384',     // Rosa coral
          'cream': '#fffbf8',     // Crema/blanco cálido
        },
        // Alias for easier use
        'primary': {
          50: '#fffbf8',   // cream
          100: '#fef7f3',
          200: '#fdeee6', 
          300: '#fcded1',
          400: '#f9bfab',
          500: '#f36384',  // coral
          600: '#f085b0',  // pink
          700: '#e56a96',
          800: '#cc3558',  // dark
          900: '#b82d4f',
        }
      },
    },
  },
  plugins: [],
}
