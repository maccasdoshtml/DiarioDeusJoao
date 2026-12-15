/* ===== DADOS DA BÍBLIA (66 LIVROS) =====
   abrev: chave usada em VERSICULOS_MEMORIA e nas pastas data/bible/acf/
   usfm: código usado pela API pública HelloAO (por_bsl) como fallback online */
const BIBLIA = {
  "Gênesis": { abrev: "Gn", usfm: "GEN", caps: 50 },
  "Êxodo": { abrev: "Ex", usfm: "EXO", caps: 40 },
  "Levítico": { abrev: "Lv", usfm: "LEV", caps: 27 },
  "Números": { abrev: "Nm", usfm: "NUM", caps: 36 },
  "Deuteronômio": { abrev: "Dt", usfm: "DEU", caps: 34 },
  "Josué": { abrev: "Jos", usfm: "JOS", caps: 24 },
  "Juízes": { abrev: "Jz", usfm: "JDG", caps: 21 },
  "Rute": { abrev: "Rt", usfm: "RUT", caps: 4 },
  "1 Samuel": { abrev: "1Sm", usfm: "1SA", caps: 31 },
  "2 Samuel": { abrev: "2Sm", usfm: "2SA", caps: 24 },
  "1 Reis": { abrev: "1Rs", usfm: "1KI", caps: 22 },
  "2 Reis": { abrev: "2Rs", usfm: "2KI", caps: 25 },
  "1 Crônicas": { abrev: "1Cr", usfm: "1CH", caps: 29 },
  "2 Crônicas": { abrev: "2Cr", usfm: "2CH", caps: 36 },
  "Esdras": { abrev: "Ed", usfm: "EZR", caps: 10 },
  "Neemias": { abrev: "Ne", usfm: "NEH", caps: 13 },
  "Ester": { abrev: "Est", usfm: "EST", caps: 10 },
  "Jó": { abrev: "Jó", usfm: "JOB", caps: 42 },
  "Salmos": { abrev: "Sl", usfm: "PSA", caps: 150 },
  "Provérbios": { abrev: "Pv", usfm: "PRO", caps: 31 },
  "Eclesiastes": { abrev: "Ecl", usfm: "ECC", caps: 12 },
  "Cantares de Salomão": { abrev: "Ct", usfm: "SNG", caps: 8 },
  "Isaías": { abrev: "Is", usfm: "ISA", caps: 66 },
  "Jeremias": { abrev: "Jr", usfm: "JER", caps: 52 },
  "Lamentações": { abrev: "Lm", usfm: "LAM", caps: 5 },
  "Ezequiel": { abrev: "Ez", usfm: "EZK", caps: 48 },
  "Daniel": { abrev: "Dn", usfm: "DAN", caps: 12 },
  "Oseias": { abrev: "Os", usfm: "HOS", caps: 14 },
  "Joel": { abrev: "Jl", usfm: "JOL", caps: 3 },
  "Amós": { abrev: "Am", usfm: "AMO", caps: 9 },
  "Obadias": { abrev: "Oba", usfm: "OBA", caps: 1 },
  "Jonas": { abrev: "Jn", usfm: "JON", caps: 4 },
  "Miqueias": { abrev: "Mq", usfm: "MIC", caps: 7 },
  "Naum": { abrev: "Na", usfm: "NAM", caps: 3 },
  "Habacuque": { abrev: "Hc", usfm: "HAB", caps: 3 },
  "Sofonias": { abrev: "Sof", usfm: "ZEP", caps: 3 },
  "Ageu": { abrev: "Ag", usfm: "HAG", caps: 2 },
  "Zacarias": { abrev: "Zac", usfm: "ZEC", caps: 14 },
  "Malaquias": { abrev: "Ml", usfm: "MAL", caps: 4 },
  "Mateus": { abrev: "Mt", usfm: "MAT", caps: 28 },
  "Marcos": { abrev: "Mc", usfm: "MRK", caps: 16 },
  "Lucas": { abrev: "Lc", usfm: "LUK", caps: 24 },
  "João": { abrev: "Jo", usfm: "JHN", caps: 21 },
  "Atos": { abrev: "At", usfm: "ACT", caps: 28 },
  "Romanos": { abrev: "Rm", usfm: "ROM", caps: 16 },
  "1 Coríntios": { abrev: "1Co", usfm: "1CO", caps: 16 },
  "2 Coríntios": { abrev: "2Co", usfm: "2CO", caps: 13 },
  "Gálatas": { abrev: "Gl", usfm: "GAL", caps: 6 },
  "Efésios": { abrev: "Ef", usfm: "EPH", caps: 6 },
  "Filipenses": { abrev: "Fp", usfm: "PHP", caps: 4 },
  "Colossenses": { abrev: "Cl", usfm: "COL", caps: 4 },
  "1 Tessalonicenses": { abrev: "1Ts", usfm: "1TH", caps: 5 },
  "2 Tessalonicenses": { abrev: "2Ts", usfm: "2TH", caps: 3 },
  "1 Timóteo": { abrev: "1Tm", usfm: "1TI", caps: 6 },
  "2 Timóteo": { abrev: "2Tm", usfm: "2TI", caps: 4 },
  "Tito": { abrev: "Tt", usfm: "TIT", caps: 3 },
  "Filemom": { abrev: "Fm", usfm: "PHM", caps: 1 },
  "Hebreus": { abrev: "Hb", usfm: "HEB", caps: 13 },
  "Tiago": { abrev: "Tg", usfm: "JAS", caps: 5 },
  "1 Pedro": { abrev: "1Pe", usfm: "1PE", caps: 5 },
  "2 Pedro": { abrev: "2Pe", usfm: "2PE", caps: 3 },
  "1 João": { abrev: "1Jo", usfm: "1JN", caps: 5 },
  "2 João": { abrev: "2Jo", usfm: "2JN", caps: 1 },
  "3 João": { abrev: "3Jo", usfm: "3JN", caps: 1 },
  "Judas": { abrev: "Jd", usfm: "JUD", caps: 1 },
  "Apocalipse": { abrev: "Ap", usfm: "REV", caps: 22 }
};

/* ===== VERSÍCULOS PRINCIPAIS (EMBEDDED PARA OFFLINE) ===== */
const VERSICULOS_MEMORIA = {
  "Sl-23": [
    "O Senhor é o meu pastor; nada me faltará.",
    "Deitar-me faz em verdes pastos; guia-me mansamente a águas tranquilas.",
    "Refrigera a minha alma; guia-me nas veredas da justiça por amor do seu nome.",
    "Ainda que eu ande pelo vale da sombra da morte, não temerei mal algum, porque tu estás comigo; a tua vara e o teu cajado me consolam.",
    "Preparas uma mesa perante mim na presença dos meus inimigos; unges a minha cabeça com óleo, o meu cálice transborda.",
    "Certamente que a bondade e a misericórdia me seguirão todos os dias da minha vida; e habitarei na casa do Senhor por longos dias."
  ],
  "Sl-91": [
    "Aquele que habita no esconderijo do Altíssimo, à sombra do Onipotente descansará.",
    "Direi do Senhor: Ele é o meu Deus, o meu refúgio, a minha fortaleza, e nele confiarei.",
    "Porque ele te livrará do laço do passarinheiro, e da peste perniciosa.",
    "Ele te cobrirá com as suas penas, e debaixo das suas asas te confiarás; a sua verdade será o teu escudo e broquel.",
    "Não terás medo do terror de noite nem da seta que voa de dia, nem da peste que anda na escuridão, nem da mortandade que assola ao meio-dia."
  ],
  "Sl-121": [
    "Elevo os meus olhos para os montes: de onde me virá o socorro?",
    "O meu socorro vem do Senhor, que fez o céu e a terra.",
    "Não deixará vacilar o teu pé; aquele que te guarda não tosquenejará.",
    "Eis que não tosquenejará nem dormirá o guarda de Israel.",
    "O Senhor é quem te guarda; o Senhor é a tua sombra à tua direita.",
    "O sol não te molestará de dia, nem a lua de noite.",
    "O Senhor te guardará de todo o mal; guardará a tua alma.",
    "O Senhor guardará a tua entrada e a tua saída, desde agora e para sempre."
  ],
  "Jo-3": [
    "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.",
    "Porque Deus não enviou o seu Filho ao mundo para condenar o mundo, mas para que o mundo fosse salvo por ele."
  ],
  "Jo-14": [
    "Não se turbe o vosso coração; credes em Deus, crede também em mim.",
    "Na casa de meu Pai há muitas moradas; se não fosse assim, eu vo-lo teria dito; vou preparar-vos lugar.",
    "Eu sou o caminho, e a verdade, e a vida; ninguém vem ao Pai senão por mim."
  ],
  "Rm-8": [
    "Portanto, agora nenhuma condenação há para os que estão em Cristo Jesus.",
    "Porque a lei do Espírito de vida, em Cristo Jesus, me livrou da lei do pecado e da morte.",
    "Sabemos que todas as coisas cooperam para o bem daqueles que amam a Deus."
  ],
  "Fp-4": [
    "Não estejais inquietos por coisa alguma; antes, as vossas petições sejam em tudo conhecidas diante de Deus, pela oração e súplica, com ação de graças.",
    "E a paz de Deus, que excede todo o entendimento, guardará os vossos corações e os vossos sentimentos em Cristo Jesus.",
    "Tudo posso naquele que me fortalece."
  ],
  "Mt-11": [
    "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.",
    "Tomai sobre vós o meu jugo, e aprendei de mim, que sou manso e humilde de coração; e encontrareis descanso para as vossas almas."
  ],
  "Pv-3": [
    "Confia no Senhor de todo o teu coração, e não te estribes no teu próprio entendimento.",
    "Reconhece-o em todos os teus caminhos, e ele endireitará as tuas veredas."
  ],
  "Is-41": [
    "Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus; eu te fortaleço, e te ajudo, e te sustento com a destra da minha justiça."
  ]
};

/* ===== MENSAGENS DE APOIO ===== */
const MENSAGENS_APOIO = [
  { texto: "Você está no caminho certo. Deus guia os seus passos, mesmo quando você não vê o caminho todo.", ref: "Provérbios 3:5-6" },
  { texto: "Não desista. Aquele que começou a boa obra em você vai completá-la até o dia de Cristo Jesus.", ref: "Filipenses 1:6" },
  { texto: "Deus não te deu espírito de covardia, mas de poder, de amor e de moderação.", ref: "2 Timóteo 1:7" },
  { texto: "Entregue o seu caminho ao Senhor; confie nEle, e o mais Ele fará.", ref: "Salmo 37:5" },
  { texto: "O choro pode durar uma noite, mas a alegria vem pela manhã.", ref: "Salmo 30:5" },
  { texto: "Você é mais do que vencedor por Aquele que nos amou.", ref: "Romanos 8:37" },
  { texto: "Deus é o seu refúgio e fortaleza, socorro bem presente na angústia.", ref: "Salmo 46:1" },
  { texto: "Nada pode separar você do amor de Deus que está em Cristo Jesus.", ref: "Romanos 8:38-39" },
  { texto: "Confie no Senhor de todo o seu coração e não se apoie em seu próprio entendimento.", ref: "Provérbios 3:5" },
  { texto: "Os que confiam no Senhor são como o monte Sião, que não se abala, mas permanece para sempre.", ref: "Salmo 125:1" },
  { texto: "Deus cuida de você. Lance sobre Ele toda a sua ansiedade.", ref: "1 Pedro 5:7" },
  { texto: "O Senhor firma os passos do homem bom e dele se agrada o seu caminho.", ref: "Salmo 37:23" },
  { texto: "Seja forte e corajoso. Não temas, pois o Senhor, o seu Deus, estará com você por onde você andar.", ref: "Josué 1:9" },
  { texto: "Alegrem-se na esperança, sejam pacientes na tribulação, perseverem na oração.", ref: "Romanos 12:12" },
  { texto: "O Senhor é a minha luz e a minha salvação; a quem temerei?", ref: "Salmo 27:1" }
];

/* ===== VERSÍCULOS PARA O CAMINHO ===== */
const VERSICULOS_CAMINHO = [
  { ref: "Salmo 23:1", txt: "O Senhor é o meu pastor; nada me faltará." },
  { ref: "Salmo 46:1", txt: "Deus é o nosso refúgio e fortaleza, socorro bem presente na angústia." },
  { ref: "Isaías 41:10", txt: "Não temas, porque eu sou contigo; não te assombres, porque eu sou teu Deus." },
  { ref: "Filipenses 4:13", txt: "Tudo posso naquele que me fortalece." },
  { ref: "Romanos 8:28", txt: "Todas as coisas cooperam para o bem daqueles que amam a Deus." },
  { ref: "Jeremias 29:11", txt: "Eu sei os pensamentos que tenho a vosso respeito, diz o Senhor; pensamentos de paz, e não de mal." },
  { ref: "Provérbios 3:5-6", txt: "Confia no Senhor de todo o teu coração e não te estribes no teu próprio entendimento." },
  { ref: "Mateus 11:28", txt: "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei." },
  { ref: "Salmo 121:1-2", txt: "Elevo os meus olhos para os montes: de onde me virá o socorro? O meu socorro vem do Senhor." },
  { ref: "2 Coríntios 5:7", txt: "Porque andamos por fé, e não por vista." }
];

/* ===== ESTADO ===== */
let estado = {
  livroAtual: null,
  capituloAtual: 1,
  entradaEditando: null,
  mensagemAtualIndex: null
};

/* ===== ELEMENTOS DOM ===== */
const els = {
  tabs: document.querySelectorAll('.tab'),
  panels: document.querySelectorAll('.tab-panel'),
  selectLivro: document.getElementById('selectLivro'),
  selectCap: document.getElementById('selectCapitulo'),
  versiculos: document.getElementById('versiculos'),
  btnPrev: document.getElementById('btnPrevCap'),
  btnNext: document.getElementById('btnNextCap'),
  btnNovaEntrada: document.getElementById('btnNovaEntrada'),
  listaEntradas: document.getElementById('listaEntradas'),
  diarioVazio: document.getElementById('diarioVazio'),
  modalEntrada: document.getElementById('modalEntrada'),
  modalVer: document.getElementById('modalVer'),
  formEntrada: document.querySelector('#modalEntrada form'),
  inputTitulo: document.getElementById('inputTitulo'),
  inputTexto: document.getElementById('inputTexto'),
  inputVersiculo: document.getElementById('inputVersiculo'),
  btnFecharModal: document.getElementById('btnFecharModal'),
  btnCancelar: document.getElementById('btnCancelar'),
  btnExcluir: document.getElementById('btnExcluir'),
  btnEditar: document.getElementById('btnEditar'),
  capituloTitulo: document.getElementById('capituloTitulo'),
  btnFecharVer: document.getElementById('btnFecharVer'),
  btnFecharVerFooter: document.getElementById('btnFecharVerFooter'),
  textoMensagem: document.getElementById('textoMensagem'),
  refMensagem: document.getElementById('refMensagem'),
  btnNovaMensagem: document.getElementById('btnNovaMensagem'),
  versiculosCaminho: document.getElementById('versiculosCaminho'),
  btnTheme: document.getElementById('btnTheme'),
  toastContainer: document.getElementById('toastContainer')
};

/* ===== INICIALIZAÇÃO ===== */
document.addEventListener('DOMContentLoaded', init);

function init() {
  carregarTema();
  popularLivros();
  carregarDiario();
  renderMensagemDia();
  renderVersiculosCaminho();
  bindEvents();
  // Atalhos do manifesto PWA: ?new=1 (Nova Entrada) e ?msg=1 (Mensagem do Dia)
  const params = new URLSearchParams(location.search);
  if (params.get('new') === '1') {
    trocarTab('diario');
    abrirModalEntrada();
    return;
  }
  if (params.get('msg') === '1') {
    trocarTab('mensagens');
    renderMensagemDia(true);
    return;
  }
  // Verifica se veio de link direto
  const hash = location.hash.slice(1);
  if (hash && ['biblia', 'diario', 'mensagens'].includes(hash)) {
    trocarTab(hash);
  }
}

/* ===== EVENTOS ===== */
function bindEvents() {
  // Abas
  els.tabs.forEach(tab => tab.addEventListener('click', () => trocarTab(tab.dataset.tab)));

  // Bíblia
  els.selectLivro.addEventListener('change', onLivroChange);
  els.selectCap.addEventListener('change', onCapChange);
  els.btnPrev.addEventListener('click', () => navegarCapitulo(-1));
  els.btnNext.addEventListener('click', () => navegarCapitulo(1));

  // Diário
  els.btnNovaEntrada.addEventListener('click', () => abrirModalEntrada());
  els.btnFecharModal.addEventListener('click', () => fecharModal(els.modalEntrada));
  els.btnCancelar.addEventListener('click', () => fecharModal(els.modalEntrada));
  els.formEntrada.addEventListener('submit', salvarEntrada);

  // Modal ver
  els.btnFecharVer.addEventListener('click', () => fecharModal(els.modalVer));
  els.btnFecharVerFooter.addEventListener('click', () => fecharModal(els.modalVer));
  els.btnExcluir.addEventListener('click', excluirEntradaAtual);
  if (els.btnEditar) {
    els.btnEditar.addEventListener('click', editarEntradaAtual);
  }

  // Mensagens
  els.btnNovaMensagem.addEventListener('click', () => renderMensagemDia(true));

  // Tema
  els.btnTheme.addEventListener('click', toggleTema);

  // Fechar modal clicando fora
  [els.modalEntrada, els.modalVer].forEach(m => {
    m.addEventListener('click', e => { if (e.target === m) fecharModal(m); });
  });
}

/* ===== ABAS ===== */
function trocarTab(tabName) {
  els.tabs.forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tabName);
    t.setAttribute('aria-selected', t.dataset.tab === tabName);
  });
  els.panels.forEach(p => p.classList.toggle('active', p.id === `tab-${tabName}`));
  location.hash = tabName;
}

/* ===== BÍBLIA ===== */
function popularLivros() {
  Object.entries(BIBLIA).forEach(([nome, info]) => {
    const opt = document.createElement('option');
    opt.value = nome;
    opt.textContent = `${nome} (${info.caps} caps)`;
    els.selectLivro.appendChild(opt);
  });
}

function onLivroChange() {
  const livro = els.selectLivro.value;
  estado.livroAtual = livro;
  estado.capituloAtual = 1;

  els.selectCap.innerHTML = '<option value="">Capítulo</option>';
  els.selectCap.disabled = !livro;

  if (livro) {
    const total = BIBLIA[livro].caps;
    for (let i = 1; i <= total; i++) {
      const opt = document.createElement('option');
      opt.value = i;
      opt.textContent = `Capítulo ${i}`;
      els.selectCap.appendChild(opt);
    }
    els.selectCap.value = 1;
    carregarCapitulo(livro, 1);
  } else {
    if (els.capituloTitulo) els.capituloTitulo.textContent = 'Escolha um livro';
    els.versiculos.innerHTML = '<p class="placeholder">Escolha um livro e capítulo acima para ler a Palavra</p>';
    atualizarBotoesNav();
  }
}

function onCapChange() {
  if (estado.livroAtual) {
    estado.capituloAtual = parseInt(els.selectCap.value);
    carregarCapitulo(estado.livroAtual, estado.capituloAtual);
  }
}

async function carregarCapitulo(livro, cap) {
  const info = BIBLIA[livro];
  const key = `${info.abrev}-${cap}`;
  if (els.capituloTitulo) {
    els.capituloTitulo.textContent = `${livro} — Capítulo ${cap}`;
  }

  // 1) Versículos embutidos (offline imediato)
  const versiculos = VERSICULOS_MEMORIA[key];
  if (versiculos) {
    renderVersiculos(versiculos);
    atualizarBotoesNav();
    return;
  }

  els.versiculos.innerHTML = '<p class="placeholder">Carregando o capítulo…</p>';

  // 2) Arquivo local ACF: data/bible/acf/[abrev]/[capitulo].json
  try {
    const respLocal = await fetch(`data/bible/acf/${info.abrev.toLowerCase()}/${cap}.json`);
    if (respLocal.ok) {
      const dados = await respLocal.json();
      if (Array.isArray(dados.verses) && dados.verses.length) {
        renderVersiculos(dados.verses);
        atualizarBotoesNav();
        return;
      }
    }
  } catch (e) {
    // Sem arquivo local: segue para a API online.
  }

  // 3) API pública HelloAO (Bíblia Portuguesa Mundial, por_bsl) — fallback online
  try {
    const resp = await fetch(`https://bible.helloao.org/api/por_bsl/${info.usfm}/${cap}.json`);
    if (resp.ok) {
      const data = await resp.json();
      const verses = extrairVersiculosHelloAO(data);
      if (verses.length) {
        renderVersiculosAPI(verses);
        atualizarBotoesNav();
        return;
      }
    }
  } catch (e) {
    console.log('Offline ou API indisponível');
  }

  renderVersiculosFallback(livro, cap);
  atualizarBotoesNav();
}

function textoDaParte(parte) {
  // A HelloAO mistura formatos por livro/versículo:
  // "texto puro" | { text: "..." } | { noteId } | { lineBreak } (sem texto)
  if (typeof parte === 'string') return parte;
  if (parte && typeof parte.text === 'string') return parte.text;
  if (parte && Array.isArray(parte.content)) return parte.content.map(textoDaParte).join(' ');
  return '';
}

function extrairVersiculosHelloAO(data) {
  const conteudo = data && data.chapter && Array.isArray(data.chapter.content) ? data.chapter.content : [];
  return conteudo
    .filter(item => item.type === 'verse')
    .map(item => ({
      verse: item.number,
      text: (item.content || []).map(textoDaParte).join(' ').replace(/\s+/g, ' ').trim()
    }))
    .filter(v => v.text);
}

function renderVersiculos(versiculos) {
  els.versiculos.innerHTML = versiculos.map((v, i) => `
    <div class="versiculo">
      <span class="versiculo-num">${i + 1}</span>
      <span class="versiculo-texto">${escapeHtml(v)}</span>
    </div>
  `).join('');
}

function renderVersiculosAPI(verses) {
  els.versiculos.innerHTML = verses.map(v => `
    <div class="versiculo">
      <span class="versiculo-num">${v.verse}</span>
      <span class="versiculo-texto">${escapeHtml(v.text)}</span>
    </div>
  `).join('');
}

function renderVersiculosFallback(livro, cap) {
  els.versiculos.innerHTML = `
    <p class="placeholder">
      Versículos para <strong>${escapeHtml(livro)} ${escapeHtml(String(cap))}</strong> não estão disponíveis neste capítulo.<br>
      Conecte-se à internet para carregar da API, ou tente outro capítulo.
    </p>
  `;
}

function navegarCapitulo(delta) {
  if (!estado.livroAtual) return;
  const total = BIBLIA[estado.livroAtual].caps;
  const novo = Math.max(1, Math.min(total, estado.capituloAtual + delta));
  estado.capituloAtual = novo;
  els.selectCap.value = novo;
  carregarCapitulo(estado.livroAtual, novo);
}

function atualizarBotoesNav() {
  if (!estado.livroAtual) {
    els.btnPrev.disabled = els.btnNext.disabled = true;
    return;
  }
  const total = BIBLIA[estado.livroAtual].caps;
  els.btnPrev.disabled = estado.capituloAtual <= 1;
  els.btnNext.disabled = estado.capituloAtual >= total;
}

/* ===== DIÁRIO ===== */
function carregarDiario() {
  const dados = JSON.parse(localStorage.getItem('diarioEspiritual') || '[]');
  renderDiario(dados);
}

function renderDiario(entradas) {
  if (entradas.length === 0) {
    els.listaEntradas.innerHTML = '';
    els.diarioVazio.style.display = 'block';
    return;
  }
  els.diarioVazio.style.display = 'none';
  els.listaEntradas.innerHTML = entradas.map((e, i) => `
    <div class="entrada-card" data-index="${i}">
      <div class="entrada-header">
        <h3 class="entrada-titulo">${escapeHtml(e.titulo)}</h3>
        <span class="entrada-data">${formatData(e.data)}</span>
      </div>
      ${e.versiculo ? `<p class="entrada-versiculo">${escapeHtml(e.versiculo)}</p>` : ''}
      <p class="entrada-texto">${escapeHtml(e.texto)}</p>
    </div>
  `).join('');

  // Clique para ver
  document.querySelectorAll('.entrada-card').forEach(card => {
    card.addEventListener('click', () => abrirModalVer(parseInt(card.dataset.index)));
  });
}

function abrirModalEntrada(editIndex = null) {
  estado.entradaEditando = editIndex;
  const titulo = editIndex !== null ? 'Editar Entrada' : 'Nova Entrada';
  els.modalEntrada.querySelector('h2').textContent = titulo;

  if (editIndex !== null) {
    const entradas = JSON.parse(localStorage.getItem('diarioEspiritual') || '[]');
    const e = entradas[editIndex];
    els.inputTitulo.value = e.titulo;
    els.inputTexto.value = e.texto;
    els.inputVersiculo.value = e.versiculo || '';
  } else {
    els.formEntrada.reset();
    els.inputTitulo.focus();
  }
  els.modalEntrada.showModal();
}

function fecharModal(modal) {
  modal.close();
  estado.entradaEditando = null;
}

function salvarEntrada(e) {
  e.preventDefault();
  const titulo = els.inputTitulo.value.trim();
  const texto = els.inputTexto.value.trim();
  const versiculo = els.inputVersiculo.value.trim();

  if (!titulo || !texto) {
    showToast('Preencha título e texto', 'error');
    return;
  }

  const entradas = JSON.parse(localStorage.getItem('diarioEspiritual') || '[]');
  const entrada = {
    titulo, texto, versiculo,
    data: new Date().toISOString()
  };

  if (estado.entradaEditando !== null) {
    entradas[estado.entradaEditando] = entrada;
    showToast('Entrada atualizada ✓');
  } else {
    entradas.unshift(entrada);
    showToast('Entrada salva com carinho ✓');
  }

  localStorage.setItem('diarioEspiritual', JSON.stringify(entradas));
  fecharModal(els.modalEntrada);
  carregarDiario();
}

function abrirModalVer(index) {
  const entradas = JSON.parse(localStorage.getItem('diarioEspiritual') || '[]');
  const e = entradas[index];
  if (!e) return;

  estado.entradaEditando = index;
  document.getElementById('verTitulo').textContent = e.titulo;
  document.getElementById('verData').textContent = formatDataCompleta(e.data);
  document.getElementById('verVersiculo').textContent = e.versiculo ? `📖 ${e.versiculo}` : '';
  document.getElementById('verTexto').textContent = e.texto;
  els.modalVer.showModal();
}

function editarEntradaAtual() {
  if (estado.entradaEditando === null) return;
  const index = estado.entradaEditando;
  fecharModal(els.modalVer);
  abrirModalEntrada(index);
}

function excluirEntradaAtual() {
  if (estado.entradaEditando === null) return;
  if (!confirm('Excluir esta entrada?')) return;

  const entradas = JSON.parse(localStorage.getItem('diarioEspiritual') || '[]');
  entradas.splice(estado.entradaEditando, 1);
  localStorage.setItem('diarioEspiritual', JSON.stringify(entradas));
  fecharModal(els.modalVer);
  carregarDiario();
  showToast('Entrada excluída');
}

/* ===== MENSAGENS ===== */
function renderMensagemDia(aleatoria = false) {
  let indice;
  if (aleatoria) {
    // Botão "Outra mensagem": sorteia uma diferente da atual
    do {
      indice = Math.floor(Math.random() * MENSAGENS_APOIO.length);
    } while (MENSAGENS_APOIO.length > 1 && indice === estado.mensagemAtualIndex);
  } else {
    // Mensagem do dia: consistente pelo dia do ano
    const diaAno = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0)) / 86400000);
    indice = diaAno % MENSAGENS_APOIO.length;
  }
  estado.mensagemAtualIndex = indice;
  const msg = MENSAGENS_APOIO[indice];
  els.textoMensagem.textContent = msg.texto;
  els.refMensagem.textContent = `— ${msg.ref}`;
}

function renderVersiculosCaminho() {
  els.versiculosCaminho.innerHTML = VERSICULOS_CAMINHO.map(v => `
    <div class="versiculo-especial">
      <span class="ref">${v.ref}</span>
      <span class="txt">${escapeHtml(v.txt)}</span>
    </div>
  `).join('');
}

/* ===== TEMA ===== */
function aplicarTema(tema, salvar = true) {
  document.documentElement.setAttribute('data-theme', tema);
  if (salvar) {
    try { localStorage.setItem('tema', tema); } catch (e) { /* modo anônimo */ }
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', tema === 'dark' ? '#0b1f16' : '#14532d');
  }
  if (els.btnTheme) {
    const escuro = tema === 'dark';
    els.btnTheme.setAttribute('aria-pressed', String(escuro));
    els.btnTheme.setAttribute('aria-label', escuro ? 'Mudar para tema claro' : 'Mudar para tema escuro');
    els.btnTheme.title = escuro ? 'Tema claro ☀️' : 'Tema escuro 🌙';
  }
}

function carregarTema() {
  let tema = null;
  try { tema = localStorage.getItem('tema'); } catch (e) { tema = null; }
  if (!tema) {
    tema = document.documentElement.getAttribute('data-theme')
      || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  }
  aplicarTema(tema, false);
}

function toggleTema() {
  const novo = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  aplicarTema(novo, true);
}

/* ===== TOAST ===== */
function showToast(msg, type = 'success') {
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = msg;
  els.toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

/* ===== UTILS ===== */
function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function formatData(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function formatDataCompleta(iso) {
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' });
}