/* Deutschheft — course content, level B1 (units 23–31).
   Adds to the registries that content.js creates. The formats (vocabulary, BANK, FORMS, ORDER) are described there. */
(function (root) {
  "use strict";
  const C = root.DH_CONTENT;
  const { say, g, exl, tbl, brk, tip, warn, N, Vb, W, P } = C.H;
  // the same note for several forms of a word, for the "opt" explanations of a bank
  const optOf = (forms, note) => Object.fromEntries(forms.split(" ").map((f) => [f, note]));

  // ====================================================================================================
  // Unit 23 — Früher
  // ====================================================================================================
  N(23, "die Kindheit", "/", "childhood", "abs", { r: "heit", ex: ["Ich hatte eine schöne Kindheit.", "I had a happy childhood."] });
  N(23, "die Jugend", "/", "youth (the time when you are young)", "abs", { ex: ["In meiner Jugend habe ich viel Sport gemacht.", "In my youth I did a lot of sport."] });
  N(23, "die Erinnerung", "-en", "memory (of something)", "abs", { r: "ung", ex: ["Ich habe schöne Erinnerungen an diese Zeit.", "I have lovely memories of that time."] });
  N(23, "die Vergangenheit", "/", "past", "abs", { r: "heit", ex: ["In der Vergangenheit war das Leben einfacher.", "In the past, life was simpler."] });
  N(23, "die Grundschule", "-n", "primary school", "place in", { r: "comp", b: "die Schule", ex: ["Mit sechs Jahren kam ich in die Grundschule.", "At six I started primary school."] });
  N(23, "das Gymnasium", "=Gymnasien", "academic secondary school (leads to university)", "place in", { r: "um", note: "Not a gym! A Gymnasium is the type of school that ends with the Abitur, the exam you need for university.", ex: ["Nach der Grundschule ging sie aufs Gymnasium.", "After primary school she went to grammar school."] });
  N(23, "das Zeugnis", "-se", "school report; certificate", "abs", { r: "nis", ex: ["Mein Zeugnis war dieses Jahr sehr gut.", "My school report was very good this year."] });
  N(23, "die Note", "-n", "mark, grade", "abs", { r: "e", note: "German marks run from 1 (sehr gut) to 6 (ungenügend): a 1 is the best.", ex: ["In Mathe hatte ich immer gute Noten.", "I always had good marks in maths."] });
  N(23, "das Fach", "¨-er", "(school) subject", "abs", { ex: ["Mein liebstes Fach war Musik.", "My favourite subject was music."] });
  N(23, "der Unterricht", "/", "lessons, class (teaching)", "abs", { ex: ["Der Unterricht begann um acht Uhr.", "Lessons began at eight o'clock."] });
  N(23, "der Schüler", "-", "pupil, schoolboy", "person", { r: "er", note: "A girl is die Schülerin.", ex: ["Der Schüler hat seine Hausaufgaben vergessen.", "The pupil has forgotten his homework."] });
  N(23, "die Klasse", "-n", "class (group of pupils); year", "abs", { r: "e", ex: ["In meiner Klasse waren zwanzig Kinder.", "There were twenty children in my class."] });
  N(23, "das Spielzeug", "-e", "toy; toys", "thing", { ex: ["Mein liebstes Spielzeug war ein kleines Auto.", "My favourite toy was a little car."] });
  N(23, "das Märchen", "-", "fairy tale", "abs", { r: "chen", ex: ["Meine Oma erzählte uns jeden Abend ein Märchen.", "My grandma told us a fairy tale every evening."] });
  Vb(23, "aufwachsen", "to grow up", { sep: "auf", k: "a>ä", pp: "aufgewachsen", pt: "wuchs", aux: "s", auxWhy: "is a change of state (from child to adult)", c: "auf dem Land", ex: ["Ich bin in einem kleinen Dorf aufgewachsen.", "I grew up in a small village."] });
  Vb(23, "klettern", "to climb", { pp: "geklettert", aux: "s", c: "auf einen Baum", ex: ["Die Kinder klettern auf den Baum.", "The children are climbing the tree."] });
  Vb(23, "rennen", "to run, to race", { pp: "gerannt", pt: "rannte", aux: "s", c: "nach Hause", ex: ["Nach der Schule sind wir immer nach Hause gerannt.", "After school we always ran home."] });
  Vb(23, "werfen", "to throw", { k: "e>i", pp: "geworfen", pt: "warf", c: "den Ball", ex: ["Er wirft den Ball in den Garten.", "He throws the ball into the garden."] });
  Vb(23, "vermissen", "to miss (someone or something)", { pp: "vermisst", c: "die alten Freunde", ex: ["Ich vermisse meine alten Freunde.", "I miss my old friends."] });
  Vb(23, "sich verändern", "to change (to become different)", { pp: "verändert", ex: ["Die Stadt hat sich sehr verändert.", "The town has changed a lot."] });
  W(23, "damals", "back then, at that time", { ex: ["Damals gab es noch keine Handys.", "Back then there were no mobile phones yet."] });
  W(23, "früher", "in the past, formerly (I used to …)", { note: "früher + a past tense is how German says 'used to': Früher spielte ich Fußball = I used to play football.", ex: ["Früher wohnten wir auf dem Land.", "We used to live in the countryside."] });
  W(23, "streng", "strict", { ex: ["Unser Lehrer war sehr streng.", "Our teacher was very strict."] });
  W(23, "brav", "well-behaved, good (of a child)", { note: "A false friend: brav is not 'brave' (that is mutig).", ex: ["Die Kinder waren heute sehr brav.", "The children were very good today."] });
  W(23, "neugierig", "curious", { ex: ["Als Kind war ich sehr neugierig.", "As a child I was very curious."] });
  W(23, "jedes Mal", "every time", { ex: ["Jedes Mal, wenn es regnete, blieben wir zu Hause.", "Every time it rained, we stayed at home."] });
  P(23, "als ich klein war", "when I was little", { note: "als, not wenn: your childhood is one period in the past.", ex: ["Als ich klein war, hatte ich einen Hund.", "When I was little, I had a dog."] });
  P(23, "Ich bin 1995 geboren.", "I was born in 1995.", { note: "German says 'I am born': sein in the present + geboren. For people who are no longer alive: Goethe wurde 1749 geboren.", ex: ["Ich bin 1995 in Madrid geboren.", "I was born in Madrid in 1995."] });

  C.SKILLS.push(
    { id: "praet2", u: 23, title: "Präteritum: the past in one word", concepts: ["praet2"], a: "praet2",
      sum: `Regular verbs put <b>-te</b> after the stem: spielen → ich spiel<mark>te</mark>, du spiel<mark>te</mark>st (arbeiten → arbeit<mark>ete</mark>). Irregular verbs change their vowel and take <b>no ending</b> for ich and er/sie/es: gehen → ich <mark>ging</mark>, er ging, wir gingen. It means the same as the Perfekt, but it is the tense of written stories and news; in speech you need it mainly for war, hatte and the modal verbs.` },
    { id: "alswenn", u: 23, title: "als or wenn?", concepts: ["alswenn"], a: "alswenn",
      sum: `Both mean 'when'. <b>als</b> = one event or one period in the past: <mark>Als</mark> ich klein war, … <b>wenn</b> = every time in the past (immer wenn), and everything in the present or future: <mark>Wenn</mark> ich Zeit habe, … Both send the verb to the end. <b>wann</b> is only for questions.` },
  );
  Object.assign(C.CONCEPTS, {
    praet2: { label: "Präteritum (simple past)", u: 23, a: "praet2" },
    alswenn: { label: "als or wenn (when)", u: 23, a: "alswenn" },
  });
  C.BANK.alswenn = {
    title: "als or wenn? Fill in the gap", ctitle: "als, wenn or wann?",
    why: {
      once: "This happened <b>one time</b> in the past, so German uses <b>als</b>. English 'when' covers everything; German first asks: once, or every time?",
      period: "A whole stretch of your life (being a child, being young) counts as <b>one period</b> in the past, so it is <b>als</b>, even if many things happened inside it.",
      repeat: "It happened <b>again and again</b> in the past (signal words: immer, jedes Mal). Repeated → <b>wenn</b>, which here means 'whenever'.",
      now: "This is the present, so it must be <b>wenn</b>: als only looks back at the past. In the present, wenn can mean 'when' or 'if'.",
      future: "It hasn't happened yet. For the future German always uses <b>wenn</b>; als only looks back at the past.",
      wann: "This is a direct question about the time, so it needs the question word <b>wann</b>. als and wenn never ask.",
      wann2: "An indirect question: behind it stands 'Wann fängt der Unterricht an?', so the word is <b>wann</b>. als and wenn never ask for a time.",
      order: "als and wenn send the verb to the <b>end</b> of their clause. When that clause comes first, it fills position 1, so the main clause goes on with its <b>verb</b> right after the comma: … war, zogen wir …",
    },
    opt: {
      als: "als is only for the past, and only for a single event or one period of time",
      wenn: "in the past, wenn means every time (whenever); otherwise it belongs to the present and future",
      wann: "wann is the question word (at what time?). It never joins two statements",
    },
    note: tbl(["", "use"], [["als", "past · one event or one period"], ["wenn", "past · every time; present and future; 'if'"], ["wann", "questions only"]]),
    items: [
      ["___ ich klein war, wohnten wir auf dem Land.", "When I was little, we lived in the countryside.", ["Als", "Wenn", "Wann"], "period"],
      ["___ ich gestern nach Hause kam, war die Tür offen.", "When I came home yesterday, the door was open.", ["Als", "Wenn", "Wann"], "once"],
      ["Immer ___ meine Oma zu Besuch kam, brachte sie Schokolade mit.", "Whenever my grandma came to visit, she brought chocolate.", ["wenn", "als", "wann"], "repeat"],
      ["Jedes Mal, ___ ich die Hausaufgaben vergaß, war mein Lehrer sehr streng.", "Every time I forgot my homework, my teacher was very strict.", ["wenn", "als", "wann"], "repeat"],
      ["___ ich Zeit habe, besuche ich dich.", "When (if) I have time, I'll visit you.", ["Wenn", "Als", "Wann"], "now"],
      ["___ du morgen ankommst, hole ich dich ab.", "When you arrive tomorrow, I'll pick you up.", ["Wenn", "Als", "Wann"], "future"],
      ["___ mein Bruder sechs Jahre alt war, kam er in die Grundschule.", "When my brother was six, he started primary school.", ["Als", "Wenn", "Wann"], "once"],
      ["Ich war sehr glücklich, ___ ich mein erstes Fahrrad bekam.", "I was very happy when I got my first bike.", ["als", "wenn", "wann"], "once"],
      ["___ kommst du nach Hause?", "When are you coming home?", ["Wann", "Wenn", "Als"], "wann"],
      ["Ich weiß nicht, ___ der Unterricht anfängt.", "I don't know when the lesson starts.", ["wann", "als", "wenn"], "wann2"],
      ["{Als} wir Kinder waren, spielten wir jeden Tag draußen.", "When we were children, we played outside every day.", "als or wenn?", "period"],
      ["{Wenn} es im Winter schneite, bauten wir immer einen Schneemann.", "Whenever it snowed in winter, we always built a snowman.", "als or wenn?", "repeat"],
      ["{Als} meine Großeltern jung waren, gab es kein Internet.", "When my grandparents were young, there was no internet.", "als or wenn?", "period"],
      ["Ich rufe dich an, {wenn} ich zu Hause bin.", "I'll call you when I'm home.", "als or wenn?", "future"],
      ["{Als} ich zum ersten Mal nach Berlin kam, verstand ich fast nichts.", "When I came to Berlin for the first time, I understood almost nothing.", "als or wenn?", "once"],
      ["Früher war ich immer nervös, {wenn} ich ein Zeugnis bekam.", "I used to be nervous whenever I got a school report.", "als or wenn?", "repeat"],
      ["→ Join the sentences: start with Als", "Ich war zehn Jahre alt. Wir zogen nach Hamburg.", ["Als ich zehn Jahre alt war, zogen wir nach Hamburg.", "Als ich zehn war, zogen wir nach Hamburg."], "order", "I was ten years old. We moved to Hamburg."],
      ["→ Join the sentences: start with Als", "Ich kam nach Hause. Meine Eltern schliefen schon.", ["Als ich nach Hause kam, schliefen meine Eltern schon."], "order", "I came home. My parents were already asleep."],
      ["→ Join the sentences: start with Wenn", "Wir hatten Ferien. Wir besuchten immer unsere Großeltern.", ["Wenn wir Ferien hatten, besuchten wir immer unsere Großeltern."], "order", "We had holidays. We always visited our grandparents."],
    ],
  };
  C.ORDER.alswenn = [
    ["When I was little, we lived in a village.", "als|ich|klein|*war,|*wohnten|wir|in einem Dorf", "."],
    ["When I came home, my mother was cooking.", "als|ich|nach Hause|*kam,|*kochte|meine Mutter", "."],
    ["When my parents were young, there was no internet.", "als|meine Eltern|jung|*waren,|*gab|es|kein Internet", "."],
    ["Whenever I was ill, my grandma made soup.", "immer wenn|ich|krank|*war,|*kochte|meine Oma|Suppe", "."],
    ["When you have time, we'll go to the cinema.", "wenn|du|Zeit|*hast,|*gehen|wir|ins Kino", "."],
    ["I was nine when we moved to Berlin.", "ich|*war|neun,|als|wir|nach Berlin|*zogen", "."],
    ["Anna was very happy when she saw the present.", "Anna|*war|sehr glücklich,|als|sie|das Geschenk|*sah", "."],
    ["When the lesson was over, we ran home.", "als|der Unterricht|zu Ende|*war,|*rannten|wir|nach Hause", "."],
    ["Every time it rained, we stayed at home.", "jedes Mal, wenn|es|*regnete,|*blieben|wir|zu Hause", "."],
    ["When my grandpa was young, he worked in a village.", "als|mein Opa|jung|*war,|*arbeitete|er|in einem Dorf", "."],
    ["When Paul got his first school report, he was very proud.", "als|Paul|sein erstes Zeugnis|*bekam,|*war|er|sehr stolz", "."],
    ["Call me when you are at home.", "*ruf|mich|an,|wenn|du|zu Hause|*bist", "!"],
  ];
  C.ORDER_RULE.alswenn = { strict: true, text: "<b>als</b> and <b>wenn</b> open a subordinate clause, so its verb goes to the <b>end</b>. If that clause comes first, it counts as position 1 and the main clause goes on with its verb right after the comma: <i>verb, verb</i>." };
  C.WRITE.push({ u: 23, task: "Write about your childhood as a short story in the Präteritum: where you lived, what school was like, what you often did. Use at least two sentences with als and one with (immer) wenn." });
  C.UNITS.push({
    u: 23, de: "Früher", en: "Childhood, school days and the written past (Präteritum)", min: 9,
    lesson: [
      { id: "schule", h: "Childhood and school", html:
        tbl(["der", "die", "das"], [
          [g("der", "Schüler"), g("die", "Kindheit"), g("das", "Dorf")], [g("der", "Unterricht"), g("die", "Grundschule"), g("das", "Gymnasium")],
          [g("der", "Lehrer"), g("die", "Klasse"), g("das", "Fach")], [g("der", "Freund"), g("die", "Note"), g("das", "Zeugnis")],
        ]) +
        `<p>German children start ${g("die", "Grundschule")} at six. After four years (six in some states) they move on to different types of school; ${g("das", "Gymnasium")} is the one that leads to university. ${g("das", "Zeugnis")} is the report you take home twice a year, and its marks (${say("die Noten")}) run from <b>1</b> (sehr gut) down to <b>6</b>: a 1 is the best you can get.</p>` +
        exl([["Als Kind war ich sehr neugierig.", "As a child I was very curious."], ["Mein liebstes Fach war Musik.", "My favourite subject was music."], ["Ich erinnere mich gern an meine Kindheit.", "I like remembering my childhood."]]) +
        tip(`English 'I used to …' has no verb of its own in German. Use <b>früher</b> + a past tense: ${say("Früher spielte ich jeden Tag Fußball.")} = I used to play football every day.`) },
      { id: "praet2", h: "The Präteritum: the past in one word", html:
        `<p>You already use the Perfekt (ich habe gespielt), and you know war, hatte and konnte. Those three are <b>Präteritum</b> forms: the simple past, one word with no helper verb. Every verb has one, and German builds it the way English does.</p>` +
        `<p><b>Regular verbs</b> put <mark>-te-</mark> between the stem and the ending, like English -ed (play → played):</p>` +
        tbl(["", "spielen", "arbeiten"], [["ich", "spiel<mark>te</mark>", "arbeit<mark>ete</mark>"], ["du", "spiel<mark>te</mark>st", "arbeit<mark>ete</mark>st"], ["er / sie / es", "spiel<mark>te</mark>", "arbeit<mark>ete</mark>"], ["wir", "spiel<mark>te</mark>n", "arbeit<mark>ete</mark>n"], ["ihr", "spiel<mark>te</mark>t", "arbeit<mark>ete</mark>t"], ["sie / Sie", "spiel<mark>te</mark>n", "arbeit<mark>ete</mark>n"]]) +
        `<p>Stems ending in -t or -d need an extra e, so that you can hear the ending: arbeit<b>e</b>te, wart<b>e</b>te.</p>` +
        `<p><b>Irregular verbs</b> change their vowel instead, like English sing → sang. Many pairs are alike in both languages, because the pattern is older than either of them:</p>` +
        tbl(["German", "English"], [["singen – s<mark>a</mark>ng", "sing – sang"], ["trinken – tr<mark>a</mark>nk", "drink – drank"], ["kommen – k<mark>a</mark>m", "come – came"], ["sehen – s<mark>a</mark>h", "see – saw"], ["geben – g<mark>a</mark>b", "give – gave"], ["schwimmen – schw<mark>a</mark>mm", "swim – swam"]]) +
        tbl(["", "gehen → ging", "kommen → kam"], [["ich", "ging", "kam"], ["du", "ging<mark>st</mark>", "kam<mark>st</mark>"], ["er / sie / es", "ging", "kam"], ["wir", "ging<mark>en</mark>", "kam<mark>en</mark>"], ["ihr", "ging<mark>t</mark>", "kam<mark>t</mark>"], ["sie / Sie", "ging<mark>en</mark>", "kam<mark>en</mark>"]]) +
        warn(`Irregular verbs take <b>no ending</b> for ich and er/sie/es: ich ging, er ging (not <s>ginge</s>, not <s>gingt</s>). It is the pattern you know from ich war / er war and ich konnte / er konnte.`) +
        `<p>A handful of <b>mixed verbs</b> do both: they change the vowel <i>and</i> add -te: bringen → br<b>a</b>ch<b>te</b>, denken → d<b>a</b>ch<b>te</b>, kennen → k<b>a</b>nn<b>te</b>, wissen → w<b>u</b>ss<b>te</b>, rennen → r<b>a</b>nn<b>te</b>.</p>` +
        tip(`Learn every irregular verb as a trio, the way you learned go – went – gone: <b>gehen – ging – gegangen</b>. Every verb card in this app shows all three.`) },
      { id: "praet-use", h: "Präteritum or Perfekt?", html:
        `<p>Both tenses say the same thing. ${say("Ich spielte Fußball.")} and ${say("Ich habe Fußball gespielt.")} both mean 'I played football'. German has no contrast like English 'I did' and 'I have done'. What differs is <b>where</b> each tense is at home:</p>` +
        tbl(["", "at home in", "example"], [
          ["<b>Perfekt</b>", "speaking, chats, personal e-mails", say("Gestern habe ich einen alten Freund getroffen.")],
          ["<b>Präteritum</b>", "written stories, novels, news, reports, fairy tales", say("Es war einmal ein König. Er lebte in einem großen Schloss.")],
        ]) +
        `<p>The exception: a few very common verbs prefer the Präteritum <b>even in speech</b>, because it is shorter than their Perfekt.</p>` +
        tbl(["verb", "people say …", "… rather than"], [["sein", "ich war", "ich bin gewesen"], ["haben", "ich hatte", "ich habe gehabt"], ["modal verbs", "ich konnte, musste, wollte, durfte, sollte", "ich habe … können"], ["es gibt", "es gab", "es hat gegeben"], ["wissen", "ich wusste", "ich habe gewusst"]]) +
        exl([["Als Kind hatte ich einen Hund. Er hieß Bello.", "As a child I had a dog. His name was Bello."], ["Wir waren im Urlaub und haben viel gesehen.", "We were on holiday and saw a lot. (spoken: war, then Perfekt)"]]) +
        tip(`So you need the Präteritum mostly for <b>reading</b>: books, newspapers and stories are full of it. When you speak, the Perfekt plus war, hatte and konnte is all you need.`) },
      { id: "alswenn", h: "als or wenn? Two words for 'when'", html:
        `<p>English 'when' covers everything. German asks a question first: did it happen <b>once</b>, or <b>every time</b>?</p>` +
        tbl(["", "use", "example"], [
          ["<mark>als</mark>", "the past: one event, or one period of life", say("Als ich klein war, wohnten wir in einem Dorf.")],
          ["<mark>wenn</mark>", "the past: every time (whenever)", say("Immer wenn Oma kam, brachte sie Schokolade mit.")],
          ["<mark>wenn</mark>", "present and future (also 'if')", say("Wenn ich Zeit habe, rufe ich dich an.")],
          ["<mark>wann</mark>", "questions only", say("Wann kommst du?")],
        ]) +
        `<p>'One period' can be long: your whole childhood counts as one stretch of time, so it is ${say("Als ich ein Kind war, …")} even if many things happened in it. The signal words for <b>wenn</b> in the past are <b>immer</b> and <b>jedes Mal</b>.</p>` +
        `<p>als and wenn start a subordinate clause, like weil and dass: the verb goes to the <b>end</b>. If that clause comes first, it fills position 1 and the main clause goes on with its verb, so two verbs meet at the comma:</p>` +
        brk(["Subordinate clause (position 1)", "Verb", "Rest"], ["x", "v", "x"], [["Als ich nach Hause <b>kam</b>,", "schliefen", "die Kinder schon."], ["Wenn es <b>regnete</b>,", "blieben", "wir zu Hause."]]) +
        warn(`Don't use <b>wann</b> for 'when' in a statement. wann only asks for a time, directly (${say("Wann beginnt der Film?")}) or indirectly (${say("Ich weiß nicht, wann der Film beginnt.")}).`) },
    ],
  });

  // ====================================================================================================
  // Unit 24 — Erzählen
  // ====================================================================================================
  N(24, "der Unfall", "¨-e", "accident", "abs", { ex: ["Auf der Autobahn gab es einen Unfall.", "There was an accident on the motorway."] });
  N(24, "das Ereignis", "-se", "event, incident", "abs", { r: "nis", ex: ["Das war das wichtigste Ereignis des Jahres.", "That was the most important event of the year."] });
  N(24, "das Erlebnis", "-se", "experience (something you live through)", "abs", { r: "nis", ex: ["Die Reise war ein tolles Erlebnis.", "The trip was a great experience."] });
  N(24, "die Schlagzeile", "-n", "headline", "abs", { r: "e", ex: ["Die Schlagzeile stand heute in jeder Zeitung.", "The headline was in every newspaper today."] });
  N(24, "der Zeuge", "-n", "witness", "person", { r: "sex", wk: 1, note: "A weak noun: den Zeugen, dem Zeugen, des Zeugen. A woman is die Zeugin.", ex: ["Der Zeuge hat alles gesehen.", "The witness saw everything."] });
  N(24, "der Polizist", "-en", "police officer (male)", "person", { wk: 1, note: "A weak noun: den Polizisten, dem Polizisten, des Polizisten. A woman is die Polizistin.", ex: ["Ein Polizist hat uns geholfen.", "A police officer helped us."] });
  N(24, "die Feuerwehr", "-en", "fire brigade", "abs", { ex: ["Die Feuerwehr war in fünf Minuten da.", "The fire brigade was there in five minutes."] });
  N(24, "der Krankenwagen", "-", "ambulance", "abs", { r: "comp", b: "der Wagen", ex: ["Ruf schnell einen Krankenwagen!", "Call an ambulance, quick!"] });
  N(24, "die Verletzung", "-en", "injury", "abs", { r: "ung", ex: ["Zum Glück war die Verletzung nicht schwer.", "Luckily the injury wasn't serious."] });
  N(24, "der Schaden", "¨", "damage", "abs", { ex: ["Der Schaden am Auto ist groß.", "The damage to the car is considerable."] });
  N(24, "das Feuer", "-", "fire", "abs", { ex: ["Das Feuer begann in der Küche.", "The fire started in the kitchen."] });
  N(24, "der Dieb", "-e", "thief", "abs", { ex: ["Der Dieb ist durch das Fenster gekommen.", "The thief came in through the window."] });
  N(24, "die Gefahr", "-en", "danger", "abs", { ex: ["Es gab keine Gefahr für die Nachbarn.", "There was no danger to the neighbours."] });
  N(24, "der Zufall", "¨-e", "coincidence, chance", "abs", { ex: ["Was für ein Zufall! Du bist auch hier?", "What a coincidence! You're here too?"] });
  N(24, "die Geschichte", "-n", "story; history", "abs", { r: "e", ex: ["Opa erzählt gern Geschichten von früher.", "Grandpa likes telling stories about the old days."] });
  Vb(24, "passieren", "to happen", { pp: "passiert", aux: "s", nc: 1, note: "Takes sein in the Perfekt, because something changes: Was ist passiert?", ex: ["Was ist denn hier passiert?", "What on earth happened here?"] });
  Vb(24, "erleben", "to experience, to live through", { pp: "erlebt", c: "viel", ex: ["Auf der Reise haben wir viel erlebt.", "We experienced a lot on the trip."] });
  Vb(24, "retten", "to rescue, to save", { pp: "gerettet", c: "die Katze", ex: ["Die Feuerwehr rettet Menschen und Tiere.", "The fire brigade rescues people and animals."] });
  Vb(24, "stürzen", "to fall (badly), to have a fall", { pp: "gestürzt", aux: "s", auxWhy: "is a sudden change of position", c: "auf der Treppe", ex: ["Meine Oma ist auf der Treppe gestürzt.", "My grandma had a fall on the stairs."] });
  Vb(24, "stehlen", "to steal", { k: "e>ie", pp: "gestohlen", pt: "stahl", c: "ein Fahrrad", ex: ["Jemand hat mein Fahrrad gestohlen.", "Someone has stolen my bike."] });
  Vb(24, "sich verletzen", "to hurt oneself, to get injured", { pp: "verletzt", ex: ["Hast du dich verletzt?", "Have you hurt yourself?"] });
  Vb(24, "verschwinden", "to disappear", { pp: "verschwunden", pt: "verschwand", aux: "s", auxWhy: "is a change of state (there, then gone)", c: "ohne ein Wort", ex: ["Mein Schlüssel ist verschwunden.", "My key has disappeared."] });
  W(24, "plötzlich", "suddenly", { ex: ["Plötzlich ging das Licht aus.", "Suddenly the light went out."] });
  W(24, "nachdem", "after (+ clause)", { note: "A conjunction: the verb goes to the end. Before a noun use nach: nach dem Essen.", ex: ["Nachdem wir gegessen hatten, gingen wir nach Hause.", "After we had eaten, we went home."] });
  W(24, "bevor", "before (+ clause)", { note: "A conjunction: the verb goes to the end. Before a noun use vor: vor dem Essen.", ex: ["Ruf mich an, bevor du kommst.", "Call me before you come."] });
  W(24, "während", "while (+ clause); during (+ genitive)", { ex: ["Während ich koche, höre ich Musik.", "While I cook, I listen to music."] });
  W(24, "sobald", "as soon as", { ex: ["Ich schreibe dir, sobald ich ankomme.", "I'll text you as soon as I arrive."] });
  W(24, "schließlich", "finally, in the end", { ex: ["Schließlich kam die Polizei.", "Finally the police came."] });
  P(24, "Zum Glück!", "Luckily! / Thank goodness!", { ex: ["Zum Glück ist nichts passiert.", "Luckily nothing happened."] });
  P(24, "Stell dir vor!", "Just imagine! / Guess what!", { note: "From sich etwas vorstellen (to imagine something). To several people: Stellt euch vor!", ex: ["Stell dir vor, ich habe gestern einen Unfall gesehen!", "Guess what, I saw an accident yesterday!"] });

  C.SKILLS.push(
    { id: "plusq", u: 24, title: "Plusquamperfekt: the past before the past", concepts: ["plusq"], a: "plusq",
      sum: `When a story in the past steps back to something even earlier, German uses <b>hatte</b> or <b>war</b> + participle, like English 'had done': Als ich ankam, <mark>war</mark> der Zug schon <mark>abgefahren</mark>. It is the Perfekt with its helper verb moved into the past (hat → hatte, ist → war).` },
    { id: "zeitkonn", u: 24, title: "Time connectors: nachdem, bevor, während …", concepts: ["zeitkonn"], a: "zeitkonn",
      sum: `<b>nachdem</b> (after), <b>bevor</b> (before), <b>während</b> (while), <b>bis</b> (until), <b>seit</b> (since) and <b>sobald</b> (as soon as) join two actions in time. They start a subordinate clause, so the verb goes to the end. The action after nachdem is already finished, so it takes the Plusquamperfekt in a past story.` },
    { id: "nachdem", u: 24, title: "Word order: subordinate clause first", concepts: ["nachdem"], a: "nachdem",
      sum: `A subordinate clause at the start fills position 1 of the whole sentence. The main verb must still come second, so it follows straight after the comma: Nachdem ich gegessen <mark>hatte</mark>, <mark>ging</mark> ich spazieren.` },
  );
  Object.assign(C.CONCEPTS, {
    plusq: { label: "Plusquamperfekt (past perfect)", u: 24, a: "plusq" },
    zeitkonn: { label: "Time connectors (nachdem, bevor, während …)", u: 24, a: "zeitkonn" },
    nachdem: { label: "Subordinate clause first: verb, verb", u: 24, a: "nachdem" },
  });
  C.BANK.plusq = {
    title: "Fill in the Plusquamperfekt", ctitle: "Which form fits?",
    why: {
      hatte: "This happened <b>before</b> the other past action, so it goes in the Plusquamperfekt. The verb forms its Perfekt with haben, so the helper is <b>hatte</b> + participle.",
      war: "This happened <b>before</b> the other past action, so it goes in the Plusquamperfekt. The verb takes sein in the Perfekt (movement from A to B or a change of state), so the helper is <b>war</b> + participle.",
      later: "Two things happened in the past. The one that happened <b>first</b> is in the Plusquamperfekt (nachdem … hatten). The later one stays in the normal past: the Präteritum.",
    },
    opt: Object.assign({},
      optOf("hatte hatten", "hatte goes with verbs that take haben in the Perfekt. This verb is a movement from A to B or a change of state, so it needs war"),
      optOf("war waren", "war goes only with verbs that take sein in the Perfekt (movement from A to B, a change of state, sein, bleiben). Most verbs need hatte"),
      optOf("hat habe haben ist sind", "that is the Perfekt helper in the present tense. For 'had done', the helper itself steps back into the past: hatte or war"),
      { "hatten gemacht": "that would put the walk before the meal. The later action stays in the Präteritum", machen: "that is the present tense, but the story is in the past" }),
    note: tbl(["", "Perfekt", "Plusquamperfekt"], [["haben-verbs", "ich habe gegessen", "ich <mark>hatte</mark> gegessen"], ["sein-verbs", "ich bin gegangen", "ich <mark>war</mark> gegangen"]]),
    items: [
      ["Als wir am Bahnhof ankamen, ___ der Zug schon abgefahren.", "When we arrived at the station, the train had already left.", ["war", "hatte", "ist"], "war"],
      ["Ich hatte Hunger, weil ich den ganzen Tag nichts gegessen ___.", "I was hungry because I hadn't eaten anything all day.", ["hatte", "war", "habe"], "hatte"],
      ["Nachdem er die Polizei gerufen ___, wartete er vor dem Haus.", "After he had called the police, he waited in front of the house.", ["hatte", "war", "hat"], "hatte"],
      ["Sie war müde, weil sie schlecht geschlafen ___.", "She was tired because she had slept badly.", ["hatte", "war", "hat"], "hatte"],
      ["Nachdem die Gäste gegangen ___, räumten wir auf.", "After the guests had left, we tidied up.", ["waren", "hatten", "sind"], "war"],
      ["Der Dieb ___ schon verschwunden, als die Polizei kam.", "The thief had already disappeared when the police came.", ["war", "hatte", "ist"], "war"],
      ["Ich fand den Schlüssel nicht, weil ich ihn im Auto vergessen ___.", "I couldn't find the key because I had left it in the car.", ["hatte", "war", "habe"], "hatte"],
      ["Als ich nach Hause kam, ___ meine Familie schon gegessen.", "When I got home, my family had already eaten.", ["hatte", "war", "hat"], "hatte"],
      ["Bevor der Unfall passierte, ___ es stark geregnet.", "Before the accident happened, it had rained heavily.", ["hatte", "war", "hat"], "hatte"],
      ["Nachdem wir gegessen hatten, ___ wir einen Spaziergang.", "After we had eaten, we went for a walk.", ["machten", "hatten gemacht", "machen"], "later"],
      ["Nachdem ich die Hausaufgaben {gemacht} {hatte}, ging ich ins Bett.", "After I had done my homework, I went to bed.", "machen, Plusquamperfekt", "hatte"],
      ["Wir kamen zu spät. Der Film {hatte} schon {angefangen}.", "We arrived too late. The film had already started.", "anfangen, Plusquamperfekt", "hatte"],
      ["Er war traurig, weil er sein Handy {verloren} {hatte}.", "He was sad because he had lost his phone.", "verlieren, Plusquamperfekt", "hatte"],
      ["Nachdem sie in Berlin {angekommen} {war}, rief sie ihre Eltern an.", "After she had arrived in Berlin, she called her parents.", "ankommen, Plusquamperfekt", "war"],
      ["Ich kannte die Stadt gut, denn ich {war} schon oft dort {gewesen}.", "I knew the city well, for I had often been there before.", "sein, Plusquamperfekt", "war"],
      ["Als der Krankenwagen kam, {war} der Mann schon {aufgestanden}.", "When the ambulance came, the man had already got up.", "aufstehen, Plusquamperfekt", "war"],
      ["Die Straße war nass, weil es in der Nacht {geregnet} {hatte}.", "The road was wet because it had rained in the night.", "regnen, Plusquamperfekt", "hatte"],
      ["→ Join with nachdem: what happened first goes in the Plusquamperfekt", "Zuerst frühstückte ich. Dann fuhr ich zur Arbeit.", ["Nachdem ich gefrühstückt hatte, fuhr ich zur Arbeit.", "Ich fuhr zur Arbeit, nachdem ich gefrühstückt hatte."], "hatte", "First I had breakfast. Then I drove to work."],
      ["→ Join with nachdem: what happened first goes in the Plusquamperfekt", "Zuerst kam er nach Hause. Dann kochte er.", ["Nachdem er nach Hause gekommen war, kochte er.", "Er kochte, nachdem er nach Hause gekommen war."], "war", "First he came home. Then he cooked."],
    ],
  };
  C.BANK.zeitkonn = {
    title: "Fill in the connector", ctitle: "Which connector matches the English?",
    why: {
      nachdem: "<b>nachdem</b> = after. The action in its clause is the one that happened <b>first</b>, which is why it stands in the Plusquamperfekt while the main clause is in the Präteritum.",
      bevor: "<b>bevor</b> = before. The action in its clause comes <b>later</b> than the one in the main clause.",
      waehrend: "<b>während</b> = while. Both actions run <b>at the same time</b>.",
      bis: "<b>bis</b> = until. The main action goes on up to the moment named in the bis-clause, and then it stops.",
      seit: "<b>seit</b> / <b>seitdem</b> = since. Something started in the past and is <b>still true now</b>, so German uses the present tense where English says 'have been …'.",
      sobald: "<b>sobald</b> = as soon as. The second action follows <b>immediately</b>.",
      prep: "Here only a <b>noun</b> follows (dem Essen), so you need the preposition <b>nach</b>. nachdem is a conjunction: it starts a whole clause with a verb at the end.",
      clause: "A whole clause follows (subject … verb at the end), so you need the conjunction <b>nachdem</b>. The prepositions nach and vor can only stand before a noun: nach dem Essen.",
    },
    opt: Object.assign({},
      optOf("nachdem Nachdem", "nachdem = after: its action is finished first. It needs a whole clause"),
      optOf("bevor Bevor", "bevor = before: its action comes later"),
      optOf("während Während", "während = while: both actions at the same time"),
      optOf("bis Bis", "bis = until: it names the end point"),
      optOf("seit Seit seitdem Seitdem", "seit = since: started then and still true now"),
      optOf("sobald Sobald", "sobald = as soon as"),
      optOf("nach Nach", "nach is a preposition: it stands before a noun (nach dem Essen), not before a clause"),
      optOf("vor Vor", "vor is a preposition: it stands before a noun (vor dem Essen), not before a clause")),
    note: tbl(["first ← → later", "", ""], [["nachdem (after)", "während (while)", "bevor (before)"], ["seit (since)", "sobald (as soon as)", "bis (until)"]]),
    items: [
      ["___ ich gegessen hatte, ging ich spazieren.", "After I had eaten, I went for a walk.", ["Nachdem", "Bevor", "Während"], "nachdem"],
      ["___ du ins Bett gehst, musst du die Zähne putzen.", "Before you go to bed, you have to brush your teeth.", ["Bevor", "Nachdem", "Seit"], "bevor"],
      ["___ ich koche, höre ich immer Musik.", "While I cook, I always listen to music.", ["Während", "Bevor", "Bis"], "waehrend"],
      ["Warte hier, ___ ich zurückkomme!", "Wait here until I come back!", ["bis", "seit", "während"], "bis"],
      ["___ ich in Deutschland wohne, spreche ich jeden Tag Deutsch.", "Since I've been living in Germany, I've spoken German every day.", ["Seit", "Bis", "Bevor"], "seit"],
      ["Ich rufe dich an, ___ ich zu Hause bin.", "I'll call you as soon as I'm home.", ["sobald", "bis", "seit"], "sobald"],
      ["___ der Arzt kam, hatten die Nachbarn schon geholfen.", "Before the doctor came, the neighbours had already helped.", ["Bevor", "Nachdem", "Während"], "bevor"],
      ["___ die Kinder schliefen, sahen die Eltern einen Film.", "While the children were asleep, the parents watched a film.", ["Während", "Bis", "Nach"], "waehrend"],
      ["Wir blieben im Café, ___ der Regen aufhörte.", "We stayed in the café until the rain stopped.", ["bis", "sobald", "seit"], "bis"],
      ["___ er den Führerschein hat, fährt er nur noch mit dem Auto.", "Since he got his driving licence, he only ever goes by car.", ["Seitdem", "Bevor", "Bis"], "seit"],
      ["___ dem Essen gingen wir spazieren.", "After the meal we went for a walk.", ["Nach", "Nachdem", "Bevor"], "prep"],
      ["___ wir gegessen hatten, gingen wir spazieren.", "After we had eaten, we went for a walk.", ["Nachdem", "Nach", "Vor"], "clause"],
      ["___ der Film anfing, kauften wir noch Popcorn.", "Before the film started, we bought some popcorn.", ["Bevor", "Nachdem", "Vor"], "bevor"],
      ["___ ich den Brief gelesen hatte, rief ich meine Schwester an.", "As soon as I had read the letter, I called my sister.", ["Sobald", "Bis", "Während"], "sobald"],
      ["{Während} ich auf den Bus wartete, las ich die Zeitung.", "While I was waiting for the bus, I read the newspaper.", "while", "waehrend"],
      ["Ich muss noch einkaufen, {bevor} die Gäste kommen.", "I still have to go shopping before the guests come.", "before", "bevor"],
      ["{Seit|Seitdem} sie in Wien arbeitet, sehen wir sie selten.", "Since she has been working in Vienna, we rarely see her.", "since", "seit"],
      ["Bleib bitte im Bett, {bis} das Fieber weg ist.", "Please stay in bed until the fever has gone.", "until", "bis"],
      ["{Nachdem} der Zeuge alles erzählt hatte, durfte er gehen.", "After the witness had told everything, he was allowed to go.", "after", "nachdem"],
      ["{Sobald} ich etwas weiß, sage ich es dir.", "As soon as I know anything, I'll tell you.", "as soon as", "sobald"],
    ],
  };
  C.ORDER.nachdem = [
    ["After we had eaten, I went for a walk.", "nachdem|wir|gegessen|*hatten,|*ging|ich|spazieren", "."],
    ["After the guests had left, we tidied up.", "nachdem|die Gäste|gegangen|*waren,|*räumten|wir|auf", "."],
    ["Before the film started, we bought tickets.", "bevor|der Film|*anfing,|*kauften|wir|Karten", "."],
    ["While Anna was cooking, Paul laid the table.", "während|Anna|*kochte,|*deckte|Paul|den Tisch", "."],
    ["After Tom had called the police, he waited outside.", "nachdem|Tom|die Polizei|gerufen|*hatte,|*wartete|er draußen", "."],
    ["Before the children go to bed, we read a story.", "bevor|die Kinder|ins Bett|*gehen,|*lesen|wir|eine Geschichte", "."],
    ["As soon as I'm home, I'll call you.", "sobald|ich|zu Hause|*bin,|*rufe|ich dich|an", "."],
    ["After the accident had happened, an ambulance came.", "nachdem|der Unfall|passiert|*war,|*kam|ein Krankenwagen", "."],
    ["While we were waiting, it started to rain.", "während|wir|*warteten,|*fing|es|an zu regnen", "."],
    ["Until the doctor came, she stayed with the child.", "bis|der Arzt|*kam,|*blieb|sie|bei dem Kind", "."],
    ["Since Marco has lived in Berlin, he has spoken German.", "seit|Marco|in Berlin|*wohnt,|*spricht|er|Deutsch", "."],
  ];
  C.ORDER_RULE.nachdem = { strict: true, text: "The subordinate clause (nachdem, bevor, während …) ends with its verb. Standing first, it takes up position 1 of the whole sentence, so the main clause starts with its <b>verb</b> and the subject follows: <i>… hatte, ging ich …</i>" };
  C.WRITE.push({ u: 24, task: "Tell the story of something that happened to you or that you saw: an accident, a lucky escape, a surprise. Use zuerst, plötzlich and schließlich, at least one sentence with nachdem + Plusquamperfekt, and one with bevor or während." });
  C.UNITS.push({
    u: 24, de: "Erzählen", en: "Telling what happened: the Plusquamperfekt and time connectors", min: 9,
    lesson: [
      { id: "erzaehlen", h: "Telling a story", html:
        `<p>A story needs an order. These little words lead the listener through it, and when one of them starts the sentence, the verb still comes second.</p>` +
        tbl(["start", "middle", "end"], [[say("zuerst") + " first", say("dann") + " then", say("schließlich") + " finally"], [say("eines Tages") + " one day", say("plötzlich") + " suddenly", say("zum Glück") + " luckily"]]) +
        exl([["Zuerst hörte ich ein lautes Geräusch.", "First I heard a loud noise."], ["Plötzlich ging das Licht aus.", "Suddenly the light went out."], ["Zum Glück ist nichts passiert.", "Luckily nothing happened."]]) +
        `<p>Words for when things go wrong: ${g("der", "Unfall")} ${g("das", "Feuer")} ${g("der", "Dieb")} ${g("die", "Verletzung")}. Help comes from ${g("die", "Polizei")}, ${g("die", "Feuerwehr")} and ${g("der", "Krankenwagen")}.</p>` +
        tip(`In an emergency in Germany, dial <b>112</b> for the fire brigade and ambulance and <b>110</b> for the police. The questions you will hear: ${say("Was ist passiert?")} ${say("Wo sind Sie?")} ${say("Gibt es Verletzte?")}`) },
      { id: "plusq", h: "The Plusquamperfekt: the past before the past", html:
        `<p>You are telling a story in the past, and you need to step back to something that had happened <b>even earlier</b>. For that step back German uses the <b>Plusquamperfekt</b>, exactly where English says 'had done'.</p>` +
        `<p>It is the Perfekt with its helper verb moved into the past: <b>hat → hatte</b>, <b>ist → war</b>. The participle stays the same and still goes to the end.</p>` +
        tbl(["", "Perfekt", "Plusquamperfekt"], [["haben-verbs", "ich <b>habe</b> gegessen", "ich <mark>hatte</mark> gegessen (I had eaten)"], ["sein-verbs", "ich <b>bin</b> gegangen", "ich <mark>war</mark> gegangen (I had gone)"]]) +
        tbl(["earlier: Plusquamperfekt", "then: Präteritum or Perfekt"], [["Der Zug <b>war</b> schon <b>abgefahren</b>,", "als wir am Bahnhof ankamen."], ["Ich <b>hatte</b> nichts <b>gegessen</b>,", "deshalb hatte ich großen Hunger."]]) +
        exl([["Als ich nach Hause kam, hatte meine Familie schon gegessen.", "When I got home, my family had already eaten."], ["Sie war müde, weil sie schlecht geschlafen hatte.", "She was tired because she had slept badly."], ["Nachdem die Gäste gegangen waren, räumten wir auf.", "After the guests had left, we tidied up."]]) +
        tip(`hatte or war? Nothing new to learn: a verb keeps the helper it has in the Perfekt. Movement from A to B or a change of state → <b>war</b>. Everything else → <b>hatte</b>.`) +
        warn(`Don't overuse it. Things that simply happen one after the other stay in the same tense: ${say("Ich stand auf, duschte und frühstückte.")} You need the Plusquamperfekt only when you jump <b>back</b> in time.`) },
      { id: "zeitkonn", h: "nachdem, bevor, während: two actions in time", html:
        `<p>These conjunctions say how two actions relate in time. All of them send the verb to the <b>end</b> of their clause, like weil and dass.</p>` +
        tbl(["connector", "meaning", "example"], [
          ["<mark>nachdem</mark>", "after: this action comes first", say("Nachdem ich gegessen hatte, ging ich spazieren.")],
          ["<mark>bevor</mark>", "before: this action comes later", say("Bevor ich ins Bett gehe, lese ich.")],
          ["<mark>während</mark>", "while: at the same time", say("Während ich koche, höre ich Musik.")],
          ["<mark>bis</mark>", "until: the end point", say("Ich warte, bis du kommst.")],
          ["<mark>seit</mark> / <mark>seitdem</mark>", "since: from then until now", say("Seit ich hier wohne, bin ich glücklich.")],
          ["<mark>sobald</mark>", "as soon as: immediately after", say("Ich rufe an, sobald ich zu Hause bin.")],
        ]) +
        `<p><b>nachdem</b> needs a step back in time, because its action is already finished. In a story in the past, that is the Plusquamperfekt. Talking about now or later, use the Perfekt: ${say("Nachdem ich gegessen habe, gehe ich spazieren.")}</p>` +
        warn(`With <b>seit</b>, German uses the <b>present tense</b> for something that is still going on: ${say("Seit ich in Berlin wohne, lerne ich Deutsch.")} English says 'since I <i>have been living</i> …, I <i>have been learning</i> …'.`) +
        `<p>Before a <b>noun</b> you need the matching preposition instead. A conjunction starts a clause with a verb; a preposition stands in front of a noun.</p>` +
        tbl(["+ noun (preposition)", "+ clause (conjunction)"], [["<b>nach</b> dem Essen", "<b>nachdem</b> wir gegessen hatten"], ["<b>vor</b> dem Essen", "<b>bevor</b> wir essen"], ["<b>während</b> des Essens", "<b>während</b> wir essen"], ["<b>seit</b> einem Jahr", "<b>seit</b> ich hier wohne"], ["<b>bis</b> morgen", "<b>bis</b> du kommst"]]) },
      { id: "nachdem", h: "Which clause comes first?", html:
        `<p>You can start with either clause. The meaning stays the same; you put first what sets the scene. But the word order changes:</p>` +
        brk(["Position 1", "Verb", "Rest"], ["x", "v", "x"], [["Ich", "ging", "spazieren, nachdem ich gegessen <b>hatte</b>."], ["Nachdem ich gegessen <b>hatte</b>,", "ging", "ich spazieren."]]) +
        `<p>A subordinate clause at the front counts as <b>position 1</b> of the whole sentence. The main verb must still be second, so it comes straight after the comma and the subject follows it. The result: two verbs meet at the comma, <i>… hatte, ging …</i></p>` +
        exl([["Bevor der Film anfing, kauften wir Popcorn.", "Before the film started, we bought popcorn."], ["Während Anna kochte, deckte Paul den Tisch.", "While Anna was cooking, Paul laid the table."], ["Sobald ich etwas weiß, rufe ich dich an.", "As soon as I know anything, I'll call you."]]) +
        tip(`The comma between the two clauses is compulsory in German, whichever clause comes first.`) },
    ],
  });

  // ====================================================================================================
  // Unit 25 — Menschen & Dinge beschreiben
  // ====================================================================================================
  N(25, "der Charakter", "-e", "character, personality", "abs", { ex: ["Sie hat einen starken Charakter.", "She has a strong character."] });
  N(25, "die Eigenschaft", "-en", "quality, characteristic", "abs", { r: "schaft", ex: ["Geduld ist eine gute Eigenschaft.", "Patience is a good quality."] });
  N(25, "die Beziehung", "-en", "relationship", "abs", { r: "ung", ex: ["Sie haben eine sehr gute Beziehung.", "They have a very good relationship."] });
  N(25, "die Freundschaft", "-en", "friendship", "abs", { r: "schaft", ex: ["Unsere Freundschaft ist mir sehr wichtig.", "Our friendship is very important to me."] });
  N(25, "der Mensch", "-en", "human being, person", "abs", { wk: 1, note: "A weak noun: den Menschen, dem Menschen, des Menschen.", ex: ["Er ist ein sehr netter Mensch.", "He is a very nice person."] });
  N(25, "der Partner", "-", "partner", "person", { r: "er", note: "A woman is die Partnerin.", ex: ["Mein Partner kocht sehr gut.", "My partner cooks very well."] });
  N(25, "die Ehe", "-n", "marriage", "abs", { r: "e", ex: ["Ihre Ehe ist sehr glücklich.", "Their marriage is very happy."] });
  N(25, "das Verhalten", "/", "behaviour", "abs", { r: "inf", ex: ["Sein Verhalten war nicht in Ordnung.", "His behaviour was not OK."] });
  N(25, "der Humor", "/", "(sense of) humour", "abs", { r: "or", ex: ["Mein Onkel hat viel Humor.", "My uncle has a great sense of humour."] });
  N(25, "die Geduld", "/", "patience", "abs", { ex: ["Mit Kindern braucht man viel Geduld.", "With children you need a lot of patience."] });
  N(25, "das Vertrauen", "/", "trust", "abs", { r: "inf", ex: ["Ohne Vertrauen gibt es keine Freundschaft.", "Without trust there is no friendship."] });
  N(25, "der Streit", "/", "argument, quarrel", "abs", { ex: ["Wir hatten gestern einen Streit.", "We had an argument yesterday."] });
  N(25, "der Gegenstand", "¨-e", "object, item", "abs", { ex: ["Welcher Gegenstand ist das?", "Which object is that?"] });
  N(25, "das Werkzeug", "-e", "tool", "thing", { ex: ["Das Werkzeug liegt im Keller.", "The tool is in the cellar."] });
  N(25, "die Schere", "-n", "(pair of) scissors", "thing", { r: "e", note: "Singular in German: eine Schere = one pair of scissors.", ex: ["Die Schere liegt auf dem Schreibtisch.", "The scissors are on the desk."] });
  Vb(25, "sich streiten", "to argue, to quarrel", { pp: "gestritten", pt: "stritt", ex: ["Die Kinder streiten sich oft.", "The children often argue."] });
  Vb(25, "sich verlieben", "to fall in love", { pp: "verliebt", note: "With in + accusative: Er hat sich in sie verliebt.", ex: ["Sie hat sich in ihren Nachbarn verliebt.", "She has fallen in love with her neighbour."] });
  Vb(25, "vertrauen", "to trust", { pp: "vertraut", c: "dem Arzt", note: "Takes the dative: Ich vertraue dir.", ex: ["Ich vertraue meiner Schwester.", "I trust my sister."] });
  Vb(25, "verwenden", "to use", { pp: "verwendet", c: "das alte Werkzeug", ex: ["Wir verwenden nur frisches Gemüse.", "We only use fresh vegetables."] });
  Vb(25, "lügen", "to lie (not tell the truth)", { pp: "gelogen", pt: "log", c: "nie", ex: ["Ich glaube, er lügt.", "I think he's lying."] });
  W(25, "ehrlich", "honest", { ex: ["Sei bitte ehrlich zu mir.", "Please be honest with me."] });
  W(25, "zuverlässig", "reliable", { ex: ["Meine Kollegin ist sehr zuverlässig.", "My colleague is very reliable."] });
  W(25, "großzügig", "generous", { ex: ["Mein Opa ist sehr großzügig.", "My grandpa is very generous."] });
  W(25, "schüchtern", "shy", { ex: ["Als Kind war ich sehr schüchtern.", "As a child I was very shy."] });
  W(25, "selbstbewusst", "self-confident", { note: "A false friend: selbstbewusst is not 'self-conscious'. It means sure of yourself.", ex: ["Sie ist jung, aber sehr selbstbewusst.", "She is young but very self-confident."] });
  P(25, "Wir verstehen uns gut.", "We get on well.", { note: "sich verstehen = to get along. With someone: Ich verstehe mich gut mit ihm.", ex: ["Meine Schwester und ich verstehen uns gut.", "My sister and I get on well."] });
  P(25, "Was für ein Mensch ist er?", "What kind of person is he?", { note: "Was für ein …? asks for a description, not for a choice.", ex: ["Was für ein Mensch ist dein Chef?", "What kind of person is your boss?"] });

  C.SKILLS.push(
    { id: "rel", u: 25, title: "Relative clauses: der, die, das …", concepts: ["rel"], a: "rel",
      sum: `A relative clause describes a noun. Its pronoun looks like the article and takes <b>gender and number from the noun</b>, but its <b>case from its job inside the relative clause</b>: der Mann, <mark>der</mark> hier wohnt (subject) · der Mann, <mark>den</mark> ich kenne (object) · der Mann, <mark>dem</mark> ich helfe (dative). The verb goes to the end, and the pronoun can never be left out.` },
    { id: "relprep", u: 25, title: "Relative clauses with a preposition", concepts: ["relprep"], a: "relprep",
      sum: `The preposition goes <b>in front of</b> the relative pronoun and decides its case: der Freund, <mark>mit dem</mark> ich reise · die Firma, <mark>für die</mark> ich arbeite. German never leaves it at the end as English does ('the friend I travel with'). For places, <b>wo</b> can replace in + pronoun.` },
  );
  Object.assign(C.CONCEPTS, {
    rel: { label: "Relative clauses", u: 25, a: "rel" },
    relprep: { label: "Preposition + relative pronoun", u: 25, a: "relprep" },
  });
  const REL_P = { nom: { der: "der", die: "die", das: "das", pl: "die" }, acc: { der: "den", die: "die", das: "das", pl: "die" }, dat: { der: "dem", die: "der", das: "dem", pl: "denen" } };
  const REL_NOUN = { der: "a <b>der</b>-noun", die: "a <b>die</b>-noun", das: "a <b>das</b>-noun", pl: "a <b>plural</b> noun" };
  const REL_ROLE = {
    nom: "Inside the relative clause it is the <b>subject</b> (it does the action), so it is nominative",
    acc: "Inside the relative clause it is the <b>direct object</b> (someone else is the subject), so it is accusative",
    dat: "Inside the relative clause, the verb (helfen, gehören, vertrauen, leihen …) asks 'to whom?', so it is <b>dative</b>",
  };
  const relWhy = {
    "join-nom": "er / sie / es was the subject of the second sentence, so the relative pronoun is nominative (der / die / das). It moves next to its noun, and the conjugated verb goes to the <b>end</b>.",
    "join-acc": "es / ihn / sie was the direct object of the second sentence, so the relative pronoun is accusative (das / den / die). It still comes <b>first</b> in its clause, and the conjugated verb goes to the <b>end</b>.",
    "join-dat": "ihm / ihr / ihnen is dative, so the relative pronoun is dative too (dem / der / denen). It comes first in its clause, and the conjugated verb goes to the <b>end</b>.",
  };
  for (const c of ["nom", "acc", "dat"]) for (const k of ["der", "die", "das", "pl"]) {
    relWhy[`${c}-${k}`] = `The pronoun points back to ${REL_NOUN[k]}. ${REL_ROLE[c]}: <mark>${REL_P[c][k]}</mark>.` +
      (c === "acc" && k !== "der" ? " Only der-nouns change in the accusative (der → den)." : "") + (c === "dat" && k === "pl" ? " <b>denen</b> is the one form that is longer than the article." : "");
  }
  const REL_TABLE = tbl(["", "der", "die", "das", "plural"], [["Nominativ", "der", "die", "das", "die"], ["Akkusativ", "den", "die", "das", "die"], ["Dativ", "dem", "der", "dem", "denen"]], "arts");
  C.BANK.rel = {
    title: "Fill in the relative pronoun", ctitle: "Which relative pronoun?",
    why: relWhy,
    opt: {
      der: "der is the nominative for a der-noun, or the dative for a die-noun",
      den: "den is the accusative for a der-noun. (The dative plural is denen.)",
      dem: "dem is the dative for a der- or das-noun",
      die: "die is nominative or accusative, for a die-noun or a plural",
      das: "das is nominative or accusative for a das-noun",
      denen: "denen is the dative plural",
    },
    note: REL_TABLE,
    items: [
      ["Das ist der Mann, ___ neben uns wohnt.", "That's the man who lives next to us.", ["der", "den", "dem"], "nom-der"],
      ["Das ist der Mann, ___ ich gestern getroffen habe.", "That's the man (whom) I met yesterday.", ["den", "der", "dem"], "acc-der"],
      ["Das ist der Mann, ___ ich geholfen habe.", "That's the man (whom) I helped.", ["dem", "den", "der"], "dat-der"],
      ["Die Frau, ___ dort steht, ist meine Chefin.", "The woman who is standing there is my boss.", ["die", "der", "das"], "nom-die"],
      ["Die Kollegin, ___ ich das Buch geliehen habe, ist krank.", "The colleague I lent the book to is ill.", ["der", "die", "dem"], "dat-die"],
      ["Das Kind, ___ im Garten spielt, ist mein Neffe.", "The child who is playing in the garden is my nephew.", ["das", "der", "die"], "nom-das"],
      ["Die Leute, ___ ich vertraue, kenne ich seit Jahren.", "The people I trust I have known for years.", ["denen", "die", "den"], "dat-pl"],
      ["Die Freunde, ___ ich eingeladen habe, kommen um acht.", "The friends I've invited are coming at eight.", ["die", "denen", "den"], "acc-pl"],
      ["Wo ist der Schlüssel, ___ auf dem Tisch lag?", "Where is the key that was on the table?", ["der", "den", "das"], "nom-der"],
      ["Der Film, ___ wir gestern gesehen haben, war langweilig.", "The film we saw yesterday was boring.", ["den", "der", "dem"], "acc-der"],
      ["Ich habe einen Bruder, {der} in Wien studiert.", "I have a brother who studies in Vienna.", "relative pronoun", "nom-der"],
      ["Das ist die Schere, {die} ich gesucht habe.", "Those are the scissors I was looking for.", "relative pronoun", "acc-die"],
      ["Wie heißt das Mädchen, {dem} du geholfen hast?", "What's the name of the girl you helped?", "relative pronoun", "dat-das"],
      ["Hier ist das Werkzeug, {das} du brauchst.", "Here is the tool you need.", "relative pronoun", "acc-das"],
      ["Er ist ein Mensch, {der} nie lügt.", "He is a person who never lies.", "relative pronoun", "nom-der"],
      ["Das sind die Nachbarn, {denen} das Auto gehört.", "Those are the neighbours the car belongs to.", "relative pronoun", "dat-pl"],
      ["Der Kollege, {den} du suchst, ist schon gegangen.", "The colleague you're looking for has already left.", "relative pronoun", "acc-der"],
      ["→ Join with a relative clause", "Das ist der Mann. Er wohnt neben uns.", ["Das ist der Mann, der neben uns wohnt."], "join-nom", "That's the man. He lives next to us."],
      ["→ Join with a relative clause", "Wo ist das Buch? Ich habe es gestern gekauft.", ["Wo ist das Buch, das ich gestern gekauft habe?"], "join-acc", "Where is the book? I bought it yesterday."],
      ["→ Join with a relative clause", "Das ist der Kollege. Ich habe ihm geholfen.", ["Das ist der Kollege, dem ich geholfen habe."], "join-dat", "That's the colleague. I helped him."],
    ],
  };
  C.ORDER.rel = [
    ["That's the man who lives next to us.", "das|*ist|der Mann,|der|neben uns|*wohnt", "."],
    ["I have a friend who speaks five languages.", "ich|*habe|eine Freundin,|die|fünf Sprachen|*spricht", "."],
    ["Where is the book that I bought yesterday?", "wo|*ist|das Buch,|das|ich|gestern|*gekauft habe", "?"],
    ["The film that we saw was boring.", "der Film,|den|wir|*gesehen haben,|*war|langweilig", "."],
    ["That's the colleague I helped.", "das|*ist|der Kollege,|dem|ich|*geholfen habe", "."],
    ["The woman who works here is very nice.", "die Frau,|die|hier|*arbeitet,|*ist|sehr nett", "."],
    ["Those are the neighbours the dog belongs to.", "das|*sind|die Nachbarn,|denen|der Hund|*gehört", "."],
    ["I'm looking for a flat that isn't too expensive.", "ich|*suche|eine Wohnung,|die|nicht zu teuer|*ist", "."],
    ["He is a person you can trust.", "er|*ist|ein Mensch,|dem|man|*vertrauen kann", "."],
    ["Do you know the man who is standing there?", "*kennst|du|den Mann,|der|dort|*steht", "?"],
    ["The child who is playing there is my nephew.", "das Kind,|das|dort|*spielt,|*ist|mein Neffe", "."],
  ];
  C.ORDER_RULE.rel = { strict: true, text: "The relative pronoun comes right after the comma, next to the noun it describes, and the conjugated verb goes to the <b>end</b> of the relative clause. If the main clause continues afterwards, a second comma closes the relative clause." };
  C.BANK.relprep = {
    title: "Fill in preposition + relative pronoun", ctitle: "Which pronoun fits after the preposition?",
    why: {
      prepdat: "The preposition stands <b>in front of</b> the relative pronoun and decides its case. <b>mit, von, bei, zu, aus, nach</b> always take the dative: dem / der / dem / denen.",
      prepacc: "The preposition stands in front of the relative pronoun and decides its case. <b>für</b> and <b>ohne</b> always take the accusative, and so do warten <b>auf</b> and sprechen <b>über</b>: den / die / das / die.",
      two: "<b>in, an, auf, neben</b> are two-way prepositions. Here the clause says <b>where</b> something is or happens (wo?), so the pronoun is dative: in dem, in der, neben dem.",
      wo: "For a place, <b>wo</b> can replace in + relative pronoun: die Stadt, in der ich studiert habe = die Stadt, wo ich studiert habe.",
      front: "English leaves the preposition at the end ('the pen I write <i>with</i>'). German can't: the preposition always goes <b>in front of</b> the relative pronoun, and it decides the case.",
    },
    opt: {
      der: "der is the dative for a die-noun (or the nominative for a der-noun)",
      den: "den is the accusative for a der-noun. (The dative plural is denen.)",
      dem: "dem is the dative for a der- or das-noun",
      die: "die is accusative (or nominative) for a die-noun or a plural",
      das: "das is accusative (or nominative) for a das-noun",
      denen: "denen is the dative plural",
      "in die": "in die would be the accusative (wohin?), but the clause says where something happened (wo?)",
    },
    note: REL_TABLE,
    items: [
      ["Das ist der Freund, mit ___ ich nach Italien fahre.", "That's the friend I'm going to Italy with.", ["dem", "den", "der"], "prepdat"],
      ["Das ist die Kollegin, mit ___ ich zusammenarbeite.", "That's the colleague I work with.", ["der", "die", "dem"], "prepdat"],
      ["Die Leute, bei ___ ich wohne, sind sehr nett.", "The people I'm staying with are very nice.", ["denen", "den", "die"], "prepdat"],
      ["Das ist der Kollege, für ___ ich das Geschenk gekauft habe.", "That's the colleague I bought the present for.", ["den", "dem", "der"], "prepacc"],
      ["Das ist die Stadt, in ___ ich geboren bin.", "That's the city I was born in.", ["der", "die", "dem"], "two"],
      ["Das ist das Haus, in ___ meine Großeltern wohnen.", "That's the house my grandparents live in.", ["dem", "das", "den"], "two"],
      ["Das ist die Stadt, ___ ich studiert habe.", "That's the city where I studied.", ["wo", "die", "in die"], "wo"],
      ["Eine Schere ist ein Werkzeug, mit ___ man Papier schneidet.", "Scissors are a tool you cut paper with.", ["dem", "das", "der"], "prepdat"],
      ["Der Bus, auf ___ wir warten, kommt nicht.", "The bus we're waiting for isn't coming.", ["den", "dem", "der"], "prepacc"],
      ["Wie heißt die Frau, von ___ du erzählt hast?", "What's the name of the woman you told us about?", ["der", "die", "dem"], "prepdat"],
      ["Das ist der Stift, {mit dem} ich immer schreibe.", "That's the pen I always write with.", "mit + relative pronoun", "front"],
      ["Das ist die Freundin, {mit der} ich in den Urlaub fahre.", "That's the friend I go on holiday with.", "mit + relative pronoun", "front"],
      ["Das ist das Thema, {über das} wir gesprochen haben.", "That's the topic we talked about.", "über + relative pronoun", "prepacc"],
      ["Das sind die Kinder, {mit denen} mein Sohn spielt.", "Those are the children my son plays with.", "mit + relative pronoun", "prepdat"],
      ["Das Dorf, {in dem|wo} ich aufgewachsen bin, ist sehr klein.", "The village I grew up in is very small.", "in + relative pronoun", "two"],
      ["Der Mann, {neben dem} ich sitze, ist mein Chef.", "The man I'm sitting next to is my boss.", "neben + relative pronoun", "two"],
      ["Das ist die Firma, {für die} ich arbeite.", "That's the company I work for.", "für + relative pronoun", "prepacc"],
      ["→ Join with a relative clause: keep the preposition", "Das ist der Kollege. Ich arbeite mit ihm.", ["Das ist der Kollege, mit dem ich arbeite."], "front", "That's the colleague. I work with him."],
      ["→ Join with a relative clause: keep the preposition", "Das sind meine Freunde. Ich fahre mit ihnen in den Urlaub.", ["Das sind meine Freunde, mit denen ich in den Urlaub fahre."], "prepdat", "Those are my friends. I'm going on holiday with them."],
      ["→ Join with a relative clause", "Das ist die Stadt. Ich wohne dort.", ["Das ist die Stadt, in der ich wohne.", "Das ist die Stadt, wo ich wohne."], "wo", "That's the city. I live there."],
    ],
  };
  C.WRITE.push({ u: 25, task: "Describe a person who is important to you, with at least three relative clauses (… ist ein Mensch, der …; … die Freundin, mit der ich …). Then describe an everyday object without naming it: Das ist ein Gegenstand, mit dem man …" });
  C.UNITS.push({
    u: 25, de: "Menschen & Dinge beschreiben", en: "Character, relationships and relative clauses", min: 9,
    lesson: [
      { id: "charakter", h: "What is someone like?", html:
        tbl(["", "", ""], [[say("ehrlich") + " honest", say("zuverlässig") + " reliable", say("großzügig") + " generous"], [say("schüchtern") + " shy", say("selbstbewusst") + " self-confident", say("geduldig") + " patient"]], "nums") +
        `<p>Many qualities are also nouns that you <b>have</b>: ${say("Er hat viel Humor.")} ${say("Sie hat viel Geduld.")} ${say("Ich habe heute gute Laune.")}</p>` +
        exl([["Was für ein Mensch ist dein Chef?", "What kind of person is your boss?"], ["Er ist ehrlich und zuverlässig, aber manchmal etwas streng.", "He is honest and reliable, but sometimes a bit strict."], ["Wir verstehen uns sehr gut.", "We get on very well."], ["Meine Schwester und ich streiten uns fast nie.", "My sister and I hardly ever argue."]]) +
        warn(`Two false friends: <b>selbstbewusst</b> means self-confident, not self-conscious. And <b>sympathisch</b> means likeable, not sympathetic.`) },
      { id: "rel", h: "Relative clauses: saying more about a noun", html:
        `<p>A relative clause describes a noun with a whole clause: the man <i>who lives next door</i>, the book <i>(that) I bought</i>. German builds it with a <b>relative pronoun</b> that looks almost exactly like the article: der, die, das.</p>` +
        exl([["Das ist der Mann, der neben uns wohnt.", "That is the man who lives next to us."], ["Das ist die Frau, die neben uns wohnt.", "That is the woman who lives next to us."], ["Das ist das Kind, das neben uns wohnt.", "That is the child who lives next to us."]]) +
        `<p>Three things are fixed:</p><ul><li>The pronoun takes its <b>gender and number</b> from the noun it describes: der Mann → der, die Frau → die, das Kind → das, die Leute → die.</li><li>A relative clause is a subordinate clause, so the conjugated verb goes to the <b>end</b>.</li><li>It is fenced off by <b>commas</b> and comes right after its noun, even in the middle of a sentence: ${say("Der Mann, der neben uns wohnt, ist Arzt.")}</li></ul>` +
        warn(`English can drop the pronoun ('the book I bought'). German <b>never</b> can: ${say("das Buch, das ich gekauft habe")}. And don't reach for wer or was to say 'who' and 'that': it is der, die, das.`) },
      { id: "relcase", h: "Which case? Look inside the relative clause", html:
        `<p>Gender comes from the noun. The <b>case</b> comes from the job the pronoun does <b>inside its own clause</b>: is it the subject there, the direct object, or a dative?</p>` +
        tbl(["", "der", "die", "das", "plural"], [["Nominativ", "der", "die", "das", "die"], ["Akkusativ", "<mark>den</mark>", "die", "das", "die"], ["Dativ", "dem", "der", "dem", "<mark>denen</mark>"]], "arts") +
        `<p>The test: turn the relative clause into a sentence of its own. The pronoun you would use there tells you the case.</p>` +
        tbl(["relative clause", "as its own sentence", "case"], [["der Mann, <mark>der</mark> hier wohnt", "<b>Er</b> wohnt hier.", "Nominativ"], ["der Mann, <mark>den</mark> ich kenne", "Ich kenne <b>ihn</b>.", "Akkusativ"], ["der Mann, <mark>dem</mark> ich helfe", "Ich helfe <b>ihm</b>.", "Dativ"], ["die Leute, <mark>denen</mark> ich helfe", "Ich helfe <b>ihnen</b>.", "Dativ plural"]]) +
        tip(`The relative pronoun rhymes with the personal pronoun: ih<b>n</b> → de<b>n</b>, ih<b>m</b> → de<b>m</b>, ih<b>r</b> → de<b>r</b>, ih<b>nen</b> → de<b>nen</b>. Only <b>denen</b> is new; everything else is the article you already know.`) },
      { id: "relprep", h: "With a preposition: mit dem, in der, für den", html:
        `<p>English likes to leave the preposition at the end: the friend I travel <i>with</i>. German can't do that. The preposition goes <b>in front of the relative pronoun</b>, and it decides the case, as it always does.</p>` +
        tbl(["as its own sentence", "relative clause"], [["Ich fahre <b>mit ihm</b> nach Italien.", "der Freund, <mark>mit dem</mark> ich nach Italien fahre"], ["Ich arbeite <b>für sie</b>.", "die Firma, <mark>für die</mark> ich arbeite"], ["Wir warten <b>auf ihn</b>.", "der Bus, <mark>auf den</mark> wir warten"], ["Ich wohne <b>bei ihnen</b>.", "die Leute, <mark>bei denen</mark> ich wohne"]]) +
        `<p>For places you can use <b>wo</b> instead of in + pronoun: ${say("die Stadt, in der ich wohne")} = ${say("die Stadt, wo ich wohne")}.</p>` +
        `<p>This is also the best trick when you don't know a word: describe the thing.</p>` +
        exl([["Eine Schere ist ein Gegenstand, mit dem man Papier schneidet.", "Scissors are an object you cut paper with."], ["Ich suche das Ding, mit dem man Flaschen öffnet.", "I'm looking for the thing you open bottles with."], ["Wie heißt der Mensch, der Brot macht?", "What do you call the person who makes bread?"]]) },
    ],
  });

  // ====================================================================================================
  // Unit 26 — Wessen?
  // ====================================================================================================
  N(26, "der Besitzer", "-", "owner", "person", { r: "er", ex: ["Wer ist der Besitzer dieses Autos?", "Who is the owner of this car?"] });
  N(26, "das Eigentum", "/", "property (what you own)", "abs", { r: "tum", ex: ["Das Haus ist ihr Eigentum.", "The house is her property."] });
  N(26, "die Gesellschaft", "-en", "society; company", "abs", { r: "schaft", ex: ["Die Gesellschaft verändert sich schnell.", "Society is changing fast."] });
  N(26, "der Neffe", "-n", "nephew", "person", { r: "sex", wk: 1, note: "A weak noun: den Neffen, dem Neffen, des Neffen.", ex: ["Mein Neffe ist zehn Jahre alt.", "My nephew is ten years old."] });
  N(26, "die Nichte", "-n", "niece", "person", { r: "e", ex: ["Meine Nichte geht noch in die Grundschule.", "My niece is still at primary school."] });
  N(26, "die Bescheinigung", "-en", "certificate, written confirmation", "abs", { r: "ung", ex: ["Ich brauche eine Bescheinigung vom Arzt.", "I need a certificate from the doctor."] });
  N(26, "die Erlaubnis", "/", "permission", "abs", { r: "ex-nis", ex: ["Hast du die Erlaubnis deiner Eltern?", "Do you have your parents' permission?"] });
  N(26, "der Antrag", "¨-e", "application (to an authority)", "abs", { note: "You 'put' an application in German: einen Antrag stellen.", ex: ["Der Antrag liegt schon im Büro.", "The application is already in the office."] });
  N(26, "die Frist", "-en", "deadline, time limit", "abs", { ex: ["Die Frist endet am Freitag.", "The deadline ends on Friday."] });
  N(26, "die Abteilung", "-en", "department", "abs", { r: "ung", ex: ["In unserer Abteilung arbeiten zehn Leute.", "Ten people work in our department."] });
  N(26, "der Mitarbeiter", "-", "employee, member of staff", "person", { r: "er", note: "A woman is die Mitarbeiterin.", ex: ["Die Firma sucht neue Mitarbeiter.", "The company is looking for new staff."] });
  N(26, "die Unterlagen", "pl", "documents, paperwork", "abs", { r: "pl", ex: ["Bitte bringen Sie alle Unterlagen mit.", "Please bring all the documents with you."] });
  N(26, "der Praktikant", "-en", "intern, trainee", "person", { wk: 1, note: "A weak noun: den Praktikanten, dem Praktikanten, des Praktikanten. A woman is die Praktikantin.", ex: ["Der Praktikant bleibt drei Monate bei uns.", "The intern is staying with us for three months."] });
  Vb(26, "besitzen", "to own", { pp: "besessen", pt: "besaß", c: "ein Haus", ex: ["Meine Tante besitzt zwei Häuser.", "My aunt owns two houses."] });
  Vb(26, "beantragen", "to apply for", { pp: "beantragt", c: "ein Visum", ex: ["Ich muss einen neuen Pass beantragen.", "I have to apply for a new passport."] });
  Vb(26, "erben", "to inherit", { pp: "geerbt", c: "ein Haus", ex: ["Er hat das Haus von seinem Onkel geerbt.", "He inherited the house from his uncle."] });
  Vb(26, "leihen", "to lend; to borrow", { pp: "geliehen", pt: "lieh", c: "dem Kollegen ein Buch", note: "jemandem etwas leihen = to lend someone something. sich etwas leihen = to borrow something.", ex: ["Kannst du mir dein Fahrrad leihen?", "Can you lend me your bike?"] });
  Vb(26, "kündigen", "to give notice; to cancel (a contract)", { pp: "gekündigt", c: "den Vertrag", ex: ["Ich habe meine Wohnung gekündigt.", "I've given notice on my flat."] });
  Vb(26, "verlängern", "to extend, to renew", { pp: "verlängert", c: "den Vertrag", ex: ["Ich muss meinen Pass verlängern.", "I have to renew my passport."] });
  Vb(26, "erledigen", "to deal with, to get done", { pp: "erledigt", c: "alles sofort", ex: ["Ich muss heute noch viel erledigen.", "I still have a lot to get done today."] });
  W(26, "wessen", "whose", { ex: ["Wessen Auto steht vor der Tür?", "Whose car is outside the door?"] });
  W(26, "wegen", "because of (+ genitive)", { ex: ["Wegen des Wetters bleiben wir zu Hause.", "Because of the weather we're staying at home."] });
  W(26, "trotz", "in spite of, despite (+ genitive)", { ex: ["Trotz des Regens gehen wir spazieren.", "Despite the rain we're going for a walk."] });
  W(26, "statt", "instead of (+ genitive)", { alt: ["anstatt"], note: "anstatt means the same and is a little more formal.", ex: ["Statt eines Autos kaufe ich ein Fahrrad.", "Instead of a car I'm buying a bike."] });
  W(26, "innerhalb", "within, inside (+ genitive)", { ex: ["Bitte antworten Sie innerhalb einer Woche.", "Please reply within a week."] });
  W(26, "außerhalb", "outside (of) (+ genitive)", { ex: ["Wir wohnen außerhalb der Stadt.", "We live outside the city."] });
  W(26, "gültig", "valid", { ex: ["Der Pass ist noch zwei Jahre gültig.", "The passport is valid for another two years."] });
  P(26, "Wessen Tasche ist das?", "Whose bag is that?", { ex: ["Wessen Tasche ist das? — Das ist Annas Tasche.", "Whose bag is that? — That's Anna's bag."] });
  P(26, "Vielen Dank im Voraus!", "Many thanks in advance!", { note: "A standard closing line in e-mails and letters when you ask for something.", ex: ["Bitte schicken Sie mir die Unterlagen. Vielen Dank im Voraus!", "Please send me the documents. Many thanks in advance!"] });

  C.SKILLS.push(
    { id: "gen", u: 26, title: "The genitive: whose?", concepts: ["gen"], a: "gen",
      sum: `The genitive marks the owner and answers <b>wessen?</b> The thing comes first, the owner second: das Auto <mark>meines Bruders</mark>. der- and das-nouns: <b>des / eines / meines</b> + noun with <b>-(e)s</b>. die-nouns and plurals: <b>der / einer / meiner</b>, noun unchanged. Names just add -s: Annas Auto. In speech, von + dative does the same job.` },
    { id: "genprep", u: 26, title: "wegen, trotz, während: genitive prepositions", concepts: ["genprep"], a: "genprep",
      sum: `<b>wegen</b> (because of), <b>trotz</b> (in spite of), <b>während</b> (during), <b>statt</b> (instead of), <b>innerhalb</b> (within) and <b>außerhalb</b> (outside) are followed by the genitive: wegen <mark>des</mark> Regen<mark>s</mark>, während <mark>der</mark> Pause. They pack a whole clause (weil es regnet) into one noun.` },
    { id: "ndekl", u: 26, title: "Weak nouns: der Kollege, den Kollegen", concepts: ["ndekl"], a: "ndekl",
      sum: `A small group of masculine nouns adds <b>-(e)n</b> in every form except the nominative singular: der Kollege → den / dem / des Kollege<mark>n</mark>; der Student → den Student<mark>en</mark>. They are mostly male people ending in -e and words in -ent, -ant, -ist, plus der Mensch, der Nachbar and der Herr (→ Herrn).` },
  );
  Object.assign(C.CONCEPTS, {
    gen: { label: "Genitive (whose?)", u: 26, a: "gen" },
    genprep: { label: "Genitive prepositions (wegen, trotz …)", u: 26, a: "genprep" },
    ndekl: { label: "Weak nouns (n-declension)", u: 26, a: "ndekl" },
  });
  const GEN_TABLE = tbl(["", "der", "die", "das", "plural"], [["the", "des Mannes", "der Frau", "des Kindes", "der Kinder"], ["a", "eines Mannes", "einer Frau", "eines Kindes", "–"], ["my", "meines Mannes", "meiner Frau", "meines Kindes", "meiner Kinder"]], "arts");
  C.BANK.gen = {
    title: "Fill in the genitive", ctitle: "Whose? Which one fits?",
    why: {
      m: "The owner is a <b>der</b>-noun. In the genitive its article ends in <b>-es</b> (des, eines, meines), and the noun itself adds <b>-s</b> or <b>-es</b>.",
      n: "The owner is a <b>das</b>-noun. In the genitive its article ends in <b>-es</b> (des, eines, meines), and the noun itself adds <b>-s</b> or <b>-es</b>.",
      f: "The owner is a <b>die</b>-noun. In the genitive its article ends in <b>-er</b> (der, einer, meiner), and the noun itself doesn't change.",
      pl: "The owner is <b>plural</b>. In the genitive the article ends in <b>-er</b> (der, meiner), and the noun keeps its normal plural form.",
      es: "Short, one-syllable der- and das-nouns, and those ending in s, ß or z, take <b>-es</b> in the genitive: des Kind<b>es</b>, des Haus<b>es</b>. Longer nouns take just <b>-s</b>: des Lehrer<b>s</b>.",
      name: "With a name, German adds <b>-s</b> and puts the owner in front, as English does, but <b>without an apostrophe</b>: Pauls Fahrrad.",
      von: "After <b>von</b> comes the dative (meinem Bruder), not the genitive. von + dative is the everyday spoken way to name the owner: das Fahrrad von meinem Bruder = das Fahrrad meines Bruders.",
      wessen: "<b>Wessen?</b> (whose?) asks for the owner. The answer is in the genitive (Annas Tasche, die Tasche meiner Schwester).",
    },
    opt: Object.assign({},
      optOf("des eines meines", "the ending -es is the genitive of der- and das-nouns"),
      optOf("der einer meiner", "the ending -er is the genitive of die-nouns and plurals"),
      optOf("dem einem meinem", "that is the dative. The owner needs the genitive"),
      optOf("den meinen", "that is the accusative (or dative plural), not the genitive"),
      { die: "die is nominative or accusative, not genitive", Wem: "wem asks for the dative (to whom?)", Wer: "wer asks for the subject (who?)", wegen: "wegen means 'because of'" }),
    note: GEN_TABLE,
    items: [
      ["Das ist das Büro ___ Chefs.", "That is the boss's office.", ["des", "der", "dem"], "m"],
      ["Die Unterschrift ___ Chefin fehlt noch.", "The (female) boss's signature is still missing.", ["der", "des", "die"], "f"],
      ["Der Titel ___ Buches ist sehr lang.", "The title of the book is very long.", ["des", "der", "dem"], "n"],
      ["Die Wohnung ___ Eltern ist sehr groß.", "My parents' flat is very big.", ["meiner", "meines", "meinen"], "pl"],
      ["Das ist die Tasche ___ Kollegin.", "That is a colleague's bag.", ["einer", "eines", "einem"], "f"],
      ["Am Ende ___ Monats bekomme ich mein Gehalt.", "At the end of the month I get my salary.", ["des", "der", "dem"], "m"],
      ["Das ist das Fahrrad ___ meinem Bruder.", "That's my brother's bike.", ["von", "des", "wegen"], "von"],
      ["___ Tasche ist das? — Das ist Annas Tasche.", "Whose bag is that? — That's Anna's bag.", ["Wessen", "Wem", "Wer"], "wessen"],
      ["Das ist die Unterschrift ___ Besitzers.", "That is the owner's signature.", ["des", "der", "dem"], "m"],
      ["Der Besitzer ___ Hauses wohnt im Erdgeschoss.", "The owner of the house lives on the ground floor.", ["des", "der", "dem"], "n"],
      ["Das ist das Zimmer {meines} Bruders.", "That is my brother's room.", "my", "m"],
      ["Die Farbe {des} Autos gefällt mir nicht.", "I don't like the colour of the car.", "the", "n"],
      ["Die Mutter {meiner} Freundin ist Ärztin.", "My friend's mother is a doctor.", "my", "f"],
      ["Der Name des {Kindes|Kinds} ist Leo.", "The child's name is Leo.", "das Kind", "es"],
      ["Die Tür des {Hauses} ist offen.", "The door of the house is open.", "das Haus", "es"],
      ["Das Büro des {Lehrers} ist im ersten Stock.", "The teacher's office is on the first floor.", "der Lehrer", "es"],
      ["Das ist {Pauls} Fahrrad.", "That is Paul's bike.", "Paul", "name"],
      ["Ich kenne die Meinung {der} Mitarbeiter.", "I know the employees' opinion.", "the (plural)", "pl"],
      ["→ Say it with the genitive instead of von", "das Auto von meinem Vater", ["das Auto meines Vaters"], "m", "my father's car"],
      ["→ Say it with the genitive instead of von", "die Wohnung von meiner Tante", ["die Wohnung meiner Tante"], "f", "my aunt's flat"],
    ],
  };
  C.BANK.genprep = {
    title: "Fill in the gap", ctitle: "Which one fits?",
    why: {
      wegen: "<b>wegen</b> = because of. It gives the reason with a <b>noun</b> (weil needs a whole clause), and the noun stands in the genitive.",
      trotz: "<b>trotz</b> = in spite of. Something happens although the noun speaks against it. The noun stands in the genitive.",
      waehrend: "<b>während</b> = during. As a preposition it stands before a noun in the genitive. (Before a whole clause it is the conjunction 'while'.)",
      statt: "<b>statt</b> = instead of, with the genitive. anstatt means the same.",
      innerhalb: "<b>innerhalb</b> = within a period of time or a space, with the genitive.",
      ausserhalb: "<b>außerhalb</b> = outside (of), with the genitive.",
      form: "wegen, trotz, während and statt are followed by the <b>genitive</b>: des / eines / seines + noun with -(e)s for der- and das-nouns, der / einer / seiner for die-nouns and plurals. In casual speech you will also hear the dative (wegen dem Wetter), but write the genitive.",
    },
    opt: Object.assign({},
      optOf("wegen Wegen", "wegen = because of: it names the reason"),
      optOf("trotz Trotz", "trotz = in spite of: it happens anyway"),
      optOf("während Während", "während = during: it names the time"),
      optOf("statt Statt anstatt", "statt = instead of"),
      optOf("innerhalb Innerhalb", "innerhalb = within, inside"),
      optOf("außerhalb Außerhalb", "außerhalb = outside (of)"),
      optOf("dem seinem", "that is the dative. In writing, these prepositions take the genitive"),
      optOf("das die den seine", "that is nominative or accusative. These prepositions take the genitive")),
    note: tbl(["with a clause", "with a noun (genitive)"], [["<b>weil</b> es regnet", "<b>wegen</b> des Regens"], ["<b>obwohl</b> es regnet", "<b>trotz</b> des Regens"], ["<b>während</b> wir essen", "<b>während</b> des Essens"]]),
    items: [
      ["___ des Regens sind wir zu Hause geblieben.", "Because of the rain we stayed at home.", ["Wegen", "Trotz", "Statt"], "wegen"],
      ["___ des Regens sind wir spazieren gegangen.", "In spite of the rain we went for a walk.", ["Trotz", "Wegen", "Während"], "trotz"],
      ["___ der Besprechung darf man nicht telefonieren.", "During the meeting you're not allowed to make phone calls.", ["Während", "Trotz", "Statt"], "waehrend"],
      ["___ eines Autos hat er ein Fahrrad gekauft.", "Instead of a car he bought a bike.", ["Statt", "Trotz", "Wegen"], "statt"],
      ["Sie müssen den Antrag ___ einer Woche abgeben.", "You have to hand in the application within a week.", ["innerhalb", "außerhalb", "trotz"], "innerhalb"],
      ["Wir wohnen ___ der Stadt, in einem kleinen Dorf.", "We live outside the city, in a small village.", ["außerhalb", "innerhalb", "trotz"], "ausserhalb"],
      ["___ seiner Erkältung ist er zur Arbeit gegangen.", "Despite his cold he went to work.", ["Trotz", "Wegen", "Statt"], "trotz"],
      ["___ eines Unfalls ist die Straße gesperrt.", "Because of an accident the road is closed.", ["Wegen", "Trotz", "Innerhalb"], "wegen"],
      ["Wegen ___ Wetters fällt das Fest aus.", "Because of the weather the party is cancelled.", ["des", "dem", "das"], "form"],
      ["Während ___ Ferien arbeitet sie in einem Café.", "During the holidays she works in a café.", ["der", "den", "die"], "form"],
      ["Trotz ___ Verletzung hat er weitergespielt.", "Despite his injury he carried on playing.", ["seiner", "seine", "seinem"], "form"],
      ["{Wegen} der Hitze bleibt die Schule heute geschlossen.", "Because of the heat the school stays closed today.", "because of", "wegen"],
      ["{Trotz} des schlechten Wetters hatten wir viel Spaß.", "In spite of the bad weather we had a lot of fun.", "in spite of", "trotz"],
      ["{Während} des Unterrichts sind Handys verboten.", "During lessons mobile phones are forbidden.", "during", "waehrend"],
      ["Ich nehme heute den Bus {statt|anstatt} des Autos.", "Today I'm taking the bus instead of the car.", "instead of", "statt"],
      ["Der Vertrag endet {innerhalb} eines Jahres.", "The contract ends within a year.", "within", "innerhalb"],
      ["Wegen {des} Staus kam ich zu spät.", "Because of the traffic jam I was late.", "the", "form"],
      ["Während {der} Arbeit trinke ich viel Kaffee.", "During work I drink a lot of coffee.", "the", "form"],
      ["Trotz {seines} Alters fährt mein Opa noch Fahrrad.", "Despite his age my grandpa still rides a bike.", "his", "form"],
      ["→ Say it with wegen + der Regen", "Ich bleibe zu Hause, weil es regnet.", ["Wegen des Regens bleibe ich zu Hause.", "Ich bleibe wegen des Regens zu Hause."], "wegen", "I'm staying at home because it's raining."],
    ],
  };
  C.BANK.ndekl = {
    title: "Fill in the noun in the right form", ctitle: "Which form of the noun?",
    why: {
      n: "This is a <b>weak masculine noun</b>: it adds <b>-n</b> in every form except the nominative singular. Here it is not the subject, so it needs the -n: den / dem / des Kollege<b>n</b>.",
      en: "This is a <b>weak masculine noun</b>. After a consonant the extra ending is <b>-en</b>: der Student → den / dem / des Student<b>en</b>. Here it is not the subject, so it needs the ending.",
      nom: "Here the noun is the <b>subject</b> (nominative singular). That is the one form of a weak noun <b>without</b> the extra -n.",
      herr: "<b>Herr</b> is a weak noun with a twist: only <b>-n</b> in the singular (Herrn Weber) and <b>-en</b> in the plural (die Herren).",
      name: "<b>der Name</b> is weak too (den Namen, dem Namen), and in the genitive it takes <b>-ns</b>: des Namens.",
      notweak: "<b>der Lehrer</b> is a normal noun. Only a small group of masculine nouns is weak: male people ending in -e (der Kollege, der Kunde), words in -ent, -ant, -ist, and a few others. Most nouns stay unchanged in the dative singular.",
    },
    opt: Object.assign({},
      optOf("Kollege Praktikant Nachbar Zeuge Name Herr Student Junge Neffe Mensch Polizist Kunde", "that is the nominative singular, the form for the subject only"),
      optOf("Kolleges Praktikants Kundes Zeuges Nachbars Students", "weak nouns never take the genitive -s; they take -(e)n instead"),
      optOf("Kunden Zeugen", "the -n form is for every case except the nominative singular. Here the noun is the subject"),
      { Herren: "Herren is the plural (meine Damen und Herren)", Namens: "Namens is the genitive only: des Namens", Lehrern: "Lehrern is the dative plural: mit den Lehrern", Lehreren: "that form doesn't exist: Lehrer is not a weak noun" }),
    note: tbl(["", "+ n", "+ en", "special"], [["Nominativ", "der Kollege", "der Student", "der Herr"], ["Akk · Dat · Gen", "den / dem / des Kollege<mark>n</mark>", "den / dem / des Student<mark>en</mark>", "den / dem / des Herr<mark>n</mark>"]]),
    items: [
      ["Ich habe mit dem ___ gesprochen.", "I spoke to the colleague.", ["Kollegen", "Kollege", "Kolleges"], "n"],
      ["Kennst du den neuen ___?", "Do you know the new intern?", ["Praktikanten", "Praktikant", "Praktikants"], "en"],
      ["Der ___ wartet schon seit einer Stunde.", "The customer has been waiting for an hour.", ["Kunde", "Kunden", "Kundes"], "nom"],
      ["Das ist das Auto meines ___.", "That is my neighbour's car.", ["Nachbarn", "Nachbars", "Nachbar"], "n"],
      ["Guten Tag, ich möchte bitte ___ Weber sprechen.", "Hello, I'd like to speak to Mr Weber, please.", ["Herrn", "Herr", "Herren"], "herr"],
      ["Die Polizei fragt einen ___.", "The police are questioning a witness.", ["Zeugen", "Zeuge", "Zeuges"], "n"],
      ["Ein ___ hat den Dieb gesehen.", "A witness saw the thief.", ["Zeuge", "Zeugen", "Zeuges"], "nom"],
      ["Wie schreibt man den ___ der Firma?", "How do you spell the name of the company?", ["Namen", "Name", "Namens"], "name"],
      ["Ich habe mit dem ___ gesprochen.", "I spoke to the teacher.", ["Lehrer", "Lehrern", "Lehreren"], "notweak"],
      ["Ich helfe dem {Studenten}.", "I'm helping the student.", "der Student", "en"],
      ["Hast du den {Jungen} gesehen?", "Did you see the boy?", "der Junge", "n"],
      ["Das Geschenk ist für meinen {Neffen}.", "The present is for my nephew.", "der Neffe", "n"],
      ["Der {Polizist} hat uns den Weg gezeigt.", "The police officer showed us the way.", "der Polizist", "nom"],
      ["Wir haben einen {Polizisten} gefragt.", "We asked a police officer.", "der Polizist", "en"],
      ["Wie ist der Name des {Kunden}?", "What is the customer's name?", "der Kunde", "n"],
      ["Ich habe den Brief an {Herrn} Müller geschickt.", "I sent the letter to Mr Müller.", "der Herr", "herr"],
      ["Jeder {Mensch} macht Fehler.", "Every human being makes mistakes.", "der Mensch", "nom"],
      ["Man sollte jeden {Menschen} respektieren.", "One should respect every human being.", "der Mensch", "en"],
      ["Trotz seines {Namens} ist Herr Klein sehr groß.", "Despite his name, Mr Klein is very tall.", "der Name", "name"],
      ["Die Chefin spricht gerade mit einem {Praktikanten}.", "The boss is talking to an intern right now.", "der Praktikant", "en"],
    ],
  };
  C.WRITE.push({ u: 26, task: "Write a short formal e-mail to an office or a landlord: say whose documents you are sending (genitive), give a reason with wegen or trotz, and name a deadline with innerhalb. Mention at least one Kollege, Kunde, Nachbar or Herr … in the accusative or dative." });
  C.UNITS.push({
    u: 26, de: "Wessen?", en: "Ownership, paperwork and the genitive", min: 9,
    lesson: [
      { id: "besitz", h: "Whose is it? Ownership and paperwork", html:
        `<p>German has three everyday ways to say that something belongs to someone. They mean the same; the last one is the genitive, the subject of this unit.</p>` +
        exl([["Das Auto gehört meinem Bruder.", "The car belongs to my brother. (gehören + dative)"], ["Das ist das Auto von meinem Bruder.", "That's my brother's car. (von + dative, spoken)"], ["Das ist das Auto meines Bruders.", "That's my brother's car. (genitive, written and careful speech)"]]) +
        `<p>You meet the genitive most in offices and official letters, so here is the paperwork that goes with it: you hand in ${g("der", "Antrag")}, attach ${g("die", "Unterlagen")}, sign ${g("der", "Vertrag")}, ask for ${g("die", "Bescheinigung")}, and try not to miss ${g("die", "Frist")}.</p>` +
        exl([["Ich möchte einen Antrag stellen.", "I'd like to make an application."], ["Wann endet die Frist?", "When is the deadline?"], ["Der Vertrag ist ein Jahr gültig.", "The contract is valid for one year."]]) +
        tip(`<b>besitzen</b> (to own) starts from the owner: ${say("Sie besitzt zwei Häuser.")} <b>gehören</b> turns it round, with the owner in the dative: ${say("Die Häuser gehören ihr.")}`) },
      { id: "gen", h: "The genitive: the fourth case", html:
        `<p>The genitive answers <b>wessen?</b> (whose?). It marks the owner, like English 's or 'of'. The order is the opposite of English 's: first the thing, then the owner.</p>` +
        brk(["thing", "owner (genitive)", "English"], ["x", "v", "x"], [["das Auto", "meines Bruders", "my brother's car"], ["die Tasche", "der Lehrerin", "the teacher's bag"], ["der Name", "des Kindes", "the child's name"]]) +
        tbl(["", "der", "die", "das", "plural"], [["the", "<mark>des</mark> Mannes", "<mark>der</mark> Frau", "<mark>des</mark> Kindes", "<mark>der</mark> Kinder"], ["a", "<mark>eines</mark> Mannes", "<mark>einer</mark> Frau", "<mark>eines</mark> Kindes", "–"], ["my", "<mark>meines</mark> Mannes", "<mark>meiner</mark> Frau", "<mark>meines</mark> Kindes", "<mark>meiner</mark> Kinder"]], "arts") +
        `<p>Only two endings to remember: <b>-es</b> for der- and das-words, <b>-er</b> for die-words and the plural. And der- and das-nouns themselves add an <b>s</b>, so the owner is marked twice:</p><ul><li><b>-s</b> for longer nouns: des Vater<b>s</b>, des Computer<b>s</b>, des Mädchen<b>s</b></li><li><b>-es</b> for short, one-syllable nouns and after s, ß, z: des Mann<b>es</b>, des Kind<b>es</b>, des Haus<b>es</b></li></ul>` +
        warn(`Feminine and plural nouns get <b>no ending</b>: die Tasche der Frau, die Wohnung meiner Eltern.`) +
        `<p><b>Names</b> simply add -s and go in front, with no apostrophe: ${say("Annas Auto")}, ${say("Pauls Schwester")}, ${say("Frau Webers Büro")}.</p>` +
        tip(`In everyday speech most people use <b>von + dative</b> instead: ${say("das Auto von meinem Bruder")}. You need the genitive for reading, for writing, and after the prepositions in the next section.`) },
      { id: "genprep", h: "wegen, trotz, während: prepositions with the genitive", html:
        tbl(["preposition", "meaning", "example"], [
          ["<mark>wegen</mark>", "because of", say("Wegen des Regens bleiben wir zu Hause.")],
          ["<mark>trotz</mark>", "in spite of, despite", say("Trotz des Regens gehen wir spazieren.")],
          ["<mark>während</mark>", "during", say("Während der Pause trinke ich einen Kaffee.")],
          ["<mark>statt</mark> (anstatt)", "instead of", say("Statt eines Autos kaufe ich ein Fahrrad.")],
          ["<mark>innerhalb</mark>", "within", say("Bitte antworten Sie innerhalb einer Woche.")],
          ["<mark>außerhalb</mark>", "outside (of)", say("Wir wohnen außerhalb der Stadt.")],
        ]) +
        `<p>They let you pack a whole clause into one noun. That is why official German, which loves short and dense sentences, is full of them. Compare:</p>` +
        tbl(["with a clause", "with a noun (genitive)"], [["<b>weil</b> es regnet", "<b>wegen</b> des Regens"], ["<b>obwohl</b> es regnet (although)", "<b>trotz</b> des Regens"], ["<b>während</b> wir essen", "<b>während</b> des Essens"]]) +
        tip(`When people speak, you will often hear the dative after wegen and trotz (wegen dem Regen). That is common and nobody minds, but in writing and in exams the genitive is expected.`) },
      { id: "ndekl", h: "Weak nouns: der Kollege, den Kollegen", html:
        `<p>Normally a noun doesn't change in the singular, apart from the genitive -s. A small group of <b>masculine</b> nouns is different: they add <b>-n</b> or <b>-en</b> in every form except the nominative singular. They are called weak nouns (n-Deklination).</p>` +
        tbl(["", "after -e: + n", "after a consonant: + en", "special"], [["Nominativ", "der Kollege", "der Student", "der Herr · der Name"], ["Akkusativ", "den Kollege<mark>n</mark>", "den Student<mark>en</mark>", "den Herr<mark>n</mark> · den Name<mark>n</mark>"], ["Dativ", "dem Kollege<mark>n</mark>", "dem Student<mark>en</mark>", "dem Herr<mark>n</mark> · dem Name<mark>n</mark>"], ["Genitiv", "des Kollege<mark>n</mark>", "des Student<mark>en</mark>", "des Herr<mark>n</mark> · des Name<mark>ns</mark>"]]) +
        `<p>Which nouns? You can recognise most of them:</p><ul><li>male people and animals ending in <b>-e</b>: der Kollege, der Kunde, der Junge, der Neffe, der Zeuge, der Experte, der Franzose, der Löwe</li><li>words from Latin and Greek ending in <b>-ent, -ant, -ist, -at</b>: der Student, der Patient, der Praktikant, der Polizist, der Tourist, der Soldat</li><li>a few others to learn: der Mensch, der Nachbar, der Herr, der Bauer</li></ul>` +
        exl([["Ich frage den Kollegen.", "I'll ask my colleague."], ["Das Büro des Praktikanten ist im ersten Stock.", "The intern's office is on the first floor."], ["Kennen Sie Herrn Weber?", "Do you know Mr Weber?"]]) +
        warn(`Weak nouns never take the genitive -s (not <s>des Kolleges</s>). The one exception is <b>der Name → des Namens</b>, which takes both.`) +
        tip(`A dictionary shows a weak noun with two endings: <i>der Kollege, -n, -n</i>. The first is the genitive, the second the plural. Two -n: weak noun.`) },
    ],
  });

  // ====================================================================================================
  // Unit 27 — Was wäre, wenn …
  // ====================================================================================================
  N(27, "der Traum", "¨-e", "dream", "abs", { ex: ["Mein Traum ist ein Haus am Meer.", "My dream is a house by the sea."] });
  N(27, "das Glück", "/", "luck; happiness", "abs", { note: "Glück haben = to be lucky. glücklich sein = to be happy.", ex: ["Viel Glück bei der Prüfung!", "Good luck in the exam!"] });
  N(27, "das Pech", "/", "bad luck", "abs", { ex: ["So ein Pech! Der Zug ist schon weg.", "What bad luck! The train has already gone."] });
  N(27, "der Rat", "/", "advice", "abs", { note: "No plural in this meaning. Several pieces of advice are Ratschläge.", ex: ["Danke für deinen Rat!", "Thanks for your advice!"] });
  N(27, "die Chance", "-n", "chance, opportunity", "abs", { r: "e", ex: ["Das ist eine große Chance für dich.", "That is a big opportunity for you."] });
  N(27, "die Gelegenheit", "-en", "opportunity, occasion", "abs", { r: "heit", ex: ["Ich hatte noch keine Gelegenheit, ihn zu fragen.", "I haven't had an opportunity to ask him yet."] });
  N(27, "das Risiko", "=Risiken", "risk", "abs", { r: "o", ex: ["Das Risiko ist mir zu groß.", "The risk is too big for me."] });
  N(27, "der Gewinn", "-e", "prize, winnings; profit", "abs", { ex: ["Der Gewinn ist eine Reise nach Paris.", "The prize is a trip to Paris."] });
  N(27, "der Verlust", "-e", "loss", "abs", { ex: ["Die Firma hat dieses Jahr einen Verlust gemacht.", "The company made a loss this year."] });
  N(27, "die Schulden", "pl", "debts", "abs", { r: "pl", ex: ["Er hat hohe Schulden bei der Bank.", "He has large debts with the bank."] });
  N(27, "das Einkommen", "-", "income", "abs", { ex: ["Mit meinem Einkommen kann ich gut leben.", "I can live well on my income."] });
  N(27, "die Steuer", "-n", "tax", "abs", { note: "die Steuer = tax, but das Steuer = steering wheel.", ex: ["In Deutschland zahlt man viele Steuern.", "In Germany you pay a lot of taxes."] });
  N(27, "die Hoffnung", "-en", "hope", "abs", { r: "ung", ex: ["Wir haben noch Hoffnung.", "We still have hope."] });
  N(27, "der Millionär", "-e", "millionaire", "person", { ex: ["Wenn ich Millionär wäre, würde ich nicht mehr arbeiten.", "If I were a millionaire, I wouldn't work any more."] });
  Vb(27, "sich wünschen", "to wish for, to want (as a present)", { refl: "dat", pp: "gewünscht", note: "The person is in the dative: ich wünsche mir, du wünschst dir. What you wish for is in the accusative.", ex: ["Zum Geburtstag wünsche ich mir ein Fahrrad.", "For my birthday I'd like a bike."] });
  Vb(27, "gewinnen", "to win", { pp: "gewonnen", pt: "gewann", c: "im Lotto", ex: ["Wer hat das Spiel gewonnen?", "Who won the game?"] });
  Vb(27, "verlieren", "to lose", { pp: "verloren", pt: "verlor", c: "den Schlüssel", ex: ["Ich verliere oft meinen Schlüssel.", "I often lose my key."] });
  Vb(27, "sich leisten", "to afford", { refl: "dat", pp: "geleistet", note: "Almost always with können: Das kann ich mir nicht leisten.", ex: ["Ein neues Auto kann ich mir nicht leisten.", "I can't afford a new car."] });
  Vb(27, "raten", "to advise; to guess", { k: "a>ä", pp: "geraten", pt: "riet", c: "dem Kollegen zu einer Pause", note: "The person you advise is in the dative: Ich rate dir, zum Arzt zu gehen.", ex: ["Was rätst du mir?", "What do you advise me to do?"] });
  Vb(27, "verzichten", "to do without, to give up", { pp: "verzichtet", c: "auf den Urlaub", note: "With auf + accusative: Ich verzichte auf Zucker.", ex: ["Ich verzichte heute auf den Kuchen.", "I'll do without the cake today."] });
  W(27, "reich", "rich", { ex: ["Wenn ich reich wäre, würde ich viel reisen.", "If I were rich, I would travel a lot."] });
  W(27, "arm", "poor", { ex: ["Die Familie war arm, aber glücklich.", "The family was poor but happy."] });
  W(27, "falls", "in case, if", { note: "Like wenn, but only for a condition ('if'), never for time ('when').", ex: ["Ruf mich an, falls du Hilfe brauchst.", "Call me in case you need help."] });
  W(27, "sonst", "otherwise, or else", { ex: ["Beeil dich, sonst kommen wir zu spät.", "Hurry up, otherwise we'll be late."] });
  W(27, "unbedingt", "absolutely, definitely", { ex: ["Diesen Film musst du unbedingt sehen.", "You absolutely have to see this film."] });
  P(27, "an deiner Stelle", "if I were you (in your place)", { note: "Followed directly by würde: An deiner Stelle würde ich … Politely: an Ihrer Stelle.", ex: ["An deiner Stelle würde ich mit dem Chef sprechen.", "If I were you, I'd talk to the boss."] });
  P(27, "Ich wünschte, ich hätte mehr Zeit.", "I wish I had more time.", { note: "After Ich wünschte, … comes the Konjunktiv II, because the wish is not reality.", ex: ["Ich wünschte, ich hätte mehr Zeit für meine Familie.", "I wish I had more time for my family."] });

  C.SKILLS.push(
    { id: "konj2", u: 27, title: "Konjunktiv II: wäre, hätte, würde", concepts: ["konj2"], a: "konj2",
      sum: `The Konjunktiv II is the form for what is <b>not real</b>: wishes, what-ifs, polite distance. Take the Präteritum and add an umlaut: war → <mark>wäre</mark>, hatte → <mark>hätte</mark>, wurde → <mark>würde</mark>, konnte → <mark>könnte</mark>, musste → <mark>müsste</mark>. All other verbs use <b>würde + infinitive</b>, like English 'would': Ich würde gern mehr reisen.` },
    { id: "irreal", u: 27, title: "Unreal conditions and wishes", concepts: ["irreal"], a: "irreal",
      sum: `For something that is only imagined, German puts <b>both</b> halves in the Konjunktiv II: Wenn ich Zeit <mark>hätte</mark>, <mark>würde</mark> ich kommen. (Real: Wenn ich Zeit habe, komme ich.) The same forms make wishes (Ich wünschte, ich hätte …) and advice (An deiner Stelle würde ich …).` },
  );
  Object.assign(C.CONCEPTS, {
    konj2: { label: "Konjunktiv II (wäre, hätte, würde)", u: 27, a: "konj2" },
    irreal: { label: "Unreal conditions and wishes", u: 27, a: "irreal" },
  });
  C.FORMS.konj2 = {
    title: "Fill in the Konjunktiv II", hint: "Konjunktiv II",
    note: `<p>The Konjunktiv II is the Präteritum plus an umlaut: war → <b>wäre</b>, hatte → <b>hätte</b>, wurde → <b>würde</b>, konnte → <b>könnte</b>, musste → <b>müsste</b>. ich and er/sie/es always share one form.</p>`,
    sets: [
      { inf: "sein", en: "wäre = would be", forms: ["wäre", "wärst", "wäre", "wären", "wärt", "wären"], pres: ["bin", "bist", "ist", "sind", "seid", "sind"],
        comps: ["jetzt gern am Meer", "gern öfter zu Hause", "ohne Handy viel ruhiger"] },
      { inf: "haben", en: "hätte = would have", forms: ["hätte", "hättest", "hätte", "hätten", "hättet", "hätten"], pres: ["habe", "hast", "hat", "haben", "habt", "haben"],
        comps: ["gern mehr Zeit", "gern einen Hund", "lieber ein Zimmer mit Balkon"] },
      { inf: "werden", en: "würde = would", forms: ["würde", "würdest", "würde", "würden", "würdet", "würden"], pres: ["werde", "wirst", "wird", "werden", "werdet", "werden"],
        comps: ["gern eine Weltreise machen", "das nie tun", "lieber zu Hause bleiben", "gern mehr Sport machen"] },
      { inf: "können", en: "könnte = could", forms: ["könnte", "könntest", "könnte", "könnten", "könntet", "könnten"], pres: ["kann", "kannst", "kann", "können", "könnt", "können"],
        comps: ["morgen helfen", "auch mit dem Zug fahren", "am Wochenende kommen"] },
      { inf: "müssen", en: "müsste = would have to, ought to", forms: ["müsste", "müsstest", "müsste", "müssten", "müsstet", "müssten"], pres: ["muss", "musst", "muss", "müssen", "müsst", "müssen"],
        comps: ["eigentlich mehr schlafen", "eigentlich schon zu Hause sein", "dringend zum Arzt gehen"] },
    ],
  };
  C.BANK.irreal = {
    title: "Fill in the Konjunktiv II", ctitle: "Real or only imagined? Which form fits?",
    why: {
      wenn: "The condition is <b>not real</b>, only imagined. German then uses the Konjunktiv II in <b>both</b> halves: hätte / wäre / könnte at the end of the wenn-clause, and würde + infinitive (or wäre, hätte, könnte) in the main clause.",
      real: "This is a <b>real</b> possibility (the main clause says komme, not würde kommen), so German uses the normal present tense: Wenn ich Zeit habe, komme ich.",
      wuensch: "After <b>Ich wünschte, …</b> comes something that is not reality, so the verb is in the Konjunktiv II: hätte, wäre, könnte.",
      stelle: "<b>An deiner Stelle</b> (in your place) is advice about a situation that isn't real: I am not you. So it takes <b>würde</b> + infinitive at the end.",
      wuerde: "For almost all verbs the Konjunktiv II is built with <b>würde</b> + infinitive at the end, just like English 'would' + verb.",
      own: "sein, haben and the modal verbs don't use würde. They have short forms of their own: <b>wäre, hätte, könnte, müsste</b>.",
    },
    opt: Object.assign({},
      optOf("habe haben bin ist kann wird werde wirst", "that is the normal present tense: it states something real"),
      optOf("hatte hatten war konnte wurde wurdest", "that is the simple past: it says what really happened. The Konjunktiv II adds an umlaut: hätte, wäre, könnte, würde"),
      { hätte: "hätte is for something unreal. Here the condition is a real possibility", würde: "sein and haben don't need würde: they have their own forms, wäre and hätte" }),
    note: tbl(["", "wenn-clause", "main clause"], [["real", "Wenn ich Zeit <b>habe</b>,", "<b>komme</b> ich."], ["unreal", "Wenn ich Zeit <mark>hätte</mark>,", "<mark>würde</mark> ich kommen."]]),
    items: [
      ["Wenn ich mehr Zeit ___, würde ich öfter Sport machen.", "If I had more time, I would do sport more often.", ["hätte", "habe", "hatte"], "wenn"],
      ["Wenn ich reich ___, würde ich ein Haus am Meer kaufen.", "If I were rich, I would buy a house by the sea.", ["wäre", "bin", "war"], "wenn"],
      ["Wenn er viel Geld hätte, ___ er eine Weltreise machen.", "If he had a lot of money, he would travel round the world.", ["würde", "wird", "wurde"], "wuerde"],
      ["An deiner Stelle ___ ich den Vertrag nicht unterschreiben.", "If I were you, I wouldn't sign the contract.", ["würde", "werde", "wurde"], "stelle"],
      ["Ich wünschte, ich ___ fliegen.", "I wish I could fly.", ["könnte", "kann", "konnte"], "wuensch"],
      ["Ich wünschte, wir ___ mehr Geld.", "I wish we had more money.", ["hätten", "haben", "hatten"], "wuensch"],
      ["Wenn ich morgen Zeit ___, komme ich zu deiner Party.", "If I have time tomorrow, I'll come to your party.", ["habe", "hätte", "hatte"], "real"],
      ["Wenn das Wetter besser ___, könnten wir im Garten essen.", "If the weather were better, we could eat in the garden.", ["wäre", "ist", "war"], "wenn"],
      ["Was ___ du machen, wenn du eine Million Euro hättest?", "What would you do if you had a million euros?", ["würdest", "wirst", "wurdest"], "wuerde"],
      ["Wenn ich du ___, würde ich mit dem Chef sprechen.", "If I were you, I'd talk to the boss.", ["wäre", "bin", "würde"], "own"],
      ["Wenn ich ein Auto {hätte}, würde ich dich abholen.", "If I had a car, I would pick you up.", "haben", "wenn"],
      ["Wenn wir mehr Platz hätten, {würden} wir einen Hund kaufen.", "If we had more room, we would buy a dog.", "werden", "wuerde"],
      ["Ich {wäre} jetzt gern im Urlaub.", "I'd love to be on holiday now.", "sein", "own"],
      ["An deiner Stelle {würde} ich zum Arzt gehen.", "If I were you, I would go to the doctor.", "werden", "stelle"],
      ["Wenn du Lust {hättest}, {könnten} wir ins Kino gehen.", "If you felt like it, we could go to the cinema.", "haben · können", "own"],
      ["Ich wünschte, ich {wäre} schon zu Hause.", "I wish I were home already.", "sein", "wuensch"],
      ["Wenn ich nicht arbeiten {müsste}, würde ich lange schlafen.", "If I didn't have to work, I would sleep late.", "müssen", "own"],
      ["→ Make it unreal: Wenn ich …, würde ich …", "Ich habe keine Zeit. Ich lerne nicht Spanisch.", ["Wenn ich Zeit hätte, würde ich Spanisch lernen.", "Ich würde Spanisch lernen, wenn ich Zeit hätte."], "wenn", "I have no time. I'm not learning Spanish."],
      ["→ Make it unreal: Wenn ich …, würde ich …", "Ich bin nicht reich. Ich kaufe kein Haus.", ["Wenn ich reich wäre, würde ich ein Haus kaufen.", "Ich würde ein Haus kaufen, wenn ich reich wäre."], "wenn", "I'm not rich. I'm not buying a house."],
      ["→ Give advice: An deiner Stelle …", "Geh zum Arzt!", ["An deiner Stelle würde ich zum Arzt gehen."], "stelle", "Go to the doctor!"],
    ],
  };
  C.ORDER.irreal = [
    ["If you had time, we could go to the cinema.", "wenn|du|Zeit|*hättest,|*könnten|wir|ins Kino gehen", "."],
    ["If I were rich, I would buy a house.", "wenn|ich|reich|*wäre,|*würde|ich ein Haus|*kaufen", "."],
    ["If the weather were nice, we would go swimming.", "wenn|das Wetter|schön|*wäre,|*würden|wir|schwimmen gehen", "."],
    ["If I were you, I would talk to him.", "an deiner Stelle|*würde|ich|mit ihm|*sprechen", "."],
    ["Anna wished she had more time.", "Anna|*wünschte,|sie|*hätte|mehr Zeit", "."],
    ["What would you do if you were the boss?", "was|*würdest|du|*machen,|wenn|du der Chef|*wärst", "?"],
    ["If we had a car, we could drive to the sea.", "wenn|wir|ein Auto|*hätten,|*könnten|wir ans Meer|*fahren", "."],
    ["I'd love to be on holiday now.", "ich|*wäre|jetzt|gern|im Urlaub", ".", ["ich|*wäre|gern|jetzt|im Urlaub"]],
    ["If I didn't have to work, I would love to come along.", "wenn|ich|nicht arbeiten|*müsste,|*würde|ich gern|*mitkommen", "."],
    ["If I were you, I wouldn't buy the car.", "an deiner Stelle|*würde|ich|das Auto|nicht|*kaufen", "."],
    ["We would be pleased if you came.", "wir|*würden|uns freuen,|wenn|ihr|*kommen würdet", "."],
  ];
  C.ORDER_RULE.irreal = { strict: true, text: "In the <b>wenn</b>-clause the Konjunktiv II verb (hätte, wäre, müsste) goes to the <b>end</b>. The main clause then starts with <b>würde</b> or könnte, and its infinitive closes the sentence. An deiner Stelle fills position 1, so würde follows it directly." };
  C.WRITE.push({ u: 27, task: "What would you do if you won a million euros? Write five or six sentences with Wenn ich … hätte / wäre, würde ich …, add one wish with Ich wünschte, …, and give a friend one piece of advice with An deiner Stelle …" });
  C.UNITS.push({
    u: 27, de: "Was wäre, wenn …", en: "Wishes, dreams and what-ifs (Konjunktiv II)", min: 9,
    lesson: [
      { id: "traeume", h: "Dreams, luck and money", html:
        `<p>${g("der", "Traum")} is what you dream of, ${g("der", "Wunsch")} is what you wish for. With ${g("das", "Glück")} you win; with ${g("das", "Pech")} you lose.</p>` +
        exl([["Ich träume von einer Weltreise.", "I dream of a trip round the world."], ["Zum Geburtstag wünsche ich mir ein Fahrrad.", "For my birthday I'd like a bike."], ["Das kann ich mir nicht leisten.", "I can't afford that."], ["Er hat im Lotto gewonnen. So ein Glück!", "He has won the lottery. What luck!"]]) +
        warn(`<b>Glück haben</b> is to be lucky; <b>glücklich sein</b> is to be happy. ${say("Ich hatte Glück.")} = I was lucky. ${say("Ich war glücklich.")} = I was happy.`) +
        tip(`sich wünschen and sich leisten take a <b>dative</b> reflexive pronoun, because the thing you want is already the accusative object: ich wünsche <b>mir</b> ein Fahrrad, du wünschst <b>dir</b> …, er wünscht <b>sich</b> …`) },
      { id: "konj2", h: "The Konjunktiv II: imagined, not real", html:
        `<p>Everything you have said in German so far states facts. The <b>Konjunktiv II</b> is the form for what is <b>not</b> real: wishes, dreams, what-ifs, and polite distance. You already use it: <b>ich möchte</b> and <b>ich hätte gern</b> are Konjunktiv II.</p>` +
        `<p>The recipe: take the Präteritum and add an <b>umlaut</b> (and an -e, if there isn't one).</p>` +
        tbl(["Präteritum (real past)", "Konjunktiv II (not real)", "English"], [["ich war", "ich <mark>wäre</mark>", "I would be"], ["ich hatte", "ich <mark>hätte</mark>", "I would have"], ["ich wurde", "ich <mark>würde</mark>", "I would"], ["ich konnte", "ich <mark>könnte</mark>", "I could"], ["ich musste", "ich <mark>müsste</mark>", "I would have to"], ["ich durfte", "ich <mark>dürfte</mark>", "I would be allowed to"]]) +
        tbl(["", "sein", "haben", "werden", "können"], [["ich", "wäre", "hätte", "würde", "könnte"], ["du", "wärst", "hättest", "würdest", "könntest"], ["er / sie / es", "wäre", "hätte", "würde", "könnte"], ["wir", "wären", "hätten", "würden", "könnten"], ["ihr", "wärt", "hättet", "würdet", "könntet"], ["sie / Sie", "wären", "hätten", "würden", "könnten"]]) +
        `<p>For <b>all other verbs</b>, German does what English does with 'would': <b>würde</b> in position 2 and the infinitive at the end.</p>` +
        brk(["Position 1", "würde", "Middle", "End"], ["x", "v", "x", "e"], [["Ich", "würde", "gern mehr", "reisen."], ["Wir", "würden", "ein Haus am Meer", "kaufen."]]) +
        warn(`Don't use würde with sein, haben and the modal verbs: say <b>ich wäre</b> (not würde sein), <b>ich hätte</b> (not würde haben), <b>ich könnte</b> (not würde können). sollte and wollte stay as they are, with no umlaut.`) },
      { id: "irreal", h: "Wenn ich Zeit hätte, würde ich …", html:
        `<p>With <b>wenn</b> you can talk about a real possibility or about something purely imagined. The verb form shows which one you mean:</p>` +
        tbl(["", "German", "what it tells you"], [["real", say("Wenn ich Zeit habe, komme ich."), "It may well happen."], ["not real", say("Wenn ich Zeit hätte, würde ich kommen."), "But I don't have time."]]) +
        `<p>English shifts the if-clause into the past (if I <i>had</i> time) and uses 'would' only in the other half. German uses the Konjunktiv II in <b>both</b> halves, because neither of them is real.</p>` +
        brk(["wenn-clause: verb at the end", "Verb", "Middle", "End"], ["x", "v", "x", "e"], [["Wenn ich reich <b>wäre</b>,", "würde", "ich ein Haus", "kaufen."], ["Wenn wir ein Auto <b>hätten</b>,", "könnten", "wir ans Meer", "fahren."]]) +
        `<p>The same forms make <b>wishes</b>:</p>` +
        exl([["Ich wäre jetzt gern am Meer.", "I'd love to be by the sea now."], ["Ich hätte gern mehr Zeit.", "I'd like to have more time."], ["Ich wünschte, ich könnte fliegen.", "I wish I could fly."], ["Wenn ich doch nur mehr Geld hätte!", "If only I had more money!"]]) },
      { id: "rat", h: "Advice and polite requests", html:
        `<p>Because the Konjunktiv II keeps reality at a distance, it also makes advice and requests sound <b>softer</b>. Compare the order ${say("Geh zum Arzt!")} with:</p>` +
        exl([["An deiner Stelle würde ich zum Arzt gehen.", "If I were you, I would go to the doctor."], ["Du solltest zum Arzt gehen.", "You should go to the doctor."], ["Du könntest auch erst in der Apotheke fragen.", "You could also ask at the pharmacy first."]]) +
        `<p><b>An deiner Stelle</b> means 'in your place'. It fills position 1, so <b>würde</b> comes straight after it. Politely: an Ihrer Stelle.</p>` +
        `<p>And it turns a demand into a polite request:</p>` +
        tbl(["direct", "polite (Konjunktiv II)"], [["Können Sie mir helfen?", say("Könnten Sie mir helfen?")], ["Machen Sie bitte das Fenster zu!", say("Würden Sie bitte das Fenster zumachen?")], ["Ich will einen Kaffee.", say("Ich hätte gern einen Kaffee.")]]) },
    ],
  });
})(typeof window !== "undefined" ? window : globalThis);

// ---------- units 28–31 (in their own scope, so their helper names can't clash with the ones above) ----------
(function (root) {
  "use strict";
  const C = root.DH_CONTENT;
  const { say, g, exl, tbl, brk, tip, warn, N, Vb, W, P } = C.H;
  // the same note for several forms of a word, for the "opt" explanations of a bank
  const optOf = (forms, note) => Object.fromEntries(forms.split(" ").map((f) => [f, note]));

  // ====================================================================================================
  // Unit 28 — Umwelt & Technik
  // ====================================================================================================
  N(28, "die Umwelt", "/", "environment", "abs", { r: "comp", b: "die Welt", note: "um (around) + die Welt (the world): the world around us.", ex: ["Wir müssen die Umwelt schützen.", "We have to protect the environment."] });
  N(28, "die Energie", "-n", "energy", "abs", { r: "ie", ex: ["Im Winter brauchen wir mehr Energie.", "In winter we need more energy."] });
  N(28, "der Strom", "/", "electricity, power", "abs", { note: "Also a large river (plural die Ströme). As electricity it has no plural.", ex: ["Der Strom ist teuer geworden.", "Electricity has become expensive."] });
  N(28, "der Müll", "/", "rubbish, waste", "abs", { ex: ["Der Müll wird am Montag abgeholt.", "The rubbish is collected on Monday."] });
  N(28, "das Klima", "/", "climate", "abs", { note: "Words from Greek that end in -ma are neuter: das Klima, das Thema, das Drama.", ex: ["Das Klima wird wärmer.", "The climate is getting warmer."] });
  N(28, "der Klimawandel", "/", "climate change", "abs", { r: "comp", b: "der Wandel", ex: ["Der Klimawandel ist ein großes Problem.", "Climate change is a big problem."] });
  N(28, "die Natur", "/", "nature", "abs", { r: "ur", ex: ["Am Wochenende sind wir gern in der Natur.", "At the weekend we like being out in nature."] });
  N(28, "die Verschmutzung", "-en", "pollution", "abs", { r: "ung", ex: ["Die Verschmutzung ist in großen Städten ein Problem.", "Pollution is a problem in big cities."] });
  N(28, "das Gerät", "-e", "device, appliance", "thing", { r: "ge", ex: ["Das Gerät ist schon wieder kaputt.", "The device is broken yet again."] });
  N(28, "der Bildschirm", "-e", "screen", "thing", { r: "comp", b: "der Schirm", ex: ["Der Bildschirm ist zu dunkel.", "The screen is too dark."] });
  N(28, "die Technik", "-en", "technology; technique", "abs", { r: "ik", ex: ["Die Technik ändert sich sehr schnell.", "Technology changes very quickly."] });
  N(28, "die Datei", "-en", "file (on a computer)", "abs", { r: "ei", ex: ["Die Datei ist zu groß für eine E-Mail.", "The file is too big for an email."] });
  N(28, "das Passwort", "¨-er", "password", "abs", { r: "comp", b: "das Wort", ex: ["Ich habe mein Passwort vergessen.", "I've forgotten my password."] });
  N(28, "die Erfindung", "-en", "invention", "abs", { r: "ung", ex: ["Das Fahrrad ist eine deutsche Erfindung.", "The bicycle is a German invention."] });
  N(28, "der Akku", "-s", "(rechargeable) battery", "thing", { note: "Short for der Akkumulator.", ex: ["Der Akku hält nur zwei Stunden.", "The battery only lasts two hours."] });
  N(28, "das Pfand", "/", "deposit (on bottles and cans)", "abs", { note: "In Germany you pay a deposit on most bottles and cans and get it back when you return them.", ex: ["Auf der Flasche ist Pfand.", "There's a deposit on the bottle."] });
  Vb(28, "trennen", "to separate, to sort", { pp: "getrennt", c: "den Müll", ex: ["In Deutschland trennt man den Müll.", "In Germany people sort their rubbish."] });
  Vb(28, "verbrauchen", "to use up, to consume", { pp: "verbraucht", c: "viel Strom", ex: ["Der alte Kühlschrank verbraucht viel Strom.", "The old fridge uses a lot of electricity."] });
  Vb(28, "schützen", "to protect", { pp: "geschützt", c: "die Umwelt", ex: ["Wir schützen die Natur.", "We protect nature."] });
  Vb(28, "wegwerfen", "to throw away", { sep: "weg", k: "e>i", pp: "weggeworfen", pt: "warf", c: "nichts", ex: ["Wirf die Flasche nicht weg!", "Don't throw the bottle away!"] });
  Vb(28, "recyceln", "to recycle", { pp: "recycelt", nc: 1, np: 1, note: "From English, but conjugated the German way: ich recycle (also recycele), du recycelst. The participle has no ge-: recycelt.", ex: ["Wir recyceln Papier und Glas.", "We recycle paper and glass."] });
  Vb(28, "erfinden", "to invent", { pp: "erfunden", pt: "erfand", c: "ein neues Spiel", ex: ["Wer hat das Telefon erfunden?", "Who invented the telephone?"] });
  Vb(28, "herunterladen", "to download", { sep: "herunter", k: "a>ä", pp: "heruntergeladen", pt: "lud", c: "die Datei", note: "In everyday speech often shortened to runterladen.", ex: ["Ich lade die App herunter.", "I'm downloading the app."] });
  Vb(28, "speichern", "to save (a file)", { pp: "gespeichert", c: "die Datei", ex: ["Hast du die Datei gespeichert?", "Did you save the file?"] });
  W(28, "umweltfreundlich", "environmentally friendly", { ex: ["Das Fahrrad ist umweltfreundlich.", "The bicycle is environmentally friendly."] });
  W(28, "erneuerbar", "renewable", { ex: ["Energie aus Sonne und Wind ist erneuerbar.", "Energy from sun and wind is renewable."] });
  W(28, "schädlich", "harmful", { ex: ["Plastik ist schädlich für die Umwelt.", "Plastic is harmful to the environment."] });
  W(28, "digital", "digital", { ex: ["Heute ist fast alles digital.", "Today almost everything is digital."] });
  P(28, "Der Akku ist leer.", "The battery is dead.", { note: "Literally 'The battery is empty.'", ex: ["Hast du ein Ladekabel? Der Akku ist leer.", "Do you have a charging cable? The battery is dead."] });
  P(28, "Ich habe kein Netz.", "I have no signal.", { note: "das Netz = the network. You can also say: Ich habe keinen Empfang.", ex: ["Hier im Keller habe ich kein Netz.", "Down here in the cellar I have no signal."] });

  C.SKILLS.push(
    { id: "passiv", u: 28, title: "The passive: wird gemacht, wurde gemacht", concepts: ["passiv"], a: "passiv",
      sum: `When the action matters more than who does it, German uses the passive: a form of <b>werden</b> in the verb position and the <b>past participle</b> at the end. Der Müll <mark>wird</mark> getrennt. For the past only werden changes: Das Haus <mark>wurde</mark> 1950 gebaut. The doer can be added with von + dative.` },
    { id: "passivmodal", u: 28, title: "Passive with modal verbs: muss gemacht werden", concepts: ["passivmodal"], a: "passivmodal",
      sum: `With a modal verb, the modal is conjugated and the passive waits at the end as participle + <b>werden</b>: Der Müll <mark>muss</mark> getrennt <mark>werden</mark>. The modal says what must, can or may happen, and werden never changes, because it is an infinitive here.` },
  );
  Object.assign(C.CONCEPTS, {
    passiv: { label: "Passive (wird / wurde + participle)", u: 28, a: "passiv" },
    passivmodal: { label: "Passive with modal verbs", u: 28, a: "passivmodal" },
  });
  C.BANK.passiv = {
    title: "Passive: fill in the gap", ctitle: "Passive: which one fits?",
    why: {
      pres: "The passive is <b>werden + past participle</b>. The subject is one thing, so werden becomes <b>wird</b>, and the participle goes to the very end.",
      plural: "The subject of a passive sentence decides the form of werden. Here the subject is plural, so you need <b>werden</b>.",
      past: "For the past only werden changes: <b>wurde</b> + participle. The year or the time word shows that it's over.",
      pastpl: "Past passive with a plural subject: <b>wurden</b> + participle.",
      part: "werden holds the verb position, and the main verb goes to the end as a <b>past participle</b>, the same form you know from the Perfekt.",
      von: "The doer is optional in the passive. If you name it, use <b>von + dative</b>: von einer Ärztin, von einem Techniker.",
      rw: "The accusative object of the active sentence becomes the <b>subject</b> of the passive one, so it moves into the nominative (den Müll → der Müll). <b>man</b> simply disappears: the passive already says that it doesn't matter who does it.",
      rwpast: "Keep the tense. The active verb is in the Präteritum, so the passive needs <b>wurde</b> + participle. The object becomes the subject, and man disappears.",
      rwvon: "The object becomes the subject, and the old subject is added with <b>von + dative</b>: meine Schwester → von meiner Schwester.",
    },
    opt: Object.assign({},
      optOf("ist sind", "sein + participle describes a finished state (Der Müll ist getrennt = it is already sorted). For the action itself you need werden."),
      { hat: "haben + participle is the Perfekt of an active sentence: someone has done something. Here the subject doesn't act, something is done to it.",
        wird: "wird is the present tense for one thing (er / sie / es).", werden: "werden is the present tense for several things.",
        wurde: "wurde is the past tense for one thing.", wurden: "wurden is the past tense for several things.",
        bei: "bei means at someone's place or near something. The doer of a passive takes von.", mit: "mit names a tool or a means (mit dem Computer). The person who does it takes von.",
        schicken: "An infinitive can't close a passive sentence. werden needs the past participle.", schickt: "A second conjugated verb is impossible here. werden needs the past participle at the end." }),
    note: brk(["", "werden", "", "participle"], ["x", "v", "x", "e"], [["Der Müll", "wird", "am Montag", "abgeholt."], ["Das Haus", "wurde", "1950", "gebaut."]]),
    items: [
      ["In Deutschland ___ der Müll getrennt.", "In Germany rubbish gets sorted.", ["wird", "ist", "hat"], "pres"],
      ["Das Telefon ___ 1876 erfunden.", "The telephone was invented in 1876.", ["wurde", "wird", "hat"], "past"],
      ["Die Flaschen ___ recycelt.", "The bottles get recycled.", ["werden", "wird", "wurde"], "plural"],
      ["Das Buch wurde ___ einer Ärztin geschrieben.", "The book was written by a doctor.", ["von", "bei", "mit"], "von"],
      ["Hier ___ ein neues Krankenhaus gebaut.", "A new hospital is being built here.", ["wird", "werden", "hat"], "pres"],
      ["Die E-Mail wurde gestern ___.", "The email was sent yesterday.", ["geschickt", "schicken", "schickt"], "part"],
      ["Früher ___ mehr Papier verbraucht.", "In the past more paper was used.", ["wurde", "wird", "wurden"], "past"],
      ["Der Müll {wird} jeden Montag abgeholt.", "The rubbish is collected every Monday.", "werden, present", "pres"],
      ["Die Geräte {werden} in China produziert.", "The devices are produced in China.", "werden, present", "plural"],
      ["Das Auto {wurde} 1886 erfunden.", "The car was invented in 1886.", "werden, Präteritum", "past"],
      ["Die Dateien {wurden} gestern gespeichert.", "The files were saved yesterday.", "werden, Präteritum", "pastpl"],
      ["Hier wird viel Strom {verbraucht}.", "A lot of electricity is used here.", "verbrauchen", "part"],
      ["In der Schweiz {werden} vier Sprachen gesprochen.", "Four languages are spoken in Switzerland.", "werden, present", "plural"],
      ["Der Bildschirm wurde {von} einem Techniker repariert.", "The screen was repaired by a technician.", "by", "von"],
      ["→ Put it in the passive", "Man trennt den Müll.", ["Der Müll wird getrennt."], "rw", "The rubbish is sorted."],
      ["→ Put it in the passive", "Man spricht hier Deutsch.", ["Hier wird Deutsch gesprochen.", "Deutsch wird hier gesprochen."], "rw", "German is spoken here."],
      ["→ Put it in the passive", "Man recycelt die Flaschen.", ["Die Flaschen werden recycelt."], "The object <b>die Flaschen</b> becomes the subject. It is plural, so the verb is <b>werden</b>, and man disappears.", "The bottles are recycled."],
      ["→ Put it in the passive", "Man baute das Haus 1950.", ["Das Haus wurde 1950 gebaut.", "1950 wurde das Haus gebaut."], "rwpast", "The house was built in 1950."],
      ["→ Put it in the passive and keep the doer", "Meine Schwester repariert das Fahrrad.", ["Das Fahrrad wird von meiner Schwester repariert."], "rwvon", "The bicycle is being repaired by my sister."],
      ["→ Put it in the passive", "Man öffnet das Museum um neun Uhr.", ["Das Museum wird um neun Uhr geöffnet.", "Um neun Uhr wird das Museum geöffnet."], "rw", "The museum is opened at nine o'clock."],
    ],
  };
  C.ORDER.passiv = [
    ["The rubbish is collected on Mondays.", "der Müll|*wird|montags|*abgeholt", ".", ["montags|*wird|der Müll|*abgeholt"]],
    ["The house was built in 1950.", "das Haus|*wurde|1950|*gebaut", ".", ["1950|*wurde|das Haus|*gebaut"]],
    ["German is spoken here.", "hier|*wird|Deutsch|*gesprochen", ".", ["Deutsch|*wird|hier|*gesprochen"]],
    ["The file was not saved.", "die Datei|*wurde|nicht|*gespeichert", "."],
    ["The devices are produced in China.", "die Geräte|*werden|in China|*produziert", ".", ["in China|*werden|die Geräte|*produziert"]],
    ["The book was written by a doctor.", "das Buch|*wurde|von einer Ärztin|*geschrieben", "."],
    ["Is the rubbish sorted here?", "*wird|der Müll|hier|*getrennt", "?", ["*wird|hier|der Müll|*getrennt"]],
    ["When was the telephone invented?", "wann|*wurde|das Telefon|*erfunden", "?"],
    ["A lot of energy is used in winter.", "im Winter|*wird|viel Energie|*verbraucht", ".", ["viel Energie|*wird|im Winter|*verbraucht"]],
    ["The bottles are recycled.", "die Flaschen|*werden|*recycelt", "."],
    ["The computer was repaired yesterday.", "der Computer|*wurde|gestern|*repariert", ".", ["gestern|*wurde|der Computer|*repariert"]],
    ["The windows are cleaned every week.", "die Fenster|*werden|jede Woche|*geputzt", ".", ["jede Woche|*werden|die Fenster|*geputzt"]],
  ];
  C.ORDER_RULE.passiv = "In the passive the form of <b>werden</b> (wird, werden, wurde) stands where the conjugated verb always stands: second, or first in a yes/no question. The <b>past participle</b> goes to the very end, and everything else sits between the two.";
  C.BANK.passivmodal = {
    title: "Passive with a modal verb: fill in the gap", ctitle: "Passive with a modal verb: which one fits?",
    why: {
      end: "With a modal verb the passive needs two words at the end: the <b>participle</b> and then <b>werden</b>. werden is an infinitive here and never changes, because the modal is the conjugated verb.",
      modal: "The <b>modal verb</b> is the conjugated verb: it agrees with the subject and stands in position 2. The participle and werden wait at the end.",
      part: "Right before werden the main verb is a <b>past participle</b>: muss <i>bezahlt</i> werden. An infinitive there would not be a passive.",
      order: "The modal is conjugated in position 2, and the order at the end is fixed: first the <b>participle</b>, then <b>werden</b>.",
      rw: "The object becomes the subject and man disappears. The modal stays conjugated in position 2, and the infinitive turns into participle + <b>werden</b> at the end.",
    },
    opt: {
      wird: "wird is a conjugated form. The modal verb is already conjugated, so werden stays in the infinitive.",
      sein: "sein + participle would describe a finished state. The action needs werden.",
      können: "können is a plural form, but the subject is one thing.", kann: "kann is singular, but the subject is plural.", könnt: "könnt belongs to ihr.",
      hat: "haben + participle would be the Perfekt of an active sentence.",
      rauchen: "Before werden the passive needs the past participle, not the infinitive.", bezahlen: "Before werden the passive needs the past participle, not the infinitive.",
      raucht: "A conjugated verb can't stand there. Before werden you need the participle.",
      "zu bezahlen": "There is no zu after a modal verb, and the passive needs the participle.",
      "muss werden geändert": "The two verbs at the end have a fixed order: participle first, then werden.",
      "wird müssen geändert": "The modal verb is the conjugated verb in position 2. werden goes to the very end as an infinitive.",
      "wegwerfen werden": "Before werden the passive needs the participle: weggeworfen.",
      "werden weggeworfen": "At the end the order is participle first, then werden.",
    },
    note: brk(["", "modal", "", "participle + werden"], ["x", "v", "x", "e"], [["Der Müll", "muss", "", "getrennt werden."], ["Alte Akkus", "dürfen", "nicht", "weggeworfen werden."]]),
    items: [
      ["Der Müll muss getrennt ___.", "The rubbish has to be sorted.", ["werden", "wird", "sein"], "end"],
      ["Das Gerät ___ repariert werden.", "The device can be repaired.", ["kann", "können", "hat"], "modal"],
      ["Die Flaschen ___ recycelt werden.", "The bottles can be recycled.", ["können", "kann", "könnt"], "modal"],
      ["Hier darf nicht ___ werden.", "Smoking is not allowed here.", ["geraucht", "rauchen", "raucht"], "part"],
      ["Die Rechnung muss heute ___ werden.", "The bill has to be paid today.", ["bezahlt", "bezahlen", "zu bezahlen"], "part"],
      ["Das Passwort ___.", "The password has to be changed.", ["muss geändert werden", "muss werden geändert", "wird müssen geändert"], "order"],
      ["Alte Geräte sollen nicht ___.", "Old devices shouldn't be thrown away.", ["weggeworfen werden", "wegwerfen werden", "werden weggeworfen"], "order"],
      ["Die Umwelt muss {geschützt} werden.", "The environment must be protected.", "schützen", "part"],
      ["Das Fahrrad kann nicht mehr repariert {werden}.", "The bike can't be repaired any more.", "werden: which form?", "end"],
      ["Alte Akkus {dürfen} nicht weggeworfen werden.", "Old batteries must not be thrown away.", "dürfen", "modal"],
      ["Die Datei {muss} zuerst gespeichert werden.", "The file has to be saved first.", "müssen", "modal"],
      ["Das Fahrrad {konnte} leider nicht repariert werden.", "Unfortunately the bike couldn't be repaired.", "können, Präteritum", "For the past only the modal changes: <b>konnte</b>. The participle and werden stay exactly as they are."],
      ["Hier {darf} nicht geparkt {werden}.", "No parking here.", "dürfen + werden", "Signs often use a passive with no subject at all. The verb is then in the er / sie / es form: <b>darf</b>. At the end come the participle and <b>werden</b>."],
      ["Das Licht kann am Abend {ausgeschaltet} werden.", "The light can be switched off in the evening.", "ausschalten", "part"],
      ["→ Put it in the passive", "Man muss den Müll trennen.", ["Der Müll muss getrennt werden."], "rw", "The rubbish has to be sorted."],
      ["→ Put it in the passive", "Man kann die Flaschen recyceln.", ["Die Flaschen können recycelt werden."], "The object <b>die Flaschen</b> becomes the subject. It is plural, so the modal changes with it: kann → <b>können</b>. The infinitive recyceln turns into recycelt werden.", "The bottles can be recycled."],
      ["→ Put it in the passive", "Man darf hier nicht rauchen.", ["Hier darf nicht geraucht werden.", "Es darf hier nicht geraucht werden."], "The active sentence has no object, so the passive has no subject. The sentence starts with hier (or with an empty es), and the modal stays in the er / sie / es form: darf … geraucht werden.", "Smoking is not allowed here."],
      ["→ Put it in the passive", "Man muss die Rechnung bis Freitag bezahlen.", ["Die Rechnung muss bis Freitag bezahlt werden.", "Bis Freitag muss die Rechnung bezahlt werden."], "rw", "The bill has to be paid by Friday."],
      ["→ Put it in the passive", "Man kann das Handy reparieren.", ["Das Handy kann repariert werden."], "rw", "The phone can be repaired."],
      ["→ Put it in the passive", "Man soll die Umwelt schützen.", ["Die Umwelt soll geschützt werden."], "rw", "The environment should be protected."],
    ],
  };
  C.WRITE.push({ u: 28, task: "Describe what happens to rubbish and old devices where you live, using the passive: what is sorted, collected, recycled or thrown away? Then write three rules with a modal verb (… muss getrennt werden, … darf nicht weggeworfen werden)." });
  C.UNITS.push({
    u: 28, de: "Umwelt & Technik", en: "The environment, devices and the passive", min: 9,
    lesson: [
      { id: "umwelt", h: "Environment and technology", html:
        tbl(["der", "die", "das"], [
          [g("der", "Müll"), g("die", "Umwelt"), g("das", "Klima")], [g("der", "Strom"), g("die", "Energie"), g("das", "Gerät")],
          [g("der", "Akku"), g("die", "Natur"), g("das", "Passwort")], [g("der", "Bildschirm"), g("die", "Datei"), g("das", "Pfand")],
        ]) +
        `<p>These words like to travel in pairs. Learn the noun together with its verb:</p>` +
        exl([["den Müll trennen", "to sort the rubbish"], ["Energie sparen", "to save energy"], ["Strom verbrauchen", "to use electricity"], ["die Umwelt schützen", "to protect the environment"], ["eine Datei herunterladen und speichern", "to download and save a file"]]) +
        `<p>${g("das", "Klima")} ends in -a and is still neuter: words from Greek that end in -ma always are (das Klima, das Thema, das Drama). ${g("die", "Umwelt")} is a compound of um (around) and ${g("die", "Welt")} (world), so it is feminine like its last part.</p>` +
        tip(`In Germany most bottles and cans carry ${say("Pfand")}, a deposit of 8 to 25 cents that you get back at a machine in the supermarket. And rubbish is sorted into several bins: paper, packaging, organic waste, glass and the rest.`) },
      { id: "passiv", h: "The passive: when the action matters, not the person", html:
        `<p>In an active sentence the subject does something: ${say("Die Stadt holt den Müll ab.")} Often you don't know who does it, or it simply doesn't matter. Then German, like English, turns the sentence around and makes the thing that is acted on the subject: ${say("Der Müll wird abgeholt.")}</p>` +
        brk(["position 1", "werden", "middle", "participle"], ["x", "v", "x", "e"], [["Der Müll", "wird", "am Montag", "abgeholt."], ["Die Flaschen", "werden", "", "recycelt."], ["Hier", "wird", "Deutsch", "gesprochen."]]) +
        `<p>English builds its passive with <i>to be</i> (is collected). German uses <b>werden</b>, because werden describes a process: something is <i>getting</i> done. The second half is the past participle you already know from the Perfekt, and it sits in the same place: at the very end.</p>` +
        tbl(["", "Aktiv", "Passiv"], [
          ["someone acts on a thing", say("Man trennt den Müll."), say("Der Müll wird getrennt.")],
          ["several things", say("Man recycelt die Flaschen."), say("Die Flaschen werden recycelt.")],
        ]) +
        `<p>Two things happen in the change. The accusative object (<b>den</b> Müll) becomes the subject and moves into the nominative (<b>der</b> Müll), and the verb now agrees with it: wird for one thing, werden for several. The old subject disappears.</p>` +
        warn(`Don't build it with sein. ${say("Der Müll ist getrennt.")} describes the result: it's already sorted. ${say("Der Müll wird getrennt.")} describes the action.`) +
        tip(`In conversation, <b>man</b> + an active verb says the same thing: Man trennt den Müll. Signs, news, instructions, recipes and descriptions of how things are made prefer the passive.`) },
      { id: "passivpast", h: "Yesterday's passive, and who did it", html:
        `<p>For the past, the passive nearly always uses the Präteritum of werden. Nothing else changes: the participle stays at the end.</p>` +
        tbl(["", "Präsens", "Präteritum"], [["er / sie / es", "wird", "<mark>wurde</mark>"], ["sie (plural)", "werden", "<mark>wurden</mark>"], ["ich", "werde", "<mark>wurde</mark>"], ["du", "wirst", "<mark>wurdest</mark>"]]) +
        exl([["Das Telefon wurde 1876 erfunden.", "The telephone was invented in 1876."], ["Die Häuser wurden 1950 gebaut.", "The houses were built in 1950."], ["Wann wurdest du geboren? — Ich wurde 1995 geboren.", "When were you born? — I was born in 1995."]]) +
        `<p>If you do want to name the doer, add it with <b>von + dative</b>, just like English <i>by</i>:</p>` +
        exl([["Das Buch wurde von einer Ärztin geschrieben.", "The book was written by a doctor."], ["Die Kinder werden von der Oma abgeholt.", "The children are picked up by their grandma."]]) +
        warn(`werden now has three jobs, and what follows tells you which one it is. With an adjective or noun it means to become: ${say("Es wird kalt.")} With an infinitive it's the future: ${say("Ich werde kommen.")} With a participle it's the passive: ${say("Es wird gemacht.")}`) +
        tip(`In spoken German you'll also hear the Perfekt of the passive: ${say("Das Auto ist repariert worden.")} Note <b>worden</b>, without ge-. For your own sentences, wurde + participle is all you need.`) },
      { id: "passivmodal", h: "muss gemacht werden: the passive with modal verbs", html:
        `<p>Rules and possibilities need a modal verb. The modal is conjugated and takes position 2. The passive moves to the end as a pair: first the participle, then <b>werden</b> as an infinitive, which never changes.</p>` +
        brk(["position 1", "modal", "middle", "participle + werden"], ["x", "v", "x", "e"], [["Der Müll", "muss", "", "getrennt werden."], ["Alte Akkus", "dürfen", "nicht", "weggeworfen werden."], ["Das Gerät", "kann", "noch", "repariert werden."]]) +
        `<p>Compare it with the active sentence: ${say("Man muss den Müll trennen.")} becomes ${say("Der Müll muss getrennt werden.")} The infinitive trennen simply turns into its passive form, getrennt werden.</p>` +
        exl([["Die Rechnung muss bis Freitag bezahlt werden.", "The bill has to be paid by Friday."], ["Kann das recycelt werden?", "Can that be recycled?"], ["Das Fahrrad konnte nicht repariert werden.", "The bike couldn't be repaired."]]) +
        tip(`Signs love this pattern with no subject at all: ${say("Hier darf nicht geraucht werden.")} (No smoking here.) ${say("Hier darf nicht geparkt werden.")} (No parking here.)`) },
    ],
  });

  // ====================================================================================================
  // Unit 29 — Ziele
  // ====================================================================================================
  N(29, "das Ziel", "-e", "goal, aim; destination", "abs", { ex: ["Mein Ziel ist die B1-Prüfung im Sommer.", "My goal is the B1 exam in the summer."] });
  N(29, "die Erfahrung", "-en", "experience", "abs", { r: "ung", ex: ["Ich habe viel Erfahrung mit Kindern.", "I have a lot of experience with children."] });
  N(29, "die Bewerbung", "-en", "(job) application", "abs", { r: "ung", ex: ["Ich schicke die Bewerbung heute ab.", "I'm sending off the application today."] });
  N(29, "der Lebenslauf", "¨-e", "CV, résumé", "abs", { r: "comp", b: "der Lauf", note: "Literally 'the run of life'.", ex: ["Der Lebenslauf darf nicht zu lang sein.", "The CV must not be too long."] });
  N(29, "das Vorstellungsgespräch", "-e", "job interview", "abs", { r: "comp", b: "das Gespräch", note: "sich vorstellen = to introduce yourself, das Gespräch = the conversation.", ex: ["Morgen habe ich ein Vorstellungsgespräch.", "I have a job interview tomorrow."] });
  N(29, "der Erfolg", "-e", "success", "abs", { ex: ["Der Erfolg kommt nicht von allein.", "Success doesn't come by itself."] });
  N(29, "die Fähigkeit", "-en", "ability, skill", "abs", { r: "keit", ex: ["Zuhören ist eine wichtige Fähigkeit.", "Listening is an important skill."] });
  N(29, "die Kenntnis", "-se", "knowledge (of a subject)", "abs", { r: "ex-nis", note: "Mostly used in the plural: gute Deutschkenntnisse, Computerkenntnisse.", ex: ["Für die Stelle braucht man gute Kenntnisse in Englisch.", "For the job you need a good knowledge of English."] });
  N(29, "die Herausforderung", "-en", "challenge", "abs", { r: "ung", ex: ["Die neue Arbeit ist eine Herausforderung.", "The new job is a challenge."] });
  N(29, "der Fortschritt", "-e", "progress", "abs", { note: "Often in the plural: Fortschritte machen = to make progress.", ex: ["Du machst große Fortschritte!", "You're making great progress!"] });
  N(29, "die Karriere", "-n", "career", "abs", { r: "e", ex: ["Die Karriere ist ihm sehr wichtig.", "His career is very important to him."] });
  N(29, "der Bewerber", "-", "applicant", "person", { r: "er", ex: ["Der Bewerber kommt um zehn Uhr.", "The applicant is coming at ten o'clock."] });
  N(29, "der Abschluss", "¨-e", "degree, qualification; end", "abs", { ex: ["Sie hat einen Abschluss in Medizin.", "She has a degree in medicine."] });
  N(29, "das Wissen", "/", "knowledge (everything you know)", "abs", { r: "inf", ex: ["Sein Wissen über Musik ist groß.", "His knowledge of music is great."] });
  Vb(29, "versuchen", "to try", { pp: "versucht", c: "es noch einmal", ex: ["Ich versuche, jeden Tag ein bisschen zu lernen.", "I try to study a little every day."] });
  Vb(29, "erreichen", "to reach, to achieve", { pp: "erreicht", c: "das Ziel", ex: ["Mit viel Arbeit erreichst du dein Ziel.", "With a lot of work you'll reach your goal."] });
  Vb(29, "beschließen", "to decide, to resolve", { pp: "beschlossen", pt: "beschloss", c: "das allein", note: "Often with zu + infinitive: Ich habe beschlossen, mehr Sport zu machen.", ex: ["Wir beschließen, früher aufzustehen.", "We resolve to get up earlier."] });
  Vb(29, "aufhören", "to stop (doing something)", { sep: "auf", pp: "aufgehört", c: "um fünf Uhr", note: "With zu + infinitive: Hör auf zu rauchen!", ex: ["Der Regen hört nicht auf.", "The rain isn't stopping."] });
  Vb(29, "schaffen", "to manage, to get done", { pp: "geschafft", c: "das allein", note: "Du schaffst das! = You can do it!", ex: ["Schaffst du das bis morgen?", "Can you get that done by tomorrow?"] });
  Vb(29, "verbessern", "to improve; to correct", { pp: "verbessert", c: "den Text", ex: ["Ich möchte mein Deutsch verbessern.", "I'd like to improve my German."] });
  Vb(29, "sich vorbereiten", "to prepare (yourself)", { sep: "vor", pp: "vorbereitet", note: "sich vorbereiten auf + Akkusativ. The participle has no ge-, because bereiten already carries the prefix be-.", ex: ["Ich bereite mich auf das Gespräch vor.", "I'm preparing for the interview."] });
  W(29, "erfolgreich", "successful", { ex: ["Die Firma ist sehr erfolgreich.", "The company is very successful."] });
  W(29, "beruflich", "professional(ly), for work", { ex: ["Ich bin beruflich oft in Wien.", "I'm often in Vienna for work."] });
  W(29, "ehrgeizig", "ambitious", { ex: ["Sie ist jung und ehrgeizig.", "She is young and ambitious."] });
  W(29, "damit", "so that", { note: "A connector for purpose when the two parts have different subjects. The verb goes to the end.", ex: ["Ich spreche langsam, damit du mich verstehst.", "I speak slowly so that you understand me."] });
  P(29, "Ich gebe mein Bestes.", "I'll do my best.", { ex: ["Die Prüfung ist schwer, aber ich gebe mein Bestes.", "The exam is hard, but I'll do my best."] });

  C.SKILLS.push(
    { id: "zuinf", u: 29, title: "Infinitive with zu", concepts: ["zuinf"], a: "zuinf",
      sum: `After verbs, nouns and adjectives that announce a second action (versuchen, vergessen, Lust haben, es ist wichtig), that action goes to the end as <b>zu + infinitive</b>: Ich versuche, mehr <mark>zu lernen</mark>. In separable verbs zu slips in between: <mark>anzurufen</mark>. Modal verbs are the exception: they never take zu.` },
    { id: "umzu", u: 29, title: "Purpose: um … zu and damit", concepts: ["umzu"], a: "umzu",
      sum: `To say what something is for, use <b>um … zu + infinitive</b> when both actions have the same subject: Ich lerne Deutsch, <mark>um</mark> in Berlin <mark>zu</mark> arbeiten. If the second action has a different subject, it needs a full clause with <b>damit</b> and the verb at the end.` },
  );
  Object.assign(C.CONCEPTS, {
    zuinf: { label: "Infinitive with zu", u: 29, a: "zuinf" },
    umzu: { label: "Purpose: um … zu / damit", u: 29, a: "umzu" },
  });
  const BARE = "A plain infinitive only follows modal verbs and a few others like gehen, lassen and bleiben. Here you need zu.";
  const PARTIC = "That's the past participle, which belongs to the Perfekt with haben or sein.";
  const ZUSEP = "zu can't stand in front of a separable verb. It goes inside the word, between the prefix and the verb.";
  C.BANK.zuinf = {
    title: "With zu or without? Fill in the verb", ctitle: "zu or no zu?",
    why: {
      zu: "The first part announces a second action (versuchen, hoffen, aufhören, Lust haben, Zeit haben, es ist wichtig …). That action goes to the end as <b>zu + infinitive</b>.",
      modal: "Modal verbs (können, müssen, wollen, dürfen, sollen, möchten) take the plain infinitive at the end, <b>never with zu</b>.",
      sepzu: "With a separable verb, zu goes <b>between the prefix and the verb</b>, written as one word: an|zu|rufen, auf|zu|stehen, aus|zu|machen.",
      gehen: "After <b>gehen</b> (as after modal verbs, lassen, bleiben, sehen and hören) the infinitive stands <b>without zu</b>: schwimmen gehen, einkaufen gehen.",
      rw: "The second action moves behind the comma: first everything that belongs to it, then <b>zu + infinitive</b> at the very end.",
      rwsep: "The second action moves behind the comma with its verb last. The verb is separable, so zu goes inside it.",
    },
    opt: Object.assign({},
      optOf("lernen gehen sein bekommen", BARE),
      optOf("gelernt gegangen gearbeitet gekauft geschwommen", PARTIC),
      { "zu arbeiten": "There is no zu after a modal verb.", "zu kaufen": "There is no zu after a modal verb.", "zu schwimmen": "After gehen the infinitive has no zu.",
        "zu anrufen": ZUSEP, "zu ausmachen": ZUSEP, "zu kennenlernen": ZUSEP,
        anrufen: BARE, ausmachen: BARE, kennenlernen: BARE,
        ist: "A conjugated verb would need its own subject. Here you need zu + infinitive.", bekommt: "A conjugated verb would need its own subject. Here you need zu + infinitive." }),
    note: `<p class="muted small">zu + infinitive: after versuchen, anfangen, aufhören, vergessen, hoffen · Lust / Zeit / Angst haben · es ist wichtig / schön / leicht. No zu: after modal verbs, gehen, bleiben, lassen.</p>`,
    items: [
      ["Ich versuche, jeden Tag Deutsch ___.", "I try to study German every day.", ["zu lernen", "lernen", "gelernt"], "zu"],
      ["Ich muss heute lange ___.", "I have to work late today.", ["arbeiten", "zu arbeiten", "gearbeitet"], "modal"],
      ["Hast du Lust, ins Kino ___?", "Do you feel like going to the cinema?", ["zu gehen", "gehen", "gegangen"], "zu"],
      ["Ich habe keine Zeit, dich ___.", "I have no time to call you.", ["anzurufen", "zu anrufen", "anrufen"], "sepzu"],
      ["Es ist wichtig, pünktlich ___.", "It's important to be on time.", ["zu sein", "sein", "ist"], "zu"],
      ["Wir wollen nächstes Jahr ein Haus ___.", "We want to buy a house next year.", ["kaufen", "zu kaufen", "gekauft"], "modal"],
      ["Vergiss nicht, das Licht ___!", "Don't forget to switch off the light!", ["auszumachen", "zu ausmachen", "ausmachen"], "sepzu"],
      ["Ich gehe heute Abend ___.", "I'm going swimming tonight.", ["schwimmen", "zu schwimmen", "geschwommen"], "gehen"],
      ["Es macht Spaß, neue Leute ___.", "It's fun to meet new people.", ["kennenzulernen", "zu kennenlernen", "kennenlernen"], "sepzu"],
      ["Er hofft, die Stelle ___.", "He hopes to get the job.", ["zu bekommen", "bekommen", "bekommt"], "zu"],
      ["Ich habe beschlossen, mich bei der Firma {zu bewerben}.", "I have decided to apply to the company.", "sich bewerben", "zu"],
      ["Er hat aufgehört {zu rauchen}.", "He has stopped smoking.", "rauchen", "zu"],
      ["Hast du Zeit, mir {zu helfen}?", "Do you have time to help me?", "helfen", "zu"],
      ["Sie hat vor, im Sommer {umzuziehen}.", "She plans to move in the summer.", "umziehen", "sepzu"],
      ["Ich versuche, früher {aufzustehen}.", "I'm trying to get up earlier.", "aufstehen", "sepzu"],
      ["Wir haben vergessen, das Fenster {zuzumachen}.", "We forgot to close the window.", "zumachen", "<b>zumachen</b> (to close) is separable: zu + machen. The zu of the infinitive goes between the prefix and the verb, so you get zu twice: <b>zu|zu|machen</b>."],
      ["Kannst du mir bitte {helfen}?", "Can you help me, please?", "helfen: with zu or without?", "modal"],
      ["→ Complete the sentence with zu + infinitive", "Ich habe keine Lust, … (heute kochen)", ["Ich habe keine Lust, heute zu kochen."], "rw", "I don't feel like cooking today."],
      ["→ Complete the sentence with zu + infinitive", "Es ist schön, … (dich wiedersehen)", ["Es ist schön, dich wiederzusehen."], "rwsep", "It's nice to see you again."],
      ["→ Complete the sentence with zu + infinitive", "Wir hoffen, … (bald eine Wohnung finden)", ["Wir hoffen, bald eine Wohnung zu finden."], "rw", "We hope to find a flat soon."],
    ],
  };
  C.BANK.umzu = {
    title: "What for? Fill in the gap", ctitle: "um … zu, damit, ohne or statt?",
    why: {
      same: "Both actions have the <b>same subject</b>, so the purpose can be a short <b>um … zu + infinitive</b> part with no subject of its own.",
      diff: "The second action has a <b>different subject</b>, so um … zu is impossible. You need <b>damit</b> + subject + … + conjugated verb at the end.",
      full: "The part after the gap has its own subject and a conjugated verb at the end. That is a full subordinate clause, so the connector is <b>damit</b>. um would need zu + infinitive and no subject.",
      ohne: "<b>ohne … zu</b> + infinitive = without doing something. It is built exactly like um … zu.",
      statt: "<b>statt … zu</b> (or anstatt … zu) + infinitive = instead of doing something. It is built exactly like um … zu.",
      zuend: "In an um … zu part the verb comes last, as <b>zu + infinitive</b>.",
      rw: "Both sentences have the same subject, so use um … zu. The subject and the modal verb (wollen, möchten) are dropped, because um … zu already expresses the intention, and the main verb goes to the end with zu.",
      rwdamit: "The two sentences have different subjects, so the purpose needs <b>damit</b>. The clause keeps its subject, and the conjugated verb goes to the end.",
    },
    opt: Object.assign({},
      optOf("um Um", "um … zu means 'in order to' and has no subject of its own."),
      optOf("damit Damit", "damit needs a full clause: its own subject and a conjugated verb at the end."),
      { weil: "weil gives a reason and needs a subject and a conjugated verb. Here there is only zu + infinitive.",
        ohne: "ohne … zu means 'without doing' and has no subject of its own.", dass: "dass needs a subject and a conjugated verb.",
        sein: "After um the verb comes last as zu + infinitive.", sind: "After um the verb comes last as zu + infinitive, not conjugated.",
        anzurufen: "zu + infinitive has no subject. After damit du … the verb must be conjugated.", "kannst anrufen": "In a damit-clause the conjugated verb goes to the very end: anrufen kannst." }),
    note: tbl(["", "subject of the second action", "ends with"], [["um … zu", "the same (not repeated)", "zu + infinitive"], ["damit", "a different one (or stated again)", "conjugated verb"]]),
    items: [
      ["Ich lerne Deutsch, ___ in Deutschland zu arbeiten.", "I'm learning German in order to work in Germany.", ["um", "damit", "weil"], "same"],
      ["Ich spreche langsam, ___ du mich verstehst.", "I speak slowly so that you understand me.", ["damit", "um", "ohne"], "diff"],
      ["Sie spart Geld, ___ ein Auto zu kaufen.", "She is saving money in order to buy a car.", ["um", "damit", "dass"], "same"],
      ["Er ging nach Hause, ___ ein Wort zu sagen.", "He went home without saying a word.", ["ohne", "um", "damit"], "ohne"],
      ["___ zu lernen, sieht er den ganzen Tag fern.", "Instead of studying, he watches TV all day.", ["Statt", "Um", "Damit"], "statt"],
      ["Ich schreibe es auf, ___ ich es nicht vergesse.", "I'm writing it down so that I don't forget it.", ["damit", "um", "ohne"], "full"],
      ["Wir nehmen ein Taxi, um pünktlich ___.", "We're taking a taxi in order to be on time.", ["zu sein", "sein", "sind"], "zuend"],
      ["Ich gebe dir meine Nummer, damit du mich ___.", "I'll give you my number so that you can call me.", ["anrufen kannst", "anzurufen", "kannst anrufen"], "damit opens a full subordinate clause with its own subject (du), so the conjugated verb goes to the very end: anrufen <b>kannst</b>. zu + infinitive only works without a subject, after um."],
      ["Ich gehe in die Stadt, {um} ein Geschenk {zu} kaufen.", "I'm going into town to buy a present.", "in order to", "same"],
      ["Er macht einen Kurs, {um} sein Deutsch {zu} verbessern.", "He's taking a course to improve his German.", "in order to", "same"],
      ["Ich erkläre es noch einmal, {damit} alle es verstehen.", "I'll explain it once more so that everyone understands it.", "um or damit?", "diff"],
      ["Er ruft an, {um} einen Termin zu machen.", "He's calling to make an appointment.", "um or damit?", "same"],
      ["Die Eltern arbeiten viel, {damit} die Kinder studieren können.", "The parents work a lot so that the children can go to university.", "um or damit?", "diff"],
      ["Er fährt los, {ohne} zu frühstücken.", "He sets off without having breakfast.", "without", "ohne"],
      ["{Statt|Anstatt} zu arbeiten, spielt er am Computer.", "Instead of working, he plays on the computer.", "instead of", "statt"],
      ["→ Join with um … zu", "Ich lerne Deutsch. Ich will in Berlin studieren.", ["Ich lerne Deutsch, um in Berlin zu studieren.", "Um in Berlin zu studieren, lerne ich Deutsch."], "rw", "I'm learning German in order to study in Berlin."],
      ["→ Join with um … zu", "Sie fährt in die Stadt. Sie möchte einkaufen.", ["Sie fährt in die Stadt, um einzukaufen.", "Um einzukaufen, fährt sie in die Stadt."], "rw", "She's going into town to do the shopping."],
      ["→ Join with um … zu", "Er spart Geld. Er will ein Auto kaufen.", ["Er spart Geld, um ein Auto zu kaufen.", "Um ein Auto zu kaufen, spart er Geld."], "rw", "He's saving money to buy a car."],
      ["→ Join with damit", "Ich mache das Licht an. Du kannst besser lesen.", ["Ich mache das Licht an, damit du besser lesen kannst."], "rwdamit", "I'm switching on the light so that you can read better."],
      ["→ Join with um … zu", "Wir stehen früh auf. Wir wollen den Zug nicht verpassen.", ["Wir stehen früh auf, um den Zug nicht zu verpassen.", "Um den Zug nicht zu verpassen, stehen wir früh auf."], "rw", "We're getting up early so as not to miss the train."],
    ],
  };
  C.ORDER.umzu = [
    ["I'm learning German in order to work in Berlin.", "ich|*lerne|Deutsch,|um|in Berlin|*zu arbeiten", "."],
    ["She is saving money to buy a car.", "sie|*spart|Geld,|um|ein Auto|*zu kaufen", "."],
    ["He is calling to make an appointment.", "er|*ruft an,|um|einen Termin|*zu machen", "."],
    ["We're taking a taxi in order to be on time.", "wir|*nehmen|ein Taxi,|um|pünktlich|*zu sein", "."],
    ["I speak slowly so that you understand me.", "ich|*spreche|langsam,|damit|du|mich|*verstehst", "."],
    ["I get up early in order to go shopping.", "ich|*stehe|früh auf,|um|*einzukaufen", "."],
    ["He left without saying anything.", "er|*ging,|ohne|etwas|*zu sagen", "."],
    ["She goes to the park to read.", "sie|*geht|in den Park,|um|*zu lesen", "."],
    ["Instead of studying, he watches TV.", "statt|*zu lernen,|*sieht|er|fern", "."],
    ["We need money in order to travel.", "wir|*brauchen|Geld,|um|*zu reisen", "."],
    ["I'm calling you so that you don't wait.", "ich|*rufe|dich an,|damit|du|nicht|*wartest", "."],
    ["He works a lot so that his children can go to university.", "er|*arbeitet|viel,|damit|seine Kinder|*studieren können", "."],
  ];
  C.ORDER_RULE.umzu = { strict: true, text: "<b>um</b> opens the purpose and <b>zu + infinitive</b> closes it. There is no subject in between, because it is the same as in the main clause. ohne … zu and statt … zu are built the same way. With <b>damit</b> the clause has its own subject, and the conjugated verb goes to the end." };
  C.WRITE.push({ u: 29, task: "Write about a goal you have (a job, an exam, a move): what are you trying to do, what have you decided, and what are you doing in order to reach it? Use at least three infinitives with zu and two purposes with um … zu or damit." });
  C.UNITS.push({
    u: 29, de: "Ziele", en: "Goals, applications and the infinitive with zu", min: 9,
    lesson: [
      { id: "bewerbung", h: "Goals and job applications", html:
        tbl(["der", "die", "das"], [
          [g("der", "Lebenslauf"), g("die", "Bewerbung"), g("das", "Ziel")], [g("der", "Erfolg"), g("die", "Erfahrung"), g("das", "Zeugnis")],
          [g("der", "Fortschritt"), g("die", "Fähigkeit"), g("das", "Gehalt")], [g("der", "Abschluss"), g("die", "Herausforderung"), g("das", "Vorstellungsgespräch")],
        ]) +
        `<p>A German ${say("Bewerbung")} usually has three parts: a cover letter (das Anschreiben), ${g("der", "Lebenslauf")} with your education and jobs, and copies of your certificates, ${say("die Zeugnisse")}. If the company likes it, you are invited to ${g("das", "Vorstellungsgespräch")}.</p>` +
        exl([["Ich bewerbe mich um die Stelle als Koch.", "I'm applying for the job as a cook."], ["Ich habe drei Jahre Erfahrung in einem Restaurant.", "I have three years of experience in a restaurant."], ["Ich habe gute Englischkenntnisse.", "I have a good knowledge of English."], ["Ich bereite mich auf das Vorstellungsgespräch vor.", "I'm preparing for the job interview."]]) +
        tip(`The endings help again: -ung and -keit always mean <b>die</b> (Bewerbung, Erfahrung, Herausforderung, Fähigkeit). Nouns in -nis are normally <b>das</b> (das Zeugnis), but ${g("die", "Kenntnis")} is one of the few exceptions.`) },
      { id: "zuinf", h: "zu + infinitive: the second action waits at the end", html:
        `<p>English says: I try <i>to learn</i>. German has the same little word, <b>zu</b>, but it stays glued to the infinitive, and the two go to the <b>end</b> of the sentence, behind everything that belongs to the second action.</p>` +
        brk(["what announces it", "what belongs to the second action", "zu + infinitive"], ["x", "x", "e"], [["Ich versuche,", "jeden Tag Deutsch", "zu lernen."], ["Hast du Lust,", "ins Kino", "zu gehen?"], ["Es ist wichtig,", "pünktlich", "zu sein."]]) +
        `<p>That is the same end slot where the infinitive stands after a modal verb and the participle stands in the Perfekt: in German the second verb always closes the sentence. Three kinds of words announce a zu-infinitive:</p>` +
        tbl(["after …", "for example"], [
          ["verbs", "versuchen, anfangen, aufhören, vergessen, hoffen, beschließen, vorhaben"],
          ["a noun + haben", "Lust haben, Zeit haben, Angst haben"],
          ["es ist + adjective", "es ist wichtig, schön, leicht, schwer, möglich"],
        ]) +
        `<p>With a separable verb, zu goes where the verb splits, and everything is written as one word: ${say("anzurufen")}, ${say("aufzustehen")}, ${say("einzukaufen")}.</p>` +
        exl([["Ich habe vergessen, dich anzurufen.", "I forgot to call you."], ["Er hat aufgehört zu rauchen.", "He has stopped smoking."], ["Es ist nicht leicht, eine Wohnung zu finden.", "It isn't easy to find a flat."]]) +
        warn(`No zu after modal verbs: ${say("Ich muss lernen.")} but ${say("Ich versuche zu lernen.")} There is also none after gehen, bleiben and lassen: ${say("Ich gehe schwimmen.")}`) +
        tip(`The comma: it is required after a noun (Lust, Zeit) or after es ist …, and optional after a plain verb like versuchen. The simplest habit is to always write it as soon as the zu-part has more than two words.`) },
      { id: "umzu", h: "um … zu or damit: saying what for", html:
        `<p>A zu-infinitive can also give a purpose. Then it needs <b>um</b> at the front: <b>um … zu</b> = in order to. It answers the question ${say("Wozu?")} (What for?).</p>` +
        brk(["main clause", "um", "", "zu + infinitive"], ["x", "x", "x", "e"], [["Ich lerne Deutsch,", "um", "in Berlin", "zu arbeiten."], ["Sie spart Geld,", "um", "ein Auto", "zu kaufen."], ["Ich stehe früh auf,", "um", "", "einzukaufen."]]) +
        `<p>An um … zu part has <b>no subject</b>. That only works when the person is the same in both halves: I learn, and I want to work. If somebody else is involved, German needs a complete clause with <b>damit</b>, its own subject and the conjugated verb at the end.</p>` +
        tbl(["", "who does the second action?", "example"], [
          ["um … zu", "the same person", say("Ich spreche langsam, um keine Fehler zu machen.")],
          ["damit", "someone else", say("Ich spreche langsam, damit du mich verstehst.")],
        ]) +
        tip(`wollen and möchten disappear in the purpose: Ich lerne Deutsch. Ich <b>will</b> in Berlin arbeiten. → Ich lerne Deutsch, um in Berlin zu arbeiten. The wish is already inside um … zu.`) +
        warn(`English <i>to</i> can hide a purpose: I'm going to town <i>to</i> buy bread. If you could also say <i>in order to</i>, German needs the um: ${say("Ich gehe in die Stadt, um Brot zu kaufen.")}`) },
      { id: "ohnezu", h: "ohne … zu and statt … zu", html:
        `<p>Two more connectors use the same building plan as um … zu: no subject, and zu + infinitive at the end.</p>` +
        tbl(["connector", "meaning", "example"], [
          ["ohne … zu", "without doing", say("Er geht, ohne ein Wort zu sagen.")],
          ["statt … zu", "instead of doing", say("Statt zu lernen, sieht er fern.")],
        ]) +
        exl([["Sie hilft mir, ohne zu fragen.", "She helps me without asking."], ["Statt zu kochen, bestellen wir eine Pizza.", "Instead of cooking, we order a pizza."]]) +
        `<p>If the zu-part comes first, it takes position 1 of the whole sentence, so the main clause starts with its verb: Statt zu lernen, <b>sieht</b> er fern.</p>` },
    ],
  });

  // ====================================================================================================
  // Unit 30 — Argumentieren
  // ====================================================================================================
  N(30, "das Argument", "-e", "argument (a reason for or against)", "abs", { r: "ment", note: "Only a reason in a discussion. A quarrel is der Streit.", ex: ["Das ist ein gutes Argument.", "That's a good argument."] });
  N(30, "die Diskussion", "-en", "discussion, debate", "abs", { r: "ion", ex: ["Die Diskussion war lang, aber interessant.", "The discussion was long but interesting."] });
  N(30, "die Politik", "/", "politics; policy", "abs", { r: "ik", ex: ["Mein Vater spricht gern über Politik.", "My father likes talking about politics."] });
  N(30, "die Regierung", "-en", "government", "abs", { r: "ung", ex: ["Die Regierung plant ein neues Gesetz.", "The government is planning a new law."] });
  N(30, "das Gesetz", "-e", "law", "abs", { r: "ge", ex: ["Das Gesetz gilt für alle.", "The law applies to everyone."] });
  N(30, "die Medien", "pl", "the media", "abs", { r: "pl", ex: ["Die Medien berichten jeden Tag über das Thema.", "The media report on the topic every day."] });
  N(30, "die Werbung", "/", "advertising, adverts", "abs", { r: "ung", ex: ["Im Fernsehen kommt zu viel Werbung.", "There's too much advertising on TV."] });
  N(30, "die Umfrage", "-n", "survey, poll", "abs", { r: "e", ex: ["Die Umfrage zeigt: Viele Leute lesen keine Zeitung mehr.", "The survey shows that many people no longer read a newspaper."] });
  N(30, "die Mehrheit", "-en", "majority", "abs", { r: "heit", ex: ["Die Mehrheit ist für das neue Gesetz.", "The majority is in favour of the new law."] });
  N(30, "die Tatsache", "-n", "fact", "abs", { r: "e", ex: ["Das ist keine Meinung, das ist eine Tatsache.", "That's not an opinion, that's a fact."] });
  N(30, "der Zweifel", "-", "doubt", "abs", { ex: ["Ich habe Zweifel an dem Plan.", "I have doubts about the plan."] });
  N(30, "die Freiheit", "-en", "freedom", "abs", { r: "heit", ex: ["Freiheit ist für mich sehr wichtig.", "Freedom is very important to me."] });
  N(30, "das Recht", "-e", "right; law (as a system)", "abs", { note: "Du hast recht = You are right.", ex: ["Jeder hat das Recht auf eine eigene Meinung.", "Everyone has the right to their own opinion."] });
  N(30, "die Wahl", "-en", "election; choice", "abs", { ex: ["Die Wahl ist im September.", "The election is in September."] });
  Vb(30, "behaupten", "to claim, to maintain", { pp: "behauptet", c: "das Gegenteil", ex: ["Er behauptet, dass er nichts gewusst hat.", "He claims that he knew nothing."] });
  Vb(30, "überzeugen", "to convince", { pp: "überzeugt", np: 1, c: "die Chefin", note: "über- is not separable here, so the participle has no ge-: Du hast mich überzeugt.", ex: ["Deine Argumente überzeugen mich nicht.", "Your arguments don't convince me."] });
  Vb(30, "zustimmen", "to agree (with someone)", { sep: "zu", pp: "zugestimmt", c: "dem Lehrer", note: "The person you agree with is in the dative: Ich stimme dir zu.", ex: ["Da stimme ich dir zu.", "I agree with you there."] });
  Vb(30, "widersprechen", "to contradict, to disagree with", { k: "e>i", pp: "widersprochen", pt: "widersprach", np: 1, c: "dem Lehrer", note: "Takes the dative, and wider- is never split off: Ich widerspreche dir. The participle has no ge-.", ex: ["Da muss ich dir widersprechen.", "I have to disagree with you there."] });
  Vb(30, "diskutieren", "to discuss, to debate", { pp: "diskutiert", c: "über Politik", ex: ["Wir diskutieren oft über Politik.", "We often discuss politics."] });
  Vb(30, "kritisieren", "to criticise", { pp: "kritisiert", c: "die Regierung", ex: ["Die Zeitung kritisiert die Regierung.", "The newspaper criticises the government."] });
  Vb(30, "begründen", "to give reasons for, to justify", { pp: "begründet", c: "die Antwort", ex: ["Bitte begründen Sie Ihre Meinung.", "Please give reasons for your opinion."] });
  W(30, "obwohl", "although", { note: "Sends the verb to the end of its clause, like weil.", ex: ["Ich komme mit, obwohl ich müde bin.", "I'm coming along although I'm tired."] });
  W(30, "trotzdem", "nevertheless, still", { note: "An adverb, not a conjunction: it takes position 1 and the verb follows directly.", ex: ["Ich bin müde. Trotzdem komme ich mit.", "I'm tired. Nevertheless I'm coming along."] });
  W(30, "entweder", "either (… oder = or)", { ex: ["Entweder kommst du mit, oder du bleibst hier.", "Either you come along or you stay here."] });
  W(30, "weder", "neither (… noch = nor)", { ex: ["Ich habe weder Zeit noch Lust.", "I have neither the time nor the inclination."] });
  W(30, "sowohl", "both (… als auch = and)", { ex: ["Sie spricht sowohl Deutsch als auch Türkisch.", "She speaks both German and Turkish."] });
  P(30, "meiner Meinung nach", "in my opinion", { note: "A fixed phrase with nach placed after the noun. In position 1 it is followed by the verb: Meiner Meinung nach ist das falsch.", ex: ["Meiner Meinung nach ist das Gesetz gut.", "In my opinion the law is good."] });
  P(30, "Da bin ich anderer Meinung.", "I see that differently.", { alt: ["Ich bin anderer Meinung."], note: "Literally 'There I am of another opinion.' A polite way to disagree.", ex: ["Tut mir leid, aber da bin ich anderer Meinung.", "I'm sorry, but I see that differently."] });

  C.SKILLS.push(
    { id: "obwohl", u: 30, title: "obwohl and trotzdem", concepts: ["obwohl"], a: "obwohl",
      sum: `<b>obwohl</b> (although) opens a subordinate clause, so its verb goes to the end: Ich komme, obwohl ich müde <mark>bin</mark>. <b>trotzdem</b> (nevertheless) is an adverb in a main clause, so the verb follows it directly: Ich bin müde. Trotzdem <mark>komme</mark> ich. The pair mirrors weil and deshalb.` },
    { id: "doppel", u: 30, title: "Two-part connectors", concepts: ["doppel"], a: "doppel",
      sum: `Some connectors come in pairs that frame two things: <b>sowohl … als auch</b> (both), <b>entweder … oder</b> (one of the two), <b>weder … noch</b> (neither), <b>nicht nur … sondern auch</b>, <b>zwar … aber</b>. In <b>je … desto</b> both halves start with a comparative: Je mehr ich lerne, desto besser verstehe ich.` },
  );
  Object.assign(C.CONCEPTS, {
    obwohl: { label: "obwohl / trotzdem", u: 30, a: "obwohl" },
    doppel: { label: "Two-part connectors (sowohl … als auch, weder … noch)", u: 30, a: "doppel" },
  });
  const V2OPT = "After a subordinate clause, and after trotzdem, position 1 is already taken. The verb has to come next, before the subject.";
  const ENDOPT = "The verb at the end is only for subordinate clauses. This part is the main clause.";
  C.BANK.obwohl = {
    title: "obwohl or trotzdem? Fill in the gap", ctitle: "Which connector fits?",
    why: {
      sub: "The verb of this clause is at the <b>end</b>, so the connector must be a subordinating one: <b>obwohl</b>. It introduces something that should stop the other action, but doesn't.",
      adv: "The verb comes <b>directly after</b> the gap, so the missing word fills position 1 of a main clause. That is the adverb <b>trotzdem</b>: the result is the opposite of what you'd expect.",
      weil: "Here the second part is the <b>reason</b> for the first, not an obstacle, and its verb is at the end: <b>weil</b>.",
      deshalb: "The first part is the reason and the second one the logical result, and the verb follows the gap directly: <b>deshalb</b>.",
      first: "A subordinate clause at the front fills <b>position 1</b> of the whole sentence. The main clause then starts with its <b>verb</b>, and the subject comes after it.",
      v2: "<b>trotzdem</b> takes position 1 of its clause, so the conjugated verb comes right after it, before the subject.",
      endverb: "<b>obwohl</b> is a subordinating connector, so the conjugated verb goes to the <b>end</b> of its clause.",
      rwob: "obwohl goes in front of the fact that doesn't stop the action, and that clause ends with its verb. If the obwohl-clause comes first, the main clause starts with the verb.",
      rwtr: "trotzdem belongs to the sentence with the surprising result. In position 1 it pushes the subject behind the verb: Trotzdem kauft sie es.",
    },
    opt: {
      obwohl: "obwohl (although) sends the verb to the end of its clause and introduces an obstacle.",
      trotzdem: "trotzdem (nevertheless) stands in a main clause with the verb right after it and introduces something unexpected.",
      weil: "weil gives a reason and sends the verb to the end of its clause.",
      deshalb: "deshalb (therefore) gives the logical result and stands in a main clause with the verb right after it.",
      "es fährt noch gut": V2OPT, "es noch gut fährt": ENDOPT,
    },
    note: tbl(["", "subordinate clause · verb at the end", "main clause · verb right after it"], [["reason", "weil", "deshalb"], ["obstacle", "obwohl", "trotzdem"]]),
    items: [
      ["Ich gehe spazieren, ___ es regnet.", "I'm going for a walk although it's raining.", ["obwohl", "trotzdem", "deshalb"], "sub"],
      ["Es regnet. ___ gehe ich spazieren.", "It's raining. Nevertheless I'm going for a walk.", ["Trotzdem", "Obwohl", "Weil"], "adv"],
      ["Er ist krank, ___ geht er zur Arbeit.", "He's ill; nevertheless he goes to work.", ["trotzdem", "obwohl", "weil"], "adv"],
      ["___ er krank ist, geht er zur Arbeit.", "Although he's ill, he goes to work.", ["Obwohl", "Trotzdem", "Deshalb"], "sub"],
      ["Sie hat wenig Zeit. ___ hilft sie mir.", "She has little time. Nevertheless she helps me.", ["Trotzdem", "Obwohl", "Weil"], "adv"],
      ["Ich bin müde, ___ ich früh ins Bett gegangen bin.", "I'm tired although I went to bed early.", ["obwohl", "weil", "trotzdem"], "Going to bed early should mean that you are <i>not</i> tired. So this is an obstacle that didn't work, not a reason: <b>obwohl</b>. With weil the sentence would say that going to bed early made you tired."],
      ["Ich bin müde, ___ ich schlecht geschlafen habe.", "I'm tired because I slept badly.", ["weil", "obwohl", "deshalb"], "weil"],
      ["Ich habe schlecht geschlafen, ___ bin ich müde.", "I slept badly, so I'm tired.", ["deshalb", "trotzdem", "obwohl"], "deshalb"],
      ["Obwohl das Auto alt ist, ___.", "Although the car is old, it still runs well.", ["fährt es noch gut", "es fährt noch gut", "es noch gut fährt"], "first"],
      ["Das Auto ist alt, trotzdem ___.", "The car is old; nevertheless it still runs well.", ["fährt es noch gut", "es fährt noch gut", "es noch gut fährt"], "v2"],
      ["{Obwohl} sie viel lernt, hat sie schlechte Noten.", "Although she studies a lot, she gets bad marks.", "obwohl or trotzdem?", "sub"],
      ["Sie lernt viel. {Trotzdem} hat sie schlechte Noten.", "She studies a lot. Nevertheless she gets bad marks.", "obwohl or trotzdem?", "adv"],
      ["Wir fahren ans Meer, {obwohl} das Wetter schlecht ist.", "We're going to the seaside although the weather is bad.", "obwohl or trotzdem?", "sub"],
      ["Das Wetter ist schlecht, {trotzdem} fahren wir ans Meer.", "The weather is bad; nevertheless we're going to the seaside.", "obwohl or trotzdem?", "adv"],
      ["Obwohl er kein Geld {hat}, kauft er ein neues Handy.", "Although he has no money, he's buying a new phone.", "haben", "endverb"],
      ["Er hat kein Geld. Trotzdem {kauft} er ein neues Handy.", "He has no money. Nevertheless he's buying a new phone.", "kaufen", "v2"],
      ["→ Join with obwohl", "Es ist kalt. Wir gehen schwimmen.", ["Obwohl es kalt ist, gehen wir schwimmen.", "Wir gehen schwimmen, obwohl es kalt ist."], "rwob", "Although it's cold, we're going swimming."],
      ["→ Join with obwohl", "Er hat keine Zeit. Er hilft mir.", ["Obwohl er keine Zeit hat, hilft er mir.", "Er hilft mir, obwohl er keine Zeit hat."], "rwob", "Although he has no time, he helps me."],
      ["→ Join with trotzdem", "Das Kleid ist teuer. Sie kauft es.", ["Das Kleid ist teuer, trotzdem kauft sie es.", "Das Kleid ist teuer, sie kauft es trotzdem."], "rwtr", "The dress is expensive; nevertheless she buys it."],
      ["→ Join with obwohl", "Sie ist müde. Sie arbeitet weiter.", ["Obwohl sie müde ist, arbeitet sie weiter.", "Sie arbeitet weiter, obwohl sie müde ist."], "rwob", "Although she is tired, she keeps on working."],
    ],
  };
  C.ORDER.obwohl = [
    ["Although it's raining, we're playing football.", "obwohl|es|*regnet,|*spielen|wir|Fußball", "."],
    ["I'm going to work although I'm ill.", "ich|*gehe|zur Arbeit,|obwohl|ich krank|*bin", "."],
    ["It's raining; nevertheless we're going for a walk.", "es|*regnet,|trotzdem|*gehen|wir|spazieren", "."],
    ["Although the flat is small, it is expensive.", "obwohl|die Wohnung|klein|*ist,|*ist|sie|teuer", "."],
    ["The flat is small; nevertheless it costs a lot.", "die Wohnung|*ist|klein,|trotzdem|*kostet|sie|viel", "."],
    ["She's buying the dress although it's expensive.", "sie|*kauft|das Kleid,|obwohl|es|teuer|*ist", "."],
    ["Although Paul has little time, he helps me.", "obwohl|Paul|wenig Zeit|*hat,|*hilft|er|mir", "."],
    ["Anna is tired; nevertheless she keeps on learning.", "Anna|*ist|müde,|trotzdem|*lernt|sie|weiter", "."],
    ["We're staying at home because it's raining.", "wir|*bleiben|zu Hause,|weil|es|*regnet", "."],
    ["It's raining, so we're staying at home.", "es|*regnet,|deshalb|*bleiben|wir|zu Hause", "."],
    ["Although I studied a lot, the exam was hard.", "obwohl|ich|viel|*gelernt habe,|*war|die Prüfung|schwer", "."],
    ["He isn't coming although he has time.", "er|*kommt|nicht,|obwohl|er Zeit|*hat", "."],
  ];
  C.ORDER_RULE.obwohl = { strict: true, text: "<b>obwohl</b> and <b>weil</b> open a subordinate clause, so its verb goes to the <b>end</b>. <b>trotzdem</b> and <b>deshalb</b> are adverbs in a main clause: they take position 1 and the verb comes straight after them. If the subordinate clause comes first, it fills position 1 and the main clause starts with its verb." };
  C.BANK.doppel = {
    title: "Two-part connectors: fill in the gaps", ctitle: "Which partner fits?",
    why: {
      sowohl: "<b>sowohl … als auch</b> = both … and. Both things are true, and the pair stresses that more than a plain und.",
      entweder: "<b>entweder … oder</b> = either … or: only one of the two is possible.",
      weder: "<b>weder … noch</b> = neither … nor. Both things are negated, so there is no extra nicht or kein.",
      nichtnur: "<b>nicht nur …, sondern auch</b> = not only … but also. After a negation, 'but' is <b>sondern</b>, never aber.",
      zwar: "<b>zwar …, aber</b> = it's true that … but. zwar admits the first point, and aber brings the one that counts more.",
      je: "<b>je</b> + comparative …, <b>desto</b> + comparative … = the more …, the more …. The je-part is a subordinate clause with its verb at the end.",
      jeorder: "After <b>desto</b> comes the comparative, then the <b>verb</b>, then the subject: desto weniger schläft er. desto and its comparative fill position 1 together.",
    },
    opt: Object.assign({},
      optOf("weder Weder", "weder means neither and needs noch as its partner."),
      optOf("sowohl Sowohl", "sowohl means both and needs als auch as its partner."),
      { oder: "oder is the partner of entweder (either … or).", noch: "noch is the partner of weder (neither … nor).", "als auch": "als auch is the partner of sowohl (both … and).",
        aber: "aber is the partner of zwar. After nicht nur the partner is sondern.", sondern: "sondern is the partner of nicht nur. After zwar comes aber.",
        so: "The partner of je is desto (or umso).", als: "The partner of je is desto (or umso).",
        entweder: "entweder means either and needs oder as its partner.",
        Desto: "desto starts the second half. The first half starts with je.", Wie: "German doesn't use wie here. 'The …, the …' is je …, desto ….",
        "er schläft weniger": "After desto the comparative comes first, then the verb, then the subject.",
        "schläft er weniger": "desto and its comparative belong together at the start: desto weniger, and then the verb." }),
    note: tbl(["connector", "means"], [["sowohl A als auch B", "A and B, both"], ["entweder A oder B", "A or B, only one"], ["weder A noch B", "not A and not B"], ["nicht nur A, sondern auch B", "A, and B on top"], ["zwar A, aber B", "A is true, but B counts more"], ["je …, desto …", "the more …, the more …"]]),
    items: [
      ["Ich spreche sowohl Deutsch ___ Englisch.", "I speak both German and English.", ["als auch", "oder", "noch"], "sowohl"],
      ["Wir fahren entweder mit dem Zug ___ mit dem Auto.", "We'll go either by train or by car.", ["oder", "noch", "als auch"], "entweder"],
      ["Er trinkt weder Kaffee ___ Tee.", "He drinks neither coffee nor tea.", ["noch", "oder", "aber"], "weder"],
      ["Sie ist nicht nur nett, ___ auch sehr lustig.", "She is not only nice but also very funny.", ["sondern", "aber", "oder"], "nichtnur"],
      ["Die Wohnung ist zwar klein, ___ sehr gemütlich.", "It's true the flat is small, but it's very cosy.", ["aber", "sondern", "noch"], "zwar"],
      ["Je mehr ich lerne, ___ besser verstehe ich die Leute.", "The more I study, the better I understand people.", ["desto", "so", "als"], "je"],
      ["___ du kommst jetzt mit, oder du bleibst zu Hause.", "Either you come along now or you stay at home.", ["Entweder", "Weder", "Sowohl"], "entweder"],
      ["Ich habe ___ Zeit noch Lust.", "I have neither the time nor the inclination.", ["weder", "entweder", "sowohl"], "weder"],
      ["Das Hotel ist ___ teuer, aber das Essen ist sehr gut.", "The hotel is expensive, true, but the food is very good.", ["zwar", "weder", "sowohl"], "zwar"],
      ["___ länger ich warte, desto nervöser werde ich.", "The longer I wait, the more nervous I get.", ["Je", "Desto", "Wie"], "je"],
      ["Je älter er wird, desto ___.", "The older he gets, the less he sleeps.", ["weniger schläft er", "er schläft weniger", "schläft er weniger"], "jeorder"],
      ["Der Film ist ___ für Kinder als auch für Erwachsene interessant.", "The film is interesting for both children and adults.", ["sowohl", "weder", "entweder"], "sowohl"],
      ["Sie spricht {sowohl} Spanisch {als} auch Italienisch.", "She speaks both Spanish and Italian.", "both … and", "sowohl"],
      ["Am Samstag gehen wir {entweder} ins Kino {oder} ins Theater.", "On Saturday we'll go either to the cinema or to the theatre.", "either … or", "entweder"],
      ["Er hat {weder} ein Auto {noch} ein Fahrrad.", "He has neither a car nor a bike.", "neither … nor", "weder"],
      ["Der Film war nicht {nur} lang, {sondern} auch langweilig.", "The film was not only long but also boring.", "not only … but also", "nichtnur"],
      ["Ich habe {zwar} wenig Geld, {aber} viel Zeit.", "It's true I have little money, but I have a lot of time.", "true … but", "zwar"],
      ["{Je} früher wir fahren, {desto|umso} schneller sind wir da.", "The earlier we leave, the sooner we'll be there.", "the … the", "je"],
      ["→ Join with sowohl … als auch", "Sie spielt Klavier. Sie spielt Gitarre.", ["Sie spielt sowohl Klavier als auch Gitarre."], "sowohl", "She plays both the piano and the guitar."],
      ["→ Join with weder … noch", "Ich habe keinen Hund. Ich habe keine Katze.", ["Ich habe weder einen Hund noch eine Katze."], "weder … noch already contains the negation, so <b>kein</b> turns back into <b>ein</b>: weder einen Hund noch eine Katze.", "I have neither a dog nor a cat."],
    ],
  };
  C.WRITE.push({ u: 30, task: "Choose a question people argue about (for example: Should everyone learn a second language? Is social media good for us?). Give your opinion with reasons, name one advantage and one disadvantage, and use obwohl, trotzdem and at least two two-part connectors." });
  C.UNITS.push({
    u: 30, de: "Argumentieren", en: "Opinions, obwohl and two-part connectors", min: 9,
    lesson: [
      { id: "debatte", h: "Saying what you think", html:
        tbl(["to …", "you can say"], [
          ["give your opinion", say("Meiner Meinung nach ist das falsch.") + "<br>" + say("Ich finde, dass das Gesetz gut ist.")],
          ["agree", say("Da stimme ich dir zu.") + "<br>" + say("Das sehe ich auch so.")],
          ["disagree politely", say("Da bin ich anderer Meinung.") + "<br>" + say("Das sehe ich anders.")],
          ["be for or against", say("Ich bin dafür.") + "<br>" + say("Ich bin dagegen.")],
          ["weigh things up", say("Einerseits ist das praktisch, andererseits ist es teuer.")],
        ]) +
        `<p>A good discussion needs more than opinions: ${g("das", "Argument")} gives a reason, ${g("die", "Tatsache")} is something nobody can deny, and most things have both ${g("der", "Vorteil")} and ${g("der", "Nachteil")}.</p>` +
        exl([["Ein Vorteil ist der Preis, ein Nachteil ist die Qualität.", "One advantage is the price, one disadvantage is the quality."], ["Kannst du das begründen?", "Can you give reasons for that?"], ["Die Mehrheit ist dagegen.", "The majority is against it."]]) +
        warn(`zustimmen and widersprechen take the <b>dative</b>: Ich stimme <b>dir</b> zu. Ich widerspreche <b>Ihnen</b> nicht gern.`) +
        tip(`${say("Meiner Meinung nach")} counts as one element in position 1, so the verb comes straight after it: Meiner Meinung nach <b>ist</b> das richtig.`) },
      { id: "obwohl", h: "obwohl and trotzdem: in spite of that", html:
        `<p>You already know how to give a reason in two ways: with <b>weil</b> (verb at the end) or with <b>deshalb</b> (verb right after it). German has exactly the same pair for an obstacle, something that should stop the action but doesn't.</p>` +
        tbl(["", "subordinate clause: verb at the end", "main clause: verb right after the adverb"], [
          ["reason", say("Ich bleibe zu Hause, weil ich krank bin."), say("Ich bin krank. Deshalb bleibe ich zu Hause.")],
          ["obstacle", say("Ich gehe arbeiten, obwohl ich krank bin."), say("Ich bin krank. Trotzdem gehe ich arbeiten.")],
        ]) +
        `<p>Why the different word order? <b>obwohl</b> is a real connector like weil and dass: it opens a subordinate clause and pushes the verb to the end. <b>trotzdem</b> is an adverb like heute or dann: it simply sits in position 1 of a normal main clause, so the verb stays second and the subject moves behind it.</p>` +
        brk(["position 1", "verb", "rest"], ["x", "v", "x"], [["Obwohl es regnet,", "gehen", "wir spazieren."], ["Trotzdem", "gehen", "wir spazieren."], ["Wir", "gehen", "trotzdem spazieren."]]) +
        `<p>The diagram shows why the main clause starts with its verb after an obwohl-clause: the whole clause counts as position 1, exactly like the single word trotzdem.</p>` +
        warn(`Check which half carries the connector. obwohl stands with the <b>obstacle</b> (obwohl es regnet). trotzdem stands with the <b>surprising result</b> (trotzdem gehen wir).`) +
        tip(`English <i>although</i> = obwohl, and English <i>anyway</i> or <i>still</i> = trotzdem: It's raining. We're going anyway. → Es regnet. Wir gehen trotzdem.`) },
      { id: "doppel", h: "Connectors that come in pairs", html:
        `<p>These connectors have two parts that frame two words or two clauses. The first part tells the listener early what kind of link is coming.</p>` +
        tbl(["connector", "meaning", "example"], [
          ["sowohl … als auch", "both … and", say("Ich mag sowohl Hunde als auch Katzen.")],
          ["nicht nur …, sondern auch", "not only … but also", say("Er spricht nicht nur Deutsch, sondern auch Englisch.")],
          ["entweder … oder", "either … or", say("Wir fahren entweder heute oder morgen.")],
          ["weder … noch", "neither … nor", say("Ich trinke weder Kaffee noch Tee.")],
          ["zwar …, aber", "it's true … but", say("Das Auto ist zwar alt, aber es fährt gut.")],
        ]) +
        `<p>A quick way to keep them apart: sowohl A als auch B means A ✓ and B ✓. entweder A oder B means only one ✓. weder A noch B means A ✗ and B ✗.</p>` +
        warn(`weder … noch is already negative. Don't add nicht or kein: ${say("Ich habe weder Zeit noch Geld.")}`) +
        tip(`Commas: there is always one before <b>sondern</b> and <b>aber</b>. sowohl … als auch and weder … noch need none when they join single words.`) },
      { id: "jedesto", h: "je … desto: the more, the better", html:
        `<p>For <i>the more …, the more …</i> German uses <b>je</b> and <b>desto</b>, each followed directly by a comparative.</p>` +
        brk(["je + comparative", "", "verb", "desto + comparative", "verb", ""], ["x", "x", "e", "x", "v", "x"], [["Je mehr", "ich", "lerne,", "desto besser", "verstehe", "ich."], ["Je älter", "er", "wird,", "desto weniger", "schläft", "er."]]) +
        `<p>The je-part is a subordinate clause, so its verb goes to the end. The desto-part is the main clause: desto and its comparative fill position 1 together, so the verb comes next and the subject after it.</p>` +
        exl([["Je früher wir fahren, desto schneller sind wir da.", "The earlier we leave, the sooner we'll be there."], ["Je länger ich in Deutschland wohne, desto besser gefällt es mir.", "The longer I live in Germany, the more I like it."]]) +
        tip(`<b>umso</b> means the same as desto: Je mehr, umso besser.`) },
    ],
  });

  // ====================================================================================================
  // Unit 31 — Worüber sprechen wir?
  // ====================================================================================================
  N(31, "das Thema", "=Themen", "topic, subject", "abs", { px: 1, note: "Words from Greek that end in -ma are neuter. The plural is irregular: die Themen.", ex: ["Das Thema interessiert mich sehr.", "The topic interests me a lot."] });
  N(31, "das Gespräch", "-e", "conversation, talk", "abs", { r: "ge", ex: ["Das Gespräch mit dem Chef war gut.", "The talk with the boss went well."] });
  N(31, "die Beschwerde", "-n", "complaint", "abs", { r: "e", ex: ["Ich möchte eine Beschwerde schreiben.", "I'd like to write a complaint."] });
  N(31, "die Reparatur", "-en", "repair", "abs", { r: "ur", ex: ["Die Reparatur kostet achtzig Euro.", "The repair costs eighty euros."] });
  N(31, "der Handwerker", "-", "tradesman, workman", "person", { r: "er", ex: ["Der Handwerker kommt morgen um acht.", "The workman is coming tomorrow at eight."] });
  N(31, "die Werkstatt", "=Werkstätten", "garage, workshop", "place in", { px: 1, note: "The plural is irregular: die Werkstätten.", ex: ["Mein Auto ist in der Werkstatt.", "My car is at the garage."] });
  N(31, "das Missverständnis", "-se", "misunderstanding", "abs", { r: "nis", ex: ["Entschuldigung, das war ein Missverständnis.", "Sorry, that was a misunderstanding."] });
  N(31, "der Vorschlag", "¨-e", "suggestion, proposal", "abs", { ex: ["Ich habe einen Vorschlag: Wir gehen zusammen essen.", "I have a suggestion: let's go out to eat together."] });
  N(31, "die Stimmung", "-en", "mood, atmosphere", "abs", { r: "ung", ex: ["Die Stimmung auf der Party war super.", "The atmosphere at the party was great."] });
  N(31, "der Eindruck", "¨-e", "impression", "abs", { ex: ["Mein erster Eindruck war sehr gut.", "My first impression was very good."] });
  N(31, "die Nachricht", "-en", "message; (in the plural) the news", "abs", { note: "die Nachrichten = the news (on TV or radio).", ex: ["Ich habe deine Nachricht gestern gelesen.", "I read your message yesterday."] });
  N(31, "die Erklärung", "-en", "explanation", "abs", { r: "ung", ex: ["Danke für die Erklärung, jetzt verstehe ich es.", "Thanks for the explanation, now I understand it."] });
  N(31, "das Interesse", "-n", "interest", "abs", { r: "ex-e", note: "Interesse an + Dativ: Ich habe Interesse an Musik. Ends in -e but is neuter.", ex: ["Hast du Interesse an dem Kurs?", "Are you interested in the course?"] });
  N(31, "der Hinweis", "-e", "hint, note, tip", "abs", { ex: ["Danke für den Hinweis!", "Thanks for the tip!"] });
  N(31, "die Unterhaltung", "-en", "conversation; entertainment", "abs", { r: "ung", note: "From sich unterhalten (to chat). It can also mean entertainment.", ex: ["Die Unterhaltung mit ihr war sehr interessant.", "The conversation with her was very interesting."] });
  Vb(31, "lassen", "to let; to leave; to have something done", { k: "a>ä", pp: "gelassen", pt: "ließ", c: "das Fahrrad zu Hause", note: "Three jobs: to leave something (Ich lasse das Auto zu Hause), to let someone (Lass mich schlafen!) and to have something done (Ich lasse das Auto reparieren).", ex: ["Ich lasse mein Fahrrad reparieren.", "I'm having my bike repaired."] });
  Vb(31, "sich beschweren", "to complain", { pp: "beschwert", note: "sich beschweren über + Akkusativ (about something), bei + Dativ (to someone).", ex: ["Die Gäste beschweren sich über den Lärm.", "The guests are complaining about the noise."] });
  Vb(31, "sich gewöhnen", "to get used to", { pp: "gewöhnt", note: "sich gewöhnen an + Akkusativ.", ex: ["Ich gewöhne mich langsam an das Wetter.", "I'm slowly getting used to the weather."] });
  Vb(31, "sich kümmern", "to take care of, to look after", { pp: "gekümmert", note: "sich kümmern um + Akkusativ.", ex: ["Wer kümmert sich um die Katze?", "Who is looking after the cat?"] });
  Vb(31, "sich unterhalten", "to talk, to chat", { k: "a>ä", pp: "unterhalten", pt: "unterhielt", note: "sich unterhalten mit + Dativ (with someone), über + Akkusativ (about something).", ex: ["Wir unterhalten uns über den Film.", "We're talking about the film."] });
  Vb(31, "nachdenken", "to think something over, to reflect", { sep: "nach", pp: "nachgedacht", pt: "dachte", c: "über das Problem", note: "nachdenken über + Akkusativ.", ex: ["Ich denke über deinen Vorschlag nach.", "I'm thinking about your suggestion."] });
  W(31, "worüber", "about what? (wo-word with über)", { ex: ["Worüber sprecht ihr?", "What are you talking about?"] });
  W(31, "darauf", "on it, for it, to it (da-word with auf)", { ex: ["Ich freue mich schon darauf.", "I'm already looking forward to it."] });
  W(31, "dafür", "for it; in favour (da-word with für)", { ex: ["Ich bin dafür.", "I'm in favour of it."] });
  W(31, "stolz", "proud", { note: "stolz auf + Akkusativ: Ich bin stolz auf dich.", ex: ["Ich bin stolz auf meine Tochter.", "I'm proud of my daughter."] });
  P(31, "Es kommt darauf an.", "It depends.", { note: "From ankommen auf: Es kommt auf das Wetter an = It depends on the weather.", ex: ["Kommst du mit? — Es kommt darauf an.", "Are you coming along? — It depends."] });
  P(31, "Worum geht es?", "What is it about?", { note: "es geht um + Akkusativ = it is about.", ex: ["Worum geht es in dem Film?", "What is the film about?"] });

  C.SKILLS.push(
    { id: "dawo", u: 31, title: "wo- and da-words: worauf? darauf", concepts: ["dawo"], a: "dawo",
      sum: `When a verb has its own preposition (warten auf, sprechen über), a <b>thing</b> is asked for with <b>wo(r)- + preposition</b> and pointed back to with <b>da(r)- + preposition</b>: <mark>Worauf</mark> wartest du? Ich warte auch <mark>darauf</mark>. The r is added before a vowel. People keep the preposition and a pronoun: Auf wen? Auf ihn.` },
    { id: "adjnone", u: 31, title: "Adjective endings without an article", concepts: ["adjnone"], a: "adjnone",
      sum: `With no article in front, nothing shows gender and case, so the adjective has to do it and takes the ending of der / die / das: kalt<mark>er</mark> Kaffee (der), frisch<mark>e</mark> Milch (die), kalt<mark>es</mark> Wasser (das), mit kalt<mark>em</mark> Wasser (dem).` },
    { id: "lassen", u: 31, title: "lassen: leave, let, have something done", concepts: ["lassen"], a: "lassen",
      sum: `<b>lassen</b> + infinitive at the end means that you don't do it yourself: you have it done (Ich lasse das Auto <mark>reparieren</mark>) or you allow it (Ich lasse die Kinder <mark>spielen</mark>). It behaves like a modal verb: the infinitive has no zu, and du / er <b>lässt</b>.` },
  );
  Object.assign(C.CONCEPTS, {
    dawo: { label: "wo- and da-words (worauf / darauf)", u: 31, a: "dawo" },
    adjnone: { label: "Adjective endings without an article", u: 31, a: "adjnone" },
    lassen: { label: "lassen + infinitive", u: 31, a: "lassen" },
  });
  // explanations built per item, so that each one names its own verb and preposition
  const needsR = (prep) => /^[aeiouäöü]/.test(prep);
  const woWhy = (phrase, prep, word) => `The preposition here is <b>${prep}</b> (${phrase}). You're asking about a <b>thing</b>, so the question word is wo + ${needsR(prep) ? "r + " : ""}${prep} = <b>${word}</b>.` +
    (needsR(prep) ? ` The r is there because ${prep} starts with a vowel.` : "");
  const daWhy = (phrase, prep, word, what) => `The preposition here is <b>${prep}</b> (${phrase}). ${what}, so you point back with da + ${needsR(prep) ? "r + " : ""}${prep} = <b>${word}</b>, not with a pronoun.`;
  const whoWhy = (phrase, prep, form) => `The preposition here is <b>${prep}</b> (${phrase}). This is about a <b>person</b>, and for people the preposition stays a separate word: <b>${form}</b>. wo- and da-words are only for things.`;
  C.BANK.dawo = {
    title: "wo- or da-word? Fill in the gap", ctitle: "Thing or person? Which one fits?",
    opt: Object.assign({},
      optOf("Worauf worauf", "worauf = wo + auf. It asks about a thing, and only with a verb that takes auf."),
      optOf("Wofür wofür", "wofür = wo + für. It asks about a thing, and only with a verb that takes für."),
      optOf("Worüber worüber", "worüber = wo + über. It asks about a thing, and only with a verb that takes über."),
      { "Auf wen": "auf wen? asks about a person.", "An wen": "an wen? asks about a person.", "Für wen": "für wen? asks about a person.", "Über wen": "über wen? asks about a person.", "Vor wem": "vor wem? asks about a person.",
        darauf: "darauf = da + auf. sich freuen auf looks forward to something that is still to come.", darüber: "darüber = da + über. sich freuen über is about something that is already there.",
        daran: "daran = da + an points back to a thing. A person needs an + pronoun.", damit: "damit = da + mit points back to a thing. A person needs mit + pronoun: mit ihr.",
        womit: "womit is a question word: with what?", woran: "woran is a question word: of what? about what?", Wovon: "wovon = wo + von asks about a thing. Here the answer uses über, and it's about a person.",
        "an ihn": "an ihn points back to a male person. For a thing German uses the da-word.", "auf ihn": "auf ihn points back to a male person. For a thing German uses the da-word.",
        "über es": "über es is not used. For a thing: da + r + über = darüber." }),
    note: tbl(["", "thing", "person"], [["question", "<mark>Worauf</mark> wartest du?", "<mark>Auf wen</mark> wartest du?"], ["pointing back", "Ich warte <mark>darauf</mark>.", "Ich warte <mark>auf ihn</mark>."]]),
    items: [
      ["___ wartest du? — Auf den Bus.", "What are you waiting for? — For the bus.", ["Worauf", "Wofür", "Auf wen"], woWhy("warten auf", "auf", "worauf")],
      ["___ wartest du? — Auf meine Schwester.", "Who are you waiting for? — For my sister.", ["Auf wen", "Worauf", "Wofür"], whoWhy("warten auf", "auf", "auf wen?")],
      ["___ denkst du gerade? — An den Urlaub.", "What are you thinking about? — About the holiday.", ["Woran", "Worauf", "An wen"], woWhy("denken an", "an", "woran")],
      ["Der Urlaub war toll. Ich denke oft ___.", "The holiday was great. I often think about it.", ["daran", "darauf", "an ihn"], daWhy("denken an", "an", "daran", "The holiday is a thing")],
      ["Kennst du Frau Weber? Ich habe gestern ___ gesprochen.", "Do you know Mrs Weber? I spoke with her yesterday.", ["mit ihr", "damit", "womit"], whoWhy("sprechen mit", "mit", "mit ihr")],
      ["___ interessierst du dich? — Für Musik.", "What are you interested in? — In music.", ["Wofür", "Worüber", "Für wen"], woWhy("sich interessieren für", "für", "wofür")],
      ["Das Geschenk ist wunderschön. Ich freue mich sehr ___.", "The present is beautiful. I'm very happy about it.", ["darüber", "darauf", "über es"], "<b>sich freuen über</b> is for something that is already there, like this present. <b>sich freuen auf</b> is for something still to come. The present is a thing, so you point back with da + r + über = <b>darüber</b>."],
      ["Morgen beginnt der Urlaub. Wir freuen uns schon ___.", "The holiday starts tomorrow. We're already looking forward to it.", ["darauf", "darüber", "auf ihn"], "The holiday is still ahead, so the verb is <b>sich freuen auf</b>. A thing is picked up with da + r + auf = <b>darauf</b>."],
      ["___ sprecht ihr? — Über den neuen Film.", "What are you talking about? — About the new film.", ["Worüber", "Wofür", "Über wen"], woWhy("sprechen über", "über", "worüber")],
      ["___ hast du Angst? — Vor der Prüfung.", "What are you afraid of? — Of the exam.", ["Wovor", "Worauf", "Vor wem"], woWhy("Angst haben vor", "vor", "wovor")],
      ["Ich habe einen neuen Chef. Ich muss mich erst ___ gewöhnen.", "I have a new boss. I have to get used to him first.", ["an ihn", "daran", "woran"], whoWhy("sich gewöhnen an", "an", "an ihn")],
      ["___ unterhaltet ihr euch? — Über Paul.", "Who are you talking about? — About Paul.", ["Über wen", "Worüber", "Wovon"], whoWhy("sich unterhalten über", "über", "über wen?")],
      ["{Worauf} freust du dich? — Auf das Wochenende.", "What are you looking forward to? — To the weekend.", "question word", woWhy("sich freuen auf", "auf", "worauf")],
      ["{Wofür} brauchst du das Geld? — Für die Miete.", "What do you need the money for? — For the rent.", "question word", woWhy("etwas brauchen für", "für", "wofür")],
      ["{Womit} fährst du zur Arbeit? — Mit dem Fahrrad.", "How do you get to work? — By bike.", "question word", woWhy("fahren mit", "mit", "womit")],
      ["{Worum} geht es in dem Buch? — Um eine Familie in Berlin.", "What is the book about? — About a family in Berlin.", "question word", woWhy("es geht um", "um", "worum")],
      ["Die Prüfung ist morgen. Ich habe Angst {davor}.", "The exam is tomorrow. I'm afraid of it.", "of it: da-word with vor", daWhy("Angst haben vor", "vor", "davor", "The exam is a thing")],
      ["Danke für die Blumen! Ich habe mich sehr {darüber} gefreut.", "Thanks for the flowers! I was really pleased with them.", "about them: da-word with über", daWhy("sich freuen über", "über", "darüber", "The flowers are things")],
      ["Mein Handy ist alt, aber ich bin {damit} zufrieden.", "My phone is old, but I'm happy with it.", "with it: da-word with mit", daWhy("zufrieden sein mit", "mit", "damit", "The phone is a thing")],
      ["Die Rechnung? Keine Sorge, ich kümmere mich {darum}.", "The bill? Don't worry, I'll take care of it.", "of it: da-word with um", daWhy("sich kümmern um", "um", "darum", "The bill is a thing")],
    ],
  };
  const noArt = (noun, gender, cas, art, end) => `<b>${noun}</b> is ${gender}, and here it's the ${cas}: the article would be <b>${art}</b>. There is no article, so the adjective has to carry that signal and takes the same ending: <mark>-${end}</mark>.`;
  C.BANK.adjnone = {
    title: "No article: add the adjective with its ending", ctitle: "No article: which ending?",
    note: tbl(["", "der", "die", "das", "plural"], [["Nominativ", "-er", "-e", "-es", "-e"], ["Akkusativ", "-en", "-e", "-es", "-e"], ["Dativ", "-em", "-er", "-em", "-en"]], "arts") +
      `<p class="muted small">The endings are the last letters of the article: de<b>r</b>, di<b>e</b>, da<b>s</b>, de<b>n</b>, de<b>m</b>.</p>`,
    items: [
      ["Ich trinke gern ___ Kaffee.", "I like drinking cold coffee.", ["kalten", "kalter", "kaltes"], noArt("Kaffee", "masculine", "accusative (the object of trinken)", "den", "en")],
      ["___ Kaffee schmeckt mir nicht.", "I don't like cold coffee.", ["Kalter", "Kalten", "Kaltes"], noArt("Kaffee", "masculine", "nominative (the subject)", "der", "er")],
      ["Hier gibt es ___ Bier.", "They have good beer here.", ["gutes", "guter", "gute"], noArt("Bier", "neuter", "accusative (after es gibt)", "das", "es")],
      ["Wir kaufen nur ___ Milch.", "We only buy fresh milk.", ["frische", "frischer", "frisches"], noArt("Milch", "feminine", "accusative (the object of kaufen)", "die", "e")],
      ["Wasch den Pullover bitte mit ___ Wasser.", "Please wash the jumper in cold water.", ["kaltem", "kaltes", "kalten"], noArt("Wasser", "neuter", "dative (after mit)", "dem", "em")],
      ["Zum Frühstück gibt es ___ Brötchen.", "There are fresh rolls for breakfast.", ["frische", "frischen", "frischer"], noArt("Brötchen", "plural here", "accusative (after es gibt)", "die", "e")],
      ["Ich nehme den Salat mit ___ Tomaten.", "I'll have the salad with fresh tomatoes.", ["frischen", "frische", "frischer"], noArt("Tomaten", "plural", "dative (after mit)", "den", "en")],
      ["Der Kuchen ist mit ___ Butter gemacht.", "The cake is made with good butter.", ["guter", "gute", "gutem"], noArt("Butter", "feminine", "dative (after mit)", "der", "er")],
      ["___ Leute reisen gern.", "Young people like travelling.", ["Junge", "Jungen", "Junger"], noArt("Leute", "plural", "nominative (the subject)", "die", "e")],
      ["Bei ___ Wetter bleiben wir zu Hause.", "In bad weather we stay at home.", ["schlechtem", "schlechtes", "schlechten"], noArt("Wetter", "neuter", "dative (after bei)", "dem", "em")],
      ["Sie hat ___ Haare.", "She has long hair.", ["lange", "langen", "langes"], noArt("Haare", "plural", "accusative (the object of haben)", "die", "e")],
      ["Ich höre gern ___ Musik.", "I like listening to loud music.", ["laute", "lauter", "lautes"], noArt("Musik", "feminine", "accusative (the object of hören)", "die", "e")],
      ["{Liebe} Anna, vielen Dank für deinen Brief!", "Dear Anna, thank you very much for your letter!", "lieb", "A greeting has no article, so the adjective shows the gender. Anna is a woman (die): <mark>-e</mark>. Liebe Anna, but Lieber Paul."],
      ["{Lieber} Paul, wie geht es dir?", "Dear Paul, how are you?", "lieb", "A greeting has no article, so the adjective shows the gender. Paul is a man (der): <mark>-er</mark>. Lieber Paul, but Liebe Anna."],
      ["Ich esse jeden Tag {frisches} Obst.", "I eat fresh fruit every day.", "frisch", noArt("Obst", "neuter", "accusative (the object of essen)", "das", "es")],
      ["Er trinkt Kaffee mit {heißer} Milch.", "He drinks coffee with hot milk.", "heiß", noArt("Milch", "feminine", "dative (after mit)", "der", "er")],
      ["Wir suchen eine Wohnung mit {großem} Balkon.", "We're looking for a flat with a big balcony.", "groß", noArt("Balkon", "masculine", "dative (after mit)", "dem", "em")],
      ["{Guten} Appetit!", "Enjoy your meal!", "gut", "Wishes are short for 'Ich wünsche dir …', so they are in the accusative. der Appetit is masculine and the article would be den: <mark>-en</mark>. The same goes for Guten Morgen and Guten Tag."],
      ["{Schönes} Wochenende!", "Have a nice weekend!", "schön", "Wishes are short for 'Ich wünsche dir …', so they are in the accusative. das Wochenende is neuter and the article would be das: <mark>-es</mark>."],
      ["Mit {freundlichen} Grüßen", "With kind regards (the formal ending of a letter)", "freundlich", noArt("Grüße", "plural", "dative (after mit)", "den", "en") + " In the dative plural the noun adds -n as well: Grüßen."],
    ],
  };
  const LASSEN = ["lasse", "lässt", "lässt", "lassen", "lasst", "lassen"];
  C.FORMS.lassen = {
    title: "Fill in the right form",
    note: `<p>lassen changes its vowel for du and er / sie / es (<b>lässt</b>) and works like a modal verb: the second verb goes to the end as a plain infinitive, without zu. In the Perfekt with a second verb it stays an infinitive too: Ich <b>habe</b> das Fahrrad reparieren <b>lassen</b>.</p>`,
    sets: [
      { inf: "lassen", en: "to have something done", forms: LASSEN, comps: ["das Fahrrad reparieren", "die Fenster putzen", "das Handy reparieren", "den Computer reparieren"] },
      { inf: "lassen", en: "to let, to allow", forms: LASSEN, comps: ["den Hund im Garten spielen", "die Katze auf dem Sofa schlafen", "die Gäste nicht lange warten", "die Kinder heute lange fernsehen"] },
      { inf: "lassen", en: "to leave something somewhere", forms: LASSEN, comps: ["das Fahrrad heute zu Hause", "den Schlüssel im Auto", "die Tür offen", "das Handy zu Hause"] },
      { inf: "haben (Perfekt with lassen)", en: "has had something done / has left", forms: ["habe", "hast", "hat", "haben", "habt", "haben"], comps: ["das Fahrrad reparieren lassen", "die Fenster putzen lassen", "den Schlüssel im Auto gelassen"] },
    ],
  };
  C.WRITE.push({ u: 31, task: "Write a short complaint or request to a service (a garage, a landlord, an online shop): say what it is about, what you are not happy with, and what you would like to have done (Ich möchte … reparieren lassen). Use at least two da- or wo-words and close the letter properly (Mit freundlichen Grüßen)." });
  C.UNITS.push({
    u: 31, de: "Worüber sprechen wir?", en: "da- and wo-words, adjectives without an article, lassen", min: 10,
    lesson: [
      { id: "themen", h: "Talking about things: verbs with their preposition", html:
        `<p>Many verbs and adjectives bring their own preposition, just like English <i>wait for</i> or <i>proud of</i>. The German preposition rarely matches the English one, so learn the three together: verb + preposition + case.</p>` +
        tbl(["verb or adjective", "preposition + case", "example"], [
          ["sprechen, sich unterhalten", "über + Akkusativ", say("Wir sprechen über das Wetter.")],
          ["nachdenken", "über + Akkusativ", say("Ich denke über das Angebot nach.")],
          ["sich beschweren", "über + Akkusativ", say("Er beschwert sich über das Essen.")],
          ["sich gewöhnen", "an + Akkusativ", say("Ich gewöhne mich an die Arbeit.")],
          ["sich kümmern, bitten", "um + Akkusativ", say("Ich bitte dich um Hilfe.")],
          ["teilnehmen", "an + Dativ", say("Sie nimmt an dem Kurs teil.")],
          ["stolz, neugierig", "auf + Akkusativ", say("Ich bin stolz auf dich.")],
        ]) +
        `<p>Words for talking and for the mood in a conversation: ${g("das", "Thema")}, ${g("das", "Gespräch")}, ${g("der", "Vorschlag")}, ${g("der", "Rat")}, ${g("der", "Streit")}, ${g("das", "Missverständnis")}, ${g("die", "Beschwerde")}, ${g("die", "Stimmung")}.</p>` +
        tip(`über and an can take two cases after a verb of place. In these fixed pairs there is no wo? or wohin? to ask, so the case is simply part of the verb: über always takes the accusative here.`) },
      { id: "dawo", h: "Worauf? Darauf! Asking about things and pointing back", html:
        `<p>English says: What are you waiting <i>for</i>? I'm waiting <i>for it</i>. German doesn't leave a preposition at the end of a question, and it doesn't say auf es. For <b>things</b> it glues the preposition onto <b>wo-</b> (question) or <b>da-</b> (pointing back).</p>` +
        tbl(["", "thing", "person"], [
          ["question", say("Worauf wartest du?") + " (wo + r + auf)", say("Auf wen wartest du?")],
          ["pointing back", say("Ich warte darauf.") + " (da + r + auf)", say("Ich warte auf ihn.")],
        ]) +
        `<p>If the preposition starts with a vowel, an <b>r</b> is slipped in so that you can pronounce it:</p>` +
        tbl(["", "with r (vowel)", "without r"], [["wo-", "worauf, woran, worüber, worum", "wofür, womit, wovon, wovor"], ["da-", "darauf, daran, darüber, darum", "dafür, damit, davon, davor"]]) +
        exl([["Worüber sprecht ihr? — Über das Wetter.", "What are you talking about? — About the weather."], ["Wofür interessierst du dich? — Für Fußball.", "What are you interested in? — In football."], ["Der Film? Ich habe schon davon gehört.", "The film? I've already heard of it."], ["Die Prüfung ist morgen, aber ich habe keine Angst davor.", "The exam is tomorrow, but I'm not afraid of it."]]) +
        tip(`A da-word can also point forward to a whole clause: ${say("Ich freue mich darauf, dich zu sehen.")} (I'm looking forward to seeing you.) The da-word holds the place of the preposition, and the zu-infinitive from Unit 29 says what it is.`) +
        warn(`<b>damit</b> has two lives: the da-word (Ich bin damit zufrieden = I'm happy with it) and the connector from Unit 29 (…, damit du mich verstehst = so that).`) },
      { id: "adjnone", h: "No article? Then the adjective does the work", html:
        `<p>After der or ein the adjective mostly adds just -e or -en, because the article already shows gender and case. With <b>no article at all</b> (uncountable things, plurals, greetings, wishes, small ads) nothing shows them, so the adjective takes over the job and wears the article's own ending.</p>` +
        tbl(["", "der-word", "die-word", "das-word", "plural"], [
          ["Nominativ", "kalt<mark>er</mark> Kaffee", "frisch<mark>e</mark> Milch", "kalt<mark>es</mark> Wasser", "frisch<mark>e</mark> Brötchen"],
          ["Akkusativ", "kalt<mark>en</mark> Kaffee", "frisch<mark>e</mark> Milch", "kalt<mark>es</mark> Wasser", "frisch<mark>e</mark> Brötchen"],
          ["Dativ", "mit kalt<mark>em</mark> Kaffee", "mit frisch<mark>er</mark> Milch", "mit kalt<mark>em</mark> Wasser", "mit frisch<mark>en</mark> Brötchen"],
        ]) +
        `<p>You don't need a new table: look at the last letters of the article. de<b>r</b> → -er, di<b>e</b> → -e, da<b>s</b> → -es, de<b>n</b> → -en, de<b>m</b> → -em.</p>` +
        exl([["Guten Morgen! Schönes Wochenende!", "Good morning! Have a nice weekend!"], ["Liebe Anna, lieber Paul, …", "Dear Anna, dear Paul, …"], ["Ich trinke gern schwarzen Tee mit frischer Milch.", "I like drinking black tea with fresh milk."], ["Mit freundlichen Grüßen", "With kind regards"]]) +
        tip(`This also explains two endings after ein: ein kalt<b>er</b> Kaffee, ein kalt<b>es</b> Wasser. ein has no ending there, so the adjective steps in.`) +
        warn(`After numbers and after viele, einige or wenige there is no article either: ${say("zwei kleine Kinder")}, ${say("viele neue Wörter")}, ${say("mit vielen neuen Wörtern")}.`) },
      { id: "lassen", h: "lassen: leave it, let it, have it done", html:
        `<p><b>lassen</b> has three meanings, and they share one idea: you are not doing the thing yourself.</p>` +
        tbl(["meaning", "pattern", "example"], [
          ["to leave something", "lassen + thing + place", say("Ich lasse das Auto zu Hause.")],
          ["to let, to allow", "lassen + person + infinitive", say("Sie lässt die Kinder fernsehen.")],
          ["to have something done", "lassen + thing + infinitive", say("Ich lasse mein Fahrrad reparieren.")],
        ]) +
        tbl(["", "lassen"], [["ich", "lasse"], ["du", "l<mark>ä</mark>sst"], ["er / sie / es", "l<mark>ä</mark>sst"], ["wir", "lassen"], ["ihr", "lasst"], ["sie / Sie", "lassen"]], "conj") +
        `<p>With a second verb, lassen behaves like a modal verb: it is conjugated in position 2, and the other verb goes to the end as a plain infinitive, <b>without zu</b>.</p>` +
        brk(["position 1", "lassen", "middle", "infinitive"], ["x", "v", "x", "e"], [["Ich", "lasse", "mein Fahrrad", "reparieren."], ["Er", "lässt", "das Auto", "waschen."], ["Wir", "lassen", "die Kinder", "spielen."]]) +
        warn(`English makes the same difference: <i>I repair my bike</i> (myself) and <i>I have my bike repaired</i> (someone else does it). ${say("Ich repariere mein Fahrrad.")} ${say("Ich lasse mein Fahrrad reparieren.")}`) +
        `<p>In the Perfekt, lassen on its own has a normal participle: ${say("Ich habe den Schlüssel im Auto gelassen.")} With a second verb, both stay infinitives and there is no ge-: ${say("Ich habe das Fahrrad reparieren lassen.")}</p>` +
        tip(`${say("Lass uns gehen!")} = Let's go! Lass uns … + infinitive is the everyday way to suggest something.`) },
    ],
  });
})(typeof window !== "undefined" ? window : globalThis);
