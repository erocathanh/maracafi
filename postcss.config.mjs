/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    'tailwindcss': {},  // <--- Thêm dấu nháy vào đây
    'autoprefixer': {}, // <--- Thêm dấu nháy vào đây
  },
};

export default config;