@echo off
chcp 65001 >nul
cd /d "%~dp0"
cls
echo ==============================================
echo       CYBER ACADEMY - VERSAO FINAL
echo ==============================================
echo.
echo Iniciando servidor central...
echo.
echo O navegador sera aberto automaticamente em alguns segundos.
echo Nao feche esta janela enquanto usar o Cyber Academy.
echo.
start "" /b powershell -NoProfile -Command "Start-Sleep -Seconds 2; Start-Process 'http://localhost:3000'"
node server.js
if errorlevel 1 (
  echo.
  echo O servidor foi encerrado com erro.
  pause
)
