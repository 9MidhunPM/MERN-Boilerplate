@echo off
echo ========================================
echo  Starting MERN CRUD Application
echo ========================================
echo.
echo Starting Backend Server...
start "MERN Backend" cmd /k "cd backend && npm start"
timeout /t 3 /nobreak >nul

echo Starting Frontend Server...
start "MERN Frontend" cmd /k "cd frontend && npm run dev"

echo.
echo [✓] Both servers are starting...
echo.
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to close this window (servers will keep running)
pause >nul
