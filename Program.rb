require 'webrick'
require 'pathname'

# Configuração do servidor
PORT = 8080
BASE_DIR = File.dirname(File.expand_path(__FILE__))

# Tipos MIME customizados
WEBrick::HTTPUtils::DefaultMimeTypes.merge!(
  'mp3' => 'audio/mpeg',
  'wav' => 'audio/wav',
  'ogg' => 'audio/ogg',
  'webm' => 'audio/webm'
)

# Criar servidor
server = WEBrick::HTTPServer.new(
  :Port => PORT,
  :DocumentRoot => BASE_DIR,
  :AccessLog => [],
  :Logger => WEBrick::Log.new($stdout, WEBrick::Log::INFO)
)

puts "\n" + "=" * 50
puts "🎴 SERVIDOR SOLITÁRIO EM RUBY"
puts "=" * 50
puts "📂 Diretório: #{BASE_DIR}"
puts "🌐 Acesse: http://localhost:#{PORT}"
puts "=" * 50
puts "Pressione Ctrl+C para parar"
puts "=" * 50 + "\n"

# Handler customizado para servir arquivos
class SolitarioServlet < WEBrick::HTTPServlet::DefaultFileHandler
  def do_GET(request, response)
    # Redirecionar / para /index.html
    if request.path == '/'
      request.path = '/index.html'
    end

    # Sanitizar o caminho
    path = File.join(@config[:DocumentRoot], request.path)
    path = File.expand_path(path)

    # Proteção contra directory traversal
    if !path.start_with?(File.expand_path(@config[:DocumentRoot]))
      response.status = 403
      return
    end

    # Servir arquivo se existir
    if File.exist?(path) && File.file?(path)
      File.open(path, 'rb') do |file|
        response['Content-Length'] = file.size
        response['Content-Type'] = WEBrick::HTTPUtils.mime_type(path, WEBrick::HTTPUtils::DefaultMimeTypes)
        response.body = file.read
      end
      
      # Log melhorado
      ext = File.extname(path)
      emoji = case ext
               when '.html' then '📄'
               when '.css' then '🎨'
               when '.js' then '⚙️'
               when '.mp3' then '🎵'
               else '📦'
               end
      
      puts "✅ #{emoji} #{File.basename(path)} (#{response['Content-Type']})"
    elsif File.exist?(path) && File.directory?(path)
      response.status = 403
    else
      response.status = 404
      response['Content-Type'] = 'text/html'
      response.body = '<h1>404 - Arquivo não encontrado</h1>'
      puts "❌ 404 - #{request.path}"
    end
  end
end

# Montar o servlet
server.mount('/', SolitarioServlet, BASE_DIR)

# Handlers para sinais
trap('INT') do
  puts "\n\n" + "=" * 50
  puts "🛑 Servidor parado"
  puts "=" * 50 + "\n"
  server.shutdown
end

trap('TERM') do
  puts "\n\n" + "=" * 50
  puts "🛑 Servidor parado"
  puts "=" * 50 + "\n"
  server.shutdown
end

# Iniciar servidor
server.start
