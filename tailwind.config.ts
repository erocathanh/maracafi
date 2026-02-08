// 1. Import kiểu dữ liệu từ chính thư viện tailwindcss (Không dùng "next" hay "mjs" nữa)
import type { Config } from "tailwindcss";

const config: Config = {
  // 2. THE SCANNER (Quan trọng nhất): Chỉ định nơi chứa code
  content: [
    // Dấu ./ nghĩa là "từ chỗ này". ** nghĩa là "mọi thư mục con". *. nghĩa là "mọi tên file".
    "./app/**/*.{js,ts,jsx,tsx,mdx}",      // Quét folder app (Nơi chứa page.tsx của bạn)
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",    // Quét folder pages (Nơi chứa Home cũ)
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // Quét folder components (Nếu sau này tạo thêm)
  ],

  // 3. THE PALETTE (Bảng màu)
  theme: {
    // Dùng "extend" để GIỮ LẠI các màu mặc định, chỉ THÊM màu mới.
    // Nếu bạn bỏ chữ extend, Tailwind sẽ xóa hết màu đỏ, xanh... mặc định.
    extend: {
      colors: {
        // Định nghĩa lại biến màu hệ thống (để sửa lỗi vỡ layout lúc nãy)
        background: "var(--background)",
        foreground: "var(--foreground)",
        
        // Ghi đè màu "yellow" thành Gold Luxury
        yellow: {
          50: '#FDF8F6',
          100: '#F2E8E5',
          200: '#EADDD7', // Dùng cho gradient nhạt
          300: '#E0CEC7',
          400: '#D2BAB0', // Dùng cho gradient đậm
          500: '#d4af37', // <--- MÀU CHÍNH (Gold)
          600: '#AA8C2C',
          700: '#806921',
          800: '#554616',
          900: '#2B230B',
          950: '#171305',
        },
      },
    },
  },
  plugins: [],
};

export default config;