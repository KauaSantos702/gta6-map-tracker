# GTA VI · Rota de colecionáveis

🇧🇷 Português · [🇺🇸 English](#english)

Site que monta a **rota mais curta** para coletar os itens do mapa de Leonida (GTA VI). Você escolhe as categorias, marca onde está no mapa e o site calcula a ordem de visita **seguindo as ruas**. Depois é só apertar **Começar rota** e ir marcando cada ponto como concluído enquanto joga.

![Rota de 329 pontos seguindo as ruas, com o painel de filtros](docs/prints/rota-desktop.jpg)

## Prints

**Modo navegação ("Começar rota")**: o trecho até o ponto atual fica em destaque, e o Concluído leva ao próximo.

![Modo navegação no desktop](docs/prints/navegacao-desktop.jpg)

**Celular**: navegação, menu aberto e interface em inglês.

![Site no celular: navegação, menu e versão em inglês](docs/prints/celular.jpg)

## Funcionalidades

- **Rota otimizada pelas ruas**: distâncias reais pela malha de estradas (Dijkstra + A\*), com a ordem otimizada por vizinho mais próximo, 2-opt e Or-opt. Os trechos sem caminho por terra aparecem tracejados (barco ou voo).
- **Modo navegação ("Começar rota")**: um cartão mostra o ponto atual, e **Concluído** marca o ponto e leva o mapa até o próximo, mantendo o seu zoom. Dá para pular ou voltar, e **Recalcular daqui** refaz a rota só com o que falta. O progresso fica salvo se a página recarregar. No PC há atalhos: `Enter` conclui, `→` pula e `←` volta.
- **Filtros no estilo MapGenie**: categorias em grade com ícone, contagem e busca, e um clique no título liga ou desliga o grupo inteiro.
- **Busca de itens**: o campo de busca também acha pontos pelo nome (ex.: `flamingo 45`). Clicar leva até ele no mapa e a caixa marca como coletado. A seta ao lado de cada categoria abre a lista completa dela. Os nomes do mapa são em inglês, mas a busca aceita os dois idiomas (`meteorito 120` ou `meteorite 120`).
- **Ícones próprios** para cada categoria, desenhados em SVG e renderizados no canvas (continua rápido com mais de 4 mil pontos).
- **Progresso geral e por grupo**: total e porcentagem das categorias ligadas, com opção de esconder os coletados no mapa e **Desfazer** logo após marcar um ponto.
- **Tudo salvo** no navegador (`localStorage`): pontos coletados, filtros, opções, rota e posição na navegação.
- **Exportar/importar dados**: em Progresso, gera um arquivo `.json` com coletados, filtros, posição, rota e opções para continuar em outro dispositivo. Ao importar, dá para **juntar** (soma os coletados aos seus) ou **substituir** os dados do dispositivo.
- **Celular**: mapa em tela cheia, barra no topo e menu lateral deslizante.
- **Português e inglês**, com troca instantânea pelo seletor PT | EN. O idioma inicial segue o do navegador.

## Rodar localmente

É um site estático, sem build. Qualquer servidor HTTP serve:

```bash
python -m http.server 5173 -d public
```

Abra http://localhost:5173. Para testar no celular, use o IP do computador na mesma rede (ex.: `http://192.168.0.10:5173`).

## Publicar (Firebase Hosting)

O projeto já está configurado (`firebase.json` publica a pasta `public/`):

```bash
firebase deploy --only hosting
```

## Estrutura

| Arquivo | O que faz |
|---|---|
| `public/index.html` | Interface, mapa (Leaflet), filtros, cálculo da rota e modo navegação |
| `public/estradas.js` | Roteamento pelas ruas, executado num Web Worker |
| `public/estradas.bin.gz` | Grade de estradas pronta (2048×2048 células, ~70 KB) |
| `public/icones.js` | Ícones SVG das categorias e o marcador em canvas |
| `public/i18n.js` | Textos em português e inglês |
| `public/sinonimos.js` | Termos em português que a busca aceita para cada categoria |
| `public/mappoints.json` | Categorias e pontos do mapa |
| `tools/gerar_estradas.py` | Gera o `estradas.bin.gz` a partir dos tiles do mapa |

### Atualizar o mapa de estradas

A grade de estradas vem pronta no site, então ninguém precisa "preparar" nada no navegador. Se o mapa do jogo mudar, gere de novo (precisa de Python 3 e [Pillow](https://pypi.org/project/pillow/)):

```bash
python tools/gerar_estradas.py
```

O script baixa os 1024 tiles do zoom 13 e classifica cada célula de 4×4 px como estrada, terra ou água, com a mesma regra de `estradas.js`.

### Adicionar um idioma

Copie o bloco `pt` de `public/i18n.js` com a sigla nova (ex.: `es`), traduza os textos e acrescente um botão `<button data-lang="es">ES</button>` nos dois seletores `.idiomas` do `index.html`. Para a busca aceitar termos nesse idioma, acrescente-os em `public/sinonimos.js`.

## Créditos e aviso

- Imagens do mapa e dados dos pontos: [MapGenie](https://mapgenie.io/grand-theft-auto-6/maps/leonida).
- Mapa interativo: [Leaflet](https://leafletjs.com/). Fonte: [Oswald](https://fonts.google.com/specimen/Oswald).
- Projeto de fã, sem relação com a Rockstar Games, a Take-Two ou o MapGenie. *Grand Theft Auto* é marca da Take-Two Interactive.

---

<a id="english"></a>

# GTA VI · Collectibles Route

🇺🇸 English · [🇧🇷 Português](#gta-vi--rota-de-colecionáveis)

A website that builds the **shortest route** to collect the items on the Leonida map (GTA VI). Pick the categories, mark where you are on the map, and the site works out the visiting order **following the roads**. Then hit **Start route** and mark each point as done while you play.

![A 329-point route following the roads, with the filter panel](docs/prints/rota-desktop.jpg)

## Screenshots

**Navigation mode ("Start route")**: the leg to the current point is highlighted, and Done moves on to the next one.

![Navigation mode on desktop](docs/prints/navegacao-desktop.jpg)

**Mobile**: navigation, open menu and the English interface.

![The site on a phone: navigation, menu and English version](docs/prints/celular.jpg)

## Features

- **Road-aware route**: real distances over the road network (Dijkstra + A\*), with the order optimized by nearest neighbour, 2-opt and Or-opt. Legs with no land path are dashed (boat or flight).
- **Navigation mode ("Start route")**: a card shows the current point, and **Done** marks it and moves the map to the next one, keeping your zoom level. You can skip or go back, and **Recalculate from here** rebuilds the route with what is left. Progress survives a page reload. Desktop shortcuts: `Enter` done, `→` skip, `←` back.
- **MapGenie-style filters**: categories in a grid with icon, count and search, and clicking a group title toggles the whole group.
- **Item search**: the search box also finds points by name (e.g. `flamingo 45`). Clicking one shows it on the map, and the checkbox marks it as collected. The arrow next to each category opens its full list. Map names are in English, and the search also accepts Portuguese terms (`meteorite 120` or `meteorito 120`).
- **Custom icons** for each category, drawn as SVG and rendered on canvas (stays fast with 4,000+ points).
- **Overall and per-group progress**: total and percentage for the categories turned on, with an option to hide collected points on the map and **Undo** right after marking one.
- **Everything saved** in the browser (`localStorage`): collected points, filters, options, route and navigation position.
- **Export/import data**: under Progress, creates a `.json` file with collected points, filters, position, route and options so you can continue on another device. When importing you can **merge** (adds the collected points to yours) or **replace** the data on that device.
- **Mobile**: full-screen map, top bar and slide-in side menu.
- **Portuguese and English**, switched instantly with the PT | EN selector. The initial language follows the browser.

## Run locally

It is a static site with no build step. Any HTTP server works:

```bash
python -m http.server 5173 -d public
```

Open http://localhost:5173. To test on a phone, use the computer's IP on the same network (e.g. `http://192.168.0.10:5173`).

## Deploy (Firebase Hosting)

Already configured (`firebase.json` publishes the `public/` folder):

```bash
firebase deploy --only hosting
```

## Structure

| File | What it does |
|---|---|
| `public/index.html` | UI, map (Leaflet), filters, route calculation and navigation mode |
| `public/estradas.js` | Road routing, run in a Web Worker |
| `public/estradas.bin.gz` | Prebuilt road grid (2048×2048 cells, ~70 KB) |
| `public/icones.js` | Category SVG icons and the canvas marker |
| `public/i18n.js` | Portuguese and English strings |
| `public/sinonimos.js` | Portuguese terms the search accepts for each category |
| `public/mappoints.json` | Map categories and points |
| `tools/gerar_estradas.py` | Builds `estradas.bin.gz` from the map tiles |

### Updating the road map

The road grid ships with the site, so nobody has to "prepare" anything in the browser. If the game map changes, rebuild it (needs Python 3 and [Pillow](https://pypi.org/project/pillow/)):

```bash
python tools/gerar_estradas.py
```

The script downloads the 1024 tiles at zoom 13 and classifies each 4×4 px cell as road, land or water, using the same rule as `estradas.js`.

### Adding a language

Copy the `pt` block in `public/i18n.js` under a new code (e.g. `es`), translate the strings, and add a `<button data-lang="es">ES</button>` to both `.idiomas` selectors in `index.html`. To let the search accept terms in that language, add them to `public/sinonimos.js`.

## Credits and disclaimer

- Map imagery and point data: [MapGenie](https://mapgenie.io/grand-theft-auto-6/maps/leonida).
- Interactive map: [Leaflet](https://leafletjs.com/). Font: [Oswald](https://fonts.google.com/specimen/Oswald).
- Fan project, not affiliated with Rockstar Games, Take-Two or MapGenie. *Grand Theft Auto* is a trademark of Take-Two Interactive.
