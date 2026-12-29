// As peças com números do GitHub: `GITHUB_TOKEN=… node scripts/live.mjs pasta`. O workflow roda todo dia.
import { NARROW, number, piece, round } from "./kit.mjs";

const USER = "dollyzn";
const OUT = process.argv[2] ?? "dist";

const response = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: { authorization: `bearer ${process.env.GITHUB_TOKEN}`, "content-type": "application/json" },
  body: JSON.stringify({
    query: `query($user:String!){user(login:$user){
      pullRequests(states:MERGED){totalCount}
      repositories(first:100,ownerAffiliations:OWNER,isFork:false,privacy:PUBLIC){nodes{stargazerCount languages(first:10,orderBy:{field:SIZE,direction:DESC}){edges{size node{name color}}}}}
      contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date weekday contributionCount contributionLevel}}}}
    }}`,
    variables: { user: USER },
  }),
});
const { data, errors } = await response.json();
// Sem dados, melhor falhar e deixar no ar o desenho de ontem.
if (!data?.user) throw new Error(`GitHub: ${response.status} ${JSON.stringify(errors)}`);
const { pullRequests, repositories, contributionsCollection } = data.user;
const { totalContributions: total, weeks } = contributionsCollection.contributionCalendar;
const LEVEL = { NONE: 0, FIRST_QUARTILE: 1, SECOND_QUARTILE: 2, THIRD_QUARTILE: 3, FOURTH_QUARTILE: 4 };
const days = weeks.flatMap((week, w) => week.contributionDays.map((day) => ({ w, d: day.weekday, date: day.date, count: day.contributionCount, level: LEVEL[day.contributionLevel] })));

/* ── A mira no gráfico de contribuições ── */
const STEP = 14.7;
const LEFT = 31;
const TOP = 78;
const SHOTS = 22;
const LOOP = 27;
/** Quantas semanas cabem no celular. */
const FIT = 24;
const range = (from) =>
  days
  .filter((day) => day.count && day.w >= from)
  .sort((a, b) => b.count - a.count || a.date.localeCompare(b.date))
  .slice(0, SHOTS)
  .sort((a, b) => a.date.localeCompare(b.date))
  .map((day, i, all) => ({ ...day, x: round(LEFT + (day.w - from) * STEP + 5.85), y: round(TOP + day.d * STEP + 5.85), at: 1.6 + (i * (LOOP - 6)) / all.length }));
const p = (seconds) => `${round((seconds / LOOP) * 100)}%`;
const MONTHS = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

piece(OUT, "mira", {
  width: 840,
  height: 208,
  narrow: 232,
  label: `${number(total)} contribuições nos últimos 12 meses, com uma mira que atira nos dias mais cheios.`,
  draw: (c, _, width) => {
    const slim = width === NARROW;
    const from = slim ? weeks.length - FIT : 0;
    const targets = range(from);
    // Embaixo de cada alvo, o lugar já fica vazio.
    const hit = new Set(targets.map(({ date }) => date));
    const last = targets.at(-1) ?? { x: width / 2, y: 120 };
    const home = `translate(${last.x}px,${last.y}px)`;
    const moves = targets.map(({ x, y, at }) => `${p(at - 0.12)},${p(at + 0.3)}{transform:translate(${x}px,${y}px)}`).join("");
    const kicks = targets.map(({ at }) => `${p(at - 0.02)}{transform:none}${p(at + 0.06)}{transform:scale(1.45)}${p(at + 0.28)}{transform:none}`).join("");
    const months = weeks
      .map((week, w) => ({ w, month: new Date(week.contributionDays[0].date).getUTCMonth() }))
      .filter(({ w, month }, i, all) => i && month !== all[i - 1].month && w >= from && w < weeks.length - 1);
    return {
      body: `<text x="${LEFT}" y="39" font-size="${slim ? 18 : 19}" class="m" letter-spacing="-.3">${number(total)} contribuições nos últimos 12 meses</text>
${slim ? `<text x="${LEFT}" y="207" font-size="14" class="quiet">aqui, só os últimos meses</text>` : `<text x="${840 - LEFT}" y="39" font-size="15" text-anchor="end" class="quiet">a cada tiro, um dos dias mais cheios</text>`}
${months.map(({ w, month }) => `<text x="${round(LEFT + (w - from) * STEP)}" y="67" font-size="11.5" class="quiet">${MONTHS[month]}</text>`).join("")}
<g>${days.filter(({ w }) => w >= from).map(({ w, d, level, date }) => ({ level: hit.has(date) ? 0 : level, x: round(LEFT + (w - from) * STEP), y: round(TOP + d * STEP) })).map(({ x, y, level }) => `<rect x="${x}" y="${y}" width="11.7" height="11.7" rx="3" fill="${c.map[level]}"/>`).join("")}</g>
${targets.map(({ x, y, level }, i) => `<rect class="box h h${i}" x="${round(x - 5.85)}" y="${round(y - 5.85)}" width="11.7" height="11.7" rx="3" fill="${c.map[level]}"/>`).join("")}
${targets.map(({ x, y, count }, i) => `<g class="n n${i}"><text x="${x > width - 50 ? x - 13 : x + 13}" y="${y < 100 ? y + 16 : y - 9}" font-size="13" class="b" text-anchor="${x > width - 50 ? "end" : "start"}" style="fill:${c.hot};paint-order:stroke;stroke:${c.card};stroke-width:4px">+${count}</text></g>`).join("")}
<g class="aim"><g class="kick" stroke="${c.card}" stroke-width="5" stroke-linecap="round"><path d="M0-15v8M0 7v8M-15 0h8M7 0h8"/><path stroke="${c.ink}" stroke-width="2.4" d="M0-15v8M0 7v8M-15 0h8M7 0h8"/></g></g>`,
      css: `.aim{transform:${home}}.n{opacity:0}`,
      motion: `.aim{animation:aim ${LOOP}s cubic-bezier(.4,0,.1,1) infinite}.kick{animation:kick ${LOOP}s linear infinite}.h,.n{animation:${LOOP}s linear infinite}@keyframes aim{0%{transform:${home}}${moves}${p(LOOP - 2)},100%{transform:${home}}}@keyframes kick{0%{transform:none}${kicks}100%{transform:none}}${targets
        .map(({ at, level }, i) => {
          const back = LOOP - 3 + i * 0.06;
          return `.h${i}{animation-name:h${i}}.n${i}{animation-name:n${i}}@keyframes h${i}{0%,${p(at)}{transform:none;fill:${c.map[level]}}${p(at + 0.05)}{transform:scale(1.6);fill:${c.hot}}${p(at + 0.32)},${p(back)}{transform:scale(0);fill:${c.hot}}${p(back + 0.01)}{transform:scale(0);fill:${c.map[level]}}${p(back + 0.4)},100%{transform:none;fill:${c.map[level]}}}@keyframes n${i}{0%,${p(at)}{opacity:0;transform:translateY(5px)}${p(at + 0.12)},${p(at + 0.55)}{opacity:1;transform:none}${p(at + 0.85)},100%{opacity:0;transform:translateY(-8px)}}`;
        })
        .join("")}`,
    };
  },
});

/* ── O placar ── */
/** Patentes inventadas para este perfil. O número é o de contribuições em 12 meses. */
const RANKS = [
  { name: "Bronze", from: 0, color: ["#9a5b2e", "#d59a6a"] },
  { name: "Prata", from: 100, color: ["#6a7480", "#c3ccd6"] },
  { name: "Ouro", from: 300, color: ["#94690a", "#f0c651"] },
  { name: "Platina", from: 600, color: ["#0d7377", "#6fd8d6"] },
  { name: "Diamante", from: 1000, color: ["#1a5bd0", "#8db9ff"] },
  { name: "Lenda", from: 2000, color: ["#8b2fc9", "#d7a2ff"] },
];
const tier = RANKS.findLastIndex(({ from }) => total >= from);
const rank = RANKS[tier];
const next = RANKS[tier + 1];
const progress = next ? (total - rank.from) / (next.from - rank.from) : 1;

const active = days.filter((day) => day.count).length;
const stars = repositories.nodes.reduce((sum, repo) => sum + repo.stargazerCount, 0);
const STATS = [
  [pullRequests.totalCount, "pull requests aceitos"],
  [stars, "estrelas"],
  [active, "dias com código no ano"],
];

const sizes = new Map();
for (const { languages } of repositories.nodes)
  for (const { size, node } of languages.edges) sizes.set(node.name, { name: node.name, color: node.color ?? "#888", size: (sizes.get(node.name)?.size ?? 0) + size });
const all = [...sizes.values()].reduce((sum, { size }) => sum + size, 0);
const languages = [...sizes.values()].sort((a, b) => b.size - a.size).slice(0, 4).map((language) => ({ ...language, share: language.size / all }));
const percent = (share) => `${(share * 100).toLocaleString("pt-BR", { maximumFractionDigits: share < 0.1 ? 1 : 0 })}%`;

piece(OUT, "placar", {
  width: 840,
  height: 236,
  narrow: 462,
  label: `Patente ${rank.name}, com ${number(total)} contribuições em 12 meses. ${STATS.map(([value, name]) => `${number(value)} ${name}`).join(", ")}. Linguagens: ${languages.map(({ name, share }) => `${name} ${percent(share)}`).join(", ")}.`,
  draw: (c, theme, whole) => {
    const slim = whole === NARROW;
    const color = rank.color[theme === "light" ? 0 : 1];
    let x = 318;
    const width = slim ? 358 : 491;
    const known = languages.reduce((sum, { share }) => sum + share, 0);
    const bars = languages.map(({ name, color: fill, share }) => {
      const w = Math.max(6, (share / known) * (width - 14));
      const bar = `<rect x="${round(x)}" y="156" width="${round(w)}" height="12" fill="${fill}"/>`;
      x += w + 2;
      return bar;
    });
    // Uma divisa por patente, de baixo para cima.
    const chevrons = Array.from({ length: Math.min(tier + 1, 4) }, (_, i) => `<path class="chevron" style="--i:${i}" d="M-21 ${30 - i * 13}L0 ${17 - i * 13}L21 ${30 - i * 13}" stroke="${color}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`).join("");
    return {
      body: `<defs><linearGradient id="e" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${color}" stop-opacity=".3"/><stop offset="1" stop-color="${color}" stop-opacity=".06"/></linearGradient><clipPath id="s"><path d="M0-54 46-37V8C46 36 22 52 0 62C-22 52-46 36-46 8V-37Z"/></clipPath><clipPath id="b"><rect x="318" y="156" width="${round(x - 320)}" height="12" rx="6"/></clipPath></defs>
<g transform="translate(94 88)"><g class="shield box"><path d="M0-54 46-37V8C46 36 22 52 0 62C-22 52-46 36-46 8V-37Z" fill="url(#e)" stroke="${color}" stroke-width="3" stroke-linejoin="round"/><g transform="translate(0 6)">${chevrons}</g><g clip-path="url(#s)"><path class="shine" d="M-110-70h26L-120 80h-26Z" fill="#fff" opacity=".35"/></g></g></g>
<text x="162" y="68" font-size="14.5" class="soft">Patente do ano</text>
<text x="161" y="100" font-size="29" class="b" letter-spacing="-.8" style="fill:${color}">${rank.name}</text>
<text x="162" y="123" font-size="14.5" class="soft">${number(total)} contribuições</text>
<rect x="31" y="176" width="246" height="9" rx="4.5" fill="${c.surface}"/><rect class="xp" x="31" y="176" width="${round(Math.max(9, 246 * progress))}" height="9" rx="4.5" fill="${color}"/>
<text x="31" y="207" font-size="13.5" class="soft">${next ? `Faltam ${number(next.from - total)} para ${next.name}` : "Patente máxima"}</text>
<path d="${slim ? "M31 232H389" : "M297 30V206"}" stroke="${c.line}"/>
<g transform="translate(${slim ? "-287 226" : "0 0"})">
${STATS.map(([value, name], i) => `<g class="stat" style="--i:${i}"><text x="${318 + (slim ? [0, 136, 236] : [0, 186, 296])[i]}" y="72" font-size="38" class="m" letter-spacing="-1.4">${number(value)}</text><text x="${319 + (slim ? [0, 136, 236] : [0, 186, 296])[i]}" y="97" font-size="14.5" class="soft">${slim ? name.replace(" no ano", "").replace("pull requests", "PRs") : name}</text></g>`).join("")}
<text x="319" y="143" font-size="14.5" class="soft">Linguagens nos meus repositórios públicos</text>
<g clip-path="url(#b)"><g class="bar">${bars.join("")}</g></g>
${languages.map(({ name, color: fill, share }, i) => `<g transform="translate(${319 + (slim ? [0, 170, 0, 170] : [0, 146, 282, 392])[i]} ${slim && i > 1 ? 213 : slim ? 191 : 202})"><circle cx="5" cy="-4.5" r="5" fill="${fill}"/><text x="16" font-size="13.5"><tspan class="m">${name}</tspan><tspan class="soft" dx="4">${percent(share)}</tspan></text></g>`).join("")}</g>`,
      css: `.xp,.bar{transform-box:fill-box;transform-origin:left}`,
      motion: `.shield{animation:in 1s cubic-bezier(.16,1,.3,1) backwards}.chevron{animation:chevron .6s calc(.35s + var(--i)*.16s) cubic-bezier(.16,1,.3,1) backwards}.shine{animation:shine 6s 1.6s ease-in-out infinite}.xp{animation:grow 1.6s .5s cubic-bezier(.16,1,.3,1) backwards}.bar{animation:grow 1.4s .4s cubic-bezier(.16,1,.3,1) backwards}.stat{animation:up .9s calc(var(--i)*.12s) cubic-bezier(.16,1,.3,1) backwards}@keyframes in{from{opacity:0;transform:scale(.7)}}@keyframes chevron{from{opacity:0;transform:translateY(14px)}}@keyframes shine{0%{transform:none}30%,100%{transform:translateX(270px)}}@keyframes grow{from{transform:scaleX(0)}}@keyframes up{from{opacity:0;transform:translateY(14px)}}`,
    };
  },
});
