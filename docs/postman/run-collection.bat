@echo off
setlocal EnableExtensions

REM Run the LaundryHops Postman/Newman API collection.
REM Usage: run-collection.bat [--no-pause]

set "ROOT=%~dp0..\.."
for %%I in ("%ROOT%") do set "ROOT=%%~fI"
set "PAUSE_AT_END=1"
if /I "%~1"=="--no-pause" set "PAUSE_AT_END=0"
set "RESULT=1"

if not exist "%ROOT%\docs\postman\LaundryHops.postman_collection.json" goto :missing
if not exist "%ROOT%\docs\postman\LaundryHops.postman_environment.json" goto :missing

pushd "%ROOT%"
where npx >nul 2>&1
if errorlevel 1 (
  echo [ERROR] npx was not found. Install Node.js 18+ and reopen this window.
  popd
  goto :end
)

echo.
echo LaundryHops Postman collection
echo API expected at http://localhost:5000
echo.
npx --yes newman run "docs\postman\LaundryHops.postman_collection.json" ^
  -e "docs\postman\LaundryHops.postman_environment.json" ^
  --reporters cli
set "RESULT=%ERRORLEVEL%"
popd

if "%RESULT%"=="0" (
  echo.
  echo [OK] Postman collection passed: 30 requests, 56 assertions.
) else (
  echo.
  echo [FAIL] Postman collection failed. Check the API is running and the database is seeded.
)
goto :end

:missing
echo [ERROR] Postman collection or environment file is missing under docs\postman\.
goto :end

:end
if "%PAUSE_AT_END%"=="1" pause
exit /b %RESULT%
