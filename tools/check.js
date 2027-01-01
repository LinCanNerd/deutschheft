#!/usr/bin/env node
/* Checks the course content against the engine.
     node tools/check.js                  everything, as the page loads it
     node tools/check.js --only a2        content.js plus one level file (a2 or b1), while the other is being written
     node tools/check.js --samples weil   also print a few generated exercises for one grammar point (or "all")
     node tools/check.js --quiet          errors only
   It looks for broken references and generates every kind of exercise many times. Exits with 1 if anything is wrong. */
"use strict";
const path = require("path");
const root = path.resolve(__dirname, "..");
const fs = require("fs");
const only = process.argv.includes("--only") ? process.argv[process.argv.indexOf("--only") + 1] : null;
for (const f of ["content.js", "content-a2.js", "content-b1.js"]) {
  if (only && f !== "content.js" && f !== `content-${only}.js`) continue;
  if (fs.existsSync(path.join(root, f))) require(path.join(root, f));
}
const E = require(path.join(root, "engine.js"));
const C = E.C;
const errors = [], warns = [];
const err = (m) => errors.push(m), warn = (m) => warns.push(m);
const PL = /^(-|¨|¨?-(e|er|n|en|nen|s|se)|\/|pl|=\S+)$/;
const CATS = new Set(["abs", "person", "place", "in", "home", "thing", "trans", "fam", "animal", "food", "cafe", "eat", "drink", "time", "zu", "leisure", "clothes", "body", "furn", "work", "nature", "media", "travel"]);

// units and levels
const us = C.UNITS.map((U) => U.u);
us.forEach((u, i) => { if (u !== i + 1 && !only) err(`units must be numbered 1..n in order: found ${u} at position ${i + 1}`); if (i && u <= us[i - 1]) err(`unit ${u} is out of order`); });
for (const L of C.LEVELS) {
  if (!L.story || !L.arc) err(`level ${L.id}: needs a story arc`);
  for (let u = L.from; u <= L.to; u++) if (!us.includes(u) && (!only || L.id.toLowerCase() === only)) warn(`level ${L.id}: unit ${u} is not written yet`);
}
for (const U of C.UNITS) {
  if (!U.de || !U.en || !U.min || !Array.isArray(U.lesson) || !U.lesson.length) err(`unit ${U.u}: needs de, en, min and lesson sections`);
  const chapter = C.CHAPTERS[U.u];
  if (!chapter || ["title", "scene", "mission", "de", "en"].some((key) => !chapter[key])) err(`unit ${U.u}: needs a story scene, mission and translated example`);
  const ids = new Set();
  for (const s of U.lesson || []) { if (!s.id || !s.h || !s.html) err(`unit ${U.u}: a lesson section needs id, h and html`); if (ids.has(s.id)) err(`unit ${U.u}: duplicate section id ${s.id}`); ids.add(s.id); }
  if (!C.WRITE.some((w) => w.u === U.u)) err(`unit ${U.u}: no writing task`);
  if (!C.V.some((e) => e.u === U.u)) err(`unit ${U.u}: no vocabulary`);
}
const anchor = (u, a) => { const U = C.UNITS.find((x) => x.u === u); return U && U.lesson.some((s) => s.id === a); };

// vocabulary
const seen = new Map();
for (const e of C.V) {
  const id = E.slug(e.de);
  if (seen.has(id)) err(`duplicate vocabulary entry "${e.de}" (units ${seen.get(id)} and ${e.u})`);
  seen.set(id, e.u);
  if (!us.includes(e.u)) err(`"${e.de}": unit ${e.u} doesn't exist`);
  if (!e.en) err(`"${e.de}": no English`);
  if (!e.ex || !e.ex[0] || !e.ex[1]) warn(`"${e.de}": no example sentence`);
  if (e.t === "n") {
    if (!/^(der|die|das) [A-ZÄÖÜ]/.test(e.de)) err(`noun "${e.de}": needs an article and a capital letter`);
    if (!PL.test(e.pl || "")) err(`noun "${e.de}": bad plural code "${e.pl}"`);
    if (e.r && !C.RULES[e.r]) err(`noun "${e.de}": unknown gender rule "${e.r}"`);
    if (e.r && C.RULES[e.r] && C.RULES[e.r].g && C.RULES[e.r].g !== e.de.split(" ")[0]) err(`noun "${e.de}": rule "${e.r}" says ${C.RULES[e.r].g}`);
    if (e.r === "comp" && !e.b) err(`noun "${e.de}": compound rule needs b (the last part with its article)`);
    for (const c of String(e.c || "").split(/\s+/).filter(Boolean)) if (!CATS.has(c)) err(`noun "${e.de}": unknown category "${c}"`);
    if ((e.pl === "pl") !== (e.r === "pl")) warn(`noun "${e.de}": plural-only nouns need pl "pl" and r "pl"`);
  }
  if (e.t === "v") {
    if (!/n$/.test(e.de)) err(`verb "${e.de}": not an infinitive`);
    if (!e.pp && !e.np && e.k !== "mod" && e.de !== "möchten") warn(`verb "${e.de}": no past participle (pp)`);
    if (e.sep && !e.de.replace(/^sich /, "").startsWith(e.sep)) err(`verb "${e.de}": sep "${e.sep}" is not its prefix`);
    if (e.sep && e.pp && !e.pp.startsWith(e.sep)) err(`verb "${e.de}": participle "${e.pp}" should start with ${e.sep}`);
  }
}
for (const e of E.VOCAB) if (e.ex && e.ex[0] && e.t !== "p" && !e.sep && !e.gap && e.u > 13) warn(`"${e.de}" doesn't appear in its own example, so it gets no gap exercise: ${e.ex[0]}`);

// skills and concepts
const skillIds = new Set();
for (const s of C.SKILLS) {
  if (skillIds.has(s.id)) err(`duplicate skill id ${s.id}`);
  skillIds.add(s.id);
  if (!us.includes(s.u)) err(`skill ${s.id}: unit ${s.u} doesn't exist`);
  if (!s.title || !s.sum) err(`skill ${s.id}: needs title and sum`);
  if (!anchor(s.u, s.a)) err(`skill ${s.id}: lesson section "${s.a}" not found in unit ${s.u}`);
  for (const c of s.concepts) if (!C.CONCEPTS[c]) err(`skill ${s.id}: unknown concept ${c}`);
}
for (const [id, k] of Object.entries(C.CONCEPTS)) {
  if (!k.label) err(`concept ${id}: no label`);
  if (!anchor(k.u, k.a)) err(`concept ${id}: lesson section "${k.a}" not found in unit ${k.u}`);
  if (k.u > 13 && !C.SKILLS.some((s) => s.concepts.includes(id))) warn(`concept ${id} isn't used by any skill`);
}

// banks, forms, order drills
for (const [id, B] of Object.entries(C.BANK)) {
  if (!C.CONCEPTS[id]) err(`BANK.${id}: no concept with this id`);
  if (!Array.isArray(B.items) || B.items.length < 10) err(`BANK.${id}: needs at least 10 items (has ${(B.items || []).length})`);
  for (const it of B.items || []) {
    const tag = `BANK.${id} "${String(it[0]).slice(0, 40)}…"`;
    if (typeof it[0] !== "string") { err(`${tag}: first element must be a string`); continue; }
    const key = it[0].startsWith("→") ? it[3] : it[3];
    if (it[0].startsWith("→")) {
      if (typeof it[1] !== "string" || !Array.isArray(it[2]) || !it[2].length) err(`${tag}: rewrite needs [instruction, source, [answers], why]`);
    } else if (Array.isArray(it[2])) {
      if (!it[0].includes("___")) err(`${tag}: choice needs ___ in the sentence`);
      if (it[2].length < 2 || new Set(it[2]).size !== it[2].length) err(`${tag}: choice needs 2+ different options`);
    } else {
      if (!/\{[^}]+\}/.test(it[0])) err(`${tag}: cloze needs a {gap}`);
      if (it[2] != null && typeof it[2] !== "string") err(`${tag}: hint must be a string`);
    }
    if (!key) err(`${tag}: no explanation`);
    else if (/^[a-z0-9_:-]{1,14}$/i.test(key) && !(B.why && B.why[key])) err(`${tag}: why key "${key}" is not defined`);
  }
}
for (const [id, F] of Object.entries(C.FORMS)) {
  if (!C.CONCEPTS[id]) err(`FORMS.${id}: no concept with this id`);
  for (const set of F.sets || []) {
    if (!set.inf || !Array.isArray(set.forms) || set.forms.length !== 6) err(`FORMS.${id} ${set.inf}: needs six forms`);
    if (!Array.isArray(set.comps) || set.comps.length < 2) err(`FORMS.${id} ${set.inf}: needs 2+ comps`);
  }
}
const LEGACY = ["v2", "sep", "modal-order", "q-order", "perf-order"];
for (const [key, items] of Object.entries(C.ORDER)) {
  if (LEGACY.includes(key)) continue;
  if (!C.CONCEPTS[key]) err(`ORDER.${key}: no concept with this id`);
  if (!C.ORDER_RULE[key]) err(`ORDER.${key}: no ORDER_RULE`);
  if (items.length < 8) err(`ORDER.${key}: needs at least 8 sentences (has ${items.length})`);
  for (const it of items) {
    const chunks = it[1].split("|");
    if (chunks.length < 3 || chunks.length > 7) err(`ORDER.${key} "${it[0]}": use 3 to 7 chunks`);
    if (!it[1].includes("*")) err(`ORDER.${key} "${it[0]}": mark the verb chunk(s) with *`);
    if (new Set(chunks).size !== chunks.length) err(`ORDER.${key} "${it[0]}": two identical chunks`);
    if (![".", "?", "!"].includes(it[2])) err(`ORDER.${key} "${it[0]}": punctuation must be . ? or !`);
  }
}

// generate every kind of exercise
const cat = E.buildCatalog([]);
const state = {};
const t0 = Date.now();
for (const id of cat.order) state[id] = Object.assign(E.blankState(), { s: "review", i: 5, r: 2, d: t0, t: t0 });
const ctx = { cat, state, started: new Set([0, ...us]), prof: { concepts: {} }, voice: true };
function checkEx(ex, where) {
  if (!ex || !ex.kind) return err(`${where}: no exercise`);
  if (ex.kind === "intro") return;
  if (!ex.title || ex.plain == null) err(`${where}: no title or plain text`);
  let input;
  if (ex.kind === "cloze") {
    if (ex.parts.filter((p) => p === null).length !== ex.blanks.length) err(`${where}: gaps and blanks differ`);
    for (const b of ex.blanks) if (!b.accepts.length || b.accepts.some((a) => !a)) err(`${where}: empty answer in ${ex.plain}`);
    input = ex.blanks.map((b) => b.accepts[0]);
  } else if (ex.kind === "type") {
    if (!ex.accepts.length || ex.accepts.some((a) => !a)) err(`${where}: no accepted answer`);
    input = ex.noun ? ex.noun.art + " " + ex.noun.word : ex.accepts[0];
  } else if (ex.kind === "order") input = ex.orders[0];
  else {
    if (!ex.options.some((o) => o.v === ex.answer)) err(`${where}: the answer is not among the options (${ex.plain})`);
    if (new Set(ex.options.map((o) => o.v)).size !== ex.options.length) err(`${where}: duplicate options (${ex.plain})`);
    input = ex.answer;
  }
  const res = E.check(ex, input, {});
  if (res.verdict !== "correct") err(`${where}: the model answer is marked ${res.verdict} (${ex.plain} → ${JSON.stringify(input)})`);
  const wrong = E.check(ex, ex.kind === "cloze" ? ex.blanks.map(() => "xx") : ex.kind === "order" ? ex.orders[0].slice().reverse() : ex.kind === "type" ? "xx" : (ex.options.find((o) => o.v !== ex.answer) || {}).v, {});
  if (ex.explain) { const h = ex.explain(wrong); if (typeof h !== "string" || /undefined|\[object|NaN/.test(h)) err(`${where}: bad explanation for ${ex.plain}: ${String(h).slice(0, 160)}`); }
  if (/undefined|\[object|NaN/.test(String(ex.plain) + (ex.solution || "") + (ex.correctHtml || "") + (ex.prompt || ""))) err(`${where}: "undefined" in ${ex.plain}`);
}
const sampleOf = process.argv.includes("--samples") ? process.argv[process.argv.indexOf("--samples") + 1] : null;
for (const id of Object.keys(C.CONCEPTS)) {
  for (let i = 0; i < 300; i++) {
    let ex;
    try { ex = E.exerciseForConcept(id, ctx); } catch (e) { err(`concept ${id}: ${e.stack.split("\n").slice(0, 3).join(" | ")}`); break; }
    checkEx(ex, `concept ${id}`);
    if (sampleOf && (sampleOf === id || sampleOf === "all") && i < 8) console.log(`  [${id}] ${ex.kind}: ${ex.plain}  →  ${ex.kind === "cloze" ? ex.blanks.map((b) => b.accepts.join("/")).join(", ") : ex.kind === "type" ? ex.accepts[0] : ex.kind === "order" ? ex.orders[0].join(" ") : ex.answer}`);
  }
}
for (const id of cat.order) {
  const card = cat.cards.get(id);
  for (const st of [null, { s: "learn", st: 0 }, { s: "learn", st: 1 }, state[id], state[id], state[id], state[id], state[id], state[id]]) {
    try { checkEx(E.exerciseForCard(card, st, ctx), `card ${id}`); } catch (e) { err(`card ${id}: ${e.stack.split("\n").slice(0, 3).join(" | ")}`); break; }
  }
}
for (const scope of ["all", "met", "weak", "mine", ...C.LEVELS.map((L) => L.id), "u:3"]) {
  for (const it of E.buildArticles(ctx, scope, 30, t0)) checkEx(E.articleEx(cat.cards.get(it.id)), `article ${it.id}`);
}

// A guided chapter and spaced review have separate queues, including for existing learners.
{
  const cat = E.buildCatalog([{ id: "c:test", t: "n", de: "das Testwort", en: "test word" }]);
  const [old] = cat.byUnit[1], [current, paused, firstNew] = cat.byUnit[2];
  const cx = {
    cat, started: new Set([0, 1, 2]), prof: { concepts: { sein: { h: "0000", n: 4 } } },
    state: { [old]: state[old], [current]: state[current], [paused]: { s: "new", sus: 1 } },
  };
  const check = (condition, message) => { if (!condition) err(`guided course: ${message}`); };
  const settings = { sessionLen: 10 };
  check(E.courseUnit(cx).u === 2, "resume from the latest started chapter without requiring a new save format");
  const round = E.buildChapter(cx, 2, settings, t0);
  check(round.length === 10 && round[0].id === firstNew && round.every((it) => it.isNew && it.id !== paused), "fill a round with the chapter's next unpaused new cards");
  const fresh = E.unitNew(cx, 2), rest = Object.assign({}, cx, { state: Object.assign({}, cx.state) });
  for (const id of fresh.slice(0, -2)) rest.state[id] = { s: "learn", st: 0, d: t0 + 1 };
  // newDay and newPerDay are what older versions saved: a used-up limit must not hold back the last cards
  rest.prof = Object.assign({}, cx.prof, { newDay: { d: E.dayKey(t0), n: 99 } });
  const last2 = E.buildChapter(rest, 2, Object.assign({ newPerDay: 3 }, settings), t0);
  check(last2.length === 3 && last2[0].id === current && last2.slice(1).every((it, i) => it.isNew && it.id === fresh[fresh.length - 2 + i]),
    "always offer the chapter's last new cards, after its due cards, with no daily limit");
  const review = E.buildReview(cx, settings, t0);
  check(review.items.some((it) => it.id === old) && review.items.some((it) => it.id === current) &&
    review.items.some((it) => it.id === "c:test" && it.isNew) && review.items.some((it) => it.weak) &&
    review.items.every((it) => !it.isNew || cat.cards.get(it.id).u === 0),
  "review due material from any chapter and include weak spots and personal cards without introducing course cards");
  for (const id of E.unitNew(cx, 2)) cx.state[id] = state[id];
  check(E.courseUnit(cx).u === 3, "advance after the chapter's active cards are introduced, even with a paused card");
  cx.prof.chapter = { u: 1, t: t0 };
  check(E.courseUnit(cx).u === 1, "honor an explicit chapter change");
  const last = us[us.length - 1];
  cx.prof.chapter = { u: last, t: t0 };
  for (const id of E.unitNew(cx, last)) cx.state[id] = state[id];
  check(E.courseUnit(cx) === null, "finish the story without forcing learners back to chapters they skipped");
  const save = (chapter, updatedAt) => ({
    updatedAt, cards: {}, custom: [], prof: { chapter, stats: {}, created: t0, started: {}, read: {},
      concepts: {}, days: {}, newDay: { d: "", n: 0 }, badges: {}, bosses: {}, mistakes: [], writing: [] },
  });
  const a = save({ u: 2, t: t0 - 20 }, t0), b = save({ u: 1, t: t0 - 10 }, t0 - 10);
  check(E.mergeStates(a, b).prof.chapter.u === 1, "keep the most recent explicit chapter selection when syncing");
  a.prof.resetAt = t0 - 5;
  delete a.prof.chapter;
  check(!E.mergeStates(a, b).prof.chapter, "do not restore a chapter choice from before a reset");
}

{
  const text = "🙂 Ich habe einen Hnud.";
  const offset = text.indexOf("Hnud");
  const local = E.proofreadingResult(text, { matches: [
    { offset, length: 4, replacements: [{ value: "Hund" }], message: "Tippfehler" },
    { offset: offset + 1, length: 2, replacements: [{ value: "overlap" }] },
    { offset: text.length + 1, length: 1, replacements: [{ value: "invalid" }] },
  ] });
  if (local.corrected !== "🙂 Ich habe einen Hund." || local.mistakes.length !== 1 || local.mistakes[0].wrong !== "Hnud") {
    err("local proofreader: should apply valid UTF-16 offsets and skip overlapping or out-of-range replacements");
  }
}

const count = (t) => C.V.filter((e) => e.t === t).length;
console.log(`${C.UNITS.length} units, ${C.V.length} words (${count("n")} nouns, ${count("v")} verbs), ${C.SKILLS.length} grammar skills, ${Object.keys(C.CONCEPTS).filter((c) => !c.startsWith("gr:")).length} grammar points.`);
for (const L of C.LEVELS) {
  const inL = (u) => u >= L.from && u <= L.to;
  console.log(`  ${L.id}: ${C.UNITS.filter((U) => inL(U.u)).length} units, ${C.V.filter((e) => inL(e.u)).length} words, ${C.SKILLS.filter((s) => inL(s.u)).length} skills`);
}
if (warns.length && !process.argv.includes("--quiet")) console.log(`\n${warns.length} warning(s):\n` + warns.map((w) => "  - " + w).join("\n"));
if (errors.length) { console.log(`\n${errors.length} ERROR(S):\n` + [...new Set(errors)].slice(0, 80).map((w) => "  ✗ " + w).join("\n")); process.exit(1); }
console.log("\nAll checks passed.");
