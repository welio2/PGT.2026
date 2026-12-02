@echo off
REM Script para executar o servidor Solitário em C#

echo.
echo ===========================================
echo 🎴 Servidor Solitário C# 
echo ===========================================
echo.

REM Verificar se .NET está instalado
dotnet --version >nul 2>&1
if errorlevel 1 (
    echo ❌ .NET não está instalado!
    echo Baixe em: https://dotnet.microsoft.com/download
    echo.
    pause
    exit /b 1
)

echo ✅ .NET detectado
echo.
echo Iniciando servidor...
echo.

REM Executar o servidor
dotnet run

pause
