# Projeto: Apache + Docker Compose (HTML)

Neste repositório você encontrará um projeto simples que usa **Docker Compose** para executar uma aplicação **HTML/CSS/JS** em um container Apache (imagem oficial `httpd`). O objetivo é fornecer um exemplo completo, estilizado e pronto para subir no GitHub.

## Como executar (local)

1. Tenha Docker e Docker Compose instalados.
2. Abra um terminal na raiz do projeto (onde está o `docker-compose.yml`).
3. Suba os serviços:

```bash
docker compose up -d
```

4. Abra `http://localhost:8080` no seu navegador.
5. Para ver logs:

```bash
docker compose logs -f
```

6. Para parar e remover containers:

```bash
docker compose down
```
