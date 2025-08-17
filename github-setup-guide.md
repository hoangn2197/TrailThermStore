# 🔧 Hướng Dẫn Setup GitHub Workflow cho TrailTherm

## 📋 Tổng quan

GitHub workflow này cho phép bạn:
- ✅ Chỉnh sửa code trực tiếp trên GitHub
- ✅ Tự động deploy lên Shopify khi push code
- ✅ Quản lý version và lịch sử thay đổi
- ✅ Review changes trước khi deploy production

## 🚀 Bước 1: Setup GitHub Repository

### Tạo repository mới:
```bash
# Khởi tạo git repo (nếu chưa có)
git init
git remote add origin https://github.com/yourusername/trailtherm-shopify.git

# Add tất cả files hiện tại
git add .
git commit -m "Initial TrailTherm theme setup"
git push -u origin main
```

### Hoặc push vào repo có sẵn:
```bash
git add .
git commit -m "Add Shopify theme with 404 fixes"
git push origin main
```

## 🔑 Bước 2: Setup Shopify Secrets

Vào **GitHub repo > Settings > Secrets and variables > Actions**

Thêm các secrets sau:

### SHOPIFY_CLI_PARTNERS_TOKEN
1. Vào https://partners.shopify.com/
2. Đăng nhập với account Shopify
3. Vào **Apps** > **Create app** (nếu chưa có)
4. Copy **Private app token**

### SHOPIFY_STORE
```
trailtherm.myshopify.com
```

## 🛠️ Bước 3: Cấu trúc thư mục GitHub

```
your-repo/
├── .github/
│   └── workflows/
│       └── deploy-shopify.yml     ← Workflow file
├── shopify-theme/                 ← Theme files
│   ├── templates/
│   ├── sections/
│   ├── assets/
│   └── config/
├── README.md
└── github-setup-guide.md         ← File này
```

## 📝 Bước 4: Workflow hoạt động như thế nào

### Khi bạn edit file trên GitHub:
1. **Edit file** trực tiếp trên GitHub web interface
2. **Commit changes** với message mô tả
3. **GitHub Actions** tự động chạy
4. **Shopify CLI** validate theme
5. **Auto deploy** lên store

### Branch strategy:
- `main/master` → Deploy to **Live theme**
- `development` → Deploy to **Development theme**
- **Pull Request** → Deploy to test environment

## ✏️ Bước 5: Cách chỉnh sửa qua GitHub

### Method 1: GitHub Web Interface
1. Vào https://github.com/yourusername/trailtherm-shopify
2. Navigate đến file cần sửa (vd: `shopify-theme/templates/index.liquid`)
3. Click **Edit** (pencil icon)
4. Thực hiện changes
5. **Commit changes** → Auto deploy!

### Method 2: GitHub Codespaces (Recommended)
1. Trên GitHub repo, click **Code** > **Codespaces**
2. **Create codespace** → Full VS Code trong browser
3. Edit files như local development
4. Commit & push → Auto deploy!

### Method 3: Local Git + Push
```bash
# Clone repo
git clone https://github.com/yourusername/trailtherm-shopify.git
cd trailtherm-shopify

# Edit files locally
# ...

# Commit and push
git add .
git commit -m "Fix header navigation"
git push origin main
```

## 🔍 Bước 6: Monitor Deployments

### Xem trạng thái deployment:
1. Vào **Actions** tab trên GitHub repo
2. Click vào workflow run mới nhất
3. Xem logs và status

### Deploy manual nếu cần:
1. Vào **Actions** tab
2. Click **Deploy to Shopify** workflow
3. Click **Run workflow** button
4. Select branch và run

## 🛡️ Bước 7: Safety Features

### Validation trước deploy:
- ✅ Theme structure validation
- ✅ Liquid syntax checking
- ✅ Required files checking

### Branch protection:
- Development changes → PR review
- Main branch → Auto deploy to live
- Rollback dễ dàng qua Git history

## 📞 Troubleshooting

### Lỗi authentication:
```bash
# Check secrets trong GitHub Settings
SHOPIFY_CLI_PARTNERS_TOKEN=your_token_here
SHOPIFY_STORE=trailtherm.myshopify.com
```

### Lỗi theme validation:
```bash
# Fix trong shopify-theme directory
shopify theme check --fix
```

### Deploy failed:
1. Check **Actions** logs
2. Fix errors in code
3. Push new commit → Auto retry

## 🎯 Next Steps

1. **Setup repository** và add secrets
2. **Test workflow** với 1 small change
3. **Invite team members** với appropriate permissions
4. **Setup branch protection** rules nếu cần

---

**Ready để bắt đầu chỉnh sửa qua GitHub!** 🚀