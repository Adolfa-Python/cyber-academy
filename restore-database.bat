@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ==============================================
echo       CYBER ACADEMY - RESTAURAR BANCO
 echo ==============================================
echo.
echo ATENCAO: o servidor precisa estar parado.
echo Esta operacao substitui o banco atual.
echo.
set /p BACKUP="Cole o caminho completo do arquivo .sqlite de backup: "
if not exist "%BACKUP%" (
  echo Arquivo nao encontrado.
  pause
  exit /b 1
)
if not exist "data" mkdir data
copy /Y "%BACKUP%" "data\cyber-academy.sqlite" >nul
if errorlevel 1 (
  echo Falha ao restaurar.
  pause
  exit /b 1
)
if exist "data\cyber-academy.sqlite-wal" del /Q "data\cyber-academy.sqlite-wal"
if exist "data\cyber-academy.sqlite-shm" del /Q "data\cyber-academy.sqlite-shm"
echo Banco restaurado. Inicie o servidor novamente.
pause
