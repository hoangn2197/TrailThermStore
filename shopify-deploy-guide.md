# Hướng dẫn Deploy TrailTherm Theme lên Shopify qua GitHub

## Tổng quan quy trình

```
Replit → GitHub → Shopify CLI → Shopify Store
```

## Bước 1: Tạo GitHub Repository

1. **Truy cập GitHub.com** và đăng nhập
2. **Tạo repository mới**:
   - Nhấn dấu "+" → "New repository"
   - Đặt tên: `trailtherm-shopify-theme`
   - Chọn "Private" (khuyến nghị)
   - KHÔNG tick "Add a README file" (vì đã có sẵn)
   - Nhấn "Create repository"

## Bước 2: Kết nối Replit với GitHub

### Trong Replit:

1. **Mở Git pane** ở sidebar trái (biểu tượng Git)
2. **Initialize Git** nếu chưa có:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: TrailTherm theme"
   ```

3. **Kết nối với GitHub repository**:
   ```bash
   git remote add origin https://github.com/[username]/trailtherm-shopify-theme.git
   git branch -M main
   git push -u origin main
   ```

### Lưu ý xác thực:
- Sử dụng **Personal Access Token** thay vì password
- Tạo token tại: GitHub Settings > Developer settings > Personal access tokens

## Bước 3: Cài đặt Shopify CLI trên máy local

```bash
# Cài đặt Shopify CLI
npm install -g @shopify/cli @shopify/theme

# Hoặc với Homebrew (macOS)
brew tap shopify/shopify
brew install shopify-cli
```

## Bước 4: Clone và deploy theme

```bash
# Clone repository về máy
git clone https://github.com/[username]/trailtherm-shopify-theme.git
cd trailtherm-shopify-theme

# Di chuyển vào thư mục theme
cd shopify-theme

# Kết nối với Shopify store
shopify theme dev --store=[your-store-name].myshopify.com

# Deploy theme lên store
shopify theme push
```

## Bước 5: Cấu hình tự động deploy (Tùy chọn)

### GitHub Actions Workflow:

Tạo file `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Shopify
on:
  push:
    branches: [ main ]
    paths: [ 'shopify-theme/**' ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Install Shopify CLI
      run: npm install -g @shopify/cli @shopify/theme
    
    - name: Deploy theme
      env:
        SHOPIFY_CLI_THEME_TOKEN: ${{ secrets.SHOPIFY_CLI_THEME_TOKEN }}
        SHOPIFY_STORE: ${{ secrets.SHOPIFY_STORE }}
      run: |
        cd shopify-theme
        shopify theme push --store=$SHOPIFY_STORE --theme-token=$SHOPIFY_CLI_THEME_TOKEN
```

### Cần cấu hình:
- `SHOPIFY_CLI_THEME_TOKEN`: Lấy từ Shopify Partner Dashboard
- `SHOPIFY_STORE`: Tên store (vd: trailtherm.myshopify.com)

## Lợi ích của phương pháp này:

✅ **Version Control**: Theo dõi mọi thay đổi code
✅ **Backup**: Code được lưu trữ an toàn trên GitHub  
✅ **Collaboration**: Nhiều người có thể cùng làm việc
✅ **Auto Deploy**: Tự động deploy khi push code mới
✅ **Rollback**: Có thể quay lại phiên bản cũ dễ dàng
✅ **Professional**: Quy trình chuẩn trong ngành

## Quy trình làm việc hàng ngày:

```bash
# 1. Thay đổi code trên Replit
# 2. Commit và push lên GitHub
git add .
git commit -m "Update: [mô tả thay đổi]"
git push origin main

# 3. Auto deploy sẽ chạy (nếu đã cấu hình)
# Hoặc deploy thủ công:
shopify theme push
```

## Troubleshooting

### Lỗi authentication:
```bash
shopify auth login
```

### Check theme status:
```bash
shopify theme list
```

### Preview theme trước khi deploy:
```bash
shopify theme dev
```

Bạn muốn tôi hướng dẫn chi tiết bước nào trong quy trình này?