@echo off
REM Script para executar o servidor Solitário em Go

echo.
echo ===========================================
echo 🎴 Servidor Solitário Go 
echo ===========================================
echo.

REM Verificar se Go está instalado
go version >nul 2>&1
if errorlevel 1 (
    echo ❌ Go não está instalado!
    echo Baixe em: https://golang.org/dl
    echo.
    pause
    exit /b 1
)

echo ✅ Go detectado
echo.
echo Iniciando servidor...
echo.

REM Executar o servidor
go run server.Go

pause
