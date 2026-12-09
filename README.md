# Phòng Thi Thử — Tư Tưởng Hồ Chí Minh (Chuẩn Cấu Trúc SGU)

Ứng dụng web luyện thi trực tiếp môn **Tư tưởng Hồ Chí Minh** mô phỏng đúng định dạng, bố cục tờ giấy thi A4 và quy ước tô phiếu trả lời thực tế của **Trường Đại học Sài Gòn (SGU)**.

## Cấu trúc đề thi được mô phỏng

Đối chiếu chi tiết trong [Cau_truc_de_thi_cuoi_ky_TTHCM.md](./Cau_truc_de_thi_cuoi_ky_TTHCM.md):

| Phần | Dạng câu hỏi | Đề Cuối kỳ (60 phút) | Đề Giữa kỳ (30 phút) | Điểm |
| :--- | :--- | :--- | :--- | :---: |
| **Phần 1** | Trắc nghiệm khách quan (4 đáp án a/b/c/d) | 6 câu (0,5đ/câu — phủ 6 chương) | 4 câu (0,75đ/câu — Chương 1–3) | **3,0đ** |
| **Phần 2** | Đọc hiểu đoạn văn (3 câu/bài đọc) | 3 bài đọc × 3 câu (0,5đ/câu) | 2 bài đọc × 3 câu (0,5 / 0,75 / 1,0đ) | **4,5đ** |
| **Phần 3** | Tự luận ngắn / Viết đoạn văn (~250 từ) | 1 câu | 1 câu | **2,5đ** |
| **Tổng** | | **15 câu TN + 1 tự luận** | **10 câu TN + 1 tự luận** | **10,0đ** |

## Tính năng chính

- **Trình bày chuẩn tờ giấy thi A4 SGU:** Khung tên trường/khoa, bảng điền **Thông tin sinh viên** (Họ tên, MSSV, Mã đề), khung **Phần trả lời của thí sinh**, ô **Chữ kí CBCT** và khung **Phần ghi của cán bộ chấm thi / Tổng điểm**.
- **Quy ước tô phiếu SGU 3 trạng thái:**
  - Nhấp chọn đáp án: đánh dấu `×` bằng mực xanh.
  - Đổi đáp án: ô cũ tự động **khoanh tròn (`⊗`)** để hủy chọn.
  - Chọn lại ô đã hủy: **tô đen cả ô (`■`)**.
  - Đồng bộ hai chiều giữa bảng tô phiếu ở đầu trang và từng câu hỏi bên dưới.
- **Bộ đề tích hợp sẵn & Trộn đề ngẫu nhiên:**
  - `TTHCM 102` — Đề thi thật HK1 2022–2023 SGU (Cuối kỳ, 60 phút).
  - `TTHCM 202` — Tổng hợp Đề 2 cuối kỳ SGU (đủ 3 bài đọc, 60 phút).
  - `TTHCM 101` — Đề chuẩn cuối kỳ 6 chương + đề tự luận gốc Mã đề 101 (60 phút).
  - `TTHCM 304` — Đề luyện chuyên sâu các cặp khái niệm dễ nhầm (60 phút).
  - `TTHCM 02 (GK)` — Nguyên bản Đề Kiểm tra Giữa kỳ SGU (30 phút).
  - **Tạo đề ngẫu nhiên (Chuẩn Cuối kỳ SGU):** Rút 1 câu/chương cho Phần 1, 3 bài đọc khác nhau, 1 đề tự luận và đảo thứ tự đáp án A/B/C/D (chọn 45 hoặc 60 phút).
- **Hỗ trợ làm bài & tự chấm:**
  - Đồng hồ đếm ngược có cảnh báo 5 phút cuối và tạm dừng.
  - **Bút dạ quang** nhấp tô sáng từ khóa trực tiếp trên các đoạn trích Phần 2.
  - Giấy kẻ dòng cho Phần 3 kèm **bộ đếm từ trực tiếp (`0 / 250 từ`)** và tự động lưu bài vào `localStorage`.
  - Chấm tự động Phần 1 + Phần 2 kèm giải thích theo giáo trình, điền điểm mực đỏ vào khung **Tổng điểm** và mở **Biểu điểm tự chấm Phần 3 (Rubric 2,5đ)** + **Bài viết mẫu tham khảo**.
  - Hỗ trợ **In A4 (`window.print()`)** xuất ra bản in sạch đẹp.

## Cách sử dụng

### 1. Chạy trực tiếp trên máy
Không cần cài đặt thư viện hay bước build:
- Mở trực tiếp file `index.html` bằng trình duyệt bất kỳ, **hoặc**
- Chạy máy chủ cục bộ:
  ```bash
  python3 -m http.server 8765
  ```
  sau đó truy cập `http://localhost:8765`.

### 2. Triển khai bằng GitHub Pages
Trong trang GitHub của kho lưu trữ này, vào **Settings → Pages**, chọn **Source: Deploy from a branch**, nhánh `main`, thư mục `/ (root)` để mở trực tuyến trên mọi thiết bị.

## Cấu trúc thư mục

```text
.
├── index.html                         # Bố cục tờ đề thi A4 SGU và thanh điều khiển phòng thi
├── styles.css                         # Thiết kế giao diện giấy thi, mực bút xanh/đỏ, responsive & bản in A4
├── exam-data.js                       # Ngân hàng 5 mã đề chuẩn SGU và bài đọc bổ sung cho bộ trộn đề
├── app.js                             # Logic tô phiếu ×/⊗/■, đồng hồ, dạ quang, đếm từ, chấm điểm & lưu trữ
├── Cau_truc_de_thi_cuoi_ky_TTHCM.md   # Tài liệu tổng hợp cấu trúc đề thi cuối kỳ TTHCM SGU
└── README.md
```
