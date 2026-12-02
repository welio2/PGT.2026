# Solitário - Servidores (Go, C# e Ruby) 🎴

Um jogo de solitário clássico servido por servidores em Go, C# ou Ruby.

## 📋 Requisitos

### Para Go:
- Go 1.21 ou superior

### Para C#:
- .NET 7.0 ou superior

### Para Ruby:
- Ruby 3.0.0 ou superior
- Bundler (gem install bundler)

## 🚀 Como executar

### Opção 1: Launcher Interativo (Recomendado)
```bash
launcher.bat
```
Escolha o servidor (1, 2 ou 3)

### Opção 2: Scripts Individuais

#### C#
```powershell
.\run-csharp.bat
# ou
dotnet run
```

#### Go
```powershell
.\run-go.bat
# ou
go run server.Go
```

#### Ruby (NOVO!)
```powershell
.\run-ruby.bat
# ou
ruby Program.rb
```

## 🌐 Acessar o jogo

Após iniciar o servidor, abra seu navegador:
```
http://localhost:8080
```

## 📁 Estrutura de arquivos

```
solitário/
├── Program.cs           - Servidor HTTP em C#
├── Program.rb           - Servidor HTTP em Ruby ⭐ NOVO
├── server.Go            - Servidor HTTP em Go
├── solitario.csproj     - Projeto C#
├── go.mod               - Módulo Go
├── Gemfile              - Dependências Ruby
├── index.html           - Interface do jogo
├── style.css            - Estilos visuais
├── script.js            - Lógica do jogo
├── aria-math.mp3        - Música de fundo
├── launcher.bat         - Menu launcher
├── run-csharp.bat       - Script C#
├── run-go.bat           - Script Go
├── run-ruby.bat         - Script Ruby ⭐ NOVO
├── .gitignore           - Arquivos ignorados
├── README.md            - Este arquivo
├── SETUP.md             - Guia detalhado
├── BUGFIXES.md          - Bugs corrigidos
├── RUBY_FEATURES.md     - Recursos Ruby ⭐ NOVO
└── QUICKSTART.txt       - Início rápido
```

## 🎮 Recursos

✅ Interface responsiva com tema lunar  
✅ Regras clássicas de solitário  
✅ Contador de movimentos  
✅ Cronômetro  
✅ Música de fundo (Aria Math - Minecraft)  
✅ Controle de volume ajustável  
✅ Botão para controlar música  
✅ Detecção de vitória com animação  
✅ Botão para novo jogo  
✅ Renderização profissional das cartas  
✅ Suporte para múltiplos servidores  

## 🔴 Ruby - Melhorias

O servidor Ruby oferece:
- ✅ Suporte a múltiplos formatos de áudio (MP3, WAV, OGG)
- ✅ Tratamento robusto de erros
- ✅ Logs detalhados com emojis
- ✅ Proteção contra directory traversal
- ✅ Tipos MIME customizados
- ✅ Preload automático de áudio
- ✅ Sistema de controle de volume interativo
- ✅ Debug detalhado no console

## 🛑 Para parar o servidor

Pressione `Ctrl+C` no terminal

## 💡 Recomendações de Servidor

| Servidor | Velocidade | Peso | Uso Ideal |
|----------|-----------|------|-----------|
| **Ruby** | ⚡⚡⚡ | Médio | Melhor para áudio e arquivos |
| **Go** | ⚡⚡⚡⚡ | Leve | Melhor para performance |
| **C#** | ⚡⚡⚡ | Médio | Melhor para produção |

## 🎵 Suporte de Áudio Melhorado (Ruby)

O servidor Ruby agora:
1. Detecta automaticamente o formato de áudio disponível
2. Oferece fallback entre MP3 → WAV → OGG
3. Pré-carrega o áudio para melhor performance
4. Exibe controle de volume ajustável
5. Oferece logs detalhados de erro se o áudio não carregar
6. Suporta loop contínuo com reinício automático

## 📞 Suporte

Se encontrar problemas:

### Problema: Música não toca
- **Solução 1:** Use o servidor Ruby (melhor suporte de áudio)
- **Solução 2:** Verifique se aria-math.mp3 existe na pasta
- **Solução 3:** Abra o console (F12) para ver erros específicos
- **Solução 4:** Teste com outro navegador (Chrome, Edge, Firefox)

### Problema: Servidor não inicia
- Certifique-se que a porta 8080 não está em uso
- Tente fechar outro servidor rodando
- Reinicie o terminal

### Problema: Dependências não encontradas
- Para Ruby: `gem install bundler` e `bundle install`
- Para C#: `dotnet restore`
- Para Go: `go mod download`

## 🎯 Próximos Passos

1. Escolha um servidor (Ruby para melhor áudio)
2. Execute o launcher.bat
3. Abra http://localhost:8080
4. Clique em 🔊 Música para ativar
5. Use o slider de volume para ajustar
6. Divirta-se! 🌙

Divirta-se jogando! 🎴✨


