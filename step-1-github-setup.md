# 📚 Bước 1: Tạo GitHub Repository - Hướng Dẫn Chi Tiết

## 🎯 Mục tiêu
Tạo GitHub repository để quản lý code TrailTherm và enable tự động deploy lên Shopify.

## 🔧 Bước 1.1: Tạo Repository trên GitHub

### Vào GitHub.com:
1. **Đăng nhập** vào https://github.com
2. Click nút **"+"** ở góc phải trên > **"New repository"**

### Điền thông tin repository:
```
Repository name: trailtherm-shopify
Description: TrailTherm Premium Thermal Bottles - Shopify E-commerce Platform
✅ Public (hoặc Private nếu muốn)
✅ Add a README file (KHÔNG tick - chúng ta đã có sẵn)
✅ Add .gitignore (KHÔNG tick - chúng ta đã có sẵn)
✅ Choose a license (KHÔNG tick - tùy chọn)
```

3. Click **"Create repository"**

## 🔗 Bước 1.2: Connect Repository với Project

### Copy commands từ GitHub:
Sau khi tạo repo, GitHub sẽ hiện commands như này:

```bash
git remote add origin https://github.com/yourusername/trailtherm-shopify.git
git branch -M main
git push -u origin main
```

### Lưu ý quan trọng:
- Thay `yourusername` bằng GitHub username thật của bạn
- Nếu repo name khác thì thay đổi URL cho đúng

## 💻 Bước 1.3: Thực hiện Commands

### Option A: Sử dụng Replit Shell
1. Mở **Shell** tab trong Replit
2. Chạy từng command:

```bash
# Connect với GitHub repo
git remote add origin https://github.com/yourusername/trailtherm-shopify.git

# Ensure main branch
git branch -M main

# Push code lên GitHub
git push -u origin main
```

### Option B: Download và Upload Manual
Nếu gặp vấn đề với Git:

1. **Download project**: 
   - Click **Download as ZIP** từ Replit
   - Extract files ra thư mục local

2. **Upload to GitHub**:
   - Vào GitHub repo vừa tạo
   - Click **"uploading an existing file"**
   - Drag & drop tất cả files vào
   - Commit changes

## 🔍 Bước 1.4: Verify Repository Structure

Sau khi push thành công, repository sẽ có structure này:

```
trailtherm-shopify/
├── .github/
│   └── workflows/
│       └── deploy-shopify.yml    ← Workflow tự động
├── shopify-theme/                ← Theme files chính
│   ├── templates/
│   │   ├── index.liquid
│   │   ├── page.about.liquid     ← New: About page
│   │   ├── page.contact.liquid   ← New: Contact page
│   │   └── page.liquid           ← New: Default page
│   ├── sections/
│   │   ├── header.liquid         ← Fixed: Navigation links
│   │   └── footer.liquid         ← Fixed: Footer links
│   ├── assets/
│   ├── config/
│   └── snippets/
├── client/                       ← React frontend (development)
├── server/                       ← Express backend (development)
├── README.md                     ← Project documentation
├── github-setup-guide.md         ← Setup guides
└── .gitignore                    ← Git ignore rules
```

## ✅ Bước 1.5: Confirm Setup Success

### Check GitHub Repository:
1. Vào https://github.com/yourusername/trailtherm-shopify
2. Verify tất cả files đã được upload
3. Đặc biệt check:
   - ✅ `.github/workflows/deploy-shopify.yml` có tồn tại
   - ✅ `shopify-theme/` folder với đầy đủ templates
   - ✅ `README.md` hiển thị đúng

### Check trong GitHub:
- ✅ **Files tab**: Xem được tất cả files
- ✅ **Actions tab**: Workflow đã được detect (có thể show disabled)
- ✅ **Settings tab**: Repository settings accessible

## 🚨 Troubleshooting

### Lỗi authentication:
```bash
# Setup GitHub credentials nếu cần
git config --global user.name "Your Name"
git config --global user.email "youremail@example.com"

# Hoặc sử dụng GitHub CLI
gh auth login
```

### Lỗi permission:
- Đảm bảo repository là **Public** hoặc bạn có write access
- Check GitHub username trong URL có đúng không

### Repository đã tồn tại:
```bash
# Nếu repo đã có content, force push
git push --force origin main
```

## ➡️ Bước Tiếp Theo

Sau khi Bước 1 hoàn thành, bạn sẽ có:
- ✅ GitHub repository với full code
- ✅ Workflow file sẵn sàng
- ✅ Ready cho Bước 2: Setup Shopify Secrets

**Tiếp theo**: Chuyển sang `step-2-shopify-secrets.md`

---

💡 **Tip**: Bookmark repository URL để dễ access sau này!
🔗 **Your repo**: https://github.com/yourusername/trailtherm-shopify