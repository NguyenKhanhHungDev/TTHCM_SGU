# Học Tập & Phòng Thi Thử — Tư Tưởng Hồ Chí Minh (Chuẩn Cấu Trúc SGU)

Ứng dụng web gồm **màn hình chọn chế độ** và **2 không gian chuyên biệt, chuyển đổi 1 chạm** dành cho môn **Tư tưởng Hồ Chí Minh** tại **Trường Đại học Sài Gòn (SGU)**:
- **Màn hình Chọn chế độ (`index.html`):** Giao diện 2 thẻ lớn rõ ràng ngay khi vào web (*Học & Ôn tập* vs *Phòng thi thử A4*), hiển thị tiến độ học tập và trạng thái bài thi đang làm dở từ `localStorage`, kèm các nút đi thẳng vào Flashcard hoặc Đề thật SGU 102.
- **Trang Học Tập & Ôn Tập (`study.html`):** Giao diện học toàn màn hình gồm 7 khu vực — Kiến thức cốt lõi 6 chương (kèm công thức nhớ 30s, 7 bảng & tick *Đã vững* từng chuyên đề), **64 Flashcard lật thẻ**, **123 câu trắc nghiệm luyện theo từng chương (chấm & giải thích ngay)**, 42 từ khóa, 22 cặp bẫy, 10 mẹo gỡ bí, Tự luận 250 từ và **Checklist nắm vững & Cổ vũ 6 cấp bậc**.
- **Phòng Thi Thử A4 (`exam.html`):** Môi trường **thi thật nghiêm túc 100%** — bỏ bảng tra tài liệu và ẩn nhãn nguồn/chương khi đang làm bài; tờ giấy thi A4 SGU, đồng hồ 60/30 phút, tô phiếu `× / ⊗ / ■`, nộp bài mới mở đáp án mực đỏ, lời giải thích & chấm Tự luận chế độ *Giáo viên khó tính 9+*.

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
- **Bộ 23 mã đề tích hợp sẵn + Thanh chuyển đề nhanh 1 chạm (ưu tiên Cuối kỳ) & Trộn đề ngẫu nhiên:**
  - **16 Đề Cuối kỳ chuẩn SGU (60 phút — 6 câu P1 + 3 bài đọc P2 + 1 tự luận P3):**
    - *3 Đề thật SGU (ảnh chụp & PDF gốc):*
      - `TTHCM 102` — Đề thi thật HK1 2022–2023 SGU.
      - `TTHCM 101` — Khôi phục nguyên bản Mã đề 101 SGU (6 câu P1 gốc + 3 bài đọc gốc gồm CNXH, Khái niệm TTHCM, Chánh cương vắn tắt 1930 + tự luận gốc).
      - `TTHCM 202` — Tổng hợp Đề 2 cuối kỳ SGU đủ 3 bài đọc.
    - *9 Đề luyện mô phỏng tổng hợp từ đề/tài liệu ôn tập & slide thảo luận SGU:*
      - `TTHCM 304` — Đề chuyên sâu các cặp khái niệm dễ nhầm 6 chương.
      - `TTHCM 305` — Thực chiến SGU #1 (Thầy bói xem voi, Thời kỳ quá độ, Trường Dục Thanh, Biển đảo).
      - `TTHCM 306` — Thực chiến SGU #2 (Tránh lý luận suông, Ưu điểm CN Mác, Cần Vương 1858, CNH–HĐH).
      - `TTHCM 307` — Thực chiến SGU #3 (Đảng cầm quyền 1945–1969, Ưu điểm Nho giáo, Phẩm chất cá nhân HCM).
      - `TTHCM 308` — Thực chiến SGU #4 (Slide Tự luận Ch.4: Vai trò lãnh đạo duy nhất của ĐCSVN vs luận điệu đa đảng).
      - `TTHCM 309` — Thực chiến SGU #5 (Slide Tự luận Ch.5: Kết hợp sức mạnh dân tộc & sức mạnh thời đại).
      - `TTHCM 310` — Thực chiến SGU #6 (Slide Tự luận Ch.6: Bồi dưỡng thế hệ trẻ & công dân toàn cầu).
      - `TTHCM 311` — Luyện đề cương SGU 2023–2024 #1 (Bài đọc Cần–kiệm–liêm–chính, Đại đoàn kết, Nhà nước của dân/do dân/vì dân & tự luận Phòng chống tiêu cực).
      - `TTHCM 312` — Luyện đề cương SGU 2023–2024 #2 (Di chúc 1969, Phật giáo, Đảng là đạo đức văn minh & tự luận UNESCO 1987).
    - *2 Đề luyện mô phỏng · theo SĐTD Chương 1–6 (phủ kín 6 nhánh kiến thức trọng tâm trên Sơ đồ tư duy):*
      - `TTHCM 313` — Đề luyện mô phỏng theo SĐTD #1 (3 nhóm phương pháp nghiên cứu Ch.1, tinh hoa văn hóa phương Tây, 4 đặc trưng XH XHCN, nguyên tắc tập thể lãnh đạo–cá nhân phụ trách, 3 phương thức xây dựng đại đoàn kết, văn hóa phục vụ quần chúng nhân dân).
      - `TTHCM 314` — Đề luyện mô phỏng theo SĐTD #2 (Cơ sở PPL CNDVBC/CNDVLS, Giá trị TTHCM đối với CMVN & nhân loại, 3 điều kiện bảo đảm mối quan hệ ĐLDT & CNXH, Nhà nước hợp hiến hợp pháp & Đảng là đạo đức/văn minh, 3 phương thức xây dựng đại đoàn kết, mối quan hệ văn hóa–chính trị–kinh tế–xã hội).
    - *2 Đề luyện mô phỏng · theo Giáo án SGU 2025–2026 (trích xuất từ 6 file bài giảng `.ppt` trong `giáo án TT HCM.rar`):*
      - `TTHCM 315` — Theo Giáo án SGU 2025–2026 #1 (Tư tưởng *Thân dân* cụ Nguyễn Sinh Sắc, *Tự do… độc lập*, hình tượng CN Mác–Lênin *Trí khôn & Bàn chỉ nam*, Báo *Người cùng khổ* & 12 chương *Bản án CĐTD Pháp*, Mâu thuẫn cơ bản TKQĐ, Câu chuyện *Chiếc đồng hồ* 1954).
      - `TTHCM 316` — Theo Giáo án SGU 2025–2026 #2 (Quan điểm lịch sử–cụ thể, tác động thời kỳ trước 1911, *Quốc hội* — cơ quan quyền lực cao nhất, lực lượng nòng cốt đoàn kết quốc tế, *“cán bộ tốt hay kém”*, định nghĩa *Lý luận*, phân biệt *Dân là chủ* vs *Dân làm chủ* & 8 chữ *“Đoàn kết toàn dân, phụng sự Tổ quốc”*).
  - **7 Đề Kiểm tra Giữa kỳ thật SGU (30 phút — 4 câu P1 + 2 bài đọc P2 + 1 tự luận P3):**
    - `TTHCM 01 (GK)` → `TTHCM 04 (GK)`, `TTHCM 2024 (GK)` (11/2024), `TTHCM 06 (GK)` (bản Studocu phổ biến nhất), và `TTHCM 07 (GK)` (tự luận Ưu điểm nguồn nhân lực).
  - **Trọn bộ tủ Tự luận từ 3 slide thảo luận Chương 1–6 (có nút đổi câu Tự luận trực tiếp ngay trên Phần 3):** Đủ toàn bộ các câu hỏi thảo luận giảng viên SGU kèm Rubric 2,5đ và bài viết mẫu ~220 từ (Tâm đắc nhất, Khách quan vs Chủ quan, Phẩm chất cá nhân, So sánh xây dựng CNXH, Đa đảng đối lập, Suy thoái đạo đức, Phòng chống tiêu cực, Nhà nước pháp quyền, Biển đảo, Sức mạnh dân tộc & quốc tế, UNESCO 1987, Thế hệ trẻ & Công dân toàn cầu, Văn hóa nền tảng/động lực, Nguồn nhân lực).
  - **Tạo đề ngẫu nhiên (Chuẩn Cuối kỳ SGU):** Rút ngẫu nhiên từ toàn bộ kho câu hỏi Phần 1 đủ 6 chương, các bài đọc hiểu độc lập và toàn bộ kho đề tự luận, tự đảo thứ tự đáp án A/B/C/D (chọn 45 hoặc 60 phút).
- **Trang Học Tập & Ôn Tập độc lập (`study.html`) kết nối 1 chạm với Phòng Thi A4 (`index.html`):**
  - Thanh chuyển chế độ **`Học & Ôn tập` ↔ `Phòng thi A4`** nằm cố định trên đầu cả 2 trang; cột trái có thanh tiến độ đồng bộ, mục lục 6 khu vực và nút mở thẳng vào các mã đề trọng tâm (`?exam=ck-102`, `?exam=ck-315`, `?exam=ck-313`, `?exam=random`).
  - **01 · Kiến thức cốt lõi 6 chương (Giáo trình 2021 + 6 SĐTD + 6 Giáo án SGU 2025–2026):** Mỗi chương mở đầu bằng **Mẹo thuộc lòng 30 giây**, phân mục I/II/III rõ ràng, 7 bảng đối chiếu trực quan và hộp *Chi tiết đinh hay ra trực tiếp*.
  - **02 · Luyện 64 Flashcard lật thẻ chủ động:** Gồm 42 thẻ từ khóa + 22 thẻ cặp bẫy SGU, hỗ trợ lọc theo chương / bẫy / chưa thuộc, trộn thẻ, phím tắt `Space` / `←` / `→` và lưu tiến độ đã thuộc vào `localStorage`.
  - **03 · 42 Từ khóa “Nhìn thấy → Chốt ngay” & Bảng 22 cặp khái niệm hay bẫy** (đối chiếu trực tiếp từ ảnh đề chấm tay mực đỏ SGU & 6 giáo án).
  - **04 · Playbook gỡ bí khi chưa chắc đáp án:** Lưu đồ 30 giây 4 bước, **10 chiến thuật loại trừ kèm ví dụ câu hỏi thật A/B/C/D giải từng bước**, và **mổ xẻ thực chiến 1 Bài đọc hiểu 3 bậc (Nhận biết → Thông hiểu → Vận dụng)**.
  - **05 · Tự luận 250 từ (2,5đ):** Khung 4 bước + **giải phẫu màu 1 bài viết mẫu 243 từ đạt 2,5/2,5đ** + **bản đồ 10 nhóm đề tủ SGU** + bộ cụm từ nối + 6 câu trích dẫn vạn năng.
  - **06 · Checklist ôn cấp tốc 26 mục** (3 chặng) tự đồng bộ tiến độ giữa cả 2 trang qua `localStorage`, kèm nút **In Cẩm nang** chuẩn khổ A4.
- **Hỗ trợ làm bài & tự chấm:**
  - Đồng hồ đếm ngược có cảnh báo 5 phút cuối và tạm dừng.
  - **Bút dạ quang** nhấp tô sáng từ khóa trực tiếp trên các đoạn trích Phần 2.
  - Giấy kẻ dòng cho Phần 3 kèm **bộ đếm từ trực tiếp (`0 / 250 từ`)** và tự động lưu bài vào `localStorage`.
  - **Chấm tự động cả 3 phần (10,0 điểm):** Chấm tự động Phần 1 + Phần 2 kèm giải thích theo giáo trình, **tự động chấm Phần 3 Tự luận (2,5đ)** theo 3 tiêu chí Rubric SGU (độ dài ≤ 250 từ, độ phủ luận điểm, trích dẫn HCM, liên hệ sinh viên + phiếu góp ý chi tiết & nút **Sửa bài & chấm lại**), điền thẳng điểm mực đỏ vào khung **Tổng điểm** và vẫn cho phép chỉnh tay mức điểm trên Rubric nếu muốn.
  - Hỗ trợ **In A4 (`window.print()`)** xuất ra bản in sạch đẹp.

## Cách sử dụng

### 1. Chạy trực tiếp trên máy
Không cần cài đặt thư viện hay bước build:
- Mở trực tiếp file `index.html` (Màn hình chọn 2 chế độ), `study.html` (Trang học & ôn tập) hoặc `exam.html` (Phòng thi thử A4) bằng trình duyệt bất kỳ, **hoặc**
- Chạy máy chủ cục bộ:
  ```bash
  python3 -m http.server 8765
  ```
  sau đó truy cập `http://localhost:8765` để chọn giữa **Trang Học & Ôn tập** và **Phòng Thi Thử A4**.

### 2. Triển khai bằng GitHub Pages
Trong trang GitHub của kho lưu trữ này, vào **Settings → Pages**, chọn **Source: Deploy from a branch**, nhánh `main`, thư mục `/ (root)` để mở trực tuyến trên mọi thiết bị.

## Cấu trúc thư mục

```text
.
├── index.html                         # Màn hình Chọn chế độ (2 thẻ lớn: Học & Ôn tập vs Phòng thi thử A4)
├── portal.js                          # Hiển thị tiến độ học / trạng thái bài đang làm dở trên màn hình chọn chế độ
├── study.html                         # Trang Học Tập & Ôn Tập toàn màn hình (6 chương, 64 Flashcard, bẫy, mẹo, checklist)
├── study.js                           # Logic Trang học tập: 6 khu vực, 64 Flashcard lật thẻ (Space/←/→), tìm kiếm & tiến độ
├── exam.html                          # Phòng Thi Thử A4 SGU (tờ đề thi chuẩn + thanh điều khiển phòng thi)
├── app.js                             # Logic Phòng thi: tô phiếu ×/⊗/■, đồng hồ, dạ quang, chấm điểm & hỗ trợ ?exam=
├── styles.css                         # Thiết kế màn hình chọn chế độ, thanh chuyển nhanh, giấy thi A4, Flashcard & bản in A4
├── exam-data.js                       # Ngân hàng 23 mã đề chuẩn SGU (16 CK + 7 GK) + kho tự luận Chương 1–6
├── essay-grader-rules.js              # Bộ đáp án chấm tự động chuyên biệt riêng cho từng câu hỏi (25/25 đề Tự luận)
├── study-guide-data.js                # Dữ liệu Cẩm nang kiến thức cần nhớ 6 chương, 42 từ khóa, 22 cặp bẫy & mẹo làm bài
├── Cau_truc_de_thi_cuoi_ky_TTHCM.md   # Tài liệu tổng hợp cấu trúc đề thi cuối kỳ TTHCM SGU
├── ngan-hang-cau-hoi/                 # Kho câu hỏi trích xuất & phân loại đầy đủ theo từng mục/chương
│   ├── README.md                      # Mục lục tổng hợp toàn bộ kho câu hỏi
│   ├── cam-nang-on-thi-va-meo-lam-bai.md # Cẩm nang kiến thức cần nhớ 6 chương, 42 từ khóa, 22 cặp bẫy & mẹo gỡ bí
│   ├── phan-1-trac-nghiem-theo-chuong/# 6 file trắc nghiệm + hỏi-đáp ôn nhanh (Chương 1 → Chương 6)
│   ├── phan-2-doc-hieu-doan-van/      # 3 file bài đọc hiểu phân nhóm theo chương
│   ├── phan-3-tu-luan-va-thao-luan/   # 6 file tự luận & slide thảo luận kèm Rubric + bài mẫu
│   └── bo-de-thi-that-sgu/            # 2 file tổng hợp trọn bộ 16 đề Cuối kỳ & 7 đề Giữa kỳ chuẩn SGU
└── README.md
```
