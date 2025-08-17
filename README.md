# 🍃 TrailTherm - Premium Thermal Bottles E-commerce

Modern e-commerce platform cho TrailTherm thermal bottles, chuyên cung cấp bình giữ nhiệt cao cấp cho người yêu phiêu lưu.

## 🌟 Features

- ✅ **Modern React Frontend** - React 18 + TypeScript + Vite
- ✅ **Express Backend** - RESTful API with TypeScript
- ✅ **Shopify Integration** - Complete theme với deployment workflow
- ✅ **Shopping Cart** - Real-time cart management
- ✅ **Product Reviews** - Customer feedback system
- ✅ **Newsletter** - Email subscription
- ✅ **Responsive Design** - Mobile-first approach
- ✅ **GitHub Workflow** - Automated deployment

## 🚀 Quick Start

### Local Development
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Deploy to Shopify
```bash
# Manual deploy
cd shopify-theme
shopify theme push --development

# Or use automated script
./fix-deploy.bat
```

## 🛠️ Tech Stack

### Frontend
- **React 18** với TypeScript
- **Vite** for fast development
- **Tailwind CSS** for styling
- **shadcn/ui** components
- **TanStack Query** for data fetching
- **Wouter** for routing

### Backend
- **Express.js** với TypeScript
- **Drizzle ORM** for database
- **PostgreSQL** (Neon serverless)
- **Zod** for validation

### Shopify Theme
- **Liquid** templates
- **Modern CSS** (Tailwind-inspired)
- **Responsive design**
- **SEO optimized**

## 📁 Project Structure

```
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # UI components
│   │   ├── pages/         # Page components
│   │   ├── hooks/         # Custom hooks
│   │   └── lib/          # Utils & config
├── server/                # Express backend
│   ├── index.ts          # Server entry
│   ├── routes.ts         # API routes
│   └── storage.ts        # Data layer
├── shopify-theme/         # Shopify theme files
│   ├── templates/        # Page templates
│   ├── sections/         # Reusable sections
│   ├── snippets/         # Small components
│   └── assets/          # CSS, JS, images
├── shared/               # Shared types & schemas
└── .github/workflows/    # CI/CD automation
```

## 🎨 Design System

### Colors
- **Forest Green**: `#2D5016` - Primary brand color
- **Deep Blue**: `#1e3a8a` - Secondary color  
- **Adventure Orange**: `#ea580c` - Accent color
- **Slate**: `#64748b` - Text color

### Typography
- **Headings**: Inter font family
- **Body**: System font stack
- **Responsive** sizing with Tailwind

## 🚀 Deployment

### GitHub Workflow (Recommended)
1. Push changes to `main` branch
2. GitHub Actions automatically deploy to Shopify
3. Monitor deployment in Actions tab

### Manual Deployment
```bash
# Validate theme
cd shopify-theme
shopify theme check

# Deploy to development
shopify theme push --development

# Deploy to production
shopify theme push --live
```

## 🔧 Development Guides

- [`github-setup-guide.md`](./github-setup-guide.md) - Setup GitHub workflow
- [`fix-404-guide.md`](./fix-404-guide.md) - Fix common 404 errors
- [`shopify-deploy-guide.md`](./shopify-deploy-guide.md) - Shopify deployment

## 📊 Recent Updates

### August 17, 2025
- ✅ Fixed all 404 errors on trailtherm.com
- ✅ Created About and Contact page templates
- ✅ Updated navigation links across all templates
- ✅ Added GitHub workflow for automated deployment
- ✅ Cart system rebuild with proper TypeScript support

## 🤝 Contributing

1. **Fork** the repository
2. **Create** feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** changes (`git commit -m 'Add amazing feature'`)
4. **Push** to branch (`git push origin feature/amazing-feature`)
5. **Open** Pull Request

## 📞 Support

- **Website**: https://trailtherm.com
- **Email**: support@trailtherm.com
- **Documentation**: See guides in project root

## 📄 License

© 2025 TrailTherm. All rights reserved.

---

**Built with ❤️ for adventure enthusiasts**