@echo off
echo 🚀 Deploying TrailTherm Shopify Theme...
echo.

REM Change to shopify-theme directory
cd shopify-theme
if %errorlevel% neq 0 (
    echo ❌ shopify-theme directory not found!
    pause
    exit /b 1
)

echo 📋 Checking Shopify CLI authentication...
shopify auth whoami
if %errorlevel% neq 0 (
    echo.
    echo ❌ Not logged in to Shopify. Please login first:
    echo    shopify auth login --store=trailtherm.com
    echo.
    pause
    exit /b 1
)

echo.
echo 📋 Current themes in your store:
shopify theme list
echo.

echo 🔄 Uploading theme files as development theme...
shopify theme push --development
if %errorlevel% neq 0 (
    echo ❌ Failed to upload theme files!
    pause
    exit /b 1
)

echo.
echo 🎯 Opening preview URL...
shopify theme open --development

echo.
echo ✅ Deployment complete!
echo.
echo 💡 Next steps:
echo    1. Test your theme using the preview URL
echo    2. If everything looks good, run: shopify theme push --live
echo    3. Or run this script again to update development theme
echo.
pause