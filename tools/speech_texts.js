#!/usr/bin/env node
/* Prints every German text the app is likely to read aloud, one JSON array on stdout, for pre-generating speech:
     node tools/speech_texts.js > texts.json
   It gathers the vocabulary and example sentences, the lesson and story texts that have a Listen button, and the
   spoken answers of generated exercises (sampled many times, so nearly every sentence the app can make is included). */
"use strict";
const path = require("path");
const fs = require("fs");
const root = path.resolve(__dirname, "..");
for (const f of ["content.js", "content-a2.js", "content-b1.js"]) if (fs.existsSync(path.join(root, f))) require(path.join(root, f));
const E = require(path.join(root, "engine.js"));
const C = E.C;
const texts = new Set();
const add = (t) => { if (typeof t === "string" && t.trim() && t.length <= 600) texts.add(t.trim()); };
const unescape = (s) => s.replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const fromHtml = (s) => { for (const m of String(s).matchAll(/data-say="([^"]*)"/g)) add(unescape(m[1])); };

for (const e of C.V) { add(e.de); if (e.ex) add(e.ex[0]); }
for (const ch of Object.values(C.CHAPTERS || {})) add(ch.de);
fromHtml(JSON.stringify(C.UNITS).replace(/\\"/g, '"'));

const cat = E.buildCatalog([]);
const t0 = Date.now();
const state = {};
for (const id of cat.order) state[id] = Object.assign(E.blankState(), { s: "review", i: 5, r: 2, d: t0, t: t0 });
const us = C.UNITS.map((U) => U.u);
const ctx = { cat, state, started: new Set([0, ...us]), prof: { concepts: {} }, voice: true };
const grab = (ex) => { if (!ex) return; add(ex.say); add(ex.sayAfter); fromHtml(ex.prompt || ""); fromHtml(ex.html || ""); };
const ROUNDS = +process.env.ROUNDS || 300;
for (const id of Object.keys(C.CONCEPTS)) {
  for (let i = 0; i < ROUNDS; i++) { try { grab(E.exerciseForConcept(id, ctx)); } catch (e) { break; } }
}
for (const id of cat.order) {
  const card = cat.cards.get(id);
  for (let r = 0; r < 6; r++) {
    for (const st of [null, { s: "learn", st: 0 }, { s: "learn", st: 1 }, state[id]]) { try { grab(E.exerciseForCard(card, st, ctx)); } catch (e) { /* skip */ } }
  }
  try { grab(E.articleEx(card)); } catch (e) { /* not every card has an article exercise */ }
}
process.stdout.write(JSON.stringify([...texts].sort(), null, 0));
