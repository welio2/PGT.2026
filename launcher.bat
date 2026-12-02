@echo off
setlocal enabledelayedexpansion

:menu
cls
echo.
echo ===========================================
echo 🎴 Solitário - Escolha o Servidor
echo ===========================================
echo.
echo 1 - Executar Servidor C# (.NET)
echo 2 - Executar Servidor Go
echo 3 - Executar Servidor Ruby
echo 4 - Sair
echo.
set /p choice="Escolha uma opção (1-4): "

if "%choice%"=="1" goto run_csharp
if "%choice%"=="2" goto run_go
if "%choice%"=="3" goto run_ruby
if "%choice%"=="4" goto exit_app
goto menu

:run_csharp
echo.
echo Verificando .NET...
dotnet --version >nul 2>&1
if errorlevel 1 (
    echo ❌ .NET não está instalado!
    echo Baixe em: https://dotnet.microsoft.com/download
    echo.
    pause
    goto menu
)
echo ✅ .NET detectado
echo.
echo ===========================================
echo 🎴 Servidor Solitário C# iniciado!
echo ===========================================
echo 🌐 Acesse: http://localhost:8080
echo Pressione Ctrl+C para parar
echo ===========================================
echo.
dotnet run
goto menu

:run_go
echo.
echo Verificando Go...
go version >nul 2>&1
if errorlevel 1 (
    echo ❌ Go não está instalado!
    echo Baixe em: https://golang.org/dl
    echo.
    pause
    goto menu
)
echo ✅ Go detectado
echo.
echo ===========================================
echo 🎴 Servidor Solitário Go iniciado!
echo ===========================================
echo 🌐 Acesse: http://localhost:8080
echo Pressione Ctrl+C para parar
echo ===========================================
echo.
go run server.Go
goto menu

:run_ruby
echo.
echo Verificando Ruby...
ruby --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Ruby não está instalado!
    echo Baixe em: https://www.ruby-lang.org/pt_BR/downloads/
    echo.
    pause
    goto menu
)
echo ✅ Ruby detectado
ruby --version
echo.
echo Instalando dependências...
call bundle install
echo.
echo ===========================================
echo 🎴 Servidor Solitário Ruby iniciado!
echo ===========================================
echo 🌐 Acesse: http://localhost:8080
echo Pressione Ctrl+C para parar
echo ===========================================
echo.
ruby Program.rb
goto menu

:exit_app
echo.
echo Até logo! 🌙
echo.
exit /b 0


:run_csharp
echo.
echo Verificando .NET...
dotnet --version >nul 2>&1
if errorlevel 1 (
    echo ❌ .NET não está instalado!
    echo Baixe em: https://dotnet.microsoft.com/download
    echo.
    pause
    goto menu
)
echo ✅ .NET detectado
echo.
echo ===========================================
echo 🎴 Servidor Solitário C# iniciado!
echo ===========================================
echo 🌐 Acesse: http://localhost:8080
echo Pressione Ctrl+C para parar
echo ===========================================
echo.
dotnet run
goto menu

:run_go
echo.
echo Verificando Go...
go version >nul 2>&1
if errorlevel 1 (
    echo ❌ Go não está instalado!
    echo Baixe em: https://golang.org/dl
    echo.
    pause
    goto menu
)
echo ✅ Go detectado
echo.
echo ===========================================
echo 🎴 Servidor Solitário Go iniciado!
echo ===========================================
echo 🌐 Acesse: http://localhost:8080
echo Pressione Ctrl+C para parar
echo ===========================================
echo.
go run server.Go
goto menu

:exit_app
echo.
echo Até logo! 🌙
echo.
exit /b 0
