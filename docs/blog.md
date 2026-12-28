# Blog do site

O blog em `/blog/` não tem arquivo neste repositório. Quem monta cada página é o painel da Zyphy, com os posts que a equipe publica na tela Blog da Central. Publicar um post não pede deploy do site.

## Como funciona

1. O `vercel.json` encaminha `/blog/`, `/blog/<post>/`, `/blog/<post>/capa.svg` e `/blog/sitemap.xml` para o painel, no endereço `zyphy-blog.vercel.app` (rota `/blog-publico/zyphytech/…`). Para quem visita e para o Google, o endereço continua sendo o do site.
2. O painel busca a página `/modelo-do-blog/` deste site (o molde), tira dela o título, a descrição, o canônico e o `noindex`, e encaixa o post nos marcadores.
3. O visual do blog é o CSS `css/p-blog.css`, com as classes `blog-*` que o painel entrega.

## O molde (`modelo-do-blog/index.html`)

- É uma página normal do site: mesmo cabeçalho, mesmo rodapé, mesmos CSS e JS. Fica com `noindex` e fora do `sitemap.xml`.
- Tem três marcadores, e os três têm de continuar lá:
  - `<!--blog:head-->`, dentro do `<head>`: onde entram o título, a descrição, o canônico e os dados estruturados do post.
  - `<!--blog:conteudo-->`, dentro do `<main>`: onde entra a lista ou o post.
  - `<!--blog:barra-->`: diz ao painel que os endereços deste site terminam com barra.
- **Mudou o cabeçalho, o rodapé ou o `<head>` das páginas do site? Repita a mudança no molde.** O painel guarda o molde por 10 minutos.
- A página só pode usar CSS e JS do próprio site: a política de segurança (`Content-Security-Policy` do `vercel.json`) vale também em `/blog/`.

## Onde o blog aparece no site

- O link "Blog" fica no menu do topo, no menu do celular e na coluna Zyphy do rodapé de todas as páginas, da página 404 e do molde. No molde, o link do topo leva `aria-current="page"`, para aparecer marcado na lista e em cada post.
- O `robots.txt` aponta dois sitemaps: o do site (`/sitemap.xml`, escrito à mão) e o do blog (`/blog/sitemap.xml`, que o painel monta com os posts no ar). Post novo entra sozinho no sitemap do blog; o `sitemap.xml` do site não lista post.
- O `llms.txt` tem a linha do blog na seção "Mais".

## Limites

- Sem post publicado, `/blog/` responde 404: blog vazio não aparece. Se a equipe tirar todos os posts do ar, o link "Blog" do menu passa a cair nessa página 404 até um post voltar.
- Publicar e tirar do ar levam até 5 minutos para aparecer.
- A prévia em rede social usa a imagem padrão do site (`og:image` do molde), porque a capa do post é um desenho em SVG.
- Molde fora do ar ou sem um dos marcadores: o painel serve a página sem a cara do site até o molde voltar.

Detalhes do lado do painel: `docs/runbooks/painel-vercel.md` no repositório `zyphy-painel`, seção "Página pública do blog".
