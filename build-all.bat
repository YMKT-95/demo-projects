@echo off
echo ========================================
echo 构建所有Demo项目用于部署
echo ========================================
echo.

echo [1/3] 构建 Octave Demo...
cd octave-demo
if not exist node_modules (
    echo 安装依赖中...
    npm install
)
echo 构建生产版本...
npm run build
if %ERRORLEVEL% EQU 0 (
    echo ✓ Octave Demo 构建成功
) else (
    echo ✗ Octave Demo 构建失败
)
cd ..
echo.

echo [2/3] 构建 PartsTrader Demo...
cd partstrader-demo
if not exist node_modules (
    echo 安装依赖中...
    npm install
)
echo 构建生产版本...
npm run build
if %ERRORLEVEL% EQU 0 (
    echo ✓ PartsTrader Demo 构建成功
) else (
    echo ✗ PartsTrader Demo 构建失败
)
cd ..
echo.

echo [3/3] 构建 Pushpay Demo...
cd pushpay-demo
if not exist node_modules (
    echo 安装依赖中...
    npm install
)
echo 构建生产版本...
npm run build
if %ERRORLEVEL% EQU 0 (
    echo ✓ Pushpay Demo 构建成功
) else (
    echo ✗ Pushpay Demo 构建失败
)
cd ..
echo.

echo ========================================
echo 构建完成！
echo 
echo 部署文件位置：
echo - octave-demo/build/
echo - partstrader-demo/build/
echo - pushpay-demo/build/
echo.
echo 下一步：
echo 1. 访问 https://netlify.com
echo 2. 拖拽 build 文件夹到部署区域
echo 3. 获得永久访问链接
echo ========================================
pause
