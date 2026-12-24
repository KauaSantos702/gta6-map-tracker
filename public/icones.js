// Ícones dos pontos: selo redondo na cor do grupo + símbolo da categoria (desenhos próprios, SVG 24x24).
// Desenhados no canvas do Leaflet para continuar rápido com milhares de pontos.
(function () {
  const S = 'fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
  const F = 'fill="#fff"';
  const G = {
    dinheiro: `<path ${S} d="M15.5 7.5c-.6-1.2-1.9-2-3.6-2-2.1 0-3.6 1.1-3.6 2.6 0 3.7 7.6 2 7.6 5.8 0 1.7-1.6 2.8-3.9 2.8-1.8 0-3.3-.8-4-2.2M12 3.5v17"/>`,
    diamante: `<path ${S} d="M7 4h10l4 5-9 11L3 9z M3 9h18 M10 4l-1.5 5L12 20l3.5-11L14 4"/>`,
    haltere: `<path fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" d="M6.5 7v10 M17.5 7v10 M3 9.5v5 M21 9.5v5 M6.5 12h11"/>`,
    musica: `<path ${S} d="M9 17.5V5.5l10-2v12"/><circle ${F} cx="6.8" cy="17.5" r="2.6"/><circle ${F} cx="16.8" cy="15.5" r="2.6"/>`,
    mira: `<circle ${S} cx="12" cy="12" r="6.5"/><path ${S} d="M12 2.5v5 M12 16.5v5 M2.5 12h5 M16.5 12h5"/>`,
    sacola: `<path ${S} d="M5 8h14l-1 12H6z M9 8V6.5a3 3 0 0 1 6 0V8"/>`,
    copo: `<path ${S} d="M6.5 4h11L16 20H8z M7 9.5h10"/>`,
    carro: `<path ${S} d="M3 16.5v-4.5l2.5-5h13l2.5 5v4.5z M3 12h18"/><circle ${F} cx="7" cy="17" r="2"/><circle ${F} cx="17" cy="17" r="2"/>`,
    bomba: `<path ${S} d="M5 20V5a1 1 0 0 1 1-1h7a1 1 0 0 1 1 1v15 M3 20h13 M5 10h9 M14 8l3 3v6a1.5 1.5 0 0 0 3 0V9l-3-3"/>`,
    raio: `<path ${F} d="M13.5 2L5 14h6l-1.5 8L18 10h-6z"/>`,
    onibus: `<path ${S} d="M6 3h12a1 1 0 0 1 1 1v13H5V4a1 1 0 0 1 1-1z M5 11h14 M8 20.5V17 M16 20.5V17"/>`,
    barco: `<path ${S} d="M3 15l2 5h14l2-5z M12 3.5V15 M12 4.5l6.5 8.5H12"/>`,
    camisa: `<path ${S} d="M8.5 3.5L3 6.5l2 4.5 2.2-1V20.5h9.6V10l2.2 1 2-4.5-5.5-3c-.5 1.4-1.9 2.4-3.5 2.4s-3-1-3.5-2.4z"/>`,
    ancora: `<circle ${S} cx="12" cy="5" r="2"/><path ${S} d="M12 7v14 M8 10.5h8 M4.5 14a7.5 7.5 0 0 0 15 0"/>`,
    estrela: `<path ${F} d="M12 2.8l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2L3 9.4l6.2-.9z"/>`,
    livro: `<path ${S} d="M4 19.5V5a2 2 0 0 1 2-2h14v15H6a2 2 0 0 0-2 2 2 2 0 0 0 2 2h14"/>`,
    spray: `<path ${S} d="M8 9.5h8v11.5H8z M10 9.5V6.5h4v3"/><circle ${F} cx="17" cy="3.5" r="1.2"/><circle ${F} cx="20" cy="6" r="1.2"/><circle ${F} cx="20" cy="2" r="1.2"/>`,
    moeda: `<circle ${S} cx="12" cy="12" r="8.5"/><circle ${S} cx="12" cy="12" r="4.5"/>`,
    bau: `<path ${S} d="M3 11h18v9H3z M3 11V9a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v2 M10 13h4v3.5h-4z"/>`,
    carta: `<rect ${S} x="5" y="2.5" width="14" height="19" rx="2"/><path ${F} d="M12 7l3.5 5-3.5 5-3.5-5z"/>`,
    camera: `<path ${S} d="M3 8h4l2-3h6l2 3h4v11.5H3z"/><circle ${S} cx="12" cy="13.5" r="3.5"/>`,
    basquete: `<circle ${S} cx="12" cy="12" r="9"/><path ${S} d="M3 12h18 M12 3v18 M5.6 5.6c3 3.4 3 9.4 0 12.8 M18.4 5.6c-3 3.4-3 9.4 0 12.8"/>`,
    bandeira: `<path ${S} d="M6 21V3"/><path ${F} d="M6.5 3.5H19l-3.2 4.5L19 12.5H6.5z"/>`,
    sinuca: `<circle ${S} cx="12" cy="12" r="9"/><circle ${F} cx="12" cy="12" r="4"/>`,
    lotus: `<path ${S} d="M12 20c-4.5 0-8.5-3-8.5-7 3.2 0 6.3 2 8.5 5 2.2-3 5.3-5 8.5-5 0 4-4 7-8.5 7z M12 18c-2.2-3.2-2.2-8.6 0-12.5 2.2 3.9 2.2 9.3 0 12.5z"/>`,
    controle: `<path ${S} d="M6.5 7.5h11a4.5 4.5 0 0 1 4.4 5.5l-.5 2a2.8 2.8 0 0 1-4.9 1L15 14H9l-1.5 2a2.8 2.8 0 0 1-4.9-1l-.5-2a4.5 4.5 0 0 1 4.4-5.5z M7.5 9.5v4 M5.5 11.5h4"/><circle ${F} cx="16.5" cy="10.5" r="1.1"/><circle ${F} cx="18.3" cy="12.4" r="1.1"/>`,
    peixe: `<path ${S} d="M2.5 12c3.2-5.5 10.5-6 14.5 0-4 6-11.3 5.5-14.5 0z M17 12l4.5-4.5v9z"/><circle ${F} cx="7.5" cy="11" r="1.3"/>`,
    salto: `<path ${S} d="M2.5 20h9l9-9.5 M14.5 10.5h6v-6"/><path ${F} d="M2.5 20l8-5.5V20z"/>`,
    paraquedas: `<path ${S} d="M3 11a9 7.5 0 0 1 18 0z M3 11l9 9.5 9-9.5 M12 11v9.5"/>`,
    aviao: `<path ${S} d="M2.5 12.5l19-8.5-6 16-4.2-5.3z M11.3 14.7L21.5 4"/>`,
    ponte: `<path ${S} d="M2 15.5h20 M4.5 15.5V20 M19.5 15.5V20 M2 15.5c4-8.5 16-8.5 20 0 M8 15.5v-4 M12 15.5v-5.5 M16 15.5v-4"/>`,
    caveira: `<path ${S} d="M12 3a8 8 0 0 0-8 8c0 3 1.8 4.6 3 5.2V20.5h10v-4.3c1.2-.6 3-2.2 3-5.2a8 8 0 0 0-8-8z M10 20.5v-2 M14 20.5v-2"/><circle ${F} cx="9" cy="11.5" r="1.9"/><circle ${F} cx="15" cy="11.5" r="1.9"/>`,
    telefone: `<path ${S} d="M7 3h3.5l1.5 4.5-2.5 1.8a11 11 0 0 0 5.2 5.2l1.8-2.5 4.5 1.5V17a2 2 0 0 1-2 2A15 15 0 0 1 5 5a2 2 0 0 1 2-2z"/>`,
    cofre: `<rect ${S} x="3.5" y="3.5" width="17" height="15" rx="1.5"/><circle ${S} cx="12" cy="11" r="3.3"/><path ${S} d="M6.5 18.5v2 M17.5 18.5v2"/>`,
    frasco: `<path ${S} d="M8.5 3h7 M10 3v6.5l-5.2 9.6A1.3 1.3 0 0 0 6 21h12a1.3 1.3 0 0 0 1.2-1.9L14 9.5V3 M7.2 15h9.6"/>`,
    casa: `<path ${S} d="M3 11l9-7.5 9 7.5v9.5H3z M7.5 20.5v-6h9v6 M7.5 17.5h9"/>`,
    chave: `<path ${S} d="M14.5 3.5a5.5 5.5 0 0 0-5 7.6L3 17.6V21h3.4l6.5-6.5a5.5 5.5 0 0 0 7.6-5l-3.2 1.2-2.7-2.7L15.8 4z"/>`,
    gota: `<path ${S} d="M12 3c4.2 5.2 6.5 8.4 6.5 11.5a6.5 6.5 0 0 1-13 0C5.5 11.4 7.8 8.2 12 3z"/>`,
    tesoura: `<circle ${S} cx="6.5" cy="6.5" r="3"/><circle ${S} cx="6.5" cy="17.5" r="3"/><path ${S} d="M9 8.5L20 19 M9 15.5L20 5"/>`,
    relogio: `<circle ${S} cx="12" cy="12" r="6.5"/><path ${S} d="M12 9v3.5l2.2 1.5 M9 5.5l1-3h4l1 3 M9 18.5l1 3h4l1-3"/>`,
    flamingo: `<path fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" d="M6.2 6.8C6 4 7.6 2.4 9.6 2.4c2.3 0 3.6 1.8 3.2 3.9-.5 2.6-3.6 3.7-3.4 6.7"/><path ${F} d="M7.3 3.6L3.6 7.2l.9 2.3 3-2.4z"/><path ${F} d="M8.2 12.4c1.6-2.6 5.4-3.6 8.6-2.2 1.9.8 3.3 1.5 5 1.3-.9 3.4-4 5.3-7.6 5.3-3.4 0-6.4-1.5-6-4.4z"/><path ${S} d="M13 16v6h-2.4 M15.2 16l2.3 2.2-3 2"/>`,
    meteoro: `<circle ${F} cx="8.5" cy="15.5" r="6"/><path ${S} d="M11.5 8L19 2.5 M14.5 11.5L21.5 6.5 M16.3 15.3l4.7-3"/><circle cx="6.8" cy="14" r="1.4" fill="#0006"/><circle cx="10.3" cy="17.3" r="1.7" fill="#0006"/>`,
    mascara: `<path ${S} d="M3 7.5h13.5V13a3 3 0 0 1-3 3h-1.2l-2.5-2.8L7.2 16H6a3 3 0 0 1-3-3z M20.5 3v13a4 4 0 0 1-4 4H13"/>`,
    naufragio: `<path ${F} d="M2.5 11.5l14.5 5-2.5 3.5H7z"/><path ${S} d="M9.5 13L13 3 M12 5.8l5.5 5.7-7-1.5 M2 21.5c1.7-1.2 3.3-1.2 5 0s3.3 1.2 5 0 3.3-1.2 5 0 3.3 1.2 5 0"/>`,
    pistola: `<path ${F} d="M2.5 6h18.5v4.8h-8.2l-.8 2.7H9.2L7.7 20H3l1.9-9.2H2.5z"/><path ${S} d="M9.5 14.5h2.3c1 0 1.5-.6 1.7-1.5l.5-2"/>`,
    cadeira: `<path ${S} d="M7 2.5V21 M7 12.5h10V21 M7 3h1.5v9"/>`,
    poltrona: `<path ${S} d="M6.5 10V7a3 3 0 0 1 3-3h5a3 3 0 0 1 3 3v3 M3 12a2 2 0 0 1 4 0v2.5h10V12a2 2 0 0 1 4 0v6.5H3z M6 18.5V21 M18 18.5V21"/>`,
    balde: `<path ${S} d="M4.5 9h15l-2 12h-11z M5 9a7 6.5 0 0 1 14 0"/>`,
    cone: `<path ${F} d="M10.5 2.5h3l1.3 4.5H9.2z M8.5 9.3h7l1.3 4.4H7.2z M6.5 16h11l.8 2.5H21.5V21h-19v-2.5h3.2z"/>`,
    container: `<path ${S} d="M2 6.5h20v11.5H2z M6 9.5v5.5 M10 9.5v5.5 M14 9.5v5.5 M18 9.5v5.5"/>`,
    geladeira: `<rect ${S} x="6" y="2.5" width="12" height="18" rx="1.5"/><path ${S} d="M6 9h12 M9 5.2v1.5 M9 12v3.5 M8 20.5v1.2 M16 20.5v1.2"/>`,
    colchao: `<path ${S} d="M2 13l5-6h15l-5 6z M2 13v5h15v-5 M17 18l5-6V7"/><path ${S} d="M7.5 10h9"/>`,
    palete: `<path ${F} d="M2 5.5h20v3H2z M2 15.5h20v3H2z M3 8.5h3.5v7H3z M10.2 8.5h3.6v7h-3.6z M17.5 8.5H21v7h-3.5z"/>`,
    pneu: `<circle fill="none" stroke="#fff" stroke-width="4" cx="12" cy="12" r="7.5"/><path fill="none" stroke="#fff" stroke-width="2" d="M12 .8v2.5 M12 20.7v2.5 M.8 12h2.5 M20.7 12h2.5 M4 4l1.8 1.8 M18.2 18.2L20 20 M20 4l-1.8 1.8 M5.8 18.2L4 20"/>`,
    roda: `<circle ${S} cx="12" cy="12" r="9.5"/><circle ${F} cx="12" cy="12" r="2.3"/><path ${S} d="M12 9.5V3 M14.4 11.2l6.2-2 M13.5 14l3.8 5.3 M10.5 14l-3.8 5.3 M9.6 11.2l-6.2-2"/>`,
    tv: `<rect ${S} x="2.5" y="7.5" width="19" height="13" rx="2"/><path ${S} d="M8 2.5l4 5 4-5 M16.5 7.5v13"/><circle ${F} cx="19" cy="11.5" r="1"/><circle ${F} cx="19" cy="15" r="1"/>`,
    hamburguer: `<path ${F} d="M3 10c0-4 4-6 9-6s9 2 9 6z M3 16.5h18c0 2.5-1.5 4-4 4H7c-2.5 0-4-1.5-4-4z"/><path ${S} d="M3 13.2c1.5 1.2 3 1.2 4.5 0s3-1.2 4.5 0 3 1.2 4.5 0 3-1.2 4.5 0"/>`,
    taca: `<path ${S} d="M3.5 4h17L12 13z M12 13v7.5 M7.5 20.5h9"/><circle ${F} cx="12" cy="7.5" r="1.7"/>`,
    trem: `<rect ${S} x="5" y="2.5" width="14" height="14.5" rx="3"/><path ${S} d="M5 10.5h14 M8.5 17L6 21.5 M15.5 17l2.5 4.5"/><circle ${F} cx="8.8" cy="13.7" r="1.2"/><circle ${F} cx="15.2" cy="13.7" r="1.2"/>`,
    banco: `<path ${F} d="M12 2.5l9.5 5.5v1.5h-19V8z M2.5 18.5h19V21h-19z"/><path fill="none" stroke="#fff" stroke-width="2.4" d="M6 10v8 M12 10v8 M18 10v8"/>`,
    tenis: `<path ${S} d="M2.5 7v10.5h19V15c0-2-2-2.5-4-3-2.5-.7-4.5-2.8-5.5-5L9 8.5C7 9.5 4 9 2.5 7z M2.5 14.5h19 M12.5 11l1.8-1.2"/>`,
    drone: `<rect ${F} x="8.5" y="9" width="7" height="6" rx="1.5"/><path ${S} d="M9 10L5 6.5 M15 10l4-3.5 M9 14l-4 3.5 M15 14l4 3.5 M2 6h6 M16 6h6 M2 18h6 M16 18h6"/>`,
    moto: `<circle ${S} cx="5.5" cy="16" r="3.5"/><circle ${S} cx="18.5" cy="16" r="3.5"/><path ${S} d="M14 5h2.5l2 11"/><path ${F} d="M4 9h5.5l1.5 1.5 5.8-2 .7 3-4 4.5H9.5C9 13 7.5 11 4 11z"/>`,
    bicicleta: `<circle ${S} cx="5.5" cy="16" r="3.8"/><circle ${S} cx="18.5" cy="16" r="3.8"/><path ${S} d="M5.5 16l3.5-7h6.5l-4 7z M9 9L8 6.5H6.5 M18.5 16L15 6h2.5 M9 9l2.5 7"/>`,
    ponto: `<circle ${F} cx="12" cy="12" r="5"/>`,
  };

  // Símbolo pela palavra no nome da categoria (a primeira regra que bater vence).
  const REGRAS = [
    [/^cocaine flamingo/, "flamingo"], [/meteor/, "meteoro"], [/underwater/, "mascara"], [/shipwreck/, "naufragio"],
    [/ammu|weapon/, "pistola"], [/^armchair/, "poltrona"], [/^chair/, "cadeira"], [/^bucket/, "balde"], [/^cone$/, "cone"],
    [/^container/, "container"], [/^fridge/, "geladeira"], [/^mattress/, "colchao"], [/^pallet/, "palete"], [/^tire/, "pneu"],
    [/^tv$/, "tv"], [/^wheel/, "roda"], [/drone/, "drone"], [/mud club/, "bandeira"], [/race bikes|chopper/, "moto"],
    [/pedal power/, "bicicleta"], [/^(big )?bank$/, "banco"], [/fast food|street food/, "hamburguer"], [/^bar$/, "taca"],
    [/footwear/, "tenis"], [/train/, "trem"],
    [/atm|payday|pawn/, "dinheiro"], [/safe/, "cofre"], [/jewel/, "diamante"], [/watch/, "relogio"],
    [/gym/, "haltere"], [/club|playlist/, "musica"], [/shooting/, "mira"], [/kitty|lab/, "frasco"],
    [/contact/, "telefone"], [/convenience|liquor|thrift|electronics|souvenir|formal|sportswear|casual/, "sacola"],
    [/cafe|takeout/, "copo"], [/hair|beauty|tattoo/, "tesoura"],
    [/magazine style|unique clothing/, "camisa"], [/spray|mod shop/, "chave"], [/car wash/, "gota"], [/gas station/, "bomba"],
    [/charger/, "raio"], [/bus stop/, "onibus"], [/ferry/, "barco"], [/garage/, "casa"],
    [/book|magazine|comic/, "livro"], [/mural|tag|billboard/, "spray"],
    [/doubloon/, "moeda"], [/treasure/, "bau"], [/landmark|curiosity|sculpture/, "camera"], [/basketball/, "basquete"],
    [/golf|racing/, "bandeira"], [/pool table/, "sinuca"], [/meditation/, "lotus"], [/arcade/, "controle"],
    [/fishing/, "peixe"], [/stunt jump/, "salto"], [/base jump/, "paraquedas"], [/knife flight/, "aviao"],
    [/bridge/, "ponte"],
  ];
  const POR_GRUPO = {
    "Points of Interest": "ponto", "Robberies": "dinheiro", "Vehicles": "carro", "Style": "camisa", "Food & Drink": "copo",
    "Standout Vehicles": "carro", "Exploration": "estrela", "Kenton's Treasures": "bau", "Collectible Cards": "carta",
    "WAiNK Locations": "camera", "AHOL Street Art - Geographies of Trash": "spray", "Sports": "basquete",
    "Activities": "controle", "Stunts": "salto", "Racing": "bandeira", "Illegal Operations": "caveira",
  };
  // Cor própria de uma categoria (vale sobre a cor do grupo e a dos dados).
  const COR_CATEGORIA = { "Cocaine Flamingo": "#ff5fae" };
  // Cor do grupo, usada quando a categoria vem com o azul padrão (ou sem cor).
  const COR_GRUPO = {
    "Points of Interest": "#2fb36f", "Robberies": "#b44dff", "Vehicles": "#3f7cf0", "Style": "#ff5fae",
    "Food & Drink": "#ff8f2e", "Standout Vehicles": "#2a64d8", "Exploration": "#1fb5c9", "Kenton's Treasures": "#d9a514",
    "Collectible Cards": "#f0436a", "WAiNK Locations": "#8f5cf0", "AHOL Street Art - Geographies of Trash": "#6fb83a",
    "Sports": "#f08a12", "Activities": "#5266e0", "Stunts": "#0098e6", "Racing": "#e03535", "Illegal Operations": "#c92a2a",
  };

  function simbolo(titulo, grupo) {
    if (grupo === "Collectible Cards") return "carta";   // nomes de time e clube confundiam as regras
    const t = titulo.toLowerCase();
    for (const [re, g] of REGRAS) if (re.test(t)) return g;
    return POR_GRUPO[grupo] || "ponto";
  }
  function cor(corCat, grupo, titulo) {
    if (COR_CATEGORIA[titulo]) return COR_CATEGORIA[titulo];
    const c = (corCat || "").toLowerCase();
    return !c || c === "4c8dff" ? COR_GRUPO[grupo] || "#4c8dff" : "#" + c;
  }
  function svg(fundo, glifo) {
    return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 32 32">` +
      `<circle cx="16" cy="16.8" r="14.2" fill="#000" opacity=".35"/>` +
      `<circle cx="16" cy="16" r="14" fill="${fundo}" stroke="#14121b" stroke-width="1.6"/>` +
      `<circle cx="16" cy="16" r="12.2" fill="none" stroke="#fff" stroke-opacity=".28" stroke-width="1"/>` +
      `<g transform="translate(6.4 6.4) scale(.8)">${glifo}</g></svg>`;
  }

  const imgs = new Map();   // catId -> {src, img}
  window.Icones = {
    // info: Map catId -> {title, grupo, color(cru)}; devolve Promise que resolve quando todas as imagens carregaram.
    preparar(cats) {
      const esperas = [];
      cats.forEach(c => {
        const fundo = cor(c.colorCru, c.grupo, c.title);
        const src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg(fundo, G[simbolo(c.title, c.grupo)]));
        const img = new Image();
        esperas.push(new Promise(r => { img.onload = img.onerror = r; }));
        img.src = src;
        imgs.set(c.id, { src, img, cor: fundo });
      });
      return Promise.all(esperas);
    },
    src: id => (imgs.get(id) || {}).src || "",
    cor: id => (imgs.get(id) || {}).cor || "#4c8dff",
    img: id => (imgs.get(id) || {}).img,
  };

  // Marcador de canvas que desenha o ícone (o clique continua pelo círculo do CircleMarker).
  L.IconeCanvas = L.CircleMarker.extend({
    _updatePath() {
      const r = this._renderer, ctx = r && r._ctx, img = this.options.img;
      if (!ctx || !img || !img.complete || this._empty()) return;
      const p = this._point, s = this._radius * 2;
      ctx.globalAlpha = this.options.feito ? 0.4 : 1;
      ctx.drawImage(img, p.x - s / 2, p.y - s / 2, s, s);
      if (this.options.feito) {
        ctx.globalAlpha = 1; ctx.strokeStyle = "#3fe08a"; ctx.lineWidth = 3; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(p.x - s * .22, p.y); ctx.lineTo(p.x - s * .05, p.y + s * .18); ctx.lineTo(p.x + s * .26, p.y - s * .2); ctx.stroke();
      }
      ctx.globalAlpha = 1;
    },
  });
})();
