{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const all = Object.entries(CATALOGUE).flatMap(([fam, gs]) => Object.entries(gs).flatMap(([grp, l]) => l.map(i => ({ fam, grp, name: i[0], what: i[1], use: i[2], c: i[3] }))));
const chosen = new Set();
const num = (n, d = 0) => n.toLocaleString("en-US", { maximumFractionDigits: d });
$("#gradeCount").textContent = all.length;
$("#yr").textContent = new Date().getFullYear();

// Links to WhatsApp
const waLink = t => `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(t)}`;
$$("[data-wa]").forEach(a => { a.href = waLink("Hello Reliable Paper Mart, I would like a rate for paper."); a.target = "_blank"; a.rel = "noopener"; });

// Menu on small screens
const menu = $(".menu"), nav = $("#nav");
const openMenu = o => { nav.classList.toggle("open", o); menu.setAttribute("aria-expanded", o); };
menu.onclick = () => openMenu(!nav.classList.contains("open"));
nav.onclick = e => { if (e.target.closest("a")) openMenu(false); };
addEventListener("keydown", e => { if (e.key == "Escape") openMenu(false); });

// Choosing grades: any "Add" button on the page feeds the quote form
const addBtn = n => `<button class="add" type="button" data-add="${n}" aria-label="Add ${n} to quote" aria-pressed="${chosen.has(n)}">${chosen.has(n) ? "Added" : "Add"}</button>`;
function sync() {
  $$("[data-add]").forEach(b => { const on = chosen.has(b.dataset.add); b.setAttribute("aria-pressed", on); b.textContent = on ? "Added" : "Add"; });
  $("#chips").innerHTML = [...chosen].map(n => `<button type="button" data-drop="${n}" aria-label="Remove ${n}">${n} ×</button>`).join("");
  const c = $(".count");
  c.hidden = !chosen.size;
  c.textContent = chosen.size;
  if (chosen.size) $("#err").hidden = true;
}
document.addEventListener("click", e => {
  const a = e.target.closest("[data-add]"), d = e.target.closest("[data-drop]");
  if (a) { const n = a.dataset.add; chosen.has(n) ? chosen.delete(n) : chosen.add(n); sync(); }
  if (d) { chosen.delete(d.dataset.drop); sync(); $("#add").focus(); }
});

// Use cases
$("#tiles").innerHTML = USES.map(([t, img], i) => `<button type="button" data-i="${i}"><img src="images/${img}.webp" alt="" loading="lazy"><span>${t}</span></button>`).join("");
function showUse(i) {
  const [t, img, g] = USES[i];
  $$("#tiles button").forEach((b, k) => b.setAttribute("aria-pressed", k == i));
  $("#pick").innerHTML = `<img src="images/${img}.webp" alt=""><div><h3>${t}</h3><ul>${g.map(([n, w, why]) => `<li><div><b>${n}</b><small>${why}</small><span class="gsm">${w}</span></div>${addBtn(n)}</li>`).join("")}</ul></div>`;
}
$("#tiles").onclick = e => { const b = e.target.closest("button"); if (b) showUse(+b.dataset.i); };
showUse(1);

// Catalogue
let fam = Object.keys(CATALOGUE)[0];
$("#tabs").innerHTML = Object.keys(CATALOGUE).map(f => `<button type="button">${f}</button>`).join("");
function showList() {
  const q = $("#q").value.trim().toLowerCase();
  const hit = all.filter(i => q ? `${i.name} ${i.what} ${i.use} ${i.grp} ${i.fam}`.toLowerCase().includes(q) : i.fam == fam);
  $$("#tabs button").forEach(b => b.setAttribute("aria-pressed", !q && b.textContent == fam));
  $("#list").innerHTML = hit.length ? [...new Set(hit.map(i => i.grp))].map(g => `<h3>${g}</h3><div class="items">${hit.filter(i => i.grp == g).map(i => `<div class="item"><i style="--c:${i.c}"></i><div><b>${i.name}</b><small>${i.what}</small>${i.use}</div>${addBtn(i.name)}</div>`).join("")}</div>`).join("")
    : `<p class="none">No match in the list. <a href="#contact">Ask us for it</a> and we will check.</p>`;
}
$("#tabs").onclick = e => { const b = e.target.closest("button"); if (b) { fam = b.textContent; $("#q").value = ""; showList(); } };
$("#q").oninput = showList;
showList();

// Weight planner
const wheels = [80, 130, 400, 520].map(x => `<circle cx="${x}" cy="166" r="21" fill="#231716"/><circle cx="${x}" cy="166" r="8" fill="#dcb27c"/>`).join("");
const cab = `<path d="M466 62h66l42 46v46H466z" fill="#bb2024"/><path d="M486 76h39l26 32h-65z" fill="#fff"/><path d="M20 148h554v12H20z" fill="#231716"/>`;
function plan() {
  const v = id => Math.max(0, +$(id).value || 0), ex = document.body.dataset.market == "ex";
  const sheet = v("#pw") * v("#pl") * $("#pu").value ** 2 * v("#pg") / 1000, kg = sheet * v("#pn");
  const cap = ex ? 25000 : 10000, what = ex ? "20 ft container" : "10-tonne truck";
  const n = Math.max(1, Math.ceil(kg / cap - 1e-9)), last = kg / cap - (n - 1), pct = Math.round(last * 100);
  $("#sum").innerHTML = kg ? `<b>${kg < 1000 ? num(kg, 1) + " kg" : num(kg / 1000, 2) + " tonnes"}</b>${num(sheet * 500, 1)} kg per ream of 500${ex ? `, ${num(kg * 2.20462)} lb in total` : ""}` : "Enter a size, GSM and quantity to see the weight.";
  const box = ex ? { x: 20, w: 560, h: 158 } : { x: 24, w: 436, h: 128 };
  $("#vehicle").innerHTML = `<svg viewBox="0 0 600 190" role="img" aria-label="${what}, ${pct}% full by weight">
    <defs><pattern id="reams" width="53" height="21" patternUnits="userSpaceOnUse" x="${box.x + 3}" y="${box.h - 4}"><rect width="53" height="21" fill="#8e1519"/><rect width="51" height="19" fill="#bb2024"/></pattern></defs>
    ${ex ? "" : cab}<rect x="${box.x}" y="20" width="${box.w}" height="${box.h}" fill="#fff" stroke="#231716" stroke-width="6"/>
    <rect x="${box.x + 3}" y="${box.h + 17 - 105}" width="${(box.w - 6) * last}" height="105" fill="url(#reams)"/>${ex ? "" : wheels}</svg>`;
  const full = pct < 1 ? "under 1" : pct;
  $("#loadNote").textContent = !kg ? "" : (n > 1 ? `Needs ${num(n)} loads by ${what}. The last is ${full}% full by weight.` : `Fills ${full}% of a ${what} by weight.`) + (ex ? " Based on a 25-tonne load. Port and road limits vary." : "");
}
$("#plan").oninput = plan;

// India or overseas: one choice, shared by the planner and the quote form
function market(m) {
  document.body.dataset.market = m;
  $$("[data-m]").forEach(b => b.setAttribute("aria-pressed", b.dataset.m == m));
  plan();
}
$$("[data-m]").forEach(b => b.onclick = () => market(b.dataset.m));
market(/Kolkata|Calcutta/.test(Intl.DateTimeFormat().resolvedOptions().timeZone) ? "in" : "ex");

// Weight guide
const LO = 10, HI = 1500, at = v => Math.log(v / LO) / Math.log(HI / LO) * 100;
const gsmAt = p => Math.round(LO * (HI / LO) ** (p / 100) / 5) * 5 || LO;
const feel = [[40, "as light as tissue or a food wrap"], [65, "like a notebook page"], [85, "like office printer paper"], [130, "like a magazine page or a flyer"], [195, "like a good brochure"], [260, "like a postcard or a book cover"], [350, "like a medicine or cosmetics carton"], [500, "like a stiff retail box"], [99999, "like a thick, rigid board for files and book covers"]];
$("#bars").innerHTML = WEIGHTS.map(([n, a, b]) => `<div class="gsmrow"><span>${n}</span><div class="track"><i style="left:${at(a)}%;width:${at(b) - at(a)}%"></i></div><b>${a}–${b}</b></div>`).join("");
function weigh() {
  const v = gsmAt(+$("#gsm").value), fit = WEIGHTS.map(w => v >= w[1] && v <= w[2]);
  $$("#bars .gsmrow").forEach((r, i) => r.classList.toggle("on", fit[i]));
  $("#say").innerHTML = `<b>${v} GSM</b> feels ${feel.find(f => v <= f[0])[1]}.`;
  $("#guide").style.setProperty("--at", at(v) + "%");
  $("#gsm").setAttribute("aria-valuetext", v + " GSM");
}
$("#gsm").oninput = weigh;
weigh();

// Sheet sizes feed the weight planner
$("#sheets").innerHTML = SIZES.map(([n, w, l, u], i) => { const k = u == "mm" ? 25.4 : 1; return `<button type="button" data-s="${i}" style="--w:${w / k};--l:${l / k}">${n}${u == "in" ? " in" : ""}</button>`; }).join("");
$("#sheets").onclick = e => {
  const b = e.target.closest("button");
  if (!b) return;
  const [, w, l, u] = SIZES[b.dataset.s];
  $("#pw").value = w;
  $("#pl").value = l;
  $("#pu").value = u == "mm" ? ".001" : ".0254";
  plan();
  $(".planner").scrollIntoView({ block: "center" });
};

// Quote form
$("#add").innerHTML += Object.keys(CATALOGUE).map(f => `<optgroup label="${f}">${all.filter(i => i.fam == f).map(i => `<option>${i.name}</option>`).join("")}</optgroup>`).join("");
$("#add").onchange = e => { if (e.target.value) chosen.add(e.target.value); e.target.value = ""; sync(); };
$("#enq").onsubmit = e => {
  e.preventDefault();
  if (!chosen.size) { $("#err").hidden = false; $("#add").focus(); return; }
  const ex = document.body.dataset.market == "ex";
  const skip = ex ? ["Delivery city", "PIN code"] : ["Country and port", "Shipping terms"];
  const lines = [...new FormData(e.target)].filter(([k, v]) => v.trim() && !skip.includes(k)).map(([k, v]) => `${k}: ${v.trim()}`);
  const text = ["Hello Reliable Paper Mart, please quote for:", ...[...chosen].map(n => `- ${n}`), "", ...lines, `Buying from: ${ex ? "Overseas" : "India"}`].join("\n");
  const go = document.createElement("a");
  if (e.submitter?.value == "mail") go.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Paper enquiry")}&body=${encodeURIComponent(text.replace(/\n/g, "\r\n"))}`;
  else { go.href = waLink(text); go.target = "_blank"; go.rel = "noopener"; }
  document.body.append(go);
  go.click();
  go.remove();
};
}
