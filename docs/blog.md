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

## Limites

- Sem post publicado, `/blog/` responde 404: blog vazio não aparece.
- Publicar e tirar do ar levam até 5 minutos para aparecer.
- A prévia em rede social usa a imagem padrão do site (`og:image` do molde), porque a capa do post é um desenho em SVG.
- Molde fora do ar ou sem um dos marcadores: o painel serve a página sem a cara do site até o molde voltar.

Detalhes do lado do painel: `docs/runbooks/painel-vercel.md` no repositório `zyphy-painel`, seção "Página pública do blog".
