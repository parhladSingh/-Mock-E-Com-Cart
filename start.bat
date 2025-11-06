@echo off
echo ========================================
echo E-Commerce Cart App - Quick Start
echo ========================================
echo.

echo Starting MongoDB...
start "MongoDB" mongod
timeout /t 3 /nobreak > nul

echo.
echo Starting Backend Server...
start "Backend" cmd /k "cd backend && npm start"
timeout /t 5 /nobreak > nul

echo.
echo Starting Frontend Server...
start "Frontend" cmd /k "cd frontend && npm start"

echo.
echo ========================================
echo All services started!
echo ========================================
echo.
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo Press any key to exit this window...
pause > nul
