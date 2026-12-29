// As peças que não dependem de números: `node scripts/still.mjs`, e o resultado vai junto no commit.
import { logo, logos, mark, NARROW, piece } from "./kit.mjs";

const OUT = new URL("../assets", import.meta.url).pathname;

/* ── A abertura ── */
const LINES = ["sistemas web do começo ao fim.", "robôs que trabalham sozinhos.", "um joguinho de tiro no portfólio."];
piece(OUT, "abertura", {
  width: 840,
  height: 300,
  narrow: 330,
  label: "Oi, eu sou o Natã. Desenvolvedor full stack em Brasília. Faço sistemas web do começo ao fim, robôs que trabalham sozinhos e um joguinho de tiro no portfólio.",
  draw: (c, _, width) => {
    const slim = width === NARROW;
    // A marca: o centro, e o quanto dos 1254 do desenho original aparece.
    const at = slim ? { x: 330, y: 88, scale: 0.105 } : { x: 668, y: 150, scale: 0.198 };
    const left = slim ? 28 : 48;
    const size = slim ? 19 : 23;
    const after = slim ? 50 : 61;
    const base = slim ? 254 : 194;
    return {
    body: `<defs><pattern id="d" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="${c.line}"/></pattern><radialGradient id="f"><stop offset=".25" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="k"><circle cx="${at.x}" cy="${at.y}" r="${slim ? 130 : 215}" fill="url(#f)"/></mask><radialGradient id="g"><stop stop-color="${c.accent}" stop-opacity=".28"/><stop offset="1" stop-color="${c.accent}" stop-opacity="0"/></radialGradient><linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset=".35" stop-color="${c.accent}" stop-opacity="0"/><stop offset=".5" stop-color="${c.accent}"/><stop offset=".65" stop-color="${c.accent}" stop-opacity="0"/></linearGradient><clipPath id="r"><rect x="0" y="${base - 30}" width="${slim ? width : 520}" height="44"/></clipPath><clipPath id="n">${mark()}</clipPath></defs>
<rect x="${slim ? 180 : 430}" y="1" width="${slim ? 239 : 409}" height="298" fill="url(#d)" mask="url(#k)"/>
<circle class="glow box" cx="${at.x}" cy="${at.y}" r="${slim ? 80 : 140}" fill="url(#g)"/>
<g transform="translate(${at.x} ${at.y}) scale(${at.scale}) translate(-645 -626)"><g class="ink" fill="${c.ink}" stroke="${c.accent}" stroke-width="9" stroke-linejoin="round">${mark()}</g><g clip-path="url(#n)"><rect class="shine" x="-1100" y="0" width="1254" height="1254" fill="url(#s)"/></g></g>
<g class="in"><text x="${left}" y="${slim ? 172 : 98}" font-size="${slim ? 16.5 : 19}" class="soft">Desenvolvedor full stack em Brasília</text></g>
<g class="in" style="--i:1"><text x="${left - 3}" y="${slim ? 218 : 156}" font-size="${slim ? 43 : 54}" class="m" letter-spacing="${slim ? -1.7 : -2.2}">Oi, eu sou o Natã.</text></g>
<g class="in" style="--i:2"><g clip-path="url(#r)"><text x="${left}" y="${base}" font-size="${size}" class="soft">Faço</text>${LINES.map((line, i) => `<text class="line l${i} accent m" x="${left + after}" y="${base}" font-size="${size}">${line}</text>`).join("")}</g></g>
<g class="in" style="--i:3"><text x="${left}" y="${slim ? 294 : 240}" font-size="${slim ? 16 : 17}" class="quiet">nsantos.dev</text></g>`,
    css: `.l1,.l2{opacity:0}.shine{opacity:0}`,
    motion: `.in{animation:in .9s calc(var(--i,0)*.12s) cubic-bezier(.16,1,.3,1) backwards}.line{animation:line 12s infinite backwards}.l0{animation-delay:-.4s}.l1{animation-delay:3.6s}.l2{animation-delay:7.6s}.glow{animation:glow 5s ease-in-out infinite alternate}.ink path{animation:pen 1.8s .2s cubic-bezier(.6,0,.2,1) backwards}.ink{animation:fill .9s 1.5s backwards}.shine{animation:shine 7s 2.6s ease-in-out infinite}@keyframes in{from{opacity:0;transform:translateY(16px)}}@keyframes line{0%{opacity:0;transform:translateY(30px)}4%,30%{opacity:1;transform:none}34%,100%{opacity:0;transform:translateY(-30px)}}@keyframes glow{from{opacity:.55;transform:scale(.92)}}@keyframes pen{from{stroke-dasharray:1;stroke-dashoffset:1}to{stroke-dasharray:1;stroke-dashoffset:0}}@keyframes fill{from{fill-opacity:0}}@keyframes shine{0%{opacity:.9;transform:none}35%,100%{opacity:.9;transform:translateX(2300px)}}`,
    };
  },
});

/* ── Os projetos ── */
const W = 412;
const H = 224;
/** O desenho em cima, o nome e a frase embaixo. */
const project = (name, title, lines, techs, scene) =>
  piece(OUT, name, {
    width: W,
    height: H,
    label: `${title}: ${lines.join(" ")}`,
    draw: (c, theme) => {
      const { body, css, motion } = scene(c, theme);
      return {
        css,
        motion,
        body: `<clipPath id="c"><path d="M1 116V20.500A19.5 19.5 0 0 1 20.5 1H${W - 20.5}A19.5 19.5 0 0 1 ${W - 1} 20.500V116Z"/></clipPath><g clip-path="url(#c)"><rect width="${W}" height="116" fill="${c.surface}"/>${body}</g><text x="22" y="150" font-size="20" class="b" letter-spacing="-.4">${title}</text>${lines.map((line, i) => `<text x="22" y="${176 + i * 21}" font-size="14.5" class="soft">${line}</text>`).join("")}${techs.map((id, i) => logo(id, W - 22 - 18 - i * 26, 134, 18, theme)).join("")}`,
      };
    },
  });

project("react-menu", "react-menu", ["Cardápio, pedidos e cozinha em tempo real.", "Roda no carrinho de pastel dos meus pais."], ["postgres", "adonis", "next"], (c) => {
  const columns = ["Novo", "Preparo", "Pronto"];
  return {
    body: `${columns.map((name, i) => `<rect x="${22 + i * 126}" y="20" width="116" height="110" rx="10" fill="${c.card}" stroke="${c.line}"/><text x="${34 + i * 126}" y="41" font-size="12.5" class="soft m">${name}</text>`).join("")}
${[0, 1].map((n) => `<g class="ticket t${n}"><rect x="30" y="52" width="100" height="46" rx="7" fill="${c.surface}" stroke="${c.accent}" stroke-width="1.3"/><text x="40" y="71" font-size="12.5" class="b">#${41 + n}</text><rect x="40" y="80" width="${54 - n * 14}" height="5" rx="2.5" fill="${c.quiet}" opacity=".55"/><circle cx="117" cy="67" r="4" fill="${c.ok}"/></g>`).join("")}`,
    css: `.t0{transform:translateX(252px)}.t1{transform:translateX(0)}`,
    motion: `.ticket{animation:go 9s cubic-bezier(.5,0,.2,1) infinite backwards}.t1{animation-delay:4.5s}@keyframes go{0%{opacity:0;transform:translateY(-14px)}5%,22%{opacity:1;transform:none}30%,50%{transform:translateX(126px)}58%,80%{opacity:1;transform:translateX(252px)}87%,100%{opacity:0;transform:translate(252px,14px)}}`,
  };
});

project("recibo-livre", "Recibo Livre", ["Lê o comprovante do Pix em PDF e monta o recibo.", "Nada sai do navegador."], ["tailwind", "next"], (c) => {
  const rows = [0, 1, 2];
  const page = (x, y, title) => `<rect x="${x}" y="${y}" width="132" height="130" rx="8" fill="${c.card}" stroke="${c.line}"/><text x="${x + 14}" y="${y + 23}" font-size="12.5" class="b">${title}</text>`;
  return {
    body: `${page(40, 18, "Comprovante")}${page(240, 18, "Recibo")}${rows.map((i) => `<rect x="54" y="${53 + i * 19}" width="${[84, 62, 96][i]}" height="8" rx="4" fill="${c.quiet}" opacity=".4"/><rect x="254" y="${53 + i * 19}" width="104" height="8" rx="4" fill="${c.surface}"/><rect class="data d${i}" x="254" y="${53 + i * 19}" width="${[84, 62, 96][i]}" height="8" rx="4" fill="${c.accent}"/>`).join("")}<path d="M190 66h32m-8-7 8 7-8 7" stroke="${c.quiet}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>`,
    motion: `.data{animation:data 7s cubic-bezier(.5,0,.2,1) infinite backwards}.d1{animation-delay:.45s}.d2{animation-delay:.9s}@keyframes data{0%{opacity:0;transform:translateX(-200px)}5%{opacity:1;transform:translateX(-200px)}20%,80%{opacity:1;transform:none}88%,100%{opacity:0;transform:none}}`,
  };
});

project("portfolio", "nsantos.dev", ["Meu site, com um treino de mira em 3D.", "Tudo em código, até as armas e o som."], ["three", "typescript", "next"], (c) => {
  const spots = [[96, 66], [206, 44], [318, 74]];
  return {
    body: `<path d="M0 100H${W}M206 100 40 140M206 100 372 140M206 100V140M70 100-60 140M342 100 472 140" stroke="${c.line}" stroke-width="1.3"/>${spots.map(([x, y], i) => `<g class="target box s${i}"><circle cx="${x}" cy="${y}" r="17" fill="${c.accent}"/><circle cx="${x}" cy="${y}" r="10.5" fill="${c.card}"/><circle cx="${x}" cy="${y}" r="4.5" fill="${c.accent}"/></g>`).join("")}<g class="aim"><path d="M206 25v11M206 52v11M187 44h11M214 44h11" stroke="${c.ink}" stroke-width="2.4" stroke-linecap="round"/></g>`,
    motion: `.aim{animation:aim 6s cubic-bezier(.3,0,.1,1) infinite}.target{animation:6s infinite}.s0{animation-name:s0}.s1{animation-name:s1}.s2{animation-name:s2}@keyframes aim{0%,8%{transform:translate(-110px,22px)}30%,41%{transform:none}63%,74%{transform:translate(112px,30px)}96%,100%{transform:translate(-110px,22px)}}@keyframes s0{0%,5%{transform:none;opacity:1}8%{transform:scale(1.35);opacity:0}8.1%,50%{transform:scale(0);opacity:0}58%,100%{transform:none;opacity:1}}@keyframes s1{0%,36%{transform:none;opacity:1}39%{transform:scale(1.35);opacity:0}39.1%,82%{transform:scale(0);opacity:0}90%,100%{transform:none;opacity:1}}@keyframes s2{0%,15%{transform:scale(0);opacity:0}23%,69%{transform:none;opacity:1}72%{transform:scale(1.35);opacity:0}72.1%,100%{transform:scale(0);opacity:0}}`,
  };
});

project("chatwoot", "Chatwoot", ["Principal tradutor para o português do Brasil", "e correções de código aceitas."], ["vue", "rails"], (c) => {
  const words = [["Hi! Can you help me?", "Oi! Pode me ajudar?"], ["Your order is on the way", "Seu pedido está a caminho"]];
  return {
    body: words
      .map(([en, pt], i) => {
        const width = [178, 230][i];
        const x = i ? W - 30 - width : 30;
        const y = 16 + i * 48;
        return `<rect x="${x}" y="${y}" width="${width}" height="38" rx="13" fill="${i ? c.accent : c.card}" stroke="${i ? c.accent : c.line}"/><g ${i ? `style="--t:${c.card}"` : `style="--t:${c.ink}"`}><text class="w en e${i}" x="${x + 16}" y="${y + 24.5}" font-size="14.5">${en}</text><text class="w pt p${i}" x="${x + 16}" y="${y + 24.5}" font-size="14.5">${pt}</text></g>`;
      })
      .join(""),
    css: `.w{fill:var(--t);font-weight:500}.en{opacity:0}`,
    motion: `.w{animation:7s infinite backwards}.en{animation-name:en}.pt{animation-name:pt}.e1,.p1{animation-delay:.5s}@keyframes en{0%,28%{opacity:1;transform:none}33%,92%{opacity:0;transform:translateY(-7px)}97%,100%{opacity:1;transform:none}}@keyframes pt{0%,30%{opacity:0;transform:translateY(7px)}36%,90%{opacity:1;transform:none}95%,100%{opacity:0;transform:translateY(7px)}}`,
  };
});

/* ── As tecnologias ── */
const ids = Object.keys(logos);
piece(OUT, "tecnologias", {
  width: 840,
  height: 318,
  narrow: 592,
  label: `Tecnologias: ${ids.map((id) => logos[id].name).join(", ")}.`,
  draw: (c, theme, width) => ({
    body: ids
      .map((id, i) => {
        const columns = width === NARROW ? 4 : 8;
        const [column, row] = [i % columns, Math.floor(i / columns)];
        const x = (width === NARROW ? 13 : 24) + column * 99.5;
        const y = (width === NARROW ? 13 : 24) + row * (width === NARROW ? 96 : 92);
        return `<g class="tile box" style="--i:${column + row * 1.5}"><rect x="${x}" y="${y}" width="95" height="86" rx="14" fill="${c.surface}"/><g class="hop box" style="--i:${column + row * 1.5}">${logo(id, x + 34, y + 17, 27, theme)}</g><text x="${x + 47.5}" y="${y + 68}" font-size="12.5" text-anchor="middle" class="soft m">${logos[id].name}</text></g>`;
      })
      .join(""),
    motion: `.tile{animation:pop .7s calc(var(--i)*60ms) cubic-bezier(.16,1,.3,1) backwards}.hop{animation:hop 7s calc(1.8s + var(--i)*110ms) infinite}@keyframes pop{from{opacity:0;transform:scale(.8) translateY(12px)}}@keyframes hop{0%,9%,100%{transform:none}4%{transform:translateY(-7px) scale(1.08)}}`,
  }),
});

/* ── Os botões ── */
const button = (name, label, width, icon, strong) =>
  piece(OUT, `botao-${name}`, {
    width,
    height: 44,
    label,
    frame: false,
    draw: (c) => ({
      body: `<rect x=".5" y=".5" width="${width - 1}" height="43" rx="21.5" fill="${strong ? c.ink : c.card}" stroke="${strong ? c.ink : c.line}"/><g transform="translate(18 13)" stroke="${strong ? c.card : c.ink}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icon}</g><text x="46" y="27.5" font-size="15.5" class="m" style="fill:${strong ? c.card : c.ink}">${label}</text>`,
    }),
  });
button("site", "Ver o portfólio", 168, `<circle cx="9" cy="9" r="8"/><path d="M1 9h16M9 1c5 5 5 11 0 16M9 1c-5 5-5 11 0 16"/>`, true);
button("jogo", "Jogar o treino de mira", 224, `<circle cx="9" cy="9" r="6.5"/><path d="M9 0v5M9 13v5M0 9h5M13 9h5"/>`);
button("linkedin", "LinkedIn", 128, `<rect x="1" y="1" width="16" height="16" rx="3.5"/><path d="M5.5 8v5M5.5 5.200v.1M9 13V8m0 2.300C9 7.5 13 7.4 13 10.300V13"/>`);
button("email", "E-mail", 112, `<rect x="0" y="2" width="18" height="14" rx="3"/><path d="m1 5 8 5.500L17 5"/>`);
