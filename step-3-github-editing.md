# ✏️ Bước 3: Cách Chỉnh Sửa Qua GitHub - Hướng Dẫn Thực Tế

## 🎯 Mục tiêu
Hướng dẫn 3 cách chỉnh sửa website qua GitHub và tự động deploy lên Shopify.

## 🖥️ Method 1: GitHub Web Interface (Đơn giản nhất)

### Bước 1: Navigate to file
1. Vào https://github.com/yourusername/trailtherm-shopify
2. Browse đến file cần sửa, ví dụ:
   - `shopify-theme/templates/index.liquid` (Homepage)
   - `shopify-theme/sections/header.liquid` (Navigation)
   - `shopify-theme/sections/footer.liquid` (Footer)

### Bước 2: Edit file
1. Click **pencil icon** (Edit this file)
2. Thực hiện changes trong editor
3. **Preview changes** tab để xem diff

### Bước 3: Commit changes
```
Commit message: Fix navigation links
Optional description: Updated header and footer navigation to use direct /pages/ URLs
```

4. **Commit changes** button
5. **GitHub Actions tự động chạy!**

### Bước 4: Monitor deployment
1. **Actions** tab > Latest workflow run
2. Xem deployment progress
3. ✅ Success → Changes live trên trailtherm.com

## 🚀 Method 2: GitHub Codespaces (Recommended)

### Bước 1: Mở Codespaces
1. Vào GitHub repo
2. **Code** button > **Codespaces** tab
3. **Create codespace on main**

### Bước 2: Full VS Code experience
- ✅ Syntax highlighting
- ✅ File explorer
- ✅ Multi-file editing
- ✅ Git integration built-in

### Bước 3: Make changes
```bash
# Edit multiple files
# IntelliSense support
# Real-time preview
```

### Bước 4: Commit & Push
```bash
# Stage changes
git add .

# Commit with message
git commit -m "Update product descriptions and fix styling"

# Push to trigger deployment
git push origin main
```

## 💻 Method 3: Local Git + Push

### Bước 1: Clone repository
```bash
git clone https://github.com/yourusername/trailtherm-shopify.git
cd trailtherm-shopify
```

### Bước 2: Make changes locally
```bash
# Edit files with your preferred editor
code shopify-theme/templates/index.liquid
```

### Bước 3: Commit & Push
```bash
git add .
git commit -m "Update homepage hero section"
git push origin main
```

## 📋 Ví Dụ Thực Tế: Sửa Homepage

### Scenario: Thay đổi text trên homepage

**File**: `shopify-theme/templates/index.liquid`

**Thay đổi này:**
```liquid
<!-- OLD -->
<h1>Thermal Bottles Premium</h1>
<p>Được thiết kế cho cuộc phiêu lưu...</p>

<!-- NEW -->
<h1>TrailTherm - Bình Giữ Nhiệt Cao Cấp</h1>
<p>Đồng hành cùng mọi chuyến phiêu lưu của bạn...</p>
```

**Steps qua GitHub Web:**
1. Vào `shopify-theme/templates/index.liquid`
2. Click **Edit** (pencil)
3. Find line 15-16, update text
4. **Commit**: "Update homepage heading and description"
5. **Actions** auto deploy → Live within 2-3 minutes

## 🎨 Ví Dụ: Thay Đổi Màu Sắc

### File: `shopify-theme/assets/theme.css`

```css
/* OLD */
:root {
  --forest: #2D5016;
  --adventure-orange: #ea580c;
}

/* NEW - More vibrant colors */
:root {
  --forest: #1F4E1F;
  --adventure-orange: #ff6b35;
}
```

**Kết quả**: All green và orange elements sẽ đổi màu across entire website.

## 📱 Ví Dụ: Thêm Social Media Links

### File: `shopify-theme/sections/footer.liquid`

**Thêm Instagram link:**
```liquid
<!-- Find social media section, add: -->
<a href="https://instagram.com/trailtherm" 
   class="bg-forest text-white p-3 rounded-full hover:bg-opacity-90">
  <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
    <!-- Instagram icon SVG -->
  </svg>
</a>
```

## 🛒 Ví Dụ: Update Product Information

### File: `shopify-theme/templates/product.liquid`

**Thêm shipping info:**
```liquid
<!-- After product price, add: -->
<div class="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
  <h4 class="font-semibold text-green-800 mb-2">🚚 Miễn phí vận chuyển</h4>
  <p class="text-green-600">Đơn hàng từ 500,000đ - Giao hàng 2-3 ngày</p>
</div>
```

## ⚡ Quick Fixes You Can Do

### 1. Fix broken links:
```liquid
<!-- Replace in any template -->
{{ pages['about'].url }} → /pages/about
{{ pages['contact'].url }} → /pages/contact
```

### 2. Update contact info:
```liquid
<!-- In footer.liquid -->
<p>+84 (0) 123 456 789</p> → <p>+84 (0) 987 654 321</p>
```

### 3. Change button text:
```liquid
<!-- In any template -->
"Khám phá sản phẩm" → "Mua ngay"
"Tìm hiểu thêm" → "Xem chi tiết"
```

## 🔍 Monitoring & Rollback

### Check deployment status:
1. **Actions** tab → Latest run
2. Green ✅ = Success deployed
3. Red ❌ = Failed, check logs

### Rollback if needed:
```bash
# Method 1: GitHub web
# Go to commit history, click "Revert"

# Method 2: Git command
git revert HEAD
git push origin main
```

## 📊 Best Practices

### Commit Messages:
- ✅ "Fix header navigation links"
- ✅ "Update product prices and descriptions"
- ✅ "Add Instagram social media link"
- ❌ "update stuff"
- ❌ "fix"

### Testing:
1. **Small changes first** để test workflow
2. **Preview locally** nếu có thể
3. **Check responsive** design

### Safety:
- ✅ **Backup** important changes
- ✅ **Test on development** branch trước
- ✅ **Monitor** deployment logs

## ➡️ Bước Tiếp Theo

Sau khi thành thạo GitHub editing:
- ✅ Try different editing methods
- ✅ Practice với small changes
- ✅ Monitor deployment success
- ✅ Ready for advanced customizations

**Tiếp theo**: Advanced Shopify customization

---

🎉 **Bây giờ bạn có thể edit website từ bất kỳ đâu!**