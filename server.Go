package main

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"path/filepath"
)

func main() {
	// Define a porta
	port := ":8080"

	// Get the directory where the server is running
	dir, err := os.Getwd()
	if err != nil {
		log.Fatal("Erro ao obter diretório:", err)
	}

	fmt.Println("===========================================")
	fmt.Println("🎴 Servidor Solitário iniciado!")
	fmt.Println("===========================================")
	fmt.Printf("📂 Diretório: %s\n", dir)
	fmt.Printf("🌐 Acesse: http://localhost%s\n", port)
	fmt.Println("===========================================")
	fmt.Println("Pressione Ctrl+C para parar o servidor")
	fmt.Println("===========================================\n")

	// Servir arquivo HTML raiz
	http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Path == "/" {
			filePath := filepath.Join(dir, "index.html")
			http.ServeFile(w, r, filePath)
			return
		}
		http.NotFound(w, r)
	})

	// Servir arquivos estáticos (CSS, JS)
	http.HandleFunc("/style.css", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "text/css")
		filePath := filepath.Join(dir, "style.css")
		http.ServeFile(w, r, filePath)
	})

	http.HandleFunc("/script.js", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/javascript")
		filePath := filepath.Join(dir, "script.js")
		http.ServeFile(w, r, filePath)
	})

	// Iniciar servidor
	err = http.ListenAndServe(port, nil)
	if err != nil {
		log.Fatal("Erro ao iniciar servidor:", err)
	}
}
