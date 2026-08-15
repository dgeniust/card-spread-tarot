# Trải Bài Tarot (Tarot Spread Component)

[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)](https://www.framer.com/motion/)

Dự án này là một React component mô phỏng giao diện trải bài Tarot. Mục tiêu chính là xây dựng một UI có tính tương tác cao, tập trung vào việc tối ưu hóa các hiệu ứng chuyển động (animation) để đảm bảo trải nghiệm mượt mà, không bị giật lag khi người dùng thao tác.

## Tính năng chính

*   **Hiệu ứng xòe bài (Fan Spread):** Các lá bài được sắp xếp thành hình vòng cung thông qua việc tính toán tọa độ và góc xoay tự động dựa trên tổng số lá bài.
*   **Tương tác lướt (Smooth Hover):** Phản hồi ngay lập tức khi người dùng đưa chuột qua lại giữa các lá bài nhờ việc cấu hình Spring Physics.
*   **Rút bài (Shared Layout Animation):** Chuyển động mượt mà từ bộ bài chung lên vị trí ô chứa (slot) đã chọn.
*   **Tự động sắp xếp (Auto-Reflow):** Khi một lá bài được rút khỏi bộ, các lá còn lại tự động tính toán lại vị trí và dịch chuyển để lấp đầy khoảng trống.
*   **Chức năng gom bài (Reset):** Khôi phục trạng thái ban đầu của toàn bộ component một cách đồng bộ.

## Công nghệ sử dụng

*   **[React (TSX)](https://react.dev/):** Xây dựng cấu trúc component và quản lý state.
*   **[Tailwind CSS](https://tailwindcss.com/):** Hỗ trợ việc thiết kế giao diện (styling) nhanh chóng.
*   **[Framer Motion](https://www.framer.com/motion/):** Xử lý toàn bộ logic animation, bao gồm layout transition và hover states.
*   **[Lucide React](https://lucide.dev/):** Hiển thị các icon tĩnh.

## Cài đặt và sử dụng

1. **Clone repository:**
   ```bash
   git clone https://github.com/dgeniust/card-spread-tarot.git
   cd card-spread-tarot
2. **Install:**
   ```bash
   npm i
3. **Run:**
   ```bash
   npm run dev
   http://localhost:5173
