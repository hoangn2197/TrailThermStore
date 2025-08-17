# 🔑 Bước 2: Setup Shopify Secrets - Chi Tiết

## 🎯 Mục tiêu
Setup các secret keys để GitHub có thể tự động deploy lên Shopify store.

## 🏪 Bước 2.1: Lấy Shopify Store Information

### Store URL:
```
Store: trailtherm.myshopify.com
Website: https://trailtherm.com
```

### Xác nhận store access:
1. Đăng nhập vào https://trailtherm.com/admin
2. Confirm bạn có **Staff** hoặc **Owner** permissions
3. Note down exact store domain

## 🔐 Bước 2.2: Tạo Shopify Private App (Recommended)

### Method A: Tạo Private App (Dễ nhất)

1. **Vào Shopify Admin**:
   - https://trailtherm.com/admin
   - **Settings** > **Apps and sales channels**

2. **Develop apps**:
   - Click **"Develop apps"**
   - **"Create an app"**

3. **App information**:
   ```
   App name: TrailTherm GitHub Deploy
   App developer: [Your name/company]
   ```

4. **Configure Admin API scopes**:
   Enable các permissions sau:
   ```
   ✅ read_themes
   ✅ write_themes
   ✅ read_products (optional)
   ✅ write_products (optional)
   ```

5. **Install app** và **Reveal API token**

### Method B: Shopify Partners Account

1. **Vào Shopify Partners**:
   - https://partners.shopify.com/
   - Đăng ký account nếu chưa có

2. **Create app**:
   - **Apps** > **Create app**
   - **Custom app**

3. **App setup**:
   ```
   App name: TrailTherm GitHub Deployer
   App URL: https://github.com/yourusername/trailtherm-shopify
   ```

4. **Get API credentials**:
   - Note down **Client ID** và **Client Secret**

## 🔧 Bước 2.3: Setup GitHub Secrets

### Vào GitHub Repository Settings:
1. Mở https://github.com/yourusername/trailtherm-shopify
2. **Settings** tab (góc phải)
3. **Secrets and variables** > **Actions**

### Add Repository Secrets:
Click **"New repository secret"** cho mỗi secret:

#### Secret 1: SHOPIFY_CLI_PARTNERS_TOKEN
```
Name: SHOPIFY_CLI_PARTNERS_TOKEN
Value: [API token từ Private App hoặc Partners]
```

**Lấy token từ đâu:**
- **Private App**: Admin API access token
- **Partners**: App credentials token

#### Secret 2: SHOPIFY_STORE
```
Name: SHOPIFY_STORE
Value: trailtherm.myshopify.com
```

#### Secret 3: SHOPIFY_PASSWORD (Optional)
```
Name: SHOPIFY_PASSWORD
Value: [Theme access password nếu có]
```

## 🔍 Bước 2.4: Verify Secrets Setup

### Check trong GitHub:
1. **Settings** > **Secrets and variables** > **Actions**
2. Sẽ thấy:
   - ✅ `SHOPIFY_CLI_PARTNERS_TOKEN` (Hidden value)
   - ✅ `SHOPIFY_STORE` (Hidden value)

### Test connection (Manual):
```bash
# Test locally với env vars
export SHOPIFY_CLI_PARTNERS_TOKEN="your-token"
export SHOPIFY_STORE="trailtherm.myshopify.com"

# Test Shopify CLI connection
shopify auth logout
shopify auth login --store=$SHOPIFY_STORE
```

## ⚡ Bước 2.5: Enable GitHub Actions

### Enable Workflows:
1. Vào **Actions** tab trong GitHub repo
2. Nếu disabled, click **"I understand my workflows, go ahead and enable them"**
3. Workflow `Deploy to Shopify` sẽ xuất hiện

### Permissions setup:
1. **Settings** > **Actions** > **General**
2. **Workflow permissions**:
   - ✅ Allow GitHub Actions to create and approve pull requests
   - ✅ Read and write permissions

## 🧪 Bước 2.6: Test Deployment

### Manual test run:
1. **Actions** tab > **Deploy to Shopify** workflow
2. **Run workflow** button > **Run workflow**
3. Monitor logs để check connection

### Expected success output:
```
✅ Checkout code
✅ Setup Node.js
✅ Install Shopify CLI
✅ Setup Shopify environment
✅ Validate theme structure
✅ Deploy to Live Theme
```

## 🚨 Troubleshooting

### Lỗi Authentication:
```
Error: Authentication failed
```
**Fix**:
- Verify `SHOPIFY_CLI_PARTNERS_TOKEN` đúng
- Check Private App permissions
- Ensure store URL chính xác

### Lỗi Store Access:
```
Error: Store not found
```
**Fix**:
- Verify `SHOPIFY_STORE` format: `trailtherm.myshopify.com`
- Check staff permissions trong store
- Confirm store active và accessible

### Lỗi Theme Permission:
```
Error: Theme access denied
```
**Fix**:
- Enable `write_themes` scope trong Private App
- Check Shopify plan có support theme API
- Verify theme không bị password protect

## 📝 Bước 2.7: Document Credentials

### Save for reference:
```
Store: trailtherm.myshopify.com
Admin: https://trailtherm.com/admin
Private App: TrailTherm GitHub Deploy
Token: *** (saved in GitHub Secrets)
Permissions: read_themes, write_themes
```

## ➡️ Bước Tiếp Theo

Sau khi Bước 2 hoàn thành:
- ✅ Shopify API tokens configured
- ✅ GitHub secrets setup
- ✅ Workflow permissions enabled
- ✅ Ready để test deployment

**Tiếp theo**: `step-3-first-deployment.md`

---

💡 **Security tip**: Không bao giờ share API tokens publicly!