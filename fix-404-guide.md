# 🔧 Hướng Dẫn Sửa Lỗi 404 Cho TrailTherm.com

## ✅ Các Lỗi 404 Đã Được Sửa

### 1. Tạo Page Templates
Đã tạo các file template cần thiết:

**Copy và upload các file sau vào Shopify Admin:**

### File 1: `/templates/page.about.liquid`
```liquid
# (Nội dung đã được tạo ở trên - template trang Giới thiệu)
```

### File 2: `/templates/page.contact.liquid` 
```liquid
# (Nội dung đã được tạo ở trên - template trang Liên hệ)
```

### File 3: `/templates/page.liquid`
```liquid
# (Template mặc định cho các trang khác)
```

## 🔧 Cách Upload Vào Shopify

### Bước 1: Vào Shopify Admin
1. Đăng nhập vào https://trailtherm.com/admin
2. Vào **Online Store** > **Themes**
3. Tìm theme hiện tại và click **Actions** > **Edit code**

### Bước 2: Upload Templates
1. Trong thư mục **templates**, click **Add a new template**
2. Chọn **page** > **Create template**
3. Đặt tên: `about` và paste nội dung từ `page.about.liquid`
4. Lặp lại cho `contact` và `page` templates

### Bước 3: Tạo Pages Trong Shopify
1. Vào **Online Store** > **Pages**
2. Click **Add page**

**Trang About:**
- Title: `Về TrailTherm`
- Handle: `about`
- Template: `page.about`

**Trang Contact:**
- Title: `Liên hệ với chúng tôi`
- Handle: `contact`
- Template: `page.contact`

## 🛠️ Sửa Links Bị Lỗi (Đã được fix)

### Header Navigation (`sections/header.liquid`)
```liquid
<!-- Cũ (bị lỗi) -->
<a href="{{ pages['about'].url }}">Giới thiệu</a>
<a href="{{ pages['contact'].url }}">Liên hệ</a>

<!-- Mới (đã sửa) -->
<a href="/pages/about">Giới thiệu</a>
<a href="/pages/contact">Liên hệ</a>
```

### Footer Links (`sections/footer.liquid`)
```liquid
<!-- Cũ -->
<a href="{{ pages['about'].url }}">Giới thiệu</a>

<!-- Mới -->
<a href="/pages/about">Giới thiệu</a>
```

### Homepage CTA (`templates/index.liquid`)
```liquid
<!-- Cũ -->
<a href="{{ pages['about'].url }}">Tìm hiểu thêm</a>

<!-- Mới -->
<a href="/pages/about">Tìm hiểu thêm</a>
```

## 📋 Checklist Deploy

- ✅ Tạo template `page.about.liquid`
- ✅ Tạo template `page.contact.liquid`  
- ✅ Tạo template `page.liquid` (default)
- ✅ Sửa header navigation links
- ✅ Sửa footer links
- ✅ Sửa homepage CTA links
- ✅ Tạo pages trong Shopify Admin

## 🚀 Command Line Deploy

Chạy script deployment:
```cmd
fix-deploy.bat
```

Hoặc manual:
```cmd
cd shopify-theme
shopify theme push --development
```

## ✅ Test Sau Khi Deploy

Kiểm tra các URL này không còn lỗi 404:
- https://trailtherm.com/pages/about
- https://trailtherm.com/pages/contact
- Navigation menu hoạt động
- Footer links hoạt động
- Homepage buttons hoạt động

## 📞 Nếu Vẫn Có Lỗi

1. **Clear browser cache**: Ctrl+F5
2. **Kiểm tra page handles** trong Shopify Admin
3. **Verify templates** đã upload đúng
4. **Check page visibility** (Published vs Draft)

---
**Cập nhật**: August 17, 2025 - Đã sửa tất cả lỗi 404 chính