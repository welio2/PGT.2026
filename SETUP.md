# 🎴 Solitário - Guia de Setup

Guia completo para configurar e executar o servidor Solitário em C# ou Go.

## ⚡ Início Rápido

### Opção 1: Usar o Launcher (Recomendado)
Basta clicar duas vezes em **`launcher.bat`** e escolher o servidor!

### Opção 2: Scripts Individuais
- **C#:** `run-csharp.bat`
- **Go:** `run-go.bat`

## 🔧 Configuração Detalhada

### Instalação de Dependências

#### Para C# (.NET)

1. **Baixar .NET 7.0 ou superior**
   - Acesse: https://dotnet.microsoft.com/download
   - Escolha "Download .NET"
   - Instale a versão LTS (Long Term Support)

2. **Verificar instalação**
   ```powershell
   dotnet --version
   ```

3. **Restaurar dependências**
   ```powershell
   dotnet restore
   ```

#### Para Go

1. **Baixar Go 1.21 ou superior**
   - Acesse: https://golang.org/dl
   - Escolha a versão para Windows
   - Instale normalmente

2. **Verificar instalação**
   ```powershell
   go version
   ```

## 🚀 Executando o Servidor

### Método 1: Launcher.bat (Mais Fácil)
```cmd
launcher.bat
```
Escolha entre C# ou Go no menu

### Método 2: Scripts Diretos

**Para C#:**
```powershell
./run-csharp.bat
```

**Para Go:**
```powershell
./run-go.bat
```

### Método 3: Linha de Comando

**Para C#:**
```powershell
dotnet run
```

**Para Go:**
```powershell
go run server.Go
```

## 🌐 Acessar o Jogo

Após iniciar o servidor, abra seu navegador em:
```
http://localhost:8080
```

## ✨ Recursos Disponíveis

- 🎮 Jogo de solitário clássico
- 🎵 Música Aria Math (Minecraft)
- 🔊 Controle de volume
- ⏱️ Cronômetro
- 📊 Contador de movimentos
- 🌙 Tema lunar escuro
- 📱 Responsivo (funciona em celular/tablet)

## 🐛 Troubleshooting

### "Não consigo acessar http://localhost:8080"

1. Verifique se o servidor está rodando (verifique o terminal)
2. Tente `http://127.0.0.1:8080` ao invés
3. Verifique o firewall (porta 8080 deve estar liberada)

### "A música não toca"

1. Certifique-se que `aria-math.mp3` está na pasta do projeto
2. Verifique o console do navegador (F12) para erros
3. Tente outro navegador (Chrome, Edge, Firefox)
4. Verifique o volume do sistema

### ".NET ou Go não encontrados"

1. Instale a versão correta a partir dos links acima
2. Reinicie o terminal/PowerShell depois de instalar
3. Verifique se o PATH foi atualizado

## 📂 Estrutura do Projeto

```
solitário/
├── Program.cs              ← Servidor C#
├── solitario.csproj        ← Configuração C#
├── server.Go               ← Servidor Go
├── go.mod                  ← Módulo Go
├── index.html              ← Página principal
├── style.css               ← Estilos
├── script.js               ← Lógica do jogo
├── aria-math.mp3           ← Música
├── launcher.bat            ← Menu launcher
├── run-csharp.bat          ← Script C#
├── run-go.bat              ← Script Go
├── README.md               ← Documentação principal
├── SETUP.md                ← Este arquivo
└── .gitignore              ← Arquivos Git ignorados
```

## 🎯 Dicas

- **Performance:** Go é mais leve, C# é mais robusto
- **Compatibilidade:** Ambos funcionam igualmente bem
- **Desenvolvimento:** C# é melhor para projetos maiores
- **Simplicidade:** Go é mais simples e rápido de compilar

## 💾 Compilação para Distribuição

### C#
```powershell
dotnet publish -c Release
# Executável: bin/Release/net7.0/publish/solitario.exe
```

### Go
```powershell
go build -o solitario.exe
# Executável: solitario.exe
```

## 📞 Suporte

Se encontrar problemas:
1. Verifique se todas as dependências estão instaladas
2. Consulte os logs no console
3. Tente reiniciar o servidor
4. Limpe o cache do navegador (Ctrl+Shift+Delete)

Divirta-se jogando! 🌙🎴✨
