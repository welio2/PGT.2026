@echo off
REM Script para executar o servidor Solitário em Ruby

echo.
echo ===========================================
echo 🎴 Servidor Solitário Ruby 
echo ===========================================
echo.

REM Verificar se Ruby está instalado
ruby --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Ruby não está instalado!
    echo Baixe em: https://www.ruby-lang.org/pt_BR/downloads/
    echo.
    pause
    exit /b 1
)

echo ✅ Ruby detectado
ruby --version

echo.
echo Instalando dependências (Gemfile)...
echo.

REM Instalar gems
bundle install

echo.
echo Iniciando servidor...
echo.

REM Executar o servidor
ruby Program.rb

pause
