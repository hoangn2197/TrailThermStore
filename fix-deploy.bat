@echo off
echo 🔧 TrailTherm Theme Deployment Fix Script
echo.

REM Check if we're in the right directory
if not exist "shopify-theme" (
    echo ❌ shopify-theme directory not found!
    echo Current directory: %cd%
    echo Please navigate to the project root directory.
    pause
    exit /b 1
)

echo 📋 Step 1: Checking Shopify CLI installation...
shopify version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Shopify CLI not found. Installing...
    npm install -g @shopify/cli @shopify/theme
    if %errorlevel% neq 0 (
        echo ❌ Failed to install Shopify CLI
        pause
        exit /b 1
    )
)

echo ✅ Shopify CLI found
echo.

echo 📋 Step 2: Checking authentication...
shopify auth whoami >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Not authenticated. Please login:
    echo.
    shopify auth login --store=trailtherm.com
    if %errorlevel% neq 0 (
        echo ❌ Authentication failed
        pause
        exit /b 1
    )
)

echo ✅ Authentication successful
echo.

echo 📋 Step 3: Validating theme structure...
cd shopify-theme

REM Check required directories
if not exist "layout" (
    echo ❌ Missing layout directory
    pause
    exit /b 1
)
if not exist "templates" (
    echo ❌ Missing templates directory
    pause
    exit /b 1
)
if not exist "config" (
    echo ❌ Missing config directory
    pause
    exit /b 1
)

echo ✅ Theme structure validated
echo.

echo 📋 Step 4: Checking theme validity...
shopify theme check
if %errorlevel% neq 0 (
    echo ⚠️  Theme check found issues. Attempting to fix...
    shopify theme check --fix
)

echo.
echo 📋 Step 5: Current themes in store:
shopify theme list
echo.

echo 📋 Step 6: Uploading theme...
echo Choose deployment option:
echo 1. Deploy as development theme (recommended for testing)
echo 2. Deploy as live theme (caution: will replace current live theme)
echo 3. Deploy as new theme (creates new theme without affecting live)
echo.
set /p choice="Enter your choice (1, 2, or 3): "

if "%choice%"=="1" (
    echo 🔄 Deploying as development theme...
    shopify theme push --development
    if %errorlevel% equ 0 (
        echo ✅ Development theme deployed successfully!
        echo 🎯 Opening preview URL...
        shopify theme open --development
    )
) else if "%choice%"=="2" (
    echo ⚠️  WARNING: This will replace your live theme!
    set /p confirm="Are you sure? Type YES to continue: "
    if "%confirm%"=="YES" (
        echo 🔄 Deploying as live theme...
        shopify theme push --live
        if %errorlevel% equ 0 (
            echo ✅ Live theme deployed successfully!
            echo 🌐 Your site is now updated at trailtherm.com
        )
    ) else (
        echo ❌ Deployment cancelled
    )
) else if "%choice%"=="3" (
    set /p themename="Enter theme name (or press Enter for default): "
    if "%themename%"=="" set themename=TrailTherm Enhanced v2.0
    echo 🔄 Creating new theme: %themename%...
    shopify theme push --theme="%themename%"
    if %errorlevel% equ 0 (
        echo ✅ New theme created successfully!
        echo 💡 You can activate it from Shopify Admin > Online Store > Themes
    )
) else (
    echo ❌ Invalid choice
    pause
    exit /b 1
)

if %errorlevel% neq 0 (
    echo.
    echo ❌ Deployment failed with the following possible causes:
    echo    1. Network connectivity issues
    echo    2. Invalid theme structure
    echo    3. Shopify store permissions
    echo    4. Branch/theme naming conflicts
    echo.
    echo 🔧 Troubleshooting steps:
    echo    1. Run: shopify theme check
    echo    2. Verify store URL: shopify auth logout then shopify auth login
    echo    3. Check internet connection
    echo    4. Try deploying with a different theme name
    echo.
    pause
    exit /b 1
)

echo.
echo ✅ Deployment completed successfully!
echo.
echo 📋 Next steps:
echo    • Test all functionality on the deployed theme
echo    • Check cart, product pages, and mobile responsiveness  
echo    • If everything works, consider making it the live theme
echo.
pause