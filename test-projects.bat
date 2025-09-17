@echo off
echo ========================================
echo 测试三个Demo项目
echo ========================================
echo.

echo [1/3] 测试 Octave Demo...
cd octave-demo
if not exist node_modules (
    echo 安装依赖中...
    npm install
)
echo 启动 Octave Demo (端口 3000)...
start cmd /k "npm start"
timeout /t 3
cd ..
echo.

echo [2/3] 测试 PartsTrader Demo...
cd partstrader-demo  
if not exist node_modules (
    echo 安装依赖中...
    npm install
)
echo 启动 PartsTrader Demo (端口 3001)...
set PORT=3001
start cmd /k "set PORT=3001 && npm start"
timeout /t 3
cd ..
echo.

echo [3/3] 测试 Pushpay Demo...
cd pushpay-demo
if not exist node_modules (
    echo 安装依赖中...
    npm install
)
echo 启动 Pushpay Demo (端口 3002)...
set PORT=3002
start cmd /k "set PORT=3002 && npm start"
cd ..
echo.

echo ========================================
echo 所有项目已启动！
echo 访问地址：
echo - Octave Demo: http://localhost:3000
echo - PartsTrader Demo: http://localhost:3001  
echo - Pushpay Demo: http://localhost:3002
echo ========================================
pause
