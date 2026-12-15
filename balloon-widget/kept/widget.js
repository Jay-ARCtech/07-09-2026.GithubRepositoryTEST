// Balloon Pop: tap the balloon, earn a coin and a quote of Julius Caesar.
const M = Modifier, P = ColorProvider, { Normal, SemiBold } = FontWeight, gap = Arrangement.spacedBy;
const K = { ground: P("#DCD5FF", "#282263"), ink: P("#231E63", "#FFFFFF"), soft: P("#5B5592", "#C4C3D4"), accent: P("#4036C9", "#C3BAFF"), track: P("#BDB6E4", "#4D487E") };
// [short form for small cells, full text]
const QUOTES = [
  ["Veni, vidi, vici.", "Veni, vidi, vici. I came, I saw, I conquered."],
  ["The die is cast.", "Alea iacta est. The die is cast."],
  ["Experience teaches.", "Experience is the teacher of all things."],
  ["Men believe wishes.", "Men willingly believe what they wish."],
  ["Be first, even here.", "I would rather be first here than second in Rome."],
];
const BALLOONS = ["#E4452F", "#F2A81D", "#1E9E6E", "#2E7BE0"];

const edge = ctx => (ctx.width < 150 || ctx.height < 130 ? 16 : 20);
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 && size < 20 ? { lineHeight: size * 1.3 } : {}), ...more });
const heroSize = (value, room, most = 34) => [48, 34, 28].find(s => s <= most && [...String(value)].reduce((w, c) => w + (/[a-z .,:]/.test(c) ? 0.52 : 0.6), 0) * s <= room * 0.92) ?? 20;
const hero = (value, room, most = 34) => { const s = heroSize("9999 coins", room, most); return Box(M.height(s * 1.3), { contentAlignment: Alignment.CenterStart }, say(value, s, FontWeight.Bold, K.ink, M, { maxLines: 1 })); };
const fade = (color, alpha) => Color(color).copy({ alpha });

// The balloon is the one control: a tap pops it and pays a coin.
const balloon = (m, coins) => Box(m.semantics({ contentDescription: "Balloon. Pop it for a coin" }).clickable(action("pop")), { contentAlignment: Alignment.Center },
  Canvas(M.fillMaxSize(), { viewport: [28, 46] }, d => d.translate(-10, -2, () => {
    d.drawPath({ path: Path("M24 3c8 0 14 6 14 14 0 9-8 18-14 18S10 26 10 17C10 9 16 3 24 3zM20.5 38.5 24 34l3.5 4.5z"), color: BALLOONS[coins % BALLOONS.length] });
    d.drawPath({ path: Path("M23 38.5h2c0 4-3 5-3 8.5h-2c0-4 3-5 3-8.5z"), color: K.soft });
    d.drawPath({ path: Path("M16.5 15a8 8 0 0 1 5-6.5l1 2.8a5 5 0 0 0-3 4z"), color: fade("#FFFFFF", 0.5) });
  })));

widget = {
  initialState: { coins: 0 },
  actions: { pop(ctx) { ctx.state.coins += 1; } },
  render(ctx) {
    const W = ctx.width, H = ctx.height, E = edge(ctx), f = ctx.size, n = ctx.state.coins;
    const q = n ? QUOTES[(n - 1) % QUOTES.length] : null;
    const title = n + (n === 1 ? " coin" : " coins");
    const root = (...c) => Surface({ color: K.ground, contentColor: K.ink }, c);
    const quote = (full, size, lines) => Box(M.fillMaxWidth().height(lines * size * 1.3 + 2), say(q ? q[full ? 1 : 0] : full ? "Pop the balloon for your first Caesar quote" : "Pop for a quote", size, Normal, K.soft, M, { maxLines: lines }));
    const dots = (ten, W, E) => Row(M.fillMaxWidth().semantics({ contentDescription: ten + " of 10 coins toward the next ten" }), { horizontalArrangement: Arrangement.SpaceBetween },
      Array.from({ length: 10 }, (_, i) => Box(M.size(Math.min(14, Math.floor((W - 2 * E) / 10) - 2)).background(i < ten ? K.accent : K.track, CircleShape))));
    if (f === "small") return root(Column(M.fillMaxSize().padding(E), { verticalArrangement: gap(4) },
      hero(title, W - 2 * E, 28), balloon(M.weight(1).fillMaxWidth(), n), quote(false, 13, 2)));
    if (f === "wide") {
      const full = W >= 300 && H >= 150, bw = Math.max(56, Math.min(H - 2 * E, W * 0.3)), colW = W - 2 * E - bw - 12;
      return root(Row(M.fillMaxSize().padding(E), { horizontalArrangement: gap(12) },
        balloon(M.width(bw).fillMaxHeight(), n),
        Column(M.weight(1), { verticalArrangement: gap(6) }, hero(title, colW, W >= 500 ? 48 : 34), quote(full, W >= 500 ? 20 : full ? 15 : 13, W >= 500 ? 3 : full ? 4 : H < 130 ? 2 : 3))));
    }
    const small = W < 150, ten = n % 10;
    return root(Column(M.fillMaxSize().padding(E), { verticalArrangement: gap(8) },
      hero(title, W - 2 * E),
      balloon(M.weight(1).fillMaxWidth(), n),
      quote(true, small ? 13 : 15, small ? 5 : 4),
      f === "large" || H >= 340 ? dots(ten, W, E) : null,
      f === "large" ? say((10 - ten) + " to the next ten", 13, Normal, K.soft) : null));
  },
};
