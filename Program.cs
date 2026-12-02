using System;
using System.IO;
using System.Net;
using System.Threading.Tasks;

class SolitarioServer
{
    private static string _basePath = Path.GetDirectoryName(System.Reflection.Assembly.GetExecutingAssembly().Location);
    private static int _port = 8080;

    static async Task Main(string[] args)
    {
        HttpListener listener = new HttpListener();
        listener.Prefixes.Add($"http://localhost:{_port}/");
        listener.Start();

        Console.WriteLine("===========================================");
        Console.WriteLine("🎴 Servidor Solitário C# iniciado!");
        Console.WriteLine("===========================================");
        Console.WriteLine($"📂 Diretório: {_basePath}");
        Console.WriteLine($"🌐 Acesse: http://localhost:{_port}");
        Console.WriteLine("===========================================");
        Console.WriteLine("Pressione Ctrl+C para parar o servidor");
        Console.WriteLine("===========================================\n");

        while (true)
        {
            try
            {
                HttpListenerContext context = await listener.GetContextAsync();
                _ = HandleRequest(context);
            }
            catch (Exception ex)
            {
                Console.WriteLine($"Erro: {ex.Message}");
            }
        }
    }

    static async Task HandleRequest(HttpListenerContext context)
    {
        try
        {
            HttpListenerRequest request = context.Request;
            HttpListenerResponse response = context.Response;

            string path = request.Url.AbsolutePath;
            if (path == "/")
                path = "/index.html";

            string filePath = Path.Combine(_basePath, path.TrimStart('/'));

            // Sanitizar o caminho para evitar directory traversal
            string fullPath = Path.GetFullPath(filePath);
            if (!fullPath.StartsWith(_basePath))
            {
                response.StatusCode = 403;
                response.Close();
                return;
            }

            if (File.Exists(fullPath))
            {
                // Definir content-type apropriado
                string contentType = GetContentType(fullPath);
                response.ContentType = contentType;

                byte[] fileContent = File.ReadAllBytes(fullPath);
                response.ContentLength64 = fileContent.Length;
                response.StatusCode = 200;

                await response.OutputStream.WriteAsync(fileContent, 0, fileContent.Length);
                response.Close();

                Console.WriteLine($"✅ {path} ({contentType})");
            }
            else
            {
                response.StatusCode = 404;
                response.Close();
                Console.WriteLine($"❌ {path} - Não encontrado");
            }
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Erro ao processar requisição: {ex.Message}");
            try
            {
                context.Response.StatusCode = 500;
                context.Response.Close();
            }
            catch { }
        }
    }

    static string GetContentType(string filePath)
    {
        string extension = Path.GetExtension(filePath).ToLower();
        return extension switch
        {
            ".html" => "text/html",
            ".css" => "text/css",
            ".js" => "application/javascript",
            ".json" => "application/json",
            ".mp3" => "audio/mpeg",
            ".wav" => "audio/wav",
            ".png" => "image/png",
            ".jpg" or ".jpeg" => "image/jpeg",
            ".gif" => "image/gif",
            ".svg" => "image/svg+xml",
            _ => "application/octet-stream"
        };
    }
}
