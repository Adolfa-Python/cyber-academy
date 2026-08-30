@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ==============================================
echo       CYBER ACADEMY - BACKUP DO BANCO
echo ==============================================
echo.
echo O servidor deve estar parado para uma rotina de backup tranquila.
echo Se ele estiver aberto, feche a janela do servidor antes de continuar.
echo.
node backup.js
if errorlevel 1 (
  echo.
  echo Falha ao criar o backup.
  pause
  exit /b 1
)
echo.
echo Backup concluido. Arquivos ficam em: backups\
pause
