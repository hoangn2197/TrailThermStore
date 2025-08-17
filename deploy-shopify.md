# Hướng Dẫn Deploy Shopify Theme Qua Command Line

## Bước 1: Cài Đặt Shopify CLI

### Windows:
```cmd
# Sử dụng npm
npm install -g @shopify/cli @shopify/theme

# Hoặc sử dụng chocolatey
choco install shopify-cli
```

### macOS:
```bash
# Sử dụng npm
npm install -g @shopify/cli @shopify/theme

# Hoặc sử dụng homebrew
brew tap shopify/shopify
brew install shopify-cli
```

### Linux:
```bash
# Sử dụng npm
npm install -g @shopify/cli @shopify/theme

# Hoặc download binary
curl -s https://shopify.dev/cli/install.sh | bash
```

## Bước 2: Xác Thực Với Shopify Store

```bash
# Login vào Shopify store
shopify auth login --store=trailtherm.myshopify.com

# Hoặc nếu bạn có custom domain
shopify auth login --store=trailtherm.com
```

## Bước 3: Upload Theme Files

### Option A: Deploy toàn bộ theme mới
```bash
# Vào thư mục shopify-theme
cd shopify-theme

# Deploy theme
shopify theme push

# Hoặc deploy với tên cụ thể
shopify theme push --theme="TrailTherm Enhanced v2.0"
```

### Option B: Deploy và publish ngay lập tức
```bash
cd shopify-theme

# Deploy và set làm live theme
shopify theme push --live
```

### Option C: Deploy development theme để test
```bash
cd shopify-theme

# Tạo development theme để test trước
shopify theme push --development

# Lấy preview link
shopify theme open --development
```

## Bước 4: Sync Files Realtime (Optional)

```bash
# Watch for changes và auto-upload
cd shopify-theme
shopify theme dev

# Hoặc sync với existing theme
shopify theme dev --theme-id=THEME_ID
```

## Các Commands Hữu Ích

### Xem danh sách themes
```bash
shopify theme list
```

### Download theme hiện tại
```bash
# Backup theme hiện tại
shopify theme pull --live
```

### Delete theme
```bash
shopify theme delete --theme-id=THEME_ID
```

### Preview theme
```bash
shopify theme open --development
shopify theme open --live
```

## Troubleshooting

### Lỗi Authentication
```bash
# Clear cache và login lại
shopify auth logout
shopify auth login --store=trailtherm.com
```

### Lỗi Permission
```bash
# Đảm bảo có quyền Theme Development trong Shopify Admin
# Apps > Manage private apps > Create new private app
# Enable Theme templates and theme assets permissions
```

### Lỗi Theme Structure
```bash
# Validate theme structure
shopify theme check

# Fix common issues
shopify theme check --fix
```

## Complete Deployment Script

Tạo file `deploy.sh` (macOS/Linux) hoặc `deploy.bat` (Windows):

### deploy.sh (macOS/Linux):
```bash
#!/bin/bash
echo "🚀 Deploying TrailTherm Shopify Theme..."

# Ensure we're in the right directory
cd shopify-theme

# Check if logged in
if ! shopify auth whoami; then
    echo "❌ Not logged in. Please login first:"
    shopify auth login --store=trailtherm.com
    exit 1
fi

echo "📋 Current themes:"
shopify theme list

echo "🔄 Uploading theme files..."
shopify theme push --development

echo "🎯 Getting preview URL..."
shopify theme open --development

echo "✅ Deployment complete!"
echo "💡 To make this the live theme, run:"
echo "   shopify theme push --live"
```

### deploy.bat (Windows):
```batch
@echo off
echo 🚀 Deploying TrailTherm Shopify Theme...

cd shopify-theme

echo 📋 Checking authentication...
shopify auth whoami
if %errorlevel% neq 0 (
    echo ❌ Not logged in. Please login first:
    shopify auth login --store=trailtherm.com
    exit /b 1
)

echo 📋 Current themes:
shopify theme list

echo 🔄 Uploading theme files...
shopify theme push --development

echo 🎯 Getting preview URL...
shopify theme open --development

echo ✅ Deployment complete!
echo 💡 To make this the live theme, run:
echo    shopify theme push --live
pause
```

## Security Notes

1. **Store Credentials**: Shopify CLI sẽ lưu credentials an toàn
2. **Theme Backup**: Luôn backup theme hiện tại trước khi deploy
3. **Development First**: Test trên development theme trước khi push live
4. **Version Control**: Commit changes vào Git trước khi deploy

## Next Steps

1. Chạy `npm install -g @shopify/cli @shopify/theme`
2. Chạy `shopify auth login --store=trailtherm.com`
3. Vào thư mục `shopify-theme`
4. Chạy `shopify theme push --development`
5. Test theme trên preview URL
6. Khi hài lòng, chạy `shopify theme push --live`