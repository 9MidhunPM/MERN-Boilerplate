@echo off
echo ========================================
echo  MERN CRUD Boilerplate - Quick Setup
echo ========================================
echo.

:: Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo [✓] Node.js is installed
node --version
echo.

:: Setup Backend
echo ========================================
echo  Setting up Backend...
echo ========================================
cd backend

if not exist .env (
    echo Creating .env file...
    copy .env.example .env
    echo [✓] .env file created
) else (
    echo [!] .env file already exists
)

echo Installing backend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install backend dependencies
    pause
    exit /b 1
)
echo [✓] Backend dependencies installed
echo.

cd ..

:: Setup Frontend
echo ========================================
echo  Setting up Frontend...
echo ========================================
cd frontend

if not exist .env (
    echo Creating .env file...
    copy .env.example .env
    echo [✓] .env file created
) else (
    echo [!] .env file already exists
)

echo Installing frontend dependencies...
call npm install
if %errorlevel% neq 0 (
    echo [ERROR] Failed to install frontend dependencies
    pause
    exit /b 1
)
echo [✓] Frontend dependencies installed
echo.

cd ..

:: Done
echo ========================================
echo  Setup Complete! 🎉
echo ========================================
echo.
echo Next steps:
echo 1. Make sure MongoDB is running
echo 2. Check/Edit .env files if needed:
echo    - backend\.env (MongoDB URI, PORT)
echo    - frontend\.env (API URL)
echo.
echo To start the application:
echo 1. Open a terminal and run: cd backend ^&^& npm start
echo 2. Open another terminal and run: cd frontend ^&^& npm run dev
echo.
echo Or run: start-dev.bat (to start both servers)
echo.
pause
