# 🍊 Dự Án: Fruitie Buddie
> **"Nông sản Việt – Khí chất riêng"**

## 📖 Tầm Nhìn & Thông Điệp (The Vibe)
- **Concept:** Fruitie Buddie không chỉ bán trái cây sấy — mà bán *trải nghiệm*. Người dùng được thu hút bởi giao diện 3D tương tác ngay từ trang chủ, sau đó được dẫn dắt vào quy trình **Mix & Match** cá nhân hóa chuyên sâu.
- **Vibe tổng thể:** Trẻ trung, hiện đại, mang chiều sâu thị giác (CSS 3D, hiệu ứng parallax, mô hình sản phẩm xoay được). Cảm giác khi vào web phải giống như bước vào một cửa hàng trái cây cao cấp nhưng vẫn gần gũi.
- **Target Audience:** Giới trẻ, dân văn phòng quan tâm đến sức khỏe, thích sự tiện dụng và yêu cái đẹp.

---

## 🎨 Design System & 3D UI

### Bảng Màu (Color Palette)
| Token              | Mã màu     | Vai trò                                      |
|--------------------|-----------|----------------------------------------------|
| Primary Orange     | `#F57C00` | Năng lượng, CTA chính, logo accent           |
| Orange Hover       | `#E65100` | Trạng thái hover/click cho CTA               |
| Fresh Green        | `#4CAF50` | Tự nhiên – tên sản phẩm, header, tag        |
| Green Hover        | `#388E3C` | Trạng thái hover cho nút xanh                |
| Background         | `#FAFAFA` | Nền trắng ngà nhẹ nhàng                      |
| Text Color         | `#2d2b2a` | Màu chữ chính                                |
| Text Muted         | `#555`    | Chữ phụ, mô tả                              |
| Border             | `#e0d5c0` | Viền thẻ, đường chia                         |

### Hiệu Ứng 3D Tương Tác
Dự án sử dụng **3 engine hiệu ứng** được viết bằng Vanilla JS (nằm trong `data.js`):

1. **`Tilt3D`** — Thẻ sản phẩm và step card nghiêng theo hướng con trỏ chuột (`rotateX`, `rotateY`), kèm lớp **glare** (ánh sáng lướt qua bề mặt).
2. **`Parallax`** — Các biểu tượng trang trí (lemon, apple, leaf…) trong Hero banner dịch chuyển theo con trỏ ở các tốc độ khác nhau (`data-depth`) tạo cảm giác chiều sâu.
3. **`InteractiveStage3D`** — Engine xoay 3D kiểu "turntable": người dùng **kéo/drag** để xoay mô hình sản phẩm (hộp trái cây CSS 3D) quanh trục X/Y. Hỗ trợ:
   - Auto-spin chậm khi không tương tác (`data-auto-spin`).
   - Góc xoay ban đầu tùy chỉnh (`data-initial-x`, `data-initial-y`).
   - Pointer capture để kéo mượt cả trên mobile.

### Font chữ
- **Inter** (Google Fonts) — wght 400..800.
- **Font Awesome 6.5** — Icon set.

---

## 🗺️ Luồng Trải Nghiệm Khách Hàng (User Flow)

### 1. Trang Chủ (`index.html`) — Khám phá & Gây thèm muốn
- **Hero Banner:**
  - Slogan "Ăn vặt thông minh – Cùng Fruitie Buddie".
  - 3 badge USP: 100% Tự nhiên · Không chất bảo quản · Tự do Mix & Match.
  - Nút CTA "Tạo Combo Ngay" dẫn sang trang Mix & Match.
  - **Mô hình hộp 3D xoay được** (`hero-stage`) gồm 6 mặt hộp CSS + 3 chip trái cây bay lơ lửng.
  - **5 biểu tượng parallax** nổi xung quanh, dịch chuyển theo chuột.
- **Product Showcase:**
  - Danh sách sản phẩm dạng **Grid**, mỗi sản phẩm hiển thị **mô hình hộp 3D tương tác** (`product-stage`) thay vì hình ảnh phẳng.
  - Mỗi card hiển thị: Mô hình 3D xoay được, tên, mô tả, khối lượng gốc, giá gốc, đơn giá/100g.
  - Thẻ đặc biệt **"Tự Mix & Match"** sử dụng hiệu ứng `Tilt3D` (nghiêng theo chuột) thay vì stage xoay.
  - Mỗi mô hình 3D được gán **theme màu** theo loại trái cây (`mango`, `pineapple`, `kiwi`).

### 2. Trang Mix & Match (`product.html`) — Tùy chỉnh Combo
Khi click vào sản phẩm, người dùng được chuyển đến màn hình tùy chỉnh qua **4 bước**:

- **Step 1 — Chọn khối lượng tổng:** 300g / 500g / 1000g (nút tròn bo).
- **Step 2 — Chia hộp:** Chọn cách chia có sẵn hoặc nhập tùy chỉnh (VD: `200,100`). Hệ thống kiểm tra tổng phải khớp.
- **Step 3 — Chọn trái cây cho từng hộp:** Click vào lưới hình ảnh sản phẩm (hiển thị ảnh thực + giá/100g). Viền xanh lá + checkmark khi chọn.
- **Step 4 — Chọn bao bì:** Render động từ `products.json` → mảng `packaging`. Hiển thị ảnh minh họa, tên, giá phụ thu.

**Sidebar phải (Sticky):**
- **3D Preview Card** — Mô hình 3D của combo đang phối, thay đổi real-time theo lựa chọn:
  - Đổi kiểu package (pouch ↔ gift box kèm ribbon).
  - Hiển thị số hộp, khối lượng.
  - "Fruit cloud" bay quanh thay đổi theo trái cây đã chọn.
- **Hóa đơn tạm tính** — Khối lượng, số hộp, chi tiết từng hộp, bao bì, tổng tiền.
- Nút **"CHỐT ĐƠN"** → Lưu vào `localStorage` → Chuyển sang trang Admin.

### 3. Trang Admin (`admin.html`) — Quản lý đơn hàng nội bộ
- Bảng danh sách đơn hàng lấy từ `localStorage`.
- Nút **"Xuất File CSV"** — tải file CSV (UTF-8 BOM) gồm: STT, ngày đặt, khối lượng, số hộp, bao bì, tổng tiền, chi tiết hộp.
- Nút **"Xóa dữ liệu"** — xóa toàn bộ giỏ hàng trong session.

---

## 🛠 Tech Stack
| Thành phần         | Công nghệ                                                |
|--------------------|----------------------------------------------------------|
| **Giao diện**      | HTML5, CSS3 (Flexbox, Grid, `preserve-3d`, CSS Variables) |
| **Logic**          | Vanilla JavaScript (ES6+), không framework               |
| **3D Engine**      | CSS 3D Transforms + JS Pointer Events (tự viết)         |
| **Dữ liệu**       | `data/products.json` + `products-data.js` (inline fallback) |
| **Lưu trữ phiên**  | `localStorage` (giỏ hàng xuyên suốt các trang)          |
| **Xuất dữ liệu**   | Client-side CSV export (Blob + download)                 |
| **Typography**     | Google Fonts (Inter)                                      |
| **Icons**          | Font Awesome 6.5.1 (CDN)                                 |

### Chiến lược load dữ liệu
- `products-data.js` được load **trước** `data.js`, gán dữ liệu vào `window.__FRUITIE_DATA__`.
- `data.js` (module `State`) ưu tiên đọc từ `window.__FRUITIE_DATA__` (đồng bộ, nhanh). Nếu không có mới fallback sang `fetch('data/products.json')`.
- Điều này đảm bảo trang hoạt động tốt cả khi mở trực tiếp bằng `file://` (không cần server).

---

## 📂 Cấu Trúc Thư Mục

```text
fruitie-buddie/
│
├── index.html                  # Trang chủ: Hero 3D + Product Showcase
├── product.html                # Mix & Match: 4 bước + 3D Preview + Hóa đơn
├── admin.html                  # Quản lý đơn hàng + Xuất CSV
├── origin.html                 # Truy xuất nguồn gốc + Hiển thị nhà cung cấp
├── readme.md                   # Tài liệu dự án (file này)
│
├── assets/
│   ├── css/
│   │   ├── style.css           # CSS chung (Variables, Header, 3D Stage base)
│   │   ├── home.css            # Hero parallax, Product grid, 3D card, Footer
│   │   └── combo.css           # Builder steps, Topping grid, Summary, 3D Preview
│   │
│   ├── js/
│   │   ├── products-data.js    # Inline data (window.__FRUITIE_DATA__) — fallback
│   │   ├── data.js             # State manager + Tilt3D + Parallax + InteractiveStage3D engines
│   │   ├── home.js             # Render sản phẩm trang chủ + buildProductStage()
│   │   ├── combo.js            # Logic Mix & Match 4 bước + Live 3D Preview
│   │   ├── admin.js            # Render bảng đơn hàng + Xuất CSV
│   │   ├── origin-data.js      # Dữ liệu nhà cung cấp trái cây
│   │   └── origin.js           # Render UI trang truy xuất nguồn gốc
│   │
│   └── images/                 # Thư mục chứa ảnh sản phẩm & bao bì
│       ├── logo-web.webp
│       ├── qr-momo.jpg
│       ├── qr-nganh-hang.jpg
│       ├── xoai-say.webp
│       ├── thom-say.webp
│       ├── kiwi-say.webp
│       ├── mit-say.webp
│       ├── chuoi-say.webp
│       ├── khoai-lang-say.webp
│       ├── thap-cam-say.webp
│       ├── tui-zip.webp
│       └── hop-sinh-nhat.webp
│
└── data/
    └── products.json           # Dữ liệu sản phẩm & bao bì (source of truth)
```

---

## 📦 Cấu Trúc Dữ Liệu (`products.json`)

### Mảng `products`
| Trường            | Kiểu     | Mô tả                                    |
|-------------------|----------|-------------------------------------------|
| `id`              | string   | Mã sản phẩm (VD: `FRUIT_01`)             |
| `name`            | string   | Tên hiển thị                              |
| `originalWeight`  | number   | Khối lượng gốc (gram)                     |
| `originalPrice`   | number   | Giá gốc (VNĐ)                            |
| `pricePer100g`    | number   | Đơn giá trên 100g (VNĐ)                  |
| `image`           | string   | Đường dẫn ảnh sản phẩm                    |
| `description`     | string   | Mô tả ngắn                               |

### Mảng `packaging`
| Trường   | Kiểu     | Mô tả                                        |
|----------|----------|-----------------------------------------------|
| `id`     | string   | Mã bao bì (VD: `PACK_01`)                    |
| `name`   | string   | Tên kiểu đóng gói                            |
| `price`  | number   | Phí phụ thu (0 = miễn phí)                    |
| `image`  | string   | Đường dẫn ảnh minh họa bao bì                |