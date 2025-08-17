# TrailTherm Shopify Theme

Đây là Shopify theme cho website TrailTherm được tạo từ thiết kế React hiện tại.

## Cài đặt

### Cách 1: Upload trực tiếp lên Shopify Admin

1. Nén toàn bộ thư mục `shopify-theme` thành file ZIP
2. Đăng nhập vào Shopify Admin của bạn
3. Vào **Online Store** > **Themes**
4. Nhấn **Add theme** > **Upload ZIP file**
5. Chọn file ZIP vừa tạo và upload

### Cách 2: Sử dụng Shopify CLI (Khuyến nghị)

1. Cài đặt Shopify CLI:
```bash
npm install -g @shopify/cli @shopify/theme
```

2. Kết nối với store của bạn:
```bash
shopify theme dev --store=[your-store-name]
```

3. Upload theme:
```bash
shopify theme push
```

## Tính năng

✅ **Thiết kế responsive** - Hoạt động tốt trên mọi thiết bị
✅ **Tích hợp giỏ hàng** - Cart drawer với AJAX
✅ **Trang sản phẩm chi tiết** - Với hình ảnh, variants, và reviews
✅ **Trang danh sách sản phẩm** - Với filtering và sorting
✅ **Newsletter signup** - Tích hợp với Shopify customer forms
✅ **SEO optimized** - Meta tags và structured data
✅ **Performance** - Tối ưu tốc độ tải trang

## Màu sắc thương hiệu

Theme sử dụng color palette phù hợp với thương hiệu TrailTherm:

- **Forest Green**: `hsl(210, 25%, 15%)` - Màu chính
- **Deep Blue**: `hsl(221, 83%, 38%)` - Màu phụ  
- **Adventure Orange**: `hsl(19, 91%, 48%)` - Màu nhấn
- **Earth Brown**: `hsl(30, 78%, 28%)` - Màu đất

## Cấu trúc files

```
shopify-theme/
├── layout/
│   └── theme.liquid          # Layout chính
├── templates/
│   ├── index.liquid          # Trang chủ
│   ├── collection.liquid     # Trang danh sách sản phẩm
│   └── product.liquid        # Trang chi tiết sản phẩm
├── sections/
│   ├── header.liquid         # Header với navigation
│   ├── footer.liquid         # Footer với links
│   └── newsletter.liquid     # Newsletter signup
└── snippets/
    └── cart-drawer.liquid    # Giỏ hàng dạng drawer
```

## Tùy chỉnh

### Thay đổi màu sắc

Chỉnh sửa CSS variables trong `layout/theme.liquid`:

```css
:root {
  --forest: hsl(210, 25%, 15%);
  --deep-blue: hsl(221, 83%, 38%);
  --adventure-orange: hsl(19, 91%, 48%);
}
```

### Thêm sections mới

1. Tạo file `.liquid` mới trong thư mục `sections/`
2. Thêm schema settings để có thể tùy chỉnh trong Theme Editor
3. Include section trong template tương ứng

### Cấu hình Analytics

Thêm Google Analytics hoặc tracking codes khác vào `layout/theme.liquid` trong tag `{{ content_for_header }}`.

## Hỗ trợ

Theme này được thiết kế dựa trên:
- Tailwind CSS cho styling
- Vanilla JavaScript cho interactions
- Shopify Liquid templating language

Nếu cần hỗ trợ tùy chỉnh thêm, hãy liên hệ developer.

## Checklist sau khi cài đặt

- [ ] Kiểm tra tất cả links trong navigation
- [ ] Test giỏ hàng và checkout process  
- [ ] Cấu hình newsletter form
- [ ] Upload hình ảnh sản phẩm chất lượng cao
- [ ] Cài đặt Google Analytics
- [ ] Test trên mobile devices
- [ ] Kiểm tra page speed với Google PageSpeed Insights