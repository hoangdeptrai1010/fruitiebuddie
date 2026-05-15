# 📋 Task Board — Fruitie Buddie v2.0

> **Tài liệu quản lý tiến độ nâng cấp** dự án Fruitie Buddie.
> Cập nhật lần cuối: **15/05/2026**

---

## 🔖 Quy ước trạng thái

| Icon | Trạng thái | Ý nghĩa |
|:----:|:-----------|:---------|
| ✅ | Done | Đã hoàn thành & test |
| 🔧 | In Progress | Đang triển khai |
| ⬜ | To Do | Chưa bắt đầu |
| ⚠️ | Blocked | Chờ phụ thuộc / cần xác nhận |

---

## 📦 EPIC 1 — Cập nhật Giao diện & Đồ họa (UI/UX)

| # | Task | Mô tả chi tiết | Ưu tiên | Trạng thái | Ghi chú |
|:-:|:-----|:---------------|:-------:|:----------:|:--------|
| 1.1 | **Thay đổi Logo mới** | Cập nhật logo trên toàn bộ Header (`index.html`, `product.html`, `admin.html`). Thay icon Font Awesome hiện tại bằng ảnh logo từ `logo web.png`. | 🔴 Cao | ✅ | Đã dùng ảnh logo tròn thay thế icon trên tất cả 4 trang HTML (bao gồm trang origin mới). |
| 1.2 | **Nâng cấp giao diện tổng thể** | Cải thiện visual: gradient, micro-animations, hover effects. Đảm bảo responsive mobile. | 🟡 TB | ✅ | Đã thiết kế lại UI, thêm hiệu ứng glassmorphism, micro-animations, tương tác Hover Card và đảm bảo Responsive toàn web. |
| 1.3 | **Tinh chỉnh 3D Models** | Cải thiện mô hình hộp CSS 3D (Hero Stage & Product Stage) cho giống túi zip thực tế hơn. Tham khảo ảnh `tui-zip.jpg`. | 🟡 TB | ✅ | Đã chuyển từ hộp sang dạng túi zip (pouch), thêm seal, zip line và texture bóng. Đã tạo màu riêng (theme) cho 7 loại trái cây. |
| 1.4 | **Đồng bộ sản phẩm từ ảnh** | Cập nhật `products.json` với đầy đủ 6 sản phẩm từ thư mục `Ảnh cho website/`. Hiện tại chỉ có 3 sản phẩm. | 🔴 Cao | ✅ | Đã thêm 4 sản phẩm mới vào `products.json` và copy ảnh vào `assets/images/`. |

### 📁 Dữ liệu sản phẩm cần thêm (trích từ tên file ảnh)

| Sản phẩm | Khối lượng | Giá | File ảnh |
|:---------|:----------:|:---:|:---------|
| Mít sấy dẻo | 500g | 60,000₫ | `Mít sấy dẻo - 500g - 60.000VND.png` |
| Chuối sấy | 500g | 70,000₫ | `Chuối sấy - 500g - 70.000VND.png` |
| Khoai lang sấy giòn | 500g | 65,000₫ | `Khoai lang sấy giòn - 500g - 65.000.png` |
| Trái cây sấy thập cẩm | 500g | 75,000₫ | `Trái cây sấy thập cẩm - 500g - 75.000 VND.png` |

---

## 📦 EPIC 2 — Tích hợp Thanh toán QR

| # | Task | Mô tả chi tiết | Ưu tiên | Trạng thái | Ghi chú |
|:-:|:-----|:---------------|:-------:|:----------:|:--------|
| 2.1 | **Thêm QR thanh toán vào checkout** | Sau khi nhấn "CHỐT ĐƠN", hiển thị modal/popup chứa mã QR Momo và QR Ngân hàng để khách chuyển khoản. | 🔴 Cao | ✅ | Đã tạo modal thanh toán QR tích hợp MoMo & Bank, hiển thị sau khi click Chốt Đơn. |
| 2.2 | **Copy thông tin chuyển khoản** | Thêm nút copy nội dung chuyển khoản (số tài khoản, số tiền, nội dung CK). | 🟢 Thấp | ✅ | Đã thêm nút copy với đầy đủ nội dung tài khoản, tên, STK, nội dung, kèm hiệu ứng xác nhận đã copy. |
| 2.3 | **Hướng dẫn thanh toán** | Hiển thị text hướng dẫn ngắn gọn kèm QR: "Quét mã bằng app Momo/Banking để thanh toán". | 🟢 Thấp | ✅ | Đã thêm text hướng dẫn dưới mỗi QR. |

---

## 📦 EPIC 3 — Truy xuất Nguồn gốc Sản phẩm (Product Origin)

> **Mục tiêu:** Cho phép khách hàng quét QR trên bao bì → xem nguồn gốc trái cây & nhà cung cấp đã kiểm duyệt.

| # | Task | Mô tả chi tiết | Ưu tiên | Trạng thái | Ghi chú |
|:-:|:-----|:---------------|:-------:|:----------:|:--------|
| 3.1 | **Tạo trang `origin.html`** | Trang landing khi khách quét QR. URL mẫu: `www.shopname.com/product/origin`. Hiển thị danh sách trái cây kèm nhà cung cấp. | 🔴 Cao | ✅ | Đã tạo trang `origin.html`. |
| 3.2 | **Tạo `origin-data.js`** | Dữ liệu nhà cung cấp (tên, khu vực, loại nông sản, thời gian hợp tác) dạng inline JS. | 🔴 Cao | ✅ | Đã tạo dữ liệu 10 nhà cung cấp theo file Excel. |
| 3.3 | **Hover Card nhà cung cấp** | Khi hover vào tên NCC → hiện popup chi tiết: khu vực sản xuất, loại nông sản, thời gian hợp tác. | 🟡 TB | ✅ | Đã tích hợp logic Hover Card trong `origin.js`. |
| 3.4 | **Thiết kế UI trang Origin** | Giao diện trust-oriented: badge "Đã kiểm duyệt", icon xanh lá, style nhất quán với Design System hiện tại. | 🟡 TB | ✅ | Đã code CSS và HTML layout với trust badges và grid layout. |
| 3.5 | **Tạo mã QR cho bao bì** | Generate QR code trỏ đến `origin.html` để in lên bao bì thực tế. | 🟢 Thấp | ⚠️ | Blocked: cần domain/hosting chính thức. |

### 📋 Dữ liệu Nhà cung cấp (Source: `USP QR.xlsx`)

| Loại trái cây | Nhà cung cấp | Khu vực SX | Thời gian hợp tác |
|:--------------|:-------------|:-----------|:------------------|
| **Mít** | Vinamit | Bình Dương | Từ 2024 |
| **Xoài** | Vina T&T Group | Đồng Tháp | Từ 2024 |
| **Chuối** | Nafoods Group | Gia Lai | Từ 2024 |
| **Thanh long** | Kim Nhung Dong Thap | Đồng Tháp | Từ 2024 |
| **Thơm (Dứa)** | Queen Farm | Tiền Giang | Từ 2024 |
| **Dừa** | Betrimex | Bến Tre | Từ 2024 |
| **Dâu tây** | Dalat GAP Store | Lâm Đồng | Từ 2024 |
| **Chanh dây** | Nafoods Group | Gia Lai | Từ 2024 |
| **Khoai lang** | Dalat GAP Store | Lâm Đồng | Từ 2024 |

---

## 📦 EPIC 4 — Tối ưu Kỹ thuật & Chất lượng

| # | Task | Mô tả chi tiết | Ưu tiên | Trạng thái | Ghi chú |
|:-:|:-----|:---------------|:-------:|:----------:|:--------|
| 4.1 | **Optimize ảnh sản phẩm** | Chuyển ảnh `.png` sang `.webp`, resize về max 600px width. Cập nhật path trong `products.json`. | 🟡 TB | ✅ | Đã dùng script resize toàn bộ ảnh sang WebP để tối ưu dung lượng tải. |
| 4.2 | **Copy ảnh QR vào `assets/images/`** | Di chuyển `QR momo.jpg` & `QR ngân hàng.jpg` vào thư mục `assets/images/` để cấu trúc nhất quán. | 🟢 Thấp | ✅ | Đã chuyển thành `qr-momo.jpg` và `qr-nganh-hang.jpg`. |
| 4.3 | **Cập nhật `products-data.js`** | Đồng bộ inline data với `products.json` sau khi thêm sản phẩm mới. | 🔴 Cao | ✅ | Đã đồng bộ. |
| 4.4 | **Cập nhật cấu trúc thư mục trong `readme.md`** | Bổ sung `origin.html`, `origin-data.js`, ảnh QR vào sơ đồ thư mục. | 🟢 Thấp | ✅ | Đã cập nhật `readme.md` với cây thư mục mới (origin, webp). |

---

## 🗓️ Thứ tự triển khai khuyến nghị

```
Phase 1 (Ưu tiên cao — Data & Core)
├── 1.4  Đồng bộ sản phẩm từ ảnh
├── 4.3  Cập nhật products-data.js
└── 1.1  Thay đổi Logo mới

Phase 2 (Thanh toán)
├── 2.1  QR thanh toán vào checkout
├── 2.2  Copy thông tin CK
└── 2.3  Hướng dẫn thanh toán

Phase 3 (Truy xuất nguồn gốc)
├── 3.1  Tạo trang origin.html
├── 3.2  Tạo origin-data.js
├── 3.3  Hover Card NCC
└── 3.4  Thiết kế UI trang Origin

Phase 4 (Polish)
├── 1.2  Nâng cấp giao diện
├── 1.3  Tinh chỉnh 3D Models
├── 4.1  Optimize ảnh
├── 4.2  Copy ảnh QR
├── 4.4  Cập nhật readme.md
└── 3.5  Tạo mã QR bao bì (cần domain)
```

---

## 📂 File liên quan

| File / Thư mục | Vai trò |
|:---------------|:--------|
| `index.html` | Trang chủ — Hero 3D + Product Showcase |
| `product.html` | Mix & Match — 4 bước + 3D Preview |
| `admin.html` | Quản lý đơn hàng + Xuất CSV |
| `origin.html` | ✅ Đã tạo — Trang đích Truy xuất nguồn gốc |
| `data/products.json` | Source of truth — dữ liệu sản phẩm & bao bì |
| `assets/js/data.js` | State manager + 3D Engines |
| `assets/js/products-data.js` | Inline data fallback |
| `USP QR.xlsx` | Dữ liệu nhà cung cấp gốc |
| `Ảnh cho website/` | Ảnh sản phẩm gốc + ảnh QR thanh toán |
| `readme.md` | Tài liệu kỹ thuật dự án |

---

*Ghi chú: Đánh dấu ✅ khi hoàn thành từng task. Cập nhật trạng thái thường xuyên.*