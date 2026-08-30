@echo off
setlocal
cd /d "%~dp0"

echo ==================================================
echo CYBER ACADEMY - FIREWALL DA REDE LOCAL
echo ==================================================
echo.
echo Este arquivo libera a porta 3000 SOMENTE para o perfil
necho de rede PRIVADO do Windows.
echo.

net session >nul 2>&1
if %errorlevel% neq 0 (
  echo Solicitando permissao de administrador...
  powershell -NoProfile -Command "Start-Process -FilePath '%~f0' -Verb RunAs"
  exit /b
)

netsh advfirewall firewall delete rule name="Cyber Academy - Porta 3000" >nul 2>&1
netsh advfirewall firewall add rule name="Cyber Academy - Porta 3000" dir=in action=allow protocol=TCP localport=3000 profile=private

if errorlevel 1 (
  echo.
  echo Nao foi possivel criar a regra do firewall.
  pause
  exit /b 1
)

echo.
echo Porta 3000 liberada para redes PRIVADAS.
echo Agora execute start-server.bat
pause
