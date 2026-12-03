# Site da Vértex Investigações

Site estático (pré-renderizado) publicado no Cloudflare a partir deste repositório.

## Como editar textos

Todo o conteúdo fica em `scripts/conteudo.mjs`:

- `servicos`: cada item vira uma página em `/servicos/<slug>/`
- `faqs`: perguntas da página `/perguntas-frequentes/`
- `artigos`: cada item vira um artigo em `/blog/<slug>/`

Para publicar um artigo novo, copie um item de `artigos`, mude o `slug`, o título, a data e o texto, e salve.
No próximo deploy, a página, os links internos e o `sitemap.xml` são gerados automaticamente.

## Build

- `npm run build`: gera as páginas (`scripts/gerar-paginas.mjs`) e compila com o Vite para `dist/`
- Configuração do Cloudflare: `wrangler.jsonc` (páginas inexistentes retornam 404)
