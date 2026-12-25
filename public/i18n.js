// Textos da interface em português e inglês.
// No HTML: data-i18n (texto), data-i18n-html, data-i18n-title, data-i18n-placeholder, data-i18n-aria.
// No JS: t("chave", { variavel: valor }) — "{variavel}" no texto é trocado pelo valor.
(function () {
  const TEXTOS = {
    pt: {
      tituloPagina: "GTA 6 · Rota de colecionáveis",
      abrirMenu: "Abrir menu", topoSub: "Rota", gerarRota: "Gerar rota",
      recolher: "Esconder/mostrar painel",
      marcaSub: "ROTA DE COLECIONÁVEIS",
      intro: "Clique no mapa onde você está e gere a rota que passa por todos os pontos marcados.",
      mostrarTudo: "Mostrar tudo", esconderTudo: "Esconder tudo", selecaoPedida: "Seleção pedida",
      carregandoPontos: "Carregando pontos do mapa...",
      secRota: "Rota", apagarRota: "Apagar rota",
      statsInicial: "Clique no mapa para marcar sua posição.",
      comecar: "▶ Começar rota",
      porEstrada: "Seguir as estradas (de carro)", ocultarFeitos: "Ignorar pontos já coletados", mostrarNums: "Numerar a ordem no mapa",
      estCarregando: "Mapa de estradas: carregando…",
      proximos: "Próximos da rota",
      secLocais: "Locais", busca: "Buscar item ou categoria...",
      secProgresso: "Progresso", progressoDica: "Clique num ponto do mapa, ou busque o item em Locais, e marque “coletado”. Fica salvo neste navegador.",
      zerar: "Zerar coletados", esconderFeitos: "Esconder coletados no mapa", desfazer: "Desfazer",
      outroDispositivo: "Usar em outro dispositivo", exportar: "Exportar dados", importar: "Importar dados",
      transferirDica: "Exporte um arquivo aqui, envie para o outro dispositivo e importe lá. Leva os coletados, os filtros, a posição, a rota e as opções.",
      exportado: "Arquivo <b>{arq}</b> gerado com {n} ponto(s) coletado(s).",
      importado: "Dados importados: <b>{n}</b> ponto(s) coletado(s).",
      importarInvalido: "Não consegui ler este arquivo. Escolha o .json exportado por este site.",
      rotaNaoImportada: "A rota do arquivo não pôde ser usada; gere uma nova.",
      escolhaImportar: "Coletados no arquivo: <b>{n}</b> ({novos} que você não tem aqui)<br>Coletados aqui: <b>{atual}</b>",
      juntar: "Juntar", juntarDica: "Soma os coletados do arquivo aos seus. Seus filtros e sua rota não mudam.",
      substituir: "Substituir", substituirDica: "Apaga os dados deste dispositivo e usa só os do arquivo.",
      cancelar: "Cancelar", juntado: "Saves juntados: <b>{novos}</b> ponto(s) novo(s), <b>{n}</b> coletado(s) no total.",
      secAjustes: "Ajustes", tiles: "Mapa embaralhado?", tilesDica: "Use se o fundo do mapa aparecer embaralhado",
      verEstradas: "Ver estradas", refazer: "Refazer estradas",
      refazerDica: "Lê o mapa de novo neste navegador (~1 min). Só é preciso se o mapa do jogo mudar.",
      rodape: "Mapa e pontos: MapGenie · Ícones e rota: este site",
      navRegiao: "Navegação da rota", navFechar: "Encerrar a navegação (a rota continua salva)",
      navAnt: "Voltar ao ponto anterior (←)", pular: "Pular", navPular: "Pular este ponto sem marcar (→)",
      navOk: "Marcar como coletado e ir para o próximo (Enter)",
      atalhos: "Atalhos: Enter = concluído · → pular · ← anterior",
      voceAqui: "Você está aqui",
      posMarcada: "Posição marcada. Agora clique em <b>Gerar rota</b>.",
      grupoDica: "Mostrar/esconder o grupo todo",
      nenhumaCat: "Nenhum item ou categoria com esse nome.",
      itensAchados: "Itens ({n})", refineBusca: "… e mais {n}. Digite mais para filtrar.",
      verItens: "Ver itens da categoria", verNoMapa: "Ver no mapa",
      pontosVisiveis: "{n} pontos visíveis",
      marcarColetado: "Marcar coletado", desmarcarColetado: "Desmarcar coletado",
      aguardePontos: "Aguarde o carregamento dos pontos.",
      cliqueMapa: "Clique no mapa para marcar onde você está.",
      nenhumPonto: "Nenhum ponto nas categorias marcadas.",
      calculando: "Calculando…",
      estradasCarregando: "O mapa de estradas ainda está carregando. Tente de novo em instantes, ou desmarque “Seguir as estradas”.",
      rotaReta: "<b>{n}</b> pontos na rota · <b>{p}%</b> mais curta que ir sempre no mais próximo. Distância em linha reta (não segue ruas).",
      rotaRuas: "<b>{n}</b> pontos na rota, seguindo as ruas · <b>{p}%</b> mais curta que ir sempre no mais próximo.",
      trechosFalhos: "{n} trecho(s) sem caminho por terra: desenhados em linha tracejada (barco/voo).",
      erroRota: "Erro na rota: {e}",
      fase_distancias: "Medindo distâncias pelas ruas", fase_ordem: "Otimizando a ordem", fase_tracado: "Traçando o caminho nas ruas",
      eMais: "… e mais {n}",
      gereRota: "Gere uma rota primeiro.",
      coletados: "{c} de {n} coletados",
      fimRota: "Fim da rota", rotaConcluida: "Rota concluída! 🎉", chegouFim: "Você chegou ao fim da rota",
      todosColetados: "Todos os {n} pontos coletados.",
      pulados: "{n} ponto(s) pulado(s). Use ‹ para voltar a eles.",
      encerrar: "Encerrar",
      pontoXdeN: "Ponto {i} de {n}",
      semTerra: "Sem caminho por terra até aqui: vá de barco ou de voo.",
      desmarcar: "↺ Desmarcar", concluido: "✓ Concluído",
      rotaSalva: "Rota salva com <b>{n}</b> pontos.",
      lendoMapa: "Lendo o mapa… {p}% ({f}/{t} imagens)",
      estPronto: "Mapa de estradas <b>pronto</b>.",
      estProntoFalhas: "Mapa de estradas <b>pronto</b> ({n} imagens falharam).",
      falhou: "Falhou: {e}",
      estNaoCarregou: "O mapa de estradas ainda não carregou.",
      estErroCarregar: '<span class="aviso">Não consegui carregar o mapa de estradas.</span> Clique em <b>Refazer estradas</b> (~1 min).',
      erro: "Erro: {e}",
      confirmZerar: "Zerar todos os pontos coletados?",
      fechar: "Fechar",
      dicaCelular: "Toque no mapa para marcar onde você está, depois em <b>Gerar rota</b>. Filtros no menu ☰.",
      erroPontos: "Erro ao carregar mappoints.json: {e}",
      atribuicao: "Mapa: MapGenie",
      idioma: "Idioma",
    },
    en: {
      tituloPagina: "GTA 6 · Collectibles Route",
      abrirMenu: "Open menu", topoSub: "Route", gerarRota: "Generate route",
      recolher: "Hide/show panel",
      marcaSub: "COLLECTIBLES ROUTE",
      intro: "Click the map where you are and generate a route through every selected point.",
      mostrarTudo: "Show all", esconderTudo: "Hide all", selecaoPedida: "Default selection",
      carregandoPontos: "Loading map points...",
      secRota: "Route", apagarRota: "Clear route",
      statsInicial: "Click the map to mark your position.",
      comecar: "▶ Start route",
      porEstrada: "Follow the roads (by car)", ocultarFeitos: "Skip points already collected", mostrarNums: "Number the order on the map",
      estCarregando: "Road map: loading…",
      proximos: "Next on the route",
      secLocais: "Locations", busca: "Search item or category...",
      secProgresso: "Progress", progressoDica: "Click a point on the map, or search for the item under Locations, and mark it “collected”. It is saved in this browser.",
      zerar: "Reset collected", esconderFeitos: "Hide collected on the map", desfazer: "Undo",
      outroDispositivo: "Use on another device", exportar: "Export data", importar: "Import data",
      transferirDica: "Export a file here, send it to the other device and import it there. Includes collected points, filters, position, route and options.",
      exportado: "File <b>{arq}</b> created with {n} collected point(s).",
      importado: "Data imported: <b>{n}</b> collected point(s).",
      importarInvalido: "Could not read this file. Choose the .json exported by this site.",
      rotaNaoImportada: "The route in the file could not be used; generate a new one.",
      escolhaImportar: "Collected in the file: <b>{n}</b> ({novos} you don't have here)<br>Collected here: <b>{atual}</b>",
      juntar: "Merge", juntarDica: "Adds the file's collected points to yours. Your filters and route stay the same.",
      substituir: "Replace", substituirDica: "Erases the data on this device and uses only the file's.",
      cancelar: "Cancel", juntado: "Saves merged: <b>{novos}</b> new point(s), <b>{n}</b> collected in total.",
      secAjustes: "Settings", tiles: "Scrambled map?", tilesDica: "Use this if the map background looks scrambled",
      verEstradas: "Show roads", refazer: "Rebuild roads",
      refazerDica: "Reads the map again in this browser (~1 min). Only needed if the game map changes.",
      rodape: "Map and points: MapGenie · Icons and route: this site",
      navRegiao: "Route navigation", navFechar: "End navigation (the route stays saved)",
      navAnt: "Back to the previous point (←)", pular: "Skip", navPular: "Skip this point without marking it (→)",
      navOk: "Mark as collected and go to the next one (Enter)",
      atalhos: "Shortcuts: Enter = done · → skip · ← previous",
      voceAqui: "You are here",
      posMarcada: "Position marked. Now click <b>Generate route</b>.",
      grupoDica: "Show/hide the whole group",
      nenhumaCat: "No item or category with that name.",
      itensAchados: "Items ({n})", refineBusca: "… and {n} more. Type more to narrow it down.",
      verItens: "Show the items in this category", verNoMapa: "Show on the map",
      pontosVisiveis: "{n} visible points",
      marcarColetado: "Mark collected", desmarcarColetado: "Unmark collected",
      aguardePontos: "Wait for the points to load.",
      cliqueMapa: "Click the map to mark where you are.",
      nenhumPonto: "No points in the selected categories.",
      calculando: "Calculating…",
      estradasCarregando: "The road map is still loading. Try again in a moment, or turn off “Follow the roads”.",
      rotaReta: "<b>{n}</b> points on the route · <b>{p}%</b> shorter than always going to the nearest one. Straight-line distance (does not follow roads).",
      rotaRuas: "<b>{n}</b> points on the route, following the roads · <b>{p}%</b> shorter than always going to the nearest one.",
      trechosFalhos: "{n} leg(s) with no land path: drawn as dashed lines (boat/flight).",
      erroRota: "Route error: {e}",
      fase_distancias: "Measuring road distances", fase_ordem: "Optimizing the order", fase_tracado: "Drawing the path on the roads",
      eMais: "… and {n} more",
      gereRota: "Generate a route first.",
      coletados: "{c} of {n} collected",
      fimRota: "End of route", rotaConcluida: "Route complete! 🎉", chegouFim: "You reached the end of the route",
      todosColetados: "All {n} points collected.",
      pulados: "{n} point(s) skipped. Use ‹ to go back to them.",
      encerrar: "Finish",
      pontoXdeN: "Point {i} of {n}",
      semTerra: "No land path to here: go by boat or by air.",
      desmarcar: "↺ Unmark", concluido: "✓ Done",
      rotaSalva: "Saved route with <b>{n}</b> points.",
      lendoMapa: "Reading the map… {p}% ({f}/{t} images)",
      estPronto: "Road map <b>ready</b>.",
      estProntoFalhas: "Road map <b>ready</b> ({n} images failed).",
      falhou: "Failed: {e}",
      estNaoCarregou: "The road map has not loaded yet.",
      estErroCarregar: '<span class="aviso">Could not load the road map.</span> Click <b>Rebuild roads</b> (~1 min).',
      erro: "Error: {e}",
      confirmZerar: "Reset all collected points?",
      fechar: "Close",
      dicaCelular: "Tap the map to mark where you are, then <b>Generate route</b>. Filters are in the ☰ menu.",
      erroPontos: "Error loading mappoints.json: {e}",
      atribuicao: "Map: MapGenie",
      idioma: "Language",
    },
  };

  const salvo = localStorage.getItem("gta6rota.lang");
  let lang = TEXTOS[salvo] ? salvo : ((navigator.language || "").toLowerCase().startsWith("pt") ? "pt" : "en");
  const ouvintes = [];

  function t(chave, vars) {
    let s = (TEXTOS[lang] && TEXTOS[lang][chave]) ?? TEXTOS.pt[chave] ?? chave;
    if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? vars[k] : m));
    return s;
  }
  function aplicar(raiz = document) {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = t("tituloPagina");
    raiz.querySelectorAll("[data-i18n]").forEach(e => { e.textContent = t(e.dataset.i18n); });
    raiz.querySelectorAll("[data-i18n-html]").forEach(e => { e.innerHTML = t(e.dataset.i18nHtml); });
    raiz.querySelectorAll("[data-i18n-title]").forEach(e => { e.title = t(e.dataset.i18nTitle); });
    raiz.querySelectorAll("[data-i18n-placeholder]").forEach(e => { e.placeholder = t(e.dataset.i18nPlaceholder); });
    raiz.querySelectorAll("[data-i18n-aria]").forEach(e => { e.setAttribute("aria-label", t(e.dataset.i18nAria)); });
    raiz.querySelectorAll("[data-lang]").forEach(b => b.classList.toggle("ativo", b.dataset.lang === lang));
  }
  function mudar(novo) {
    if (!TEXTOS[novo] || novo === lang) return;
    lang = novo; localStorage.setItem("gta6rota.lang", lang);
    aplicar(); ouvintes.forEach(f => f(lang));
  }
  document.addEventListener("click", e => { const b = e.target instanceof Element && e.target.closest("[data-lang]"); if (b) mudar(b.dataset.lang); });

  window.I18n = { t, aplicar, mudar, get lang() { return lang; }, aoMudar: f => ouvintes.push(f) };
  window.t = t;
})();
