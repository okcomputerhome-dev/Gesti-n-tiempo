// Presupuesto del mes: los ingresos pagan los gastos del día a día y cubren los gastos fijos en orden; lo que sobra es lo libre.
const SUGGESTED = ["Alquiler", "Luz", "Agua", "Internet", "Celular"];   // se ofrecen solo al empezar, sin monto
const MAX_FIXED = 40, MAX_INCOME = 50, MAX_DAILY = 300, MAX_CENTS = 999999999;

const K = { ground: ColorProvider("#C0D4FE", "#152448"), ink: ColorProvider("#111E3B", "#ECF2FE"), soft: ColorProvider("#37486C", "#B3BDD1"), box: ColorProvider("#A8C4FE", "#21335E"), accent: ColorProvider("#1B3D9C", "#ADC7FF"), onAccent: ColorProvider("#FFFFFF", "#152448"), track: ColorProvider("#9BAED5", "#495574"), line: ColorProvider("#7586AA", "#67728D"), low: ColorProvider("#8E1B1B", "#FFB4AB"), mate: ColorProvider("#FFFFFF", "#F3D350"), day: ColorProvider("#DCB803", "#FFBFDC") };
const M = Modifier, { Normal, SemiBold, Bold } = FontWeight;

// Fechas (de parts.js, sin cambios)
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });

// Piezas (de parts.js, sin cambios)
const edge = ctx => (ctx.width < 150 || ctx.height < 130 ? 16 : 20);
const say = (text, size, weight, color, m = M, more) => Text(String(text), m, { fontSize: size, fontWeight: weight, color, letterSpacing: 0, maxLines: 1, overflow: TextOverflow.Ellipsis, ...(more?.maxLines > 1 && size < 20 ? { lineHeight: size * 1.3 } : {}), ...more });
const disc = (icon, says, onClick, fill, ink, m = M, size = 40, enabled = true) => FilledIconButton(m.size(size), { onClick, enabled, colors: IconButtonDefaults.filledIconButtonColors({ containerColor: fill, contentColor: ink }) }, Icon(icon, M.size(20), { bold: true, contentDescription: says }));
const tick = (done, ring, fill, mark, says) => Box((done ? M.size(22).background(fill, CircleShape) : M.size(22).border(2, ring, CircleShape)).semantics({ contentDescription: says }), { contentAlignment: Alignment.Center }, done ? Icon("check", M.size(14), { tint: mark, bold: true }) : null);
const fits = (room, pitch, ctx) => Math.max(1, Math.floor(room / (pitch * Math.min(ctx.fontScale, 1.2)) + (ctx.fontScale > 1 ? 0.15 : 0)));

// Dinero: en céntimos por dentro, "S/ 1,500" o "S/ 89.90" a la vista
const WHOLE = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }), EXACT = new Intl.NumberFormat("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money = cents => "S/\u00A0" + (cents % 100 ? EXACT : WHOLE).format(cents / 100);
const wideOf = text => [...String(text)].reduce((w, c) => w + (/[ .,:\/ijlí\u00A0]/.test(c) ? 0.32 : /[a-záéóúñ]/.test(c) ? 0.56 : 0.64), 0);
const pick = (options, size, room, ctx) => options.find(t => wideOf(t) * size * ctx.fontScale <= room) ?? options[options.length - 1];

// "Luz 90", "Sueldo S/ 1,500.50", "1500", "Bono 2 mil" -> nombre y céntimos. El monto es el que lleva S/, si no el último número.
const readText = text => {
  const t = text.replace(/\s+/g, " ").trim(), found = [...t.matchAll(/(?:(S\/\.?\s*)|(?<![\w.,]))(\d[\d.,]*)(\s?(?:mil|k))?(?![\w])/gi)];
  const hit = found.find(f => f[1]) ?? found[found.length - 1];
  if (!hit) return { name: t, cents: null, minus: false };
  const raw = hit[2].replace(/[.,]+$/, ""), cut = /[.,]\d{1,2}$/.test(raw) ? Math.max(raw.lastIndexOf("."), raw.lastIndexOf(",")) : raw.length;
  const value = +(raw.slice(0, cut).replace(/[.,]/g, "") + "." + (raw.slice(cut + 1) || "0")) * (hit[3] ? 1000 : 1);
  const name = (t.slice(0, hit.index) + " " + t.slice(hit.index + hit[0].length)).replace(/\s+/g, " ").replace(/\bsoles\s*$/i, "").replace(/^[\s\-:=,.+]+|[\s\-:=,.+]+$/g, "");
  return { name, cents: Math.round(value * 100), minus: t[hit.index - 1] === "-" };
};

// Meses: un número entero, año * 12 + mes. El que se ve es el del calendario, salvo que la persona haya pasado a otro hoy mismo.
const calendar = ctx => { const p = partsOf(dayOf(ctx.now, ctx.timeZone)); return p.year * 12 + p.month - 1; };
const today = ctx => dayOf(ctx.now, ctx.timeZone);
const shown = ctx => (ctx.state.look?.day === today(ctx) ? ctx.state.look.m : calendar(ctx));
const monthName = (m, style) => { const t = sayDay(dayAt(Math.floor(m / 12), m % 12 + 1, 1), "es", { month: style }).replace(".", ""); return t; };
const cap = t => t[0].toUpperCase() + t.slice(1);
const firstMonth = ctx => Math.min(calendar(ctx), ...Object.keys({ ...ctx.state.inc, ...ctx.state.exp }).map(Number), ...ctx.state.fixed.map(f => f.from));
const isFull = s => unescape(encodeURIComponent(JSON.stringify(s))).length > 60000;
const sum = list => list.reduce((n, x) => n + x.cents, 0);
// Se guardan 12 meses. Los gastos del día a día de meses anteriores al pasado quedan como un solo total (si falta espacio, también los del pasado).
const tidy = (s, cal) => {
  for (const part of [s.inc, s.paid, s.exp]) for (const key of Object.keys(part)) if (+key < cal - 11) delete part[key];
  s.fixed = s.fixed.filter(f => f.to == null || f.to > cal - 11);
  const keep = isFull(s) ? cal : cal - 1;
  for (const [key, list] of Object.entries(s.exp)) if (+key < keep && list.length > 1) s.exp[key] = [{ id: list[0].id, name: "Gastos del mes", cents: sum(list), day: list[0].day }];
};

// La cuenta de un mes: de los ingresos sale primero lo que ya se fue (fijos pagados y gastos del día a día); el resto cubre los fijos por pagar, en orden.
const book = (s, m) => {
  const paid = s.paid[m] ?? {}, inc = s.inc[m] ?? [], day = s.exp?.[m] ?? [];
  const rows = s.fixed.filter(f => f.from <= m && (f.to == null || m < f.to)).map(f => ({ ...f, done: f.id in paid, cents: paid[f.id] ?? f.cents }));
  const all = sum(rows), got = sum(inc), used = sum(day), out = all + used;
  let pool = got;
  const take = cents => { const n = Math.min(pool, cents); pool -= n; return n; };
  rows.filter(r => r.done).forEach(r => { r.got = take(r.cents); });
  const usedGot = take(used);
  rows.filter(r => !r.done).forEach(r => { r.got = take(r.cents); });
  return { rows, inc, day, all, got, used, usedGot, out, free: got - out };
};

widget = {
  initialState: { fixed: [], inc: {}, exp: {}, paid: {}, next: 1, look: null, list: false, tab: "fix" },
  refreshMinutes: 720,
  timeline(ctx) { return midnights(ctx.now); },   // al cambiar el mes, empieza uno nuevo solo
  leftOut: { small: ["tab"], wide: ["flip"], tall: ["flip"], large: ["flip"] },
  actions: {
    // kind: "income", "daily" (gasto del día a día) o "fixed" (gasto fijo). Con id cambia esa fila; el monto 0 la borra.
    add(ctx, a) {
      const s = ctx.state, cal = calendar(ctx), t = readText(a.text), fixed = a.kind === "fixed", daily = a.kind === "daily", help = new Error("Escribe nombre y monto, por ejemplo: Luz 90");
      if (t.cents > MAX_CENTS || (t.minus && !fixed && !daily)) throw help;
      const m = daily && a.id == null ? Math.min(cal, shown(ctx)) : shown(ctx), part = daily ? (s.exp ??= {}) : s.inc;   // un gasto de hoy nunca cae en el mes que viene
      const list = fixed ? s.fixed : part[m] ?? [], old = a.id == null ? null : list.find(x => x.id === a.id);
      const unlike = name => { const taken = book(s, m).rows.filter(r => r.id !== a.id).map(r => r.name.toLowerCase()); let n = 1, free = name; while (taken.includes(free.toLowerCase())) free = name + " " + ++n; return free; };   // un segundo "Préstamo" se llama "Préstamo 2"
      if (old) {
        if (t.cents === 0) {
          if (!fixed) part[m] = list.filter(x => x !== old);
          else if (old.from >= m) s.fixed = list.filter(x => x !== old);
          else old.to = m;   // los meses anteriores conservan su cuenta
          if (fixed && s.paid[m]) delete s.paid[m][old.id];
          return;
        }
        if (t.name) old.name = fixed ? unlike(t.name) : t.name;
        if (t.cents) { old.cents = t.cents; if (fixed && s.paid[m]?.[old.id] != null) s.paid[m][old.id] = t.cents; }
        return;
      }
      const name = t.name || a.name || (fixed ? "" : daily ? "Gasto" : "Ingreso");
      if (!t.cents || !name) throw help;
      if (isFull(s) || (fixed ? book(s, m).rows.length >= MAX_FIXED : list.length >= (daily ? MAX_DAILY : MAX_INCOME))) throw new Error("La lista está llena");
      const lastDay = dayAt(Math.floor((m + 1) / 12), (m + 1) % 12 + 1, 1) - 1;
      if (fixed) s.fixed.push({ id: s.next++, name: unlike(name), cents: t.cents, from: m });
      else part[m] = [{ id: s.next++, name, cents: t.cents, day: daily ? Math.min(today(ctx), lastDay) : today(ctx) }, ...list];
      if (m < shown(ctx)) s.look = null;
      s.exp ??= {};
      tidy(s, cal);
    },
    pay(ctx, a) {
      const s = ctx.state, m = shown(ctx), f = s.fixed.find(x => x.id === a.id);
      if (!f) return;
      const paid = (s.paid[m] ??= {});
      if (a.value ?? !(f.id in paid)) paid[f.id] = f.cents; else delete paid[f.id];
    },
    next(ctx) { ctx.state.look = { day: today(ctx), m: Math.min(calendar(ctx) + 1, shown(ctx) + 1) }; },
    before(ctx) { ctx.state.look = { day: today(ctx), m: Math.max(firstMonth(ctx), shown(ctx) - 1) }; },
    tab(ctx, a) { ctx.state.tab = a.show; },
    flip(ctx) { ctx.state.list = !ctx.state.list; },
  },

  render(ctx) {
    const s = ctx.state, W = ctx.width, H = ctx.height, E = edge(ctx), fs = ctx.fontScale, inner = W - 2 * E, tallest = H - 2 * E;
    const small = ctx.size === "small", wide = ctx.size === "wide", flat = H < 160, navTop = !small && !wide && H >= 360;
    const m = shown(ctx), cal = calendar(ctx), b = book(s, m), full = isFull(s) || b.inc.length >= MAX_INCOME, fullDay = isFull(s) || b.day.length >= MAX_DAILY, noMore = isFull(s) || b.rows.length >= MAX_FIXED;
    const middle = { verticalAlignment: Alignment.CenterVertically }, covered = b.out > 0 && b.free >= 0;

    // Lo principal: cuánto queda libre o, con el saldo en negativo, cuánto se necesita para cubrir todos los gastos
    const minus = b.free < 0, tone = minus ? K.low : K.ink;
    const head = (room, most, z = 15) => {
      const long = monthName(m, "long"), short = monthName(m, "short");
      const options = minus ? (navTop ? ["Saldo negativo: necesitas", "En negativo: necesitas", "Necesitas"] : ["Necesitas en " + long, "Necesitas en " + short, "Necesitas"])
        : navTop ? (b.out ? ["Libre tras tus gastos", "Libre"] : ["Libre este mes", "Libre"]) : ["Libre en " + long, "Libre en " + short, "Libre"];
      const exact = money(Math.abs(b.free)), round = money((minus ? Math.ceil(-b.free / 100) : Math.floor(b.free / 100)) * 100);
      const sizeOf = v => [48, 34, 28, 20, 17, 15].find(x => x <= most && wideOf(v) * x <= room * 0.97) ?? 13, value = sizeOf(exact) < 28 ? round : exact;
      const label = (space = room) => { const sign = (minus || covered) && wideOf(options.at(-1)) * z * fs + 28 <= space;
        return Row(M.heightIn({ min: 20 * fs }), { ...middle, horizontalArrangement: Arrangement.spacedBy(6) }, sign ? Icon(minus ? "warning" : "checkCircleFilled", M.size(20), { tint: minus ? K.low : K.accent }) : null, say(pick(options, z, space - (sign ? 28 : 0), ctx), z, minus ? SemiBold : Normal, minus ? K.low : K.soft)); };
      return { label, hero: Box(M.heightIn({ min: most * 1.2 * fs }), { contentAlignment: Alignment.CenterStart }, say(value, sizeOf(value), Bold, tone)) };
    };

    // La barra: un tramo por gasto fijo, uno para el día a día (otro color) y el último para lo que sobra; el ingreso los llena
    const bar = (w, h) => {
      const most = Math.floor(w * 0.6 / 12), whole = Math.max(b.out, b.got, 1);
      let parts = b.rows.map(r => ({ cents: r.cents, got: r.got }));
      if (parts.length > most - 1) parts = [{ cents: b.all, got: sum(b.rows.map(r => ({ cents: r.got }))) }];
      if (b.used) parts.push({ cents: b.used, got: b.usedGot, day: true });
      if (b.free > 0) parts.push({ cents: b.free, got: b.free, free: true });
      if (!parts.length) parts = [{ cents: 1, got: 0 }];
      const room = w - 4 * (parts.length - 1) - 8 * parts.length;
      return Row(M.size(w, h).semantics({ contentDescription: b.out ? "Los ingresos cubren " + Math.min(100, Math.floor(b.got / b.out * 100)) + "% de los gastos" : "Sin gastos" }), { horizontalArrangement: Arrangement.spacedBy(4) }, parts.map((p, i) => {
        const pw = 8 + room * p.cents / (parts.length === 1 ? p.cents : whole), fill = p.got ? Math.max(6, pw * p.got / p.cents) : i === 0 && !b.got ? Math.min(pw / 2, 12) : 0;
        return Box(M.width(pw).fillMaxHeight().clip(RoundedCornerShape(6)).background(K.track), { contentAlignment: Alignment.CenterStart }, fill ? Box(M.width(fill).fillMaxHeight().background(p.free ? K.mate : p.day ? K.day : K.accent)) : null);
      }));
    };

    // Los 2 botones que piden texto, con el mismo estilo: el ingreso suma, el gasto del día a día resta
    const duo = (w, high = 40) => {
      const half = (w - 8) / 2, need = (t, z) => wideOf(t) * z * fs, [z, extra] = [[15, 54], [15, 14], [13, 10]].find(([z, more]) => need("Ingreso", z) + more <= half) ?? [0, 0];
      const one = (kind, words, icon, off) => { const text = z ? (off ? "Lleno" : words.find(t => need(t, z) + extra <= half) ?? words.at(-1)) : null, main = kind === "income", signed = extra === 54 && !off;
        return (main ? Button : OutlinedButton)(M.size(half, high), { onClick: action("add", { kind }), enabled: !off, shape: CircleShape, contentPadding: PaddingValues({ horizontal: 4 }), ...(main ? { colors: ButtonDefaults.buttonColors({ containerColor: K.accent, contentColor: K.onAccent }) } : { colors: ButtonDefaults.outlinedButtonColors({ contentColor: K.ink }), border: BorderStroke(1, K.line) }) },
          signed || !text ? Icon(icon, M.size(20), { bold: true, ...(text ? {} : { contentDescription: words[0] }) }) : null, signed ? Spacer(M.width(6)) : null, text ? say(text, z, SemiBold) : null); };
      return Row({ horizontalArrangement: Arrangement.spacedBy(8) }, one("income", ["Ingreso"], "add", full), one("daily", ["Gasto del día", "Gasto"], "minus", fullDay));
    };

    const stateOf = r => (r.done ? "Pagado" : r.got === r.cents ? "Cubierto" : r.got ? "Falta " + money(r.cents - r.got) : "Por cubrir");
    // La lista: gastos fijos con su marca de pagado, gastos del día a día, ingresos, y el paso a otro mes si no está arriba. show: "fix", "day", "inc" o todo
    const listOf = (w, room, own, show) => {
      const has = kind => !show || show === kind, dated = [...(has("day") ? b.day : []), ...(has("inc") ? b.inc : [])];
      const thin = w < 190 * fs, col = Math.ceil((wideOf("+" + [999900, ...[...(has("fix") ? b.rows : []), ...dated].map(r => r.cents)].map(money).reduce((a, c) => (c.length > a.length ? c : a))) * 15 + 6) * fs),
        shownRows = [...(has("fix") ? b.rows.map(r => r.name + stateOf(r)) : []), ...dated.map(r => r.name + "27 sept")], one = w >= 280 * fs && shownRows.every(t => wideOf(t) * 15.5 * fs <= w - 36 - col - 16), z = one ? 15 : 13, two = thin && w - 36 < 90 * fs, cells = [], fresh = !Object.values(s.inc).some(l => l.length), names = w - 36;
      const lines = (name, meta, color, cents, plus = "", nth) => { const weight = color === K.accent ? SemiBold : Normal, exact = plus + money(cents ?? 0), tnum = { fontFeatureSettings: "tnum" }, low = meta[0].toLowerCase() + meta.slice(1);
        const line = cents == null ? meta : pick([exact + ", " + low, exact, plus + money(Math.round(cents / 100) * 100)], 13, names, ctx), whole = line.endsWith(low) || cents == null;
        if (thin) return Column(M.weight(1), { verticalArrangement: Arrangement.spacedBy(4) }, say(name, 13, SemiBold, K.ink, M, two ? { maxLines: 2, lineHeight: 16 } : {}), say(line, 13, whole ? weight : Normal, whole ? color : K.soft, nth ? M.semantics({ contentDescription: nth + ": " + exact + ", " + low }) : M, tnum));
        if (one) return [say(name, 15, SemiBold, K.ink, M.weight(1)), say(meta, 15, weight, color, M.padding({ start: 8 })), cents == null ? null : say(exact, 15, SemiBold, cents ? K.ink : K.soft, M.width(col), { ...tnum, textAlign: TextAlign.End })];
        return [Column(M.weight(1), { verticalArrangement: Arrangement.spacedBy(4) }, say(name, z, SemiBold, K.ink), say(meta, z, weight, color)), cents == null ? null : say(exact, z, SemiBold, cents ? K.ink : K.soft, M, tnum)]; };
      const slot = one ? 36 : 40, lead = (icon, says) => Box(M.size(32, slot), { contentAlignment: Alignment.CenterStart }, Icon(icon, M.size(20), { tint: K.ink, contentDescription: says }));
      const mark = (r, i) => { const says = (r.done ? "Pagado, " : r.got === r.cents ? "Cubierto, sin pagar, " : "Sin pagar, ") + "gasto " + (i + 1) + ", " + r.name;
        return Box(M.size(32, slot).toggleable(r.done, action("pay", { id: r.id }), { role: Role.Checkbox }), { contentAlignment: Alignment.CenterStart }, r.done || r.got < r.cents ? tick(r.done, K.soft, K.accent, K.onAccent, says)
          : Box(M.size(22).border(2, K.accent, CircleShape).semantics({ contentDescription: says }), { contentAlignment: Alignment.Center }, Box(M.size(10).background(K.accent, CircleShape)))); };
      const put = (key, tap, ...parts) => cells.push({ key, node: k => Row(tap ? M.fillMaxWidth().fillParentMaxHeight(1 / k).clickable(tap) : M.fillMaxWidth().fillParentMaxHeight(1 / k), { ...middle, horizontalArrangement: Arrangement.spacedBy(4) }, ...parts) });
      const other = by => pick([cap(monthName(m + by, "long")), cap(monthName(m + by, "short"))], z, names, ctx);
      const past = m === cal && firstMonth(ctx) < m ? book(s, m - 1).rows : [], late = past.some(r => r.done) ? past.filter(r => !r.done).length : 0;
      if (late) put("late", action("before"), lead("warning"), lines(other(-1), pick([late + " sin pagar", "Faltan " + late, String(late)], 13.6, names, ctx), K.accent));
      if (has("fix")) {
        b.rows.forEach((r, i) => {
          const left = r.cents - r.got, meta = stateOf(r);
          put("f" + r.id, action("add", { kind: "fixed", id: r.id }), mark(r, i), lines(r.name, meta, !r.done && r.got && left ? K.accent : K.soft, r.cents, "", "Gasto " + (i + 1)));
        });
        if (m >= cal && (fresh || !b.rows.length)) SUGGESTED.filter(n => !b.rows.some(r => r.name.toLowerCase().startsWith(n.toLowerCase()))).forEach(n => put("n" + n, action("add", { kind: "fixed", name: n }), lead("add"), lines(n, "Agregar", K.soft, thin ? null : 0)));
        if (own && !noMore) put("more", action("add", { kind: "fixed" }), lead("add"), lines(pick(["Otro gasto fijo", "Otro fijo"], z, names, ctx), "Agregar", K.soft));
      }
      const when = r => (r.day === today(ctx) ? "Hoy" : sayDay(r.day, "es", { day: "numeric", month: "short" }).replace(".", ""));
      if (has("day")) {
        const most = show ? 90 : Math.max(4, 90 - b.rows.length - b.inc.length), rest = b.day.slice(most);   // una lista muestra 100 filas como máximo
        b.day.slice(0, most).forEach((r, i) => put("d" + r.id, action("add", { kind: "daily", id: r.id }), lead("arrowUpRight", "Gasto del día " + (i + 1)), lines(r.name, when(r), K.soft, r.cents, "−")));
        if (rest.length) put("rest", null, lead("arrowUpRight"), lines("Anteriores", rest.length + " gastos", K.soft, sum(rest), "−"));
      }
      if (has("inc")) b.inc.forEach((r, i) => put("i" + r.id, action("add", { kind: "income", id: r.id }), lead("arrowDownLeft", "Ingreso " + (i + 1)), lines(r.name, when(r), K.soft, r.cents, "+")));
      if (!navTop) {
        if (m <= cal) put("after", action("next"), lead("caretRight"), lines(other(1), "Siguiente", K.soft));
        if (m > firstMonth(ctx)) put("before", action("before"), lead("caretLeft"), lines(other(-1), "Anterior", K.soft));
      }
      const k = Math.min(Math.max(cells.length, 4), fits(room, one ? 38 : two ? 56 : thin ? 42 : 48, ctx));
      if (cells.length) return LazyColumn(M.weight(1).fillMaxWidth(), items(cells, { key: c => c.key }, c => c.node(k)));
      return Box(M.weight(1).fillMaxWidth().background(K.box, RoundedCornerShape(16)), { contentAlignment: Alignment.Center }, say(show === "inc" ? "Sin ingresos aún" : show === "day" ? "Sin gastos del día" : "Sin gastos fijos", 15, Normal, K.soft));
    };
    const near = cents => money(Math.round(cents / 100) * 100), sums = ["Ingresos " + money(b.got), "Entró " + money(b.got), "Entró " + near(b.got), "+" + near(b.got)], costs = ["Fijos " + money(b.all), "Fijos " + near(b.all)], outs = ["Gastos " + money(b.out), "Gastos " + near(b.out), "−" + near(b.out)];
    const fixedHead = w => Row(M.width(w).height(32), { ...middle, horizontalArrangement: Arrangement.spacedBy(8) },
      say(pick([b.all ? "Gastos fijos " + money(b.all) : "Gastos fijos", ...(b.all ? costs : []), "Fijos"], 13, w - 40, ctx), 13, SemiBold, K.ink, M.weight(1)), disc("add", "Agregar gasto fijo", action("add", { kind: "fixed" }), K.box, K.ink, M, 32, !noMore));
    // Los 3 totales, uno al lado del otro: cada uno abre su lista. Con lugar son cajas; si no, texto con una línea debajo del que está abierto.
    // Los anchos dependen solo de los nombres, para que nada se mueva al anotar. Sin lugar para los 3: null, y la lista los junta.
    const tabs = w => {
      const wide13 = t => wideOf(t) * 13 * fs, big = w >= 300 * fs, pad = big ? 9 : 0, room = w - 16 - 6 * pad, corner = RoundedCornerShape(16);
      const plan = (big ? [["Ingresos", "Fijos", "Día a día", ""]] : [["Ingresos", "Fijos", "Diario", "S/ 9,999"], ["Ingresos", "Fijos", "Diario", "9,999"], ["Entró", "Fijos", "Diario", "9,999"], ["Entró", "Fijos", "Día", "9,999"]])
        .map(([a, b, c, value]) => { const least = [a, b, c].map((t, i) => (big ? 0 : Math.max(wide13(t), wide13(i < 2 ? value : value.replace(/9,|9$/g, ""))))); return { words: [a, b, c], least, spare: (room - least.reduce((n, x) => n + x, 0)) / 3 }; }).find(p => p.spare >= 0);
      if (!plan) return null;
      const bare = cents => WHOLE.format(Math.round(cents / 100)), brief = cents => (cents < 1e5 ? bare(cents) : +(cents / 1e5).toFixed(cents < 1e7 ? 1 : 0) + "k");
      return Row(M.width(w), { horizontalArrangement: Arrangement.spacedBy(8) }, [["inc", b.got], ["fix", b.all], ["day", b.used]].map(([show, cents], i) => { const on = s.tab === show, own = plan.least[i] + plan.spare, size = M.width(own + 2 * pad).heightIn({ min: 48 }), tap = action("tab", { show });
        const name = say(plan.words[i], 13, on ? SemiBold : Normal, on ? K.ink : K.soft), value = say(pick([money(cents), near(cents), bare(cents), brief(cents)], big ? 15 : 13, big ? own : own * 0.97, ctx), big ? 15 : 13, SemiBold, K.ink);
        if (!big) return Column(size.selectable(on, tap), { verticalArrangement: Arrangement.spacedBy(4) }, name, value, Box(M.fillMaxWidth().height(3).background(on ? K.accent : K.track, CircleShape)));
        return Column(size.background(K.box, corner).border(2, on ? K.accent : K.box, corner).selectable(on, tap).padding({ horizontal: pad, vertical: 8 }), { verticalArrangement: Arrangement.spacedBy(4, Alignment.CenterVertically) },
          Row({ ...middle, horizontalArrangement: Arrangement.spacedBy(5) }, i ? Box(M.size(8).background(i === 1 ? K.accent : K.day, CircleShape)) : null, name), value); }));
    };
    const step = (name, icon, on, to) => IconButton(M.size(20).requiredSize(32), { onClick: action(name), enabled: on }, Icon(icon, M.size(20), { bold: true, contentDescription: "Ir a " + monthName(to, "long") }));
    const nav = (mod, name) => Row(mod, middle, step("before", "caretLeft", m > firstMonth(ctx), m - 1), say(cap(monthName(m, "short")), 15, SemiBold, K.ink, name, { textAlign: TextAlign.Center }), step("next", "caretRight", m <= cal, m + 1));
    const page = (...kids) => MaterialTheme({ colorScheme: { primary: K.accent, onPrimary: K.onAccent } }, Surface({ color: K.ground, contentColor: K.ink }, ...kids));

    if (small) {
      const top = left => Row(M.fillMaxWidth().heightIn({ min: 20 * fs }), middle, Box(M.weight(1), left), IconButton(M.size(20).requiredSize(32), { onClick: action("flip") }, Icon(s.list ? "x" : "listBullet", M.size(20), { bold: true, contentDescription: s.list ? "Volver al resumen" : "Ver gastos e ingresos" })));
      if (s.list) return page(Column(M.fillMaxSize().padding(E), { verticalArrangement: Arrangement.spacedBy(8) }, top(say(cap(monthName(m, "long")), 15, SemiBold, K.ink)), listOf(inner, tallest - 36 - 20 * fs - 20, true), duo(inner)));
      const two = tallest >= 162 * fs, h = head(inner, tallest >= 180 * fs ? 34 : 28, inner < 110 ? 13 : 15);
      return page(Column(M.fillMaxSize().padding(E), top(h.label(inner - 28)), Spacer(M.height(2)), h.hero, Spacer(M.weight(1)), bar(inner, 14),
        two ? Column(M.padding({ top: 4 }), { verticalArrangement: Arrangement.spacedBy(4) }, say(pick(sums, 13, inner, ctx), 13, Normal, K.soft), say(pick(outs, 13, inner, ctx), 13, Normal, K.soft)) : null, Spacer(M.weight(1)), Spacer(M.height(4)), duo(inner)));
    }
    if (wide) {
      const hw = Math.max(100, Math.round((inner - 16) * 0.44)), rw = inner - 16 - hw, h = head(flat ? inner - 16 - Math.min(170, rw) : hw, flat || tallest < 150 ? 28 : 34, flat || hw < 120 ? 13 : 15), heads = flat ? null : tabs(rw), tabbed = !!heads;
      if (flat) return page(Row(M.fillMaxSize().padding({ horizontal: E, vertical: 12 }), { ...middle, horizontalArrangement: Arrangement.spacedBy(16) }, Column(M.weight(1), h.label(), h.hero, Spacer(M.height(4)), bar(inner - 16 - Math.min(170, rw), 10)), duo(Math.min(170, rw))));
      return page(Row(M.fillMaxSize().padding(E), { horizontalArrangement: Arrangement.spacedBy(16) },
        Column(M.width(hw).fillMaxHeight(), h.label(), Spacer(M.height(4)), h.hero, Spacer(M.weight(1)), bar(hw, tallest >= 150 ? 20 : 14), tabbed || tallest < 156 * fs ? null : say(pick(sums, 13, hw, ctx), 13, Normal, K.soft, M.padding({ top: 4 })), Spacer(M.weight(1)), duo(hw)),
        Column(M.weight(1).fillMaxHeight(), { verticalArrangement: Arrangement.spacedBy(4) }, heads ?? fixedHead(rw), listOf(rw, tallest - (tabbed ? 52 : 36), tabbed, tabbed ? s.tab : null))));
    }
    const tall = ctx.size === "tall", low = H < 340, most = low ? 28 : 34, foot = low ? 40 : 44, h = head(inner, most, inner < 110 ? 13 : 15), thick = low ? 12 : H >= 480 ? 40 : navTop && !tall ? 24 : 16, heads = tabs(inner), tabbed = !!heads;
    const used = (navTop ? (tall ? 32 : 12) : 0) + (20 + most * 1.2 + (tabbed ? 0 : 19)) * fs + 12 + thick + 8 + (tabbed ? 52 : 36) + 8 + foot;
    return page(Column(M.fillMaxSize().padding(E),
      navTop && tall ? [nav(M.fillMaxWidth().height(24), M.weight(1)), Spacer(M.height(8))] : null,
      navTop && !tall ? Row(M.fillMaxWidth().heightIn({ min: 32 }), middle, Box(M.weight(1), h.label(inner - 48 - 44 * fs)), nav(M, M.width(44 * Math.min(fs, 1.3)))) : h.label(), Spacer(M.height(navTop && !tall ? 0 : 4)), h.hero, Spacer(M.height(8)), bar(inner, thick),
      tabbed ? null : say(pick(sums, 13, inner, ctx), 13, Normal, K.soft, M.padding({ top: 4 })),
      Spacer(M.height(8)), heads ?? fixedHead(inner), Spacer(M.height(4)), listOf(inner, tallest - used, tabbed, tabbed ? s.tab : null), Spacer(M.height(8)),
      duo(inner, foot)));
  },
};
