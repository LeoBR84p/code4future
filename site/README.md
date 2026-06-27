# Site da Code4Future

Site estático da comunidade (sem backend): landing page, papéis, governança e
cadastro de contribuidores. Publicado via **GitHub Pages**.

## Rodar localmente

Como é HTML/CSS/JS puro, basta servir a pasta `site/`:

```bash
cd site
python3 -m http.server 8000
# abra http://localhost:8000
```

## Publicar (GitHub Pages)

A publicação é automática pelo workflow
[`.github/workflows/pages.yml`](../.github/workflows/pages.yml): a cada push na
branch principal, o conteúdo de `site/` é publicado no GitHub Pages.

Para ativar, uma única vez, em **Settings → Pages → Build and deployment**,
selecione **GitHub Actions** como origem.

## Configuração

O único parâmetro é o repositório de destino dos links e do cadastro, em
[`assets/js/main.js`](assets/js/main.js):

```js
var C4F_REPO = "leobr84p/code4future";
```

Ajuste se o owner/nome mudar (por exemplo, ao migrar para uma organização).

## Como funciona o cadastro

O formulário em `participar.html` **não envia dados a servidor próprio**. Ele:

1. Monta uma *issue* pré-preenchida e abre o GitHub para você confirmar; ou
2. Gera um trecho YAML pronto para colar em `CONTRIBUTORS.yml` via Pull Request.

Em ambos os casos, um mantenedor revisa e adiciona a pessoa ao registro oficial.

## Discussões

Os links de "Discussões" apontam para o GitHub Discussions do repositório.
Ative em **Settings → General → Features → Discussions**.
