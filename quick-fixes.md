# Quick Fixes for "Branch isn't a valid theme" Error

## Giải pháp nhanh:

### 1. Chạy script fix mới:
```cmd
fix-deploy.bat
```

### 2. Hoặc thử các commands sau:

```cmd
# Kiểm tra theme structure
cd shopify-theme
shopify theme check

# Fix theme issues tự động
shopify theme check --fix

# Deploy với tên theme cụ thể
shopify theme push --theme="TrailTherm-Enhanced-v2"

# Hoặc tạo theme mới hoàn toàn
shopify theme push --unpublished
```

### 3. Nếu vẫn lỗi, thử:

```cmd
# Logout và login lại
shopify auth logout
shopify auth login --store=trailtherm.com

# Hoặc login với full store URL
shopify auth login --store=trailtherm.myshopify.com
```

### 4. Manual upload (fallback):

1. Zip toàn bộ thư mục `shopify-theme`
2. Vào Shopify Admin > Online Store > Themes
3. Click "Add theme" > "Upload ZIP file"
4. Upload file zip vừa tạo

## Các nguyên nhân thường gặp:

- ❌ Sai store URL
- ❌ Theme structure không đúng
- ❌ Thiếu required files
- ❌ Network connectivity issues
- ❌ Branch name conflicts

## Files quan trọng phải có:

✅ layout/theme.liquid
✅ config/settings_schema.json  
✅ config/settings_data.json
✅ templates/index.liquid
✅ locales/en.default.json