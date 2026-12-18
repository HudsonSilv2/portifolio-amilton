# Portfólio

Site estático de portfólio para designer. HTML, CSS e JavaScript puros, sem build e sem dependências (só a fonte do Google Fonts).

## Estrutura

```
portfolio/
├── index.html        # estrutura da página
├── css/style.css     # visual
├── js/
│   ├── content.js    # TODO o conteúdo (edite este arquivo)
│   └── main.js       # renderização e interações
└── assets/img/       # imagens dos projetos
```

## Como editar o conteúdo

Abra `js/content.js`. Tudo que aparece no site vem dele: nome, apresentação, sobre, contato e a lista de projetos. O conteúdo atual é **exemplo**.

Para cada projeto:

1. Salve a capa em `assets/img/` (proporção 4:5 funciona melhor, ex.: 1200x1500).
2. Preencha `image: "assets/img/nome-do-arquivo.jpg"`.
3. Ajuste `title`, `kind`, `year`, `summary`, `text` e os dados de `client`, `role`, `tools`.

Sem `image`, o site desenha uma capa geométrica a partir de `cover` (`pattern` e `palette`).

Para adicionar ou remover projetos, inclua ou apague um bloco em `projects`. O contador e o índice se atualizam sozinhos.

## Rodar localmente

```bash
python3 -m http.server 8000
# abra http://localhost:8000
```

Também funciona abrindo o `index.html` direto no navegador.

## Publicar

**Vercel**: `npx vercel` na pasta do projeto, ou importe o repositório no painel. Framework: Other, sem build command, output directory `.`.

**Cloudflare Pages**: conecte o repositório, sem build command, output directory `/`.

**GitHub Pages**: ative em Settings > Pages apontando para a branch principal.

## Antes de publicar

- Troque todo o conteúdo de exemplo em `js/content.js`.
- Remova a linha `<meta name="robots" content="noindex">` do `index.html`, senão o site não aparece em buscadores.
- Atualize `<title>` e `description` se quiser (o JS já os preenche, mas buscadores nem sempre executam JS).
- Comprima as imagens (WebP ou JPG até ~300 KB cada).

## Visual

Segue o sistema MVP-CleanUI (modo claro, painéis e cards arredondados, navegação em pílulas) com a paleta 60-30-10:

- 60% azul `#243F8B` (painéis do topo e do "Sobre")
- 30% branco e tons pastel (fundo da página, painéis claros e cards)
- 10% laranja `#F49F1F` (botões de ação, destaques e o sublinhado do e-mail)

As cores ficam como variáveis no topo de `css/style.css`. A fonte é Plus Jakarta Sans (Google Fonts); para trocar, altere o `<link>` do `index.html` e a variável `--font`.

O nome no topo se ajusta sozinho à largura da tela, qualquer que seja o tamanho do nome.
