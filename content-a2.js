/* Deutschheft — course content, level A2 (units 14–22).
   Adds to the registries that content.js creates. The formats (vocabulary, BANK, FORMS, ORDER) are described there. */
(function (root) {
  "use strict";
  const C = root.DH_CONTENT;
  const { say, g, exl, tbl, brk, tip, warn, N, Vb, W, P } = C.H;
  // the same note for several forms of a word, for the "opt" explanations of a bank
  const optOf = (forms, note) => Object.fromEntries(forms.split(" ").map((f) => [f, note]));

  // ====================================================================================================
  // Unit 14 — Zu Hause
  // ====================================================================================================
  N(14, "das Wohnzimmer", "-", "living room", "home place in", { r: "comp", b: "das Zimmer", ex: ["Das Sofa steht im Wohnzimmer.", "The sofa is in the living room."] });
  N(14, "das Schlafzimmer", "-", "bedroom", "home place in", { r: "comp", b: "das Zimmer", ex: ["Das Schlafzimmer ist klein, aber ruhig.", "The bedroom is small but quiet."] });
  N(14, "der Flur", "-e", "hallway", "home", { ex: ["Die Schuhe stehen im Flur.", "The shoes are in the hallway."] });
  N(14, "der Balkon", "-e", "balcony", "home", { note: "On a balcony you are auf dem Balkon, not im.", ex: ["Wir frühstücken auf dem Balkon.", "We have breakfast on the balcony."] });
  N(14, "der Garten", "¨", "garden", "home place in", { ex: ["Die Kinder spielen im Garten.", "The children are playing in the garden."] });
  N(14, "der Keller", "-", "cellar, basement", "home place in", { ex: ["Die Fahrräder stehen im Keller.", "The bikes are in the cellar."] });
  N(14, "die Treppe", "-n", "stairs, staircase", "home", { r: "e", note: "Singular in German: die Treppe = the (flight of) stairs.", ex: ["Die Treppe ist sehr alt.", "The staircase is very old."] });
  N(14, "das Regal", "-e", "shelf, shelves", "home thing furn", { ex: ["Das Regal ist voll.", "The shelf is full."] });
  N(14, "der Sessel", "-", "armchair", "home thing furn", { ex: ["Der Sessel ist sehr bequem.", "The armchair is very comfortable."] });
  N(14, "der Schreibtisch", "-e", "desk", "home thing furn", { r: "comp", b: "der Tisch", ex: ["Der Computer steht auf dem Schreibtisch.", "The computer is on the desk."] });
  N(14, "der Teppich", "-e", "carpet, rug", "home thing", { r: "ig", ex: ["Der Teppich liegt im Wohnzimmer.", "The carpet is in the living room."] });
  N(14, "der Spiegel", "-", "mirror", "home thing", { ex: ["Der Spiegel hängt im Flur.", "The mirror hangs in the hallway."] });
  N(14, "der Kühlschrank", "¨-e", "fridge", "home thing", { r: "comp", b: "der Schrank", ex: ["Die Milch steht im Kühlschrank.", "The milk is in the fridge."] });
  N(14, "der Herd", "-e", "cooker, stove", "home thing", { ex: ["Die Suppe steht auf dem Herd.", "The soup is on the stove."] });
  N(14, "die Waschmaschine", "-n", "washing machine", "home thing", { r: "comp", b: "die Maschine", ex: ["Die Waschmaschine steht im Bad.", "The washing machine is in the bathroom."] });
  N(14, "die Wand", "¨-e", "wall (inside a building)", "home", { ex: ["Das Bild hängt an der Wand.", "The picture hangs on the wall."] });
  N(14, "der Boden", "¨", "floor; ground", "home", { ex: ["Die Tasche liegt auf dem Boden.", "The bag is lying on the floor."] });
  N(14, "die Decke", "-n", "ceiling; blanket", "home", { r: "e", ex: ["Die Lampe hängt an der Decke.", "The lamp hangs from the ceiling."] });
  N(14, "die Ecke", "-n", "corner", "home", { r: "e", ex: ["Der Sessel steht in der Ecke.", "The armchair is in the corner."] });
  N(14, "die Möbel", "pl", "furniture", "home", { r: "pl", note: "Plural in German: Die Möbel sind neu = The furniture is new.", ex: ["Die Möbel sind neu.", "The furniture is new."] });
  N(14, "die Heizung", "-en", "heating, radiator", "home", { r: "ung", ex: ["Die Heizung ist kaputt.", "The heating is broken."] });
  N(14, "die Miete", "-n", "rent", "abs", { r: "e", ex: ["Die Miete ist sehr hoch.", "The rent is very high."] });
  N(14, "der Vermieter", "-", "landlord", "person", { r: "er", ex: ["Der Vermieter wohnt im Erdgeschoss.", "The landlord lives on the ground floor."] });
  N(14, "der Nachbar", "-n", "neighbour (male)", "person", { wk: 1, note: "Takes -n in every form except the nominative singular: Ich kenne den Nachbarn.", ex: ["Unser Nachbar ist sehr nett.", "Our neighbour is very nice."] });
  N(14, "der Umzug", "¨-e", "move (to a new home)", "abs", { ex: ["Der Umzug ist am Samstag.", "The move is on Saturday."] });
  N(14, "das Erdgeschoss", "-e", "ground floor", "home", { note: "Germans count floors from above the ground floor: der erste Stock is the first floor up.", ex: ["Die Wohnung liegt im Erdgeschoss.", "The flat is on the ground floor."] });
  Vb(14, "stellen", "to put (upright)", { pp: "gestellt", c: "die Lampe auf den Tisch", ex: ["Ich stelle die Blumen auf den Tisch.", "I'm putting the flowers on the table."] });
  Vb(14, "stehen", "to stand; to be (upright)", { pp: "gestanden", pt: "stand", c: "vor der Tür", ex: ["Das Auto steht vor dem Haus.", "The car is in front of the house."] });
  Vb(14, "legen", "to lay, to put (flat)", { pp: "gelegt", c: "das Buch auf den Tisch", ex: ["Ich lege den Schlüssel auf den Tisch.", "I'm putting the key on the table."] });
  Vb(14, "hängen", "to hang", { pp: "gehängt", c: "das Bild an die Wand", note: "Hanging something up: hat gehängt. Just hanging there: hat gehangen.", ex: ["Wir hängen das Bild an die Wand.", "We're hanging the picture on the wall."] });
  Vb(14, "sitzen", "to sit, to be sitting", { pp: "gesessen", pt: "saß", c: "auf dem Sofa", ex: ["Die Katze sitzt auf dem Stuhl.", "The cat is sitting on the chair."] });
  Vb(14, "umziehen", "to move (house)", { sep: "um", pp: "umgezogen", pt: "zog", aux: "s", auxWhy: "is a change of place", c: "nach Hamburg", ex: ["Wir ziehen im Mai um.", "We're moving in May."] });
  Vb(14, "mieten", "to rent", { pp: "gemietet", c: "eine Wohnung", ex: ["Wir mieten eine Wohnung im Zentrum.", "We're renting a flat in the centre."] });
  Vb(14, "putzen", "to clean", { pp: "geputzt", c: "das Bad", ex: ["Am Samstag putze ich die Wohnung.", "On Saturday I clean the flat."] });
  W(14, "auf", "on (top of)", { note: "On a horizontal surface: auf dem Tisch. On a vertical one, use an.", ex: ["Das Handy liegt auf dem Tisch.", "The phone is on the table."] });
  W(14, "unter", "under", { ex: ["Die Katze schläft unter dem Bett.", "The cat sleeps under the bed."] });
  W(14, "neben", "next to", { ex: ["Die Lampe steht neben dem Sofa.", "The lamp is next to the sofa."] });
  W(14, "zwischen", "between", { ex: ["Der Tisch steht zwischen dem Sofa und dem Sessel.", "The table is between the sofa and the armchair."] });
  W(14, "hinter", "behind", { ex: ["Der Garten ist hinter dem Haus.", "The garden is behind the house."] });
  W(14, "über", "above, over", { ex: ["Die Lampe hängt über dem Tisch.", "The lamp hangs above the table."] });
  W(14, "gemütlich", "cosy", { note: "A very German idea: warm, comfortable and relaxed, all at once.", ex: ["Dein Wohnzimmer ist sehr gemütlich.", "Your living room is very cosy."] });
  W(14, "hell", "bright, light", { ex: ["Die Küche ist groß und hell.", "The kitchen is big and bright."] });
  W(14, "dunkel", "dark", { ex: ["Der Keller ist dunkel.", "The cellar is dark."] });
  W(14, "bequem", "comfortable", { ex: ["Das Sofa ist alt, aber bequem.", "The sofa is old but comfortable."] });
  P(14, "Wohin kommt das Regal?", "Where does the shelf go?", { note: "kommen is the everyday verb for where something belongs: Das kommt in die Küche.", ex: ["Wohin kommt das Regal? — Neben die Tür.", "Where does the shelf go? — Next to the door."] });
  P(14, "Wie hoch ist die Miete?", "How much is the rent?", { note: "Literally 'How high is the rent?'", ex: ["Die Wohnung ist schön. Wie hoch ist die Miete?", "The flat is nice. How much is the rent?"] });

  C.SKILLS.push(
    { id: "wechsel", u: 14, title: "Two-way prepositions: wo? or wohin?", concepts: ["wechsel"], a: "wechsel",
      sum: `Nine prepositions take two cases: <b>in, an, auf, neben, hinter, vor, über, unter, zwischen</b>. If something moves to a new place (<b>wohin?</b>) → accusative: Ich stelle die Lampe auf <mark>den</mark> Tisch. If it stays where it is (<b>wo?</b>) → dative: Die Lampe steht auf <mark>dem</mark> Tisch.` },
    { id: "posverbs", u: 14, title: "stellen or stehen, legen or liegen?", concepts: ["posverbs"], a: "posverbs",
      sum: `German has two verbs for 'put' and two for 'be'. Upright things: <b>stellen</b> (to put) → <b>stehen</b> (to be). Flat things: <b>legen</b> (to put) → <b>liegen</b> (to be). The action verbs go with wohin? and the accusative, the position verbs with wo? and the dative.` },
  );
  Object.assign(C.CONCEPTS, {
    wechsel: { label: "Two-way prepositions (wo? / wohin?)", u: 14, a: "wechsel" },
    posverbs: { label: "stellen / stehen, legen / liegen", u: 14, a: "posverbs" },
  });
  C.BANK.posverbs = {
    title: "Action or position? Fill in the verb", ctitle: "Which verb fits?",
    why: {
      stellen: "Someone <b>puts</b> the thing there (wohin? → accusative), and it ends up upright: that's the action verb <b>stellen</b>.",
      stehen: "The thing <b>is already there</b> (wo? → dative) and it's upright or on a base: that's the position verb <b>stehen</b>.",
      legen: "Someone <b>puts</b> the thing there (wohin? → accusative), and it ends up lying flat: that's the action verb <b>legen</b>.",
      liegen: "The thing <b>is already there</b> (wo? → dative) and it's lying flat: that's the position verb <b>liegen</b>.",
      haengen: "Someone <b>hangs</b> the thing up (wohin? → accusative): <b>hängen</b> as an action.",
      haengt: "The thing <b>is hanging</b> there (wo? → dative): <b>hängen</b> as a position. Hanging uses the same verb for both.",
      sitzen: "<b>sitzen</b> says where someone is sitting (wo? → dative). Sitting down is the action: sich setzen.",
    },
    opt: Object.assign({},
      optOf("stelle stellt stellen", "stellen is the action of putting something upright (wohin?)"),
      optOf("stehe steht stehen", "stehen says where something upright already is (wo?)"),
      optOf("lege legt legen", "legen is the action of laying something flat (wohin?)"),
      optOf("liege liegt liegen", "liegen says where something flat already is (wo?)")),
    note: tbl(["", "action · wohin? + Akkusativ", "position · wo? + Dativ"], [["upright", "stellen", "stehen"], ["flat", "legen", "liegen"], ["hanging", "hängen", "hängen"], ["seated", "(sich) setzen", "sitzen"]]),
    items: [
      ["Ich ___ die Flasche auf den Tisch.", "I'm putting the bottle on the table.", ["stelle", "stehe", "lege"], "stellen"],
      ["Die Flasche ___ auf dem Tisch.", "The bottle is on the table.", ["steht", "stellt", "liegt"], "stehen"],
      ["Ich ___ den Schlüssel auf den Tisch.", "I'm putting the key on the table.", ["lege", "liege", "stelle"], "legen"],
      ["Der Schlüssel ___ auf dem Tisch.", "The key is on the table.", ["liegt", "legt", "steht"], "liegen"],
      ["Wir ___ den Teppich ins Wohnzimmer.", "We're putting the carpet in the living room.", ["legen", "liegen", "stellen"], "legen"],
      ["Der Teppich ___ im Wohnzimmer.", "The carpet is in the living room.", ["liegt", "legt", "steht"], "liegen"],
      ["Wohin ___ wir den Kühlschrank?", "Where shall we put the fridge?", ["stellen", "stehen", "legen"], "stellen"],
      ["Wo ___ der Kühlschrank?", "Where is the fridge?", ["steht", "stellt", "liegt"], "stehen"],
      ["Ich ___ das Bild an die Wand.", "I'm hanging the picture on the wall.", ["hänge", "stelle", "lege"], "haengen"],
      ["Das Bild ___ an der Wand.", "The picture is on the wall.", ["hängt", "steht", "liegt"], "haengt"],
      ["Die Katze ___ auf dem Sofa und schläft.", "The cat is lying on the sofa, asleep.", ["liegt", "legt", "stellt"], "liegen"],
      ["Ich {stelle} die Lampe neben das Bett.", "I'm putting the lamp next to the bed.", "stellen or stehen?", "stellen"],
      ["Die Lampe {steht} neben dem Bett.", "The lamp is next to the bed.", "stellen or stehen?", "stehen"],
      ["Er {legt} die Zeitung auf den Stuhl.", "He puts the newspaper on the chair.", "legen or liegen?", "legen"],
      ["Die Zeitung {liegt} auf dem Stuhl.", "The newspaper is on the chair.", "legen or liegen?", "liegen"],
      ["Die Bücher {stehen} im Regal.", "The books are on the shelf.", "stellen or stehen?", "stehen"],
      ["Die Kinder {sitzen} auf dem Sofa.", "The children are sitting on the sofa.", "sitzen", "sitzen"],
      ["Die Jacke {hängt} im Schrank.", "The jacket is hanging in the wardrobe.", "hängen", "haengt"],
    ],
  };
  C.WRITE.push({ u: 14, task: "Describe your flat or your room: which furniture is where? Then say where you put three new things (Ich stelle … auf den …, Ich hänge … an die …)." });
  C.UNITS.push({
    u: 14, de: "Zu Hause", en: "Rooms, furniture and the two-way prepositions", min: 8,
    lesson: [
      { id: "rooms", h: "Rooms and furniture", html:
        tbl(["der", "die", "das"], [
          [g("der", "Flur"), g("die", "Küche"), g("das", "Wohnzimmer")], [g("der", "Balkon"), g("die", "Treppe"), g("das", "Schlafzimmer")],
          [g("der", "Keller"), g("die", "Wand"), g("das", "Bad")], [g("der", "Garten"), g("die", "Ecke"), g("das", "Regal")],
        ]) +
        `<p>Most room names are compounds, and the last part decides the gender: wohnen + ${g("das", "Zimmer")} = ${g("das", "Wohnzimmer")}, schreiben + ${g("der", "Tisch")} = ${g("der", "Schreibtisch")}, kühl + ${g("der", "Schrank")} = ${g("der", "Kühlschrank")}.</p>` +
        exl([["Die Wohnung hat drei Zimmer, eine Küche und ein Bad.", "The flat has three rooms, a kitchen and a bathroom."], ["Wir wohnen im zweiten Stock.", "We live on the second floor."], ["Die Miete ist hoch, aber die Wohnung ist hell und ruhig.", "The rent is high, but the flat is bright and quiet."]]) +
        tip(`${say("Die Möbel")} (furniture) is always plural in German: Die Möbel <b>sind</b> neu.`) },
      { id: "wechsel", h: "Wo? or wohin? One preposition, two cases", html:
        `<p>In Unit 8 you learned prepositions that always take the dative (mit, zu, bei …), and in Unit 12 two that always take the accusative (für, ohne). Nine prepositions of place can take <b>either</b>, and the case changes the meaning.</p>` +
        tbl(["", "question", "case", "example"], [
          ["something moves to a new place", "<b>wohin?</b> (where to?)", "<mark>Akkusativ</mark>", say("Ich stelle die Lampe auf den Tisch.")],
          ["something is or stays in a place", "<b>wo?</b> (where?)", "<mark>Dativ</mark>", say("Die Lampe steht auf dem Tisch.")],
        ]) +
        `<p>English often makes the same difference with <i>into</i> and <i>in</i>, or <i>onto</i> and <i>on</i>: I walk <i>into</i> the kitchen (in die Küche), I'm <i>in</i> the kitchen (in der Küche).</p>` +
        exl([["Wir gehen in den Park.", "We're going to the park. (wohin? → Akkusativ)"], ["Wir sind im Park.", "We're in the park. (wo? → Dativ)"], ["Ich hänge das Bild an die Wand.", "I'm hanging the picture on the wall. (wohin?)"], ["Das Bild hängt an der Wand.", "The picture is hanging on the wall. (wo?)"]]) +
        warn(`It's not about whether there is movement, but whether the place <b>changes</b>. ${say("Die Kinder laufen im Garten.")} The children are running around <i>inside</i> the garden, so it's still wo? and the dative.`) +
        tip(`Memory hook: <b>A</b>kkusativ = <b>A</b>ction towards a target. <b>D</b>ativ = <b>d</b>a (there), no change.`) },
      { id: "preps", h: "The nine two-way prepositions", html:
        tbl(["German", "English", "Example (wo? → Dativ)"], [
          ["in", "in, into", say("im Schrank")], ["an", "at, on (touching the side)", say("an der Wand")], ["auf", "on (top of)", say("auf dem Tisch")],
          ["neben", "next to", say("neben dem Bett")], ["hinter", "behind", say("hinter dem Haus")], ["vor", "in front of", say("vor der Tür")],
          ["über", "above, over", say("über dem Sofa")], ["unter", "under", say("unter dem Stuhl")], ["zwischen", "between", say("zwischen den Fenstern")],
        ]) +
        `<p><b>an</b> or <b>auf</b>? Both can be 'on' in English. Use <b>auf</b> for the top of a horizontal surface (auf dem Tisch, auf dem Boden) and <b>an</b> for something touching a side or an edge (an der Wand, an der Decke, am Fenster, am Meer).</p>` +
        tip(`The other prepositions never change: <b>mit, zu, bei, von, aus, nach, seit</b> always take the dative, and <b>für, ohne, durch, gegen, um</b> always take the accusative.`) },
      { id: "posverbs", h: "stellen and stehen, legen and liegen", html:
        `<p>English says 'put' and 'is' for almost everything. German looks at the position of the thing, and has one verb for putting it there and another for it being there.</p>` +
        tbl(["", "putting it there (wohin? + Akkusativ)", "it is there (wo? + Dativ)"], [
          ["upright, on legs or a base", "<mark>stellen</mark>", "<mark>stehen</mark>"], ["lying flat", "<mark>legen</mark>", "<mark>liegen</mark>"],
          ["hanging", "<mark>hängen</mark>", "<mark>hängen</mark>"], ["seated", "<mark>(sich) setzen</mark>", "<mark>sitzen</mark>"],
        ]) +
        exl([["Ich stelle die Flasche in den Kühlschrank.", "I'm putting the bottle in the fridge."], ["Die Flasche steht im Kühlschrank.", "The bottle is in the fridge."], ["Ich lege das Buch auf den Tisch.", "I'm putting the book on the table."], ["Das Buch liegt auf dem Tisch.", "The book is on the table."]]) +
        `<p>The action verbs are regular (gestellt, gelegt, gehängt). The position verbs are irregular: stehen – <b>gestanden</b>, liegen – <b>gelegen</b>, sitzen – <b>gesessen</b>.</p>` +
        tip(`A plate, a laptop and a car <b>stehen</b>: they rest on their base or wheels. A book lies flat on the table (liegt) but stands in the shelf (steht im Regal).`) },
      { id: "short", h: "Short forms: im, ins, am, ans", html:
        `<p>in and an melt together with dem and das. In speech you almost always hear the short form.</p>` +
        tbl(["", "wo? (Dativ)", "wohin? (Akkusativ)"], [
          ["in + der-word", "in dem = <mark>im</mark> Garten", "in den Garten"], ["in + das-word", "in dem = <mark>im</mark> Kino", "in das = <mark>ins</mark> Kino"], ["in + die-word", "in der Küche", "in die Küche"],
          ["an + der-word", "an dem = <mark>am</mark> Tisch", "an den Tisch"], ["an + das-word", "an dem = <mark>am</mark> Fenster", "an das = <mark>ans</mark> Fenster"], ["an + die-word", "an der Wand", "an die Wand"],
        ]) +
        exl([["Kommst du mit ins Kino?", "Are you coming along to the cinema?"], ["Wir sitzen am Tisch.", "We're sitting at the table."], ["Stell den Stuhl bitte ans Fenster.", "Please put the chair by the window."]]) },
    ],
  });

  // ====================================================================================================
  // Unit 15 — Unterwegs
  // ====================================================================================================
  N(15, "der Koffer", "-", "suitcase", "thing", { ex: ["Mein Koffer ist zu schwer.", "My suitcase is too heavy."] });
  N(15, "der Pass", "¨-e", "passport", "abs", { note: "Short for der Reisepass.", ex: ["Ich finde meinen Pass nicht.", "I can't find my passport."] });
  N(15, "das Gepäck", "/", "luggage", "abs", { r: "ge", m: 1, note: "Never plural: viel Gepäck = a lot of luggage.", ex: ["Wir haben viel Gepäck.", "We have a lot of luggage."] });
  N(15, "das Flugzeug", "-e", "plane, aeroplane", "abs", { ex: ["Das Flugzeug kommt um zehn Uhr an.", "The plane arrives at ten."] });
  N(15, "das Schiff", "-e", "ship, boat", "trans", { ex: ["Wir fahren mit dem Schiff nach England.", "We're going to England by ship."] });
  N(15, "die Straßenbahn", "-en", "tram", "trans", { r: "comp", b: "die Bahn", ex: ["Die Straßenbahn fährt alle zehn Minuten.", "The tram runs every ten minutes."] });
  N(15, "der Bahnsteig", "-e", "platform", "place", { ex: ["Der Zug wartet schon am Bahnsteig.", "The train is already waiting at the platform."] });
  N(15, "das Gleis", "-e", "track; platform (number)", "abs", { note: "Stations number their platforms as Gleis 1, Gleis 2 and so on.", ex: ["Der Zug nach Köln fährt von Gleis 3 ab.", "The train to Cologne leaves from platform 3."] });
  N(15, "die Abfahrt", "-en", "departure", "abs", { r: "comp", b: "die Fahrt", ex: ["Die Abfahrt ist um neun Uhr.", "Departure is at nine o'clock."] });
  N(15, "die Ankunft", "¨-e", "arrival", "abs", { ex: ["Die Ankunft in Wien ist um 18 Uhr.", "Arrival in Vienna is at 6 pm."] });
  N(15, "die Verspätung", "-en", "delay", "abs", { r: "ung", note: "Verspätung haben = to be late (trains, planes).", ex: ["Der Zug hat zwanzig Minuten Verspätung.", "The train is twenty minutes late."] });
  N(15, "das Doppelzimmer", "-", "double room", "abs", { r: "comp", b: "das Zimmer", note: "A room for one person is ein Einzelzimmer.", ex: ["Wir möchten ein Doppelzimmer für zwei Nächte.", "We'd like a double room for two nights."] });
  N(15, "die Rezeption", "-en", "reception (desk)", "place", { r: "ion", ex: ["Der Schlüssel ist an der Rezeption.", "The key is at reception."] });
  N(15, "der Gast", "¨-e", "guest", "person", { ex: ["Der Gast kommt aus Italien.", "The guest is from Italy."] });
  N(15, "der Ausflug", "¨-e", "trip, excursion", "abs", { r: "comp", b: "der Flug", note: "einen Ausflug machen = to go on a (day) trip.", ex: ["Am Sonntag machen wir einen Ausflug.", "On Sunday we're going on a trip."] });
  N(15, "die Sehenswürdigkeit", "-en", "sight, tourist attraction", "abs", { r: "keit", note: "Literally 'something worth seeing'.", ex: ["In Berlin gibt es viele Sehenswürdigkeiten.", "There are lots of sights in Berlin."] });
  Vb(15, "abfahren", "to depart, to leave", { sep: "ab", k: "a>ä", pp: "abgefahren", pt: "fuhr", aux: "s", c: "um neun Uhr", ex: ["Der Zug fährt um neun Uhr ab.", "The train leaves at nine."] });
  Vb(15, "einsteigen", "to get on, to board", { sep: "ein", pp: "eingestiegen", pt: "stieg", aux: "s", auxWhy: "is a change of place (from outside to inside)", c: "in den Zug", note: "einsteigen in + accusative: Ich steige in den Bus ein.", ex: ["Wir steigen in den Zug ein.", "We're getting on the train."] });
  Vb(15, "aussteigen", "to get off", { sep: "aus", pp: "ausgestiegen", pt: "stieg", aux: "s", auxWhy: "is a change of place (from inside to outside)", c: "am Bahnhof", ex: ["Ich steige am Bahnhof aus.", "I get off at the station."] });
  Vb(15, "umsteigen", "to change (trains, buses)", { sep: "um", pp: "umgestiegen", pt: "stieg", aux: "s", auxWhy: "is a change of place (from one train to the next)", c: "in Köln", ex: ["Sie müssen in Köln umsteigen.", "You have to change in Cologne."] });
  Vb(15, "buchen", "to book", { pp: "gebucht", c: "eine Reise", ex: ["Wir buchen ein Hotel am Meer.", "We're booking a hotel by the sea."] });
  Vb(15, "verpassen", "to miss (a train, a bus)", { pp: "verpasst", c: "den Bus", ex: ["Ich verpasse oft den Bus.", "I often miss the bus."] });
  Vb(15, "besichtigen", "to visit, to tour (a sight)", { pp: "besichtigt", c: "die Stadt", note: "For sights and buildings. For people use besuchen.", ex: ["Wir besichtigen heute das Museum.", "We're touring the museum today."] });
  Vb(15, "übernachten", "to stay overnight", { pp: "übernachtet", np: 1, c: "im Hotel", note: "über- doesn't split off here, so the participle has no ge-: Wir haben im Hotel übernachtet.", ex: ["Wir übernachten in einem Hotel.", "We're staying overnight in a hotel."] });
  W(15, "pünktlich", "on time, punctual", { ex: ["Der Zug ist heute pünktlich.", "The train is on time today."] });
  W(15, "unterwegs", "on the way, on the road", { ex: ["Ich bin gerade unterwegs.", "I'm on my way right now."] });
  W(15, "besetzt", "occupied, taken", { ex: ["Der Platz ist leider besetzt.", "Unfortunately the seat is taken."] });
  P(15, "Gute Reise!", "Have a good trip!", { ex: ["Tschüss und gute Reise!", "Bye and have a good trip!"] });
  P(15, "hin und zurück", "there and back; return (ticket)", { note: "A single ticket is einfach: Einmal nach Köln, einfach.", ex: ["Einmal nach Köln, hin und zurück, bitte.", "One return ticket to Cologne, please."] });
  P(15, "Ich habe ein Zimmer reserviert.", "I have reserved a room.", { ex: ["Guten Tag, ich habe ein Zimmer reserviert. Mein Name ist Weber.", "Hello, I have reserved a room. My name is Weber."] });

  C.SKILLS.push(
    { id: "perf2", u: 15, title: "Perfekt on the road: sein or haben, ge- or no ge-", concepts: ["perf2"], a: "perf2",
      sum: `<b>sein</b> for verbs that take you from A to B or change your position (gefahren, abgefahren, eingestiegen, angekommen), <b>haben</b> for everything else (gebucht, verpasst, übernachtet). Verbs with <b>be-, ver-, er-, ent-</b> and verbs in <b>-ieren</b> take no ge-, because ge- only attaches to a verb that is stressed on its first syllable. Separable verbs put ge in the middle: ab<mark>ge</mark>fahren.` },
    { id: "modalpraet", u: 15, title: "konnte, musste, wollte: modal verbs in the past", concepts: ["modalpraet"], a: "modalpraet",
      sum: `For modal verbs German uses the simple past, not the Perfekt, because two infinitives at the end (Ich habe nicht kommen können) are heavy. Drop the umlaut, add <b>-te</b> and the past endings: können → ich <mark>konnte</mark>, müssen → ich <mark>musste</mark>, dürfen → ich <mark>durfte</mark>, wollen → ich wollte, sollen → ich sollte. ich and er/sie/es are the same.` },
  );
  Object.assign(C.CONCEPTS, {
    perf2: { label: "Perfekt: sein or haben, ge- or no ge-", u: 15, a: "perf2" },
    modalpraet: { label: "Modal verbs in the past (konnte, musste)", u: 15, a: "modalpraet" },
  });
  C.BANK.perf2 = {
    title: "Perfekt: fill in the gap", ctitle: "sein or haben?",
    why: {
      move: "The verb takes someone or something <b>from A to B</b>, so the Perfekt is built with <b>sein</b>.",
      change: "Getting on, getting off, changing trains and landing are a <b>change of place</b>: you end up somewhere new. That takes <b>sein</b>, like every verb of movement.",
      stay: "<b>bleiben</b> takes <b>sein</b> although nothing moves. Together with sein itself it is the exception you have to remember.",
      haben: "There is a direct object (what?) and nobody moves from A to B, so it's <b>haben</b>, like most verbs.",
      night: "<b>übernachten</b> means staying somewhere, not travelling there. No movement from A to B, so it's <b>haben</b>.",
      weak: "A regular verb: <b>ge</b> + stem + <b>t</b>.",
      sep: "Separable verb: <b>ge</b> goes between the prefix and the verb, and the participle is one word: an<b>ge</b>kommen, ab<b>ge</b>fahren, ein<b>ge</b>stiegen.",
      insep: "The prefixes <b>be-, ver-, er-</b> and <b>ent-</b> are never stressed and never split off, so the participle takes <b>no ge-</b>: besichtigt, verpasst, erzählt.",
      ueber: "In übernachten the stress is on <b>-nach-</b>, so über- behaves like be- and ver-: it doesn't split off and the participle has <b>no ge-</b>.",
      ieren: "Verbs in <b>-ieren</b> never take ge-, and they always end in -t: reserviert, fotografiert, studiert.",
    },
    opt: {
      hat: "haben is for verbs without movement from A to B", habe: "haben is for verbs without movement from A to B", haben: "haben is for verbs without movement from A to B", habt: "haben is for verbs without movement from A to B",
      ist: "sein is only for movement from A to B, a change of state, and bleiben / sein", bin: "sein is only for movement from A to B, a change of state, and bleiben / sein", sind: "sein is only for movement from A to B, a change of state, and bleiben / sein", seid: "sein is only for movement from A to B, a change of state, and bleiben / sein",
    },
    note: tbl(["Verb type", "Participle"], [["regular", "<b>ge</b>bucht"], ["separable", "ab<b>ge</b>fahren"], ["be-, ver-, er-, ent-", "verpasst (no ge-)"], ["-ieren", "reserviert (no ge-)"]]),
    items: [
      ["Wir ___ mit dem Zug nach Italien gefahren.", "We went to Italy by train.", ["sind", "haben"], "move"],
      ["Der Zug ___ pünktlich abgefahren.", "The train left on time.", ["ist", "hat"], "move"],
      ["Wann ___ ihr in Wien angekommen?", "When did you arrive in Vienna?", ["seid", "habt"], "move"],
      ["Anna ___ in Köln umgestiegen.", "Anna changed trains in Cologne.", ["ist", "hat"], "change"],
      ["Das Flugzeug ___ um zehn Uhr gelandet.", "The plane landed at ten.", ["ist", "hat"], "change"],
      ["Wir ___ drei Tage in Wien geblieben.", "We stayed in Vienna for three days.", ["sind", "haben"], "stay"],
      ["Ich ___ den Bus verpasst.", "I missed the bus.", ["habe", "bin"], "haben"],
      ["Wir ___ die Stadt besichtigt.", "We toured the city.", ["haben", "sind"], "haben"],
      ["Tom ___ im Urlaub viele Fotos gemacht.", "Tom took lots of photos on holiday.", ["hat", "ist"], "haben"],
      ["Ich ___ zwei Nächte im Hotel übernachtet.", "I stayed at the hotel for two nights.", ["habe", "bin"], "night"],
      ["Wir haben ein Hotel am Meer {gebucht}.", "We booked a hotel by the sea.", "buchen", "weak"],
      ["Ich habe ein Zimmer {reserviert}.", "I reserved a room.", "reservieren", "ieren"],
      ["Der Zug ist um neun Uhr {abgefahren}.", "The train left at nine.", "abfahren", "sep"],
      ["Wir sind in Hamburg {umgestiegen}.", "We changed (trains) in Hamburg.", "umsteigen", "sep"],
      ["Sie sind am Bahnhof {ausgestiegen}.", "They got off at the station.", "aussteigen", "sep"],
      ["Bist du gut {angekommen}?", "Did you arrive safely?", "ankommen", "sep"],
      ["Ich habe den Zug {verpasst}.", "I missed the train.", "verpassen", "insep"],
      ["Am Montag haben wir das Museum {besichtigt}.", "On Monday we toured the museum.", "besichtigen", "insep"],
      ["Wir haben in einem Hotel {übernachtet}.", "We stayed the night in a hotel.", "übernachten", "ueber"],
      ["Wir {sind} mit dem Zug nach Regensburg {gefahren}.", "We went to Regensburg by train.", "fahren · Perfekt", "move"],
      ["Er {ist} in die Straßenbahn {eingestiegen}.", "He got on the tram.", "einsteigen · Perfekt", "change"],
      ["Ich {habe} eine Reise nach Spanien {gebucht}.", "I booked a trip to Spain.", "buchen · Perfekt", "haben"],
    ],
  };
  C.FORMS.modalpraet = {
    title: "Put the modal verb in the past", hint: "Präteritum",
    note: `<p>Modal verbs in the past: stem <b>without the umlaut</b> + <b>-te</b> + ending. ich and er/sie/es are the same. The infinitive still goes to the end.</p>`,
    sets: [
      { inf: "können", en: "could, was able to", forms: ["konnte", "konntest", "konnte", "konnten", "konntet", "konnten"], pres: ["kann", "kannst", "kann", "können", "könnt", "können"],
        comps: ["gestern nicht kommen", "den Bahnhof nicht finden", "im Urlaub lange schlafen", "kein Zimmer finden"] },
      { inf: "müssen", en: "had to", forms: ["musste", "musstest", "musste", "mussten", "musstet", "mussten"], pres: ["muss", "musst", "muss", "müssen", "müsst", "müssen"],
        comps: ["lange auf den Zug warten", "in Köln umsteigen", "gestern früh aufstehen", "ein Taxi nehmen"] },
      { inf: "wollen", en: "wanted to", forms: ["wollte", "wolltest", "wollte", "wollten", "wolltet", "wollten"], pres: ["will", "willst", "will", "wollen", "wollt", "wollen"],
        comps: ["ans Meer fahren", "die Stadt besichtigen", "noch nicht nach Hause gehen", "einen Ausflug machen"] },
      { inf: "dürfen", en: "was allowed to", forms: ["durfte", "durftest", "durfte", "durften", "durftet", "durften"], pres: ["darf", "darfst", "darf", "dürfen", "dürft", "dürfen"],
        comps: ["im Museum nicht fotografieren", "ohne Pass nicht reisen", "am Abend lange fernsehen"] },
      { inf: "sollen", en: "was supposed to", forms: ["sollte", "solltest", "sollte", "sollten", "solltet", "sollten"], pres: ["soll", "sollst", "soll", "sollen", "sollt", "sollen"],
        comps: ["um acht Uhr am Bahnhof sein", "die Fahrkarten kaufen", "ein Zimmer reservieren"] },
    ],
  };
  C.WRITE.push({ u: 15, task: "Write Lea a message about a weekend trip from München to Regensburg, real or imagined. How did you travel (Wir sind mit dem Zug nach … gefahren)? Where did you stay and what did you see (Wir haben … übernachtet / besichtigt)? Add two things you had to do, wanted to do or couldn't do (Wir mussten …, Ich konnte nicht …)." });
  C.UNITS.push({
    u: 15, de: "Unterwegs", en: "Travel, the Perfekt on the road and modal verbs in the past", min: 8,
    lesson: [
      { id: "travel", h: "Trains, planes and hotels", html:
        `<p>At the station you need three verbs built on steigen (to climb): ${say("einsteigen")} to get on, ${say("umsteigen")} to change, ${say("aussteigen")} to get off. All three are separable, like ${say("abfahren")} (to leave) and ${say("ankommen")} (to arrive).</p>` +
        exl([["Der Zug nach Köln fährt von Gleis 3 ab.", "The train to Cologne leaves from platform 3."], ["Der Zug hat zehn Minuten Verspätung.", "The train is ten minutes late."], ["Sie müssen in Frankfurt umsteigen.", "You have to change in Frankfurt."],
          ["Einmal nach Wien, hin und zurück, bitte.", "One return ticket to Vienna, please."], ["Ist der Platz frei? — Nein, er ist leider besetzt.", "Is this seat free? — No, I'm afraid it's taken."]]) +
        tbl(["der", "die", "das"], [
          [g("der", "Koffer"), g("die", "Abfahrt"), g("das", "Gepäck")], [g("der", "Bahnsteig"), g("die", "Ankunft"), g("das", "Gleis")],
          [g("der", "Ausflug"), g("die", "Verspätung"), g("das", "Flugzeug")], [g("der", "Gast"), g("die", "Rezeption"), g("das", "Schiff")],
        ]) +
        `<p>At the hotel:</p>` +
        exl([["Guten Tag, ich habe ein Zimmer reserviert.", "Hello, I have reserved a room."], ["Wir möchten ein Doppelzimmer für drei Nächte.", "We'd like a double room for three nights."], ["Der Schlüssel ist an der Rezeption.", "The key is at reception."]]) +
        tip(`Many nouns made from a verb end in <b>-t</b> or <b>-ung</b>, and those are feminine: fahren → die Fahrt, abfahren → ${g("die", "Abfahrt")}, ankommen → ${g("die", "Ankunft")}, sich verspäten → ${g("die", "Verspätung")}.`) },
      { id: "perf2", h: "A trip in the Perfekt: sein or haben?", html:
        `<p>Unit 11 gave you the Perfekt: haben or sein in position 2, the participle at the end. Travel stories are full of movement, so now you need <b>sein</b> much more often. The test stays the same: does the verb take you from A to B, or change your position?</p>` +
        tbl(["", "auxiliary", "why", "example"], [
          ["from A to B", "<mark>sein</mark>", "you end up somewhere else", say("Wir sind nach Wien gefahren.")],
          ["change of place or state", "<mark>sein</mark>", "outside → inside, lying → standing", say("Ich bin in Köln umgestiegen.")],
          ["bleiben and sein", "<mark>sein</mark>", "the two exceptions", say("Wir sind drei Tage geblieben.")],
          ["everything else", "<mark>haben</mark>", "nobody changes place", say("Wir haben ein Hotel gebucht.")],
        ]) +
        warn(`übernachten and besichtigen happen on a trip, but they don't take you from A to B: ${say("Wir haben in Wien übernachtet.")} ${say("Wir haben die Stadt besichtigt.")}`) +
        `<p><b>ge- or no ge-?</b> The prefix ge- only attaches to a verb that is stressed on its first syllable. That one fact explains all four patterns:</p>` +
        tbl(["Type", "Participle", "Examples"], [
          ["regular", "ge + stem + t", "buchen → <mark>ge</mark>bucht, packen → <mark>ge</mark>packt"],
          ["separable (stressed prefix)", "prefix + ge + …", "abfahren → ab<mark>ge</mark>fahren, einsteigen → ein<mark>ge</mark>stiegen, ankommen → an<mark>ge</mark>kommen"],
          ["be-, ver-, er-, ent- (unstressed prefix)", "no ge-", "besichtigen → besichtigt, verpassen → verpasst, erzählen → erzählt"],
          ["-ieren (stress on -ier-)", "no ge-, always -t", "reservieren → reserviert, fotografieren → fotografiert"],
        ]) +
        tip(`Say the verb aloud. Is the stress on the prefix (<b>AB</b>fahren, <b>AN</b>kommen)? Then it's separable and ge goes in the middle. Is the stress further back (ver<b>PAS</b>sen, be<b>SICH</b>tigen, über<b>NACH</b>ten, reser<b>VIE</b>ren)? Then there's no ge- at all.`) },
      { id: "modalpraet", h: "konnte, musste, wollte: modal verbs in the past", html:
        `<p>For modal verbs, German speakers don't use the Perfekt. They use the simple past (Präteritum), just as they say <b>ich war</b> and <b>ich hatte</b>. The reason is practical: the Perfekt would need two infinitives at the end (Ich habe nicht kommen können), and that is heavy.</p>` +
        `<p>The recipe: take the stem, <b>drop the umlaut</b>, add <b>-te</b>, then the same endings as hatte.</p>` +
        tbl(["", "können", "müssen", "wollen", "dürfen", "sollen"], [
          ["ich", "<mark>konnte</mark>", "<mark>musste</mark>", "wollte", "<mark>durfte</mark>", "sollte"], ["du", "konntest", "musstest", "wolltest", "durftest", "solltest"],
          ["er / sie / es", "<mark>konnte</mark>", "<mark>musste</mark>", "wollte", "<mark>durfte</mark>", "sollte"], ["wir", "konnten", "mussten", "wollten", "durften", "sollten"],
          ["ihr", "konntet", "musstet", "wolltet", "durftet", "solltet"], ["sie / Sie", "konnten", "mussten", "wollten", "durften", "sollten"],
        ]) +
        `<p>The sentence bracket is the same as in the present: the modal in position 2, the infinitive at the end.</p>` +
        brk(["Position 1", "modal", "Middle", "End"], ["x", "v", "x", "e"], [["Ich", "konnte", "gestern nicht", "kommen."], ["Wir", "mussten", "in Köln", "umsteigen."], ["Im Museum", "durften", "wir nicht", "fotografieren."]]) +
        warn(`<b>ich</b> and <b>er/sie/es</b> have the same form, with no -t at the end: er konnte, sie musste.`) +
        tip(`möchten has no past of its own. For 'I wanted' use <b>wollte</b>: Heute möchte ich Pizza. Gestern wollte ich Pizza.`) },
    ],
  });

  // ====================================================================================================
  // Unit 16 — Weil & dass
  // ====================================================================================================
  N(16, "die Meinung", "-en", "opinion", "abs", { r: "ung", note: "Meiner Meinung nach … = In my opinion …", ex: ["Was ist deine Meinung?", "What's your opinion?"] });
  N(16, "der Grund", "¨-e", "reason", "abs", { ex: ["Was ist der Grund für die Verspätung?", "What's the reason for the delay?"] });
  N(16, "das Gefühl", "-e", "feeling", "abs", { r: "ge", ex: ["Ich habe ein gutes Gefühl.", "I have a good feeling."] });
  N(16, "die Angst", "¨-e", "fear", "abs", { note: "Angst haben vor + dative = to be afraid of: Ich habe Angst vor dem Hund.", ex: ["Hast du Angst?", "Are you afraid?"] });
  N(16, "das Problem", "-e", "problem", "abs", { ex: ["Das ist kein Problem.", "That's no problem."] });
  N(16, "die Idee", "-n", "idea", "abs", { r: "e", ex: ["Das ist eine gute Idee!", "That's a good idea!"] });
  N(16, "die Wolke", "-n", "cloud", "abs", { r: "e", ex: ["Am Himmel ist keine Wolke.", "There isn't a cloud in the sky."] });
  N(16, "das Gewitter", "-", "thunderstorm", "abs", { r: "ge", ex: ["Heute Abend gibt es ein Gewitter.", "There's going to be a thunderstorm tonight."] });
  N(16, "der Himmel", "/", "sky; heaven", "abs", { ex: ["Der Himmel ist heute grau.", "The sky is grey today."] });
  N(16, "die Temperatur", "-en", "temperature", "abs", { r: "ur", ex: ["Die Temperatur ist heute sehr hoch.", "The temperature is very high today."] });
  N(16, "der Frühling", "-e", "spring", "time", { r: "season", note: "'In spring' is im Frühling. The same goes for all four seasons.", ex: ["Im Frühling ist es schon warm.", "In spring it's already warm."] });
  N(16, "der Sommer", "-", "summer", "time", { r: "season", ex: ["Im Sommer fahren wir ans Meer.", "In summer we go to the sea."] });
  N(16, "der Herbst", "-e", "autumn, fall", "time", { r: "season", ex: ["Im Herbst regnet es oft.", "In autumn it often rains."] });
  N(16, "der Winter", "-", "winter", "time", { r: "season", ex: ["Im Winter schneit es.", "In winter it snows."] });
  Vb(16, "denken", "to think", { pp: "gedacht", pt: "dachte", c: "an den Urlaub", note: "denken an + accusative = to think of: Ich denke an dich.", ex: ["Ich denke oft an dich.", "I often think of you."] });
  Vb(16, "meinen", "to think, to mean", { pp: "gemeint", nc: 1, note: "For opinions: Ich meine, dass … And to ask what someone means: Was meinst du?", ex: ["Was meinst du?", "What do you think?"] });
  Vb(16, "hoffen", "to hope", { pp: "gehofft", c: "auf gutes Wetter", ex: ["Wir hoffen auf gutes Wetter.", "We're hoping for good weather."] });
  Vb(16, "scheinen", "to shine", { pp: "geschienen", pt: "schien", nc: 1, ex: ["Heute scheint die Sonne.", "The sun is shining today."] });
  Vb(16, "regnen", "to rain", { pp: "geregnet", nc: 1, note: "Only with es: es regnet, es hat geregnet.", ex: ["Es regnet schon den ganzen Tag.", "It has been raining all day."] });
  Vb(16, "schneien", "to snow", { pp: "geschneit", nc: 1, note: "Only with es: es schneit, es hat geschneit.", ex: ["In den Bergen schneit es.", "It's snowing in the mountains."] });
  Vb(16, "lachen", "to laugh", { pp: "gelacht", c: "viel", ex: ["Die Kinder lachen viel.", "The children laugh a lot."] });
  W(16, "weil", "because", { note: "Sends the verb to the end of its clause: …, weil ich krank bin.", ex: ["Ich bleibe zu Hause, weil ich krank bin.", "I'm staying at home because I'm ill."] });
  W(16, "dass", "that (linking word)", { note: "Two s. With one s, das is an article or a pronoun.", ex: ["Ich glaube, dass sie heute kommt.", "I think that she's coming today."] });
  W(16, "wenn", "if; when, whenever", { note: "To ask about a time, use wann.", ex: ["Wenn es regnet, bleibe ich zu Hause.", "If it rains, I stay at home."] });
  W(16, "deshalb", "that's why, so", { note: "Counts as position 1, so the verb comes next: …, deshalb bleibe ich zu Hause.", ex: ["Ich bin krank, deshalb bleibe ich zu Hause.", "I'm ill, so I'm staying at home."] });
  W(16, "glücklich", "happy", { ex: ["Im Urlaub bin ich immer glücklich.", "On holiday I'm always happy."] });
  W(16, "traurig", "sad", { ex: ["Warum bist du so traurig?", "Why are you so sad?"] });
  W(16, "sicher", "sure, certain; safe", { ex: ["Bist du sicher?", "Are you sure?"] });
  W(16, "langweilig", "boring", { ex: ["Der Film ist langweilig.", "The film is boring."] });
  P(16, "Das stimmt.", "That's right. / That's true.", { ex: ["Deutsch ist nicht leicht. — Das stimmt.", "German isn't easy. — That's true."] });
  P(16, "Keine Ahnung!", "No idea!", { ex: ["Wo ist Tom? — Keine Ahnung!", "Where's Tom? — No idea!"] });

  C.SKILLS.push(
    { id: "weil", u: 16, title: "weil: the verb goes to the end", concepts: ["weil"], a: "weil",
      sum: `<b>weil</b> (because) opens a subordinate clause, and German marks a subordinate clause by parking the conjugated verb at the <b>very end</b>: Ich bleibe zu Hause, weil ich krank <mark>bin</mark>. A comma always separates the two clauses.` },
    { id: "dass", u: 16, title: "dass: saying what you think and know", concepts: ["dass"], a: "dass",
      sum: `<b>dass</b> (that) introduces what someone says, thinks, knows or hopes. It is a subordinate clause, so the verb goes to the end: Ich glaube, dass er heute <mark>kommt</mark>. Don't mix it up with das (one s), the article or pronoun.` },
    { id: "wenn", u: 16, title: "wenn: if and whenever", concepts: ["wenn"], a: "wenn",
      sum: `<b>wenn</b> means 'if' or 'whenever', and its verb goes to the end. If the wenn-clause comes first, it fills position 1 of the whole sentence, so the main verb follows right after the comma: Wenn es <mark>regnet</mark>, <mark>bleibe</mark> ich zu Hause.` },
    { id: "nskonn", u: 16, title: "weil, denn or deshalb? Choosing the connector", concepts: ["nskonn"], a: "nskonn",
      sum: `Three kinds of connector, three word orders. <b>und, aber, oder, denn</b>: nothing changes. <b>deshalb, dann</b>: the connector is position 1, so the verb comes right after it. <b>weil, dass, wenn</b>: the verb goes to the end. Look at where the verb stands and you know which kind you need.` },
  );
  Object.assign(C.CONCEPTS, {
    weil: { label: "weil (verb at the end)", u: 16, a: "weil" },
    dass: { label: "dass-clauses", u: 16, a: "dass" },
    wenn: { label: "wenn (if / whenever)", u: 16, a: "wenn" },
    nskonn: { label: "Choosing the connector", u: 16, a: "nskonn" },
  });
  const SUB_NOTE = `<p class="muted small">Subordinate clause: connector first, conjugated verb last, comma between the clauses.</p>`;
  C.BANK.weil = {
    title: "weil: fill in the verb", ctitle: "Which one is right?",
    why: {
      end: "<b>weil</b> opens a subordinate clause, and there the conjugated verb goes to the <b>very end</b>: …, weil ich krank <mark>bin</mark>.",
      modal: "With a modal verb, the infinitive comes first and the conjugated modal goes last: …, weil ich arbeiten <mark>muss</mark>.",
      perf: "In the Perfekt, the participle comes first and the conjugated haben or sein goes last: …, weil er den Bus verpasst <mark>hat</mark>.",
      sep: "At the end of a subordinate clause a separable verb is back in one piece: Ich stehe auf → …, weil ich <mark>aufstehe</mark>.",
      first: "The weil-clause comes first, so it fills position 1 of the whole sentence. The main verb must be in position 2, right after the comma: Weil es regnet, <mark>bleiben</mark> wir zu Hause.",
      answer: "A warum-question is answered with <b>weil</b>, and the verb at the end (bin) shows that it's a subordinate clause.",
    },
    opt: {
      "weil ich habe keine Zeit": "that is main-clause order. After weil the verb can't stay in position 2",
      "weil habe ich keine Zeit": "the verb can't come right after weil. It goes to the very end",
      "weil regnet es": "the verb can't come right after weil. It goes to the very end",
      "weil es regnen": "the verb must be conjugated (es regnet), and it stands at the end",
      "Weil ich muss arbeiten": "the conjugated verb (muss) has to be the last word, behind the infinitive",
      "Weil muss ich arbeiten": "the verb can't come right after weil. It goes to the very end",
      "wir bleiben": "the weil-clause already fills position 1, so the verb has to come before the subject",
      Denn: "denn keeps the verb in position 2 (denn ich bin krank) and can't start an answer on its own",
      Dass: "dass means 'that'. It doesn't give a reason",
    },
    note: SUB_NOTE,
    items: [
      ["→ Join the sentences with weil", "Ich bleibe zu Hause. Ich bin krank.", ["Ich bleibe zu Hause, weil ich krank bin.", "Weil ich krank bin, bleibe ich zu Hause."], "end", "I'm staying at home because I'm ill."],
      ["→ Join the sentences with weil", "Wir bleiben im Hotel. Es regnet.", ["Wir bleiben im Hotel, weil es regnet.", "Weil es regnet, bleiben wir im Hotel."], "end", "We're staying in the hotel because it's raining."],
      ["→ Join the sentences with weil", "Ich lerne Deutsch. Ich möchte in Berlin arbeiten.", ["Ich lerne Deutsch, weil ich in Berlin arbeiten möchte.", "Weil ich in Berlin arbeiten möchte, lerne ich Deutsch."], "modal", "I'm learning German because I'd like to work in Berlin."],
      ["→ Join the sentences with weil", "Ich kann nicht kommen. Ich muss arbeiten.", ["Ich kann nicht kommen, weil ich arbeiten muss.", "Weil ich arbeiten muss, kann ich nicht kommen."], "modal", "I can't come because I have to work."],
      ["→ Join the sentences with weil", "Tom kommt später. Er hat den Bus verpasst.", ["Tom kommt später, weil er den Bus verpasst hat.", "Weil er den Bus verpasst hat, kommt Tom später.", "Weil Tom den Bus verpasst hat, kommt er später."], "perf", "Tom is coming later because he missed the bus."],
      ["→ Join the sentences with weil", "Anna ist müde. Sie steht jeden Tag um fünf Uhr auf.", ["Anna ist müde, weil sie jeden Tag um fünf Uhr aufsteht.", "Weil sie jeden Tag um fünf Uhr aufsteht, ist Anna müde.", "Weil Anna jeden Tag um fünf Uhr aufsteht, ist sie müde."], "sep", "Anna is tired because she gets up at five every day."],
      ["Ich esse nichts, weil ich keinen Hunger {habe}.", "I'm not eating anything because I'm not hungry.", "haben", "end"],
      ["Wir fahren ans Meer, weil das Wetter schön {ist}.", "We're going to the sea because the weather is nice.", "sein", "end"],
      ["Ich bin glücklich, weil heute die Sonne {scheint}.", "I'm happy because the sun is shining today.", "scheinen", "end"],
      ["Er nimmt ein Taxi, weil er den Bus verpasst {hat}.", "He's taking a taxi because he missed the bus.", "haben · Perfekt", "perf"],
      ["Sie lernt viel, weil sie in Deutschland studieren {will|möchte}.", "She studies a lot because she wants to go to university in Germany.", "wollen", "modal"],
      ["Ich gehe jetzt ins Bett, weil ich morgen um fünf Uhr {aufstehe}.", "I'm going to bed now because I'm getting up at five tomorrow.", "aufstehen", "sep"],
      ["Ich komme nicht, ___.", "I'm not coming because I have no time.", ["weil ich keine Zeit habe", "weil ich habe keine Zeit", "weil habe ich keine Zeit"], "end"],
      ["Wir bleiben zu Hause, ___.", "We're staying at home because it's raining.", ["weil es regnet", "weil regnet es", "weil es regnen"], "end"],
      ["___, gehe ich nicht ins Kino.", "Because I have to work, I'm not going to the cinema.", ["Weil ich arbeiten muss", "Weil ich muss arbeiten", "Weil muss ich arbeiten"], "modal"],
      ["Weil es regnet, ___ zu Hause.", "Because it's raining, we're staying at home.", ["bleiben wir", "wir bleiben"], "first"],
      ["Warum kommst du nicht? — ___ ich krank bin.", "Why aren't you coming? — Because I'm ill.", ["Weil", "Denn", "Dass"], "answer"],
    ],
  };
  C.ORDER.weil = [
    ["I'm staying at home because I'm ill.", "ich|*bleibe|zu Hause,|weil ich|krank|*bin", "."],
    ["We're not going to the park because it's raining.", "wir|*gehen|nicht in den Park,|weil es|*regnet", "."],
    ["She's learning German because she wants to work in Vienna.", "sie|*lernt|Deutsch,|weil sie|in Wien|arbeiten|*will", "."],
    ["He's tired because he worked a lot.", "er|*ist|müde,|weil er|viel|gearbeitet|*hat", "."],
    ["I'm taking the bus because my car is broken.", "ich|*nehme|den Bus,|weil mein Auto|kaputt|*ist", "."],
    ["We're happy because the sun is shining.", "wir|*sind|glücklich,|weil die Sonne|*scheint", "."],
    ["I can't come because I have to work.", "ich|*kann|nicht kommen,|weil ich|arbeiten|*muss", "."],
    ["Tom is late because he missed the train.", "Tom|*kommt|zu spät,|weil er|den Zug|verpasst|*hat", "."],
    ["Anna isn't eating anything because she isn't hungry.", "Anna|*isst|nichts,|weil sie|keinen Hunger|*hat", "."],
    ["I'm going to bed because I'm getting up early tomorrow.", "ich|*gehe|ins Bett,|weil ich|morgen früh|*aufstehe", "."],
    ["Because it's raining, we're staying at home.", "weil es|*regnet,|*bleiben|wir|zu Hause", "."],
    ["Because I have no time, I'm not coming.", "weil ich|keine Zeit|*habe,|*komme|ich|nicht", "."],
  ];
  C.ORDER_RULE.weil = { strict: true, text: "<b>weil</b> opens a subordinate clause: its conjugated verb goes to the <b>very end</b>, behind an infinitive or participle. The main clause keeps its verb in position 2. If the weil-clause comes first, it counts as position 1, so the main verb follows right after the comma." };

  C.BANK.dass = {
    title: "dass: fill in the gap", ctitle: "Which one is right?",
    why: {
      end: "<b>dass</b> opens a subordinate clause, so the conjugated verb goes to the <b>very end</b>: Ich glaube, dass er keine Zeit <mark>hat</mark>.",
      modal: "With a modal verb, the infinitive comes first and the conjugated modal goes last: …, dass er arbeiten <mark>muss</mark>.",
      perf: "In the Perfekt, the participle comes first and the conjugated haben or sein goes last: …, dass du gut angekommen <mark>bist</mark>.",
      sep: "At the end of a subordinate clause a separable verb is back in one piece: Ihr kommt mit → …, dass ihr <mark>mitkommt</mark>.",
      report: "Reporting what someone says: the clause starts with dass, <b>ich</b> becomes <b>er</b> (it's Tom speaking), and the verb goes to the end in the er-form: hat.",
      link: "After verbs of thinking, saying, knowing, hoping and feeling, the content clause starts with <b>dass</b> (two s). It links two clauses and can't be replaced by dieses or welches.",
      article: "Here <b>das</b> (one s) is the article of the noun: das Buch. You could say dieses Buch instead. The linking word dass never stands in front of its own noun.",
    },
    opt: {
      das: "das with one s is an article or pronoun (das Buch, das ist gut). The linking word has two s",
      Dass: "dass with two s links two clauses. In front of a noun you need the article das",
      was: "was means 'what'. To say 'that …' you need dass",
      weil: "weil gives a reason. Here the clause says what you are sure of",
      wenn: "wenn sets a condition (if). Here the clause says what you are sure of",
      "dass du hast morgen Zeit": "that is main-clause order. After dass the verb goes to the end",
      "dass hast du morgen Zeit": "the verb can't come right after dass. It goes to the very end",
      "dass er muss arbeiten": "the conjugated verb (muss) has to be the last word, behind the infinitive",
      "dass muss er arbeiten": "the verb can't come right after dass. It goes to the very end",
      "dass ich komme zu spät": "that is main-clause order. After dass the verb goes to the end",
      "dass komme ich zu spät": "the verb can't come right after dass. It goes to the very end",
    },
    note: SUB_NOTE,
    items: [
      ["→ Start with: Ich glaube, dass …", "Das Hotel ist zu teuer.", ["Ich glaube, dass das Hotel zu teuer ist."], "end", "I think that the hotel is too expensive."],
      ["→ Start with: Ich finde, dass …", "Deutsch ist nicht so schwer.", ["Ich finde, dass Deutsch nicht so schwer ist."], "end", "I think that German isn't that hard."],
      ["→ Start with: Ich hoffe, dass …", "Du kannst morgen kommen.", ["Ich hoffe, dass du morgen kommen kannst."], "modal", "I hope that you can come tomorrow."],
      ["→ Start with: Ich weiß, dass …", "Anna hat den Zug verpasst.", ["Ich weiß, dass Anna den Zug verpasst hat."], "perf", "I know that Anna missed the train."],
      ["→ Start with: Es ist schön, dass …", "Ihr kommt mit.", ["Es ist schön, dass ihr mitkommt."], "sep", "It's nice that you're coming along."],
      ["→ Start with: Tom sagt, dass er …", "Tom: „Ich habe heute keine Zeit.“", ["Tom sagt, dass er heute keine Zeit hat."], "report", "Tom says that he has no time today."],
      ["Ich glaube, dass er heute keine Zeit {hat}.", "I think he has no time today.", "haben", "end"],
      ["Wir wissen, dass das Hotel sehr teuer {ist}.", "We know that the hotel is very expensive.", "sein", "end"],
      ["Sie sagt, dass sie morgen nicht kommen {kann}.", "She says she can't come tomorrow.", "können", "modal"],
      ["Ich hoffe, dass du gut {angekommen} {bist}.", "I hope you arrived safely.", "ankommen · Perfekt", "perf"],
      ["Ich weiß, dass der Zug um acht Uhr {abfährt}.", "I know that the train leaves at eight.", "abfahren", "sep"],
      ["Ich finde, {dass} das eine gute Idee ist.", "I think that's a good idea.", "that", "link"],
      ["Ich weiß, ___ du müde bist.", "I know that you're tired.", ["dass", "das", "was"], "link"],
      ["Ich bin sicher, ___ sie heute kommt.", "I'm sure that she's coming today.", ["dass", "weil", "wenn"], "link"],
      ["___ Buch ist sehr interessant.", "The book is very interesting.", ["Das", "Dass"], "article"],
      ["Ich hoffe, ___.", "I hope that you have time tomorrow.", ["dass du morgen Zeit hast", "dass du hast morgen Zeit", "dass hast du morgen Zeit"], "end"],
      ["Er sagt, ___.", "He says that he has to work.", ["dass er arbeiten muss", "dass er muss arbeiten", "dass muss er arbeiten"], "modal"],
      ["Es tut mir leid, ___.", "I'm sorry that I'm late.", ["dass ich zu spät komme", "dass ich komme zu spät", "dass komme ich zu spät"], "end"],
    ],
  };
  C.ORDER.dass = [
    ["I think that the film is good.", "ich|*glaube,|dass der Film|gut|*ist", "."],
    ["She says that she has no time.", "sie|*sagt,|dass sie|keine Zeit|*hat", "."],
    ["I hope that you can come.", "ich|*hoffe,|dass du|kommen|*kannst", "."],
    ["We know that he lives in Berlin.", "wir|*wissen,|dass er|in Berlin|*wohnt", "."],
    ["I think that German is easy.", "ich|*finde,|dass Deutsch|leicht|*ist", "."],
    ["He says that he missed the bus.", "er|*sagt,|dass er|den Bus|verpasst|*hat", "."],
    ["It's nice that you're here.", "es|*ist|schön,|dass du|hier|*bist", "."],
    ["It's great that you're coming along.", "es|*ist|toll,|dass du|*mitkommst", "."],
    ["Do you think that it's going to rain tomorrow?", "*glaubst|du,|dass es|morgen|*regnet", "?"],
    ["I know that you have to work a lot.", "ich|*weiß,|dass du|viel|arbeiten|*musst", "."],
    ["Anna thinks that the hotel is too expensive.", "Anna|*meint,|dass das Hotel|zu teuer|*ist", "."],
  ];
  C.ORDER_RULE.dass = { strict: true, text: "<b>dass</b> opens a subordinate clause: its conjugated verb goes to the <b>very end</b>, behind an infinitive or participle. The main clause in front of the comma keeps normal word order." };

  C.BANK.wenn = {
    title: "wenn: fill in the verb", ctitle: "Which one is right?",
    why: {
      end: "<b>wenn</b> (if, whenever) opens a subordinate clause, so the conjugated verb goes to the <b>very end</b>: …, wenn ich Zeit <mark>habe</mark>.",
      sep: "At the end of a subordinate clause a separable verb is back in one piece: Ich komme an → …, wenn ich <mark>ankomme</mark>.",
      first: "The wenn-clause comes first and counts as position 1 of the whole sentence. The main verb must be in position 2, so it follows right after the comma, before the subject: Wenn es regnet, <mark>bleibe</mark> ich zu Hause.",
      both: "Two rules at once: the verb of the wenn-clause goes to its end, and the main verb follows right after the comma. That gives <b>verb, verb</b> in the middle: Wenn es <mark>regnet</mark>, <mark>nehme</mark> ich den Bus.",
      wann: "<b>Wann</b> asks a question about a time. wenn never asks: it means 'if' or 'whenever'.",
      cond: "This isn't a question. It says in which situation something happens (whenever I'm tired …), so it's <b>wenn</b>, with the verb at the end of its clause.",
    },
    opt: {
      "ich bleibe": "the wenn-clause already fills position 1, so the verb has to come before the subject",
      "die Kinder sind glücklich": "the wenn-clause already fills position 1, so the verb has to come before the subject",
      Wenn: "wenn can't ask a question. For 'when?' use wann",
      Wann: "wann only asks questions about time. For 'if / whenever' use wenn",
      "wenn das Wetter ist schön": "that is main-clause order. After wenn the verb goes to the end",
      "wenn ist das Wetter schön": "the verb can't come right after wenn. It goes to the very end",
    },
    note: SUB_NOTE,
    items: [
      ["→ Join the sentences with wenn. Start with Wenn …", "Es regnet. Ich bleibe zu Hause.", ["Wenn es regnet, bleibe ich zu Hause."], "first", "If it rains, I stay at home."],
      ["→ Join the sentences with wenn. Start with Wenn …", "Ich habe Zeit. Ich besuche dich.", ["Wenn ich Zeit habe, besuche ich dich."], "first", "If I have time, I'll visit you."],
      ["→ Join the sentences with wenn. Start with Wenn …", "Das Wetter ist schön. Wir fahren ans Meer.", ["Wenn das Wetter schön ist, fahren wir ans Meer."], "first", "If the weather is nice, we'll go to the sea."],
      ["→ Join the sentences with wenn. Start with Wenn …", "Du bist müde. Du musst schlafen.", ["Wenn du müde bist, musst du schlafen."], "first", "If you're tired, you have to sleep."],
      ["→ Join the sentences with wenn. Start with Ich …", "Ich rufe dich an. Ich komme an.", ["Ich rufe dich an, wenn ich ankomme."], "sep", "I'll call you when I arrive."],
      ["Wenn ich Zeit {habe}, komme ich mit.", "If I have time, I'll come along.", "haben", "end"],
      ["Ich bin glücklich, wenn ich Urlaub {habe}.", "I'm happy when I'm on holiday.", "haben", "end"],
      ["Ruf mich bitte an, wenn du {ankommst}.", "Please call me when you arrive.", "ankommen", "sep"],
      ["Wenn die Sonne scheint, {gehen} wir in den Park.", "When the sun shines, we go to the park.", "gehen", "first"],
      ["Wenn du Hunger hast, {kannst} du etwas essen.", "If you're hungry, you can eat something.", "können", "first"],
      ["Wenn es {regnet}, {nehme} ich den Bus.", "When it rains, I take the bus.", "regnen · nehmen", "both"],
      ["Wenn ich krank bin, ___ zu Hause.", "When I'm ill, I stay at home.", ["bleibe ich", "ich bleibe"], "first"],
      ["Wenn es schneit, ___.", "When it snows, the children are happy.", ["sind die Kinder glücklich", "die Kinder sind glücklich"], "first"],
      ["Wir machen einen Ausflug, ___.", "We'll go on a trip if the weather is nice.", ["wenn das Wetter schön ist", "wenn das Wetter ist schön", "wenn ist das Wetter schön"], "end"],
      ["___ kommst du nach Hause?", "When are you coming home?", ["Wann", "Wenn"], "wann"],
      ["___ ich müde bin, trinke ich Kaffee.", "When I'm tired, I drink coffee.", ["Wenn", "Wann"], "cond"],
    ],
  };
  C.ORDER.wenn = [
    ["If it rains, I stay at home.", "wenn es|*regnet,|*bleibe|ich|zu Hause", "."],
    ["If I have time, I'll come along.", "wenn ich|Zeit|*habe,|*komme|ich|mit", "."],
    ["When the sun shines, we go to the park.", "wenn die Sonne|*scheint,|*gehen|wir|in den Park", "."],
    ["If you're tired, you have to sleep.", "wenn du|müde|*bist,|*musst|du|schlafen", "."],
    ["When I'm ill, I drink tea.", "wenn ich|krank|*bin,|*trinke|ich|Tee", "."],
    ["If you want, we can go to the cinema.", "wenn du|*willst,|*können|wir|ins Kino|gehen", "."],
    ["If the train is late, I'll take a taxi.", "wenn der Zug|Verspätung|*hat,|*nehme|ich|ein Taxi", "."],
    ["I'll call you when I arrive.", "ich|*rufe|dich|an,|wenn ich|*ankomme", "."],
    ["We'll go to the sea if the weather is nice.", "wir|*fahren|ans Meer,|wenn das Wetter|schön|*ist", "."],
    ["I'm happy when I'm on holiday.", "ich|*bin|glücklich,|wenn ich|Urlaub|*habe", "."],
    ["What do you do when it rains?", "was|*machst|du,|wenn es|*regnet", "?"],
  ];
  C.ORDER_RULE.wenn = { strict: true, text: "The verb of the <b>wenn</b>-clause goes to the end of that clause. If the wenn-clause comes first, it counts as position 1, so the main verb follows right after the comma: <b>verb, verb</b>." };

  C.BANK.nskonn = {
    title: "Fill in the connector", ctitle: "Which connector fits?",
    why: {
      weil: "The verb stands at the <b>end</b> of the clause, so you need a connector that sends it there, and the clause gives a <b>reason</b>: weil.",
      denn: "The clause gives a reason but keeps <b>normal word order</b> (subject, then verb). Only <b>denn</b> does that.",
      deshalb: "The verb comes <b>straight after</b> the gap, before the subject. So the connector itself is position 1, and the clause gives the <b>result</b>, not the reason: deshalb.",
      dass: "The clause says <b>what</b> someone thinks, says, knows or hopes, and its verb is at the end: dass.",
      wenn: "The clause sets a <b>condition</b> or a time (if, when), and its verb is at the end: wenn.",
      aber: "The second clause is a <b>contrast</b> and keeps normal word order: aber.",
    },
    opt: {
      weil: "weil sends the verb to the end of its clause (…, weil ich krank bin)",
      denn: "denn gives a reason but leaves the word order alone (…, denn ich bin krank)",
      deshalb: "deshalb introduces the result, and the verb comes right after it (…, deshalb bleibe ich zu Hause)",
      dass: "dass means 'that' and introduces what someone says, thinks or knows",
      wenn: "wenn means 'if' or 'whenever' and sets a condition",
      aber: "aber means 'but' and marks a contrast",
    },
    note: tbl(["Connector", "Where is the verb?"], [["und, aber, oder, denn", "normal: …, denn ich <b>bin</b> krank."], ["deshalb, dann, danach", "right after it: …, deshalb <b>bleibe</b> ich zu Hause."], ["weil, dass, wenn", "at the end: …, weil ich krank <b>bin</b>."]]),
    items: [
      ["Ich bleibe zu Hause, ___ ich krank bin.", "I'm staying at home because I'm ill.", ["weil", "denn", "deshalb"], "weil"],
      ["Ich bleibe zu Hause, ___ ich bin krank.", "I'm staying at home because I'm ill.", ["denn", "weil", "deshalb"], "denn"],
      ["Ich bin krank, ___ bleibe ich zu Hause.", "I'm ill, so I'm staying at home.", ["deshalb", "weil", "denn"], "deshalb"],
      ["Wir nehmen den Bus, ___ das Auto kaputt ist.", "We're taking the bus because the car is broken.", ["weil", "denn", "deshalb"], "weil"],
      ["Es regnet, ___ nehmen wir den Bus.", "It's raining, so we're taking the bus.", ["deshalb", "weil", "dass"], "deshalb"],
      ["Ich bin müde, ___ ich heute lange gearbeitet habe.", "I'm tired because I worked for a long time today.", ["weil", "denn", "deshalb"], "weil"],
      ["Anna hat Hunger, ___ sie hat heute nichts gegessen.", "Anna is hungry because she hasn't eaten anything today.", ["denn", "weil", "dass"], "denn"],
      ["Tom hat den Zug verpasst, ___ kommt er später.", "Tom missed the train, so he's coming later.", ["deshalb", "denn", "weil"], "deshalb"],
      ["Wir haben kein Geld, ___ bleiben wir im Urlaub zu Hause.", "We have no money, so we're staying at home for the holidays.", ["deshalb", "weil", "wenn"], "deshalb"],
      ["Ich glaube, ___ der Film sehr gut ist.", "I think that the film is very good.", ["dass", "weil", "denn"], "dass"],
      ["Er sagt, ___ er morgen nicht kommen kann.", "He says that he can't come tomorrow.", ["dass", "denn", "deshalb"], "dass"],
      ["Ich hoffe, ___ du bald wieder gesund bist.", "I hope that you'll be well again soon.", ["dass", "deshalb", "denn"], "dass"],
      ["___ es morgen regnet, bleiben wir zu Hause.", "If it rains tomorrow, we'll stay at home.", ["Wenn", "Dass", "Denn"], "wenn"],
      ["Ich rufe dich an, ___ ich im Hotel bin.", "I'll call you when I'm at the hotel.", ["wenn", "dass", "denn"], "wenn"],
      ["Ich möchte kommen, ___ ich habe keine Zeit.", "I'd like to come, but I have no time.", ["aber", "weil", "deshalb"], "aber"],
      ["Das Hotel ist schön, ___ es ist sehr teuer.", "The hotel is nice, but it's very expensive.", ["aber", "dass", "deshalb"], "aber"],
      ["Er kommt heute nicht, {denn} er ist krank.", "He isn't coming today because he's ill.", "because · normal word order", "denn"],
      ["Ich lerne Deutsch, {weil|da} ich in Österreich arbeiten möchte.", "I'm learning German because I'd like to work in Austria.", "because · verb at the end", "weil"],
      ["Ich habe keine Zeit, {deshalb|darum|deswegen|also} komme ich nicht.", "I have no time, so I'm not coming.", "that's why", "deshalb"],
      ["{Wenn|Falls} du Zeit hast, können wir ins Kino gehen.", "If you have time, we can go to the cinema.", "if", "wenn"],
    ],
  };
  C.WRITE.push({ u: 16, task: "Give your opinion on three things, for example the weather today, your town and learning German, and say why. Use Ich finde, dass … or Ich glaube, dass …, give reasons with weil, and write at least one sentence that starts with Wenn …" });
  C.UNITS.push({
    u: 16, de: "Weil & dass", en: "Opinions, feelings, weather and your first subordinate clauses", min: 9,
    lesson: [
      { id: "feel", h: "Opinions, feelings and the weather", html:
        `<p>To give an opinion, start with one of these:</p>` +
        exl([["Ich finde den Film langweilig.", "I think the film is boring."], ["Ich glaube, das stimmt.", "I think that's right."], ["Meiner Meinung nach ist das eine gute Idee.", "In my opinion that's a good idea."], ["Bist du sicher? — Keine Ahnung!", "Are you sure? — No idea!"]]) +
        `<p>The weather verbs only exist with <b>es</b>, just like English 'it rains':</p>` +
        exl([["Es regnet.", "It's raining."], ["Es schneit.", "It's snowing."], ["Die Sonne scheint.", "The sun is shining."], ["Heute Abend gibt es ein Gewitter.", "There's going to be a thunderstorm tonight."]]) +
        `<p>The four seasons are all masculine, and 'in summer' is <b>im</b> Sommer: ${g("der", "Frühling")} ${g("der", "Sommer")} ${g("der", "Herbst")} ${g("der", "Winter")}. So are most weather words: ${g("der", "Regen")} ${g("der", "Schnee")} ${g("der", "Himmel")}. The exceptions to learn: ${g("die", "Sonne")} ${g("die", "Wolke")} ${g("das", "Gewitter")}.</p>` +
        tip(`Feelings often come with haben: ${say("Ich habe Angst.")} ${say("Ich habe ein gutes Gefühl.")} With sein you use an adjective: ${say("Ich bin glücklich.")} ${say("Ich bin traurig.")}`) },
      { id: "weil", h: "weil: the verb goes to the end", html:
        `<p><b>weil</b> means 'because'. It opens a <b>subordinate clause</b>: a clause that can't stand alone and hangs on a main clause. German marks this kind of clause very clearly: the conjugated verb leaves position 2 and goes to the <b>very end</b>. English has nothing like it, so this is the big new habit of A2.</p>` +
        brk(["Main clause", "connector", "subject", "middle", "verb"], ["x", "x", "x", "x", "e"], [["Ich bleibe zu Hause,", "weil", "ich", "krank", "bin."], ["Wir nehmen ein Taxi,", "weil", "der Bus", "nicht", "kommt."]]) +
        `<p>Whatever stood in position 2 goes last, behind everything else:</p>` +
        tbl(["", "main clause", "weil-clause"], [
          ["modal verb", "Ich <mark>muss</mark> arbeiten.", "…, weil ich arbeiten <mark>muss</mark>."],
          ["Perfekt", "Ich <mark>habe</mark> den Bus verpasst.", "…, weil ich den Bus verpasst <mark>habe</mark>."],
          ["separable verb", "Ich <mark>stehe</mark> früh <mark>auf</mark>.", "…, weil ich früh <mark>aufstehe</mark>."],
        ]) +
        tip(`A warum-question is answered with weil: ${say("Warum kommst du nicht?")} — ${say("Weil ich keine Zeit habe.")}`) +
        warn(`You know <b>denn</b> from A1. It means the same but leaves the word order alone: …, denn ich <b>bin</b> krank. With weil it's: …, weil ich krank <b>bin</b>. And there is always a comma before weil.`) },
      { id: "dass", h: "dass: saying what you think and know", html:
        `<p><b>dass</b> means 'that'. It introduces what somebody says, thinks, knows, hopes or feels. Typical openers: Ich glaube, dass … · Ich finde, dass … · Ich weiß, dass … · Ich hoffe, dass … · Er sagt, dass … · Es ist schön, dass …</p>` +
        `<p>It's a subordinate clause like weil, so the verb goes to the end:</p>` +
        brk(["Main clause", "connector", "subject", "middle", "verb"], ["x", "x", "x", "x", "e"], [["Ich glaube,", "dass", "der Film", "gut", "ist."], ["Sie sagt,", "dass", "sie", "morgen nicht kommen", "kann."], ["Ich hoffe,", "dass", "du", "gut angekommen", "bist."]]) +
        `<p>English often drops 'that' (I think he's ill). German can drop dass too, but then the clause keeps normal word order: Ich glaube, er <b>ist</b> krank. With dass: Ich glaube, dass er krank <b>ist</b>.</p>` +
        warn(`<b>das</b> or <b>dass</b>? das (one s) is an article or a pronoun, and you can swap it for dieses: das Buch, das ist gut. dass (two s) links two clauses and can't be swapped: Ich weiß, <b>dass das</b> Buch gut ist.`) },
      { id: "wenn", h: "wenn: if and whenever", html:
        `<p><b>wenn</b> covers two English words: <b>if</b> (a condition) and <b>when / whenever</b> (something that happens every time, or will happen). The verb goes to the end, as with weil and dass.</p>` +
        exl([["Ich komme mit, wenn ich Zeit habe.", "I'll come along if I have time."], ["Ich rufe dich an, wenn ich ankomme.", "I'll call you when I arrive."]]) +
        `<p>Very often the wenn-clause comes <b>first</b>. Then the whole clause counts as position 1 of the sentence, and the main verb must stand in position 2, straight after the comma. You get <b>verb, verb</b> in the middle:</p>` +
        brk(["Position 1 (the wenn-clause)", "verb", "subject", "rest"], ["x", "v", "x", "x"], [["Wenn es regnet,", "bleibe", "ich", "zu Hause."], ["Wenn ich Zeit habe,", "komme", "ich", "mit."], ["Wenn du müde bist,", "musst", "du", "schlafen."]]) +
        tip(`The same happens when a weil-clause comes first: ${say("Weil ich krank bin, bleibe ich zu Hause.")}`) +
        warn(`<b>wann</b> or <b>wenn</b>? wann asks for a time: ${say("Wann kommst du?")} wenn never asks. It says 'if' or 'whenever': ${say("Wenn du kommst, kochen wir zusammen.")}`) },
      { id: "nskonn", h: "Three kinds of connector", html:
        `<p>Every connector tells you where the verb goes, and there are only three groups:</p>` +
        tbl(["Group", "Connectors", "What happens", "Example"], [
          ["Position 0", "und, aber, oder, denn", "nothing: normal word order", say("Ich bleibe zu Hause, denn ich bin krank.")],
          ["Position 1", "deshalb, dann, danach", "the connector is element 1, so the verb comes right after it", say("Ich bin krank, deshalb bleibe ich zu Hause.")],
          ["Verb last", "weil, dass, wenn", "subordinate clause: the verb goes to the very end", say("Ich bleibe zu Hause, weil ich krank bin.")],
        ]) +
        `<p>weil and deshalb tell the same story from opposite ends. <b>weil</b> marks the reason, <b>deshalb</b> marks the result:</p>` +
        exl([["Ich nehme den Bus, weil mein Auto kaputt ist.", "I'm taking the bus because my car is broken."], ["Mein Auto ist kaputt, deshalb nehme ich den Bus.", "My car is broken, so I'm taking the bus."]]) +
        tip(`To choose a connector, look at the verb behind the gap. At the very end → weil, dass or wenn. Right after the gap → deshalb. In its normal place after the subject → und, aber, oder or denn.`) },
    ],
  });

  // ====================================================================================================
  // Unit 17 — Schenken & Feiern
  // ====================================================================================================
  N(17, "die Feier", "-n", "celebration, party", "abs", { ex: ["Die Feier fängt um sieben Uhr an.", "The celebration starts at seven."] });
  N(17, "das Fest", "-e", "festival, celebration", "abs", { ex: ["Das Fest war sehr schön.", "The celebration was lovely."] });
  N(17, "die Einladung", "-en", "invitation", "abs", { r: "ung", ex: ["Vielen Dank für die Einladung!", "Thank you very much for the invitation!"] });
  N(17, "die Hochzeit", "-en", "wedding", "abs", { r: "comp", b: "die Zeit", note: "Literally 'high time'.", ex: ["Die Hochzeit ist im Juni.", "The wedding is in June."] });
  N(17, "der Gutschein", "-e", "voucher, gift card", "abs", { ex: ["Ich schenke ihr einen Gutschein.", "I'm giving her a voucher."] });
  N(17, "die Karte", "-n", "card", "thing", { r: "e", ex: ["Wir schreiben eine Karte.", "We're writing a card."] });
  N(17, "die Kerze", "-n", "candle", "thing home", { r: "e", ex: ["Auf dem Kuchen ist eine Kerze.", "There's a candle on the cake."] });
  N(17, "die Torte", "-n", "cake, gateau", "food", { r: "e", note: "A Torte has layers and cream. A simple cake is ein Kuchen.", ex: ["Die Torte schmeckt sehr gut.", "The cake tastes very good."] });
  N(17, "der Ring", "-e", "ring", "thing", { ex: ["Der Ring ist sehr schön.", "The ring is very beautiful."] });
  N(17, "die Kette", "-n", "necklace; chain", "thing", { r: "e", ex: ["Die Kette ist ein Geschenk von meiner Oma.", "The necklace is a present from my grandma."] });
  N(17, "der Kollege", "-n", "colleague (male)", "person", { r: "ex-e", wk: 1, note: "A woman is die Kollegin. Kollege takes -n in every form except the nominative singular: Ich kenne den Kollegen.", ex: ["Mein Kollege hat heute Geburtstag.", "It's my colleague's birthday today."] });
  N(17, "die Überraschung", "-en", "surprise", "abs", { r: "ung", ex: ["Das ist eine Überraschung!", "That's a surprise!"] });
  N(17, "der Wunsch", "¨-e", "wish", "abs", { ex: ["Hast du einen Wunsch?", "Do you have a wish?"] });
  N(17, "der Blumenstrauß", "¨-e", "bunch of flowers, bouquet", "thing", { r: "comp", b: "der Strauß", ex: ["Der Blumenstrauß ist für dich.", "The bunch of flowers is for you."] });
  N(17, "die Flasche", "-n", "bottle", "thing home", { r: "e", note: "No 'of' in German: eine Flasche Wein = a bottle of wine.", ex: ["Wir bringen eine Flasche Wein mit.", "We're bringing a bottle of wine."] });
  N(17, "das Glas", "¨-er", "glass", "thing home", { note: "No 'of' in German: ein Glas Wasser = a glass of water.", ex: ["Ich möchte ein Glas Wasser.", "I'd like a glass of water."] });
  Vb(17, "schenken", "to give (as a present)", { pp: "geschenkt", c: "dem Kind ein Buch", note: "The person is in the dative, the present in the accusative: Ich schenke meiner Mutter Blumen.", ex: ["Was schenkst du deinem Vater?", "What are you giving your father?"] });
  Vb(17, "feiern", "to celebrate", { pp: "gefeiert", c: "Geburtstag", ex: ["Wir feiern am Samstag meinen Geburtstag.", "We're celebrating my birthday on Saturday."] });
  Vb(17, "einladen", "to invite", { sep: "ein", k: "a>ä", pp: "eingeladen", pt: "lud", c: "viele Freunde", note: "du lädst ein, er lädt ein. The person you invite is in the accusative: Ich lade dich ein.", ex: ["Ich lade dich zu meiner Party ein.", "I'm inviting you to my party."] });
  Vb(17, "gratulieren", "to congratulate", { pp: "gratuliert", c: "dem Kollegen", note: "Takes the dative: Ich gratuliere dir zum Geburtstag.", ex: ["Wir gratulieren dir zum Geburtstag!", "Happy birthday from all of us!"] });
  Vb(17, "schmecken", "to taste (good)", { pp: "geschmeckt", nc: 1, np: 1, note: "The food is the subject and the person is in the dative: Die Suppe schmeckt mir.", ex: ["Der Kuchen schmeckt sehr gut.", "The cake tastes very good."] });
  Vb(17, "passen", "to fit; to suit", { pp: "gepasst", nc: 1, np: 1, note: "The person is in the dative: Die Schuhe passen mir. Passt dir Montag?", ex: ["Die Hose passt mir nicht.", "The trousers don't fit me."] });
  Vb(17, "bringen", "to bring; to take (somewhere)", { pp: "gebracht", pt: "brachte", c: "dem Gast ein Glas Wasser", ex: ["Ich bringe dir einen Kaffee.", "I'll bring you a coffee."] });
  Vb(17, "mitbringen", "to bring along", { sep: "mit", pp: "mitgebracht", pt: "brachte", c: "einen Kuchen", ex: ["Was bringst du zur Party mit?", "What are you bringing to the party?"] });
  Vb(17, "schicken", "to send", { pp: "geschickt", c: "der Oma eine Karte", ex: ["Ich schicke dir ein Foto.", "I'll send you a photo."] });
  W(17, "herzlich", "warm, warmly; sincere", { ex: ["Wir laden euch herzlich ein.", "You are warmly invited."] });
  W(17, "besonders", "especially, particularly", { ex: ["Die Torte schmeckt besonders gut.", "The cake tastes especially good."] });
  W(17, "lustig", "funny, fun", { ex: ["Die Party war sehr lustig.", "The party was great fun."] });
  P(17, "Herzlichen Glückwunsch!", "Congratulations!", { note: "For birthdays, weddings, exams: any happy occasion.", ex: ["Du hast Geburtstag? Herzlichen Glückwunsch!", "It's your birthday? Congratulations!"] });
  P(17, "Alles Gute zum Geburtstag!", "Happy birthday!", { note: "Literally 'All the best for your birthday'.", ex: ["Alles Gute zum Geburtstag, Anna!", "Happy birthday, Anna!"] });

  C.SKILLS.push(
    { id: "datobj", u: 17, title: "The dative object: who gets it?", concepts: ["datobj"], a: "datobj",
      sum: `Verbs of giving have two objects. The thing is the direct object (accusative). The person who receives it is the indirect object and stands in the <b>dative</b>: ask <b>wem?</b> (to whom?). Ich schenke <mark>meinem Bruder</mark> ein Buch. As pronouns: mir, dir, ihm, ihr, uns, euch, ihnen.` },
    { id: "datverbs", u: 17, title: "Verbs that take the dative", concepts: ["datverbs"], a: "datverbs",
      sum: `A few verbs have one object and want it in the dative, because the person isn't acted on directly: they receive something (helfen, danken, gratulieren, antworten) or they react to something (gefallen, schmecken, passen, gehören). Ich helfe <mark>dir</mark>. Die Torte schmeckt <mark>mir</mark>.` },
    { id: "objorder", u: 17, title: "Two objects: which one comes first?", concepts: ["objorder"], a: "objorder",
      sum: `Short, known information comes first. Two nouns: dative before accusative (Ich gebe <mark>dem Mann das Buch</mark>). A pronoun moves in front of a noun (Ich gebe <mark>es</mark> dem Mann). Two pronouns: accusative before dative (Ich gebe <mark>es ihm</mark>).` },
  );
  Object.assign(C.CONCEPTS, {
    datobj: { label: "Dative object (wem?)", u: 17, a: "datobj" },
    datverbs: { label: "Verbs with the dative", u: 17, a: "datverbs" },
    objorder: { label: "Order of two objects", u: 17, a: "objorder" },
  });
  const WEM = "The person who receives something is the indirect object. Ask <b>wem?</b> (to whom?) and put it in the dative. ";
  const DAT_PRON = tbl(["ich", "du", "er / es", "sie", "wir", "ihr", "sie / Sie"], [["mir", "dir", "ihm", "ihr", "uns", "euch", "ihnen / Ihnen"]]);
  C.BANK.datobj = {
    title: "Dative: who gets it?", ctitle: "Which form is right?",
    why: {
      wem: "For the person who receives something, the question word is <b>wem?</b> (to whom?). wen? asks for the direct object and wer? for the subject.",
      m: WEM + "Masculine: der → <b>dem</b>, ein → <b>einem</b>, mein → <b>meinem</b>.",
      f: WEM + "Feminine: die → <b>der</b>, eine → <b>einer</b>, meine → <b>meiner</b>.",
      n: WEM + "Neuter: das → <b>dem</b>, ein → <b>einem</b>, mein → <b>meinem</b>.",
      pl: WEM + "Plural: die → <b>den</b>, meine → <b>meinen</b>, and the noun itself adds -n (den Kinder<b>n</b>, den Gäste<b>n</b>).",
      "p-ich": WEM + "ich → <b>mir</b>.",
      "p-du": WEM + "du → <b>dir</b>.",
      "p-er": WEM + "er → <b>ihm</b>, with the same -m as dem.",
      "p-sie": WEM + "sie (she) → <b>ihr</b>, with the same -r as der.",
      "p-pl": WEM + "sie (they) → <b>ihnen</b>, with the same -n as den.",
      "p-wir": WEM + "wir → <b>uns</b>.",
      "p-ihr": WEM + "ihr → <b>euch</b>.",
      "p-Sie": WEM + "Sie → <b>Ihnen</b>, with a capital I like every polite form.",
    },
    opt: {
      ihn: "ihn is the accusative of er, for the direct object. The receiver needs the dative: ihm",
      er: "er is the nominative, for the subject",
      sie: "sie is nominative or accusative. In the dative it's ihr (she) or ihnen (they)",
      ihm: "ihm is the dative of er and es. For a woman it's ihr",
      mich: "mich is the accusative of ich. The dative is mir",
      dich: "dich is the accusative of du. The dative is dir",
      Wen: "wen? asks for the direct object (accusative)",
      Wer: "wer? asks for the subject (nominative)",
      die: "die is nominative or accusative. In the dative it becomes der (feminine) or den (plural)",
      der: "der is the dative only for a feminine singular noun (die → der)",
      das: "das is nominative or accusative. In the dative it becomes dem",
      den: "den is the accusative of a masculine noun, or the dative plural",
      meinen: "meinen is the accusative masculine, or the dative plural",
      meine: "meine is nominative or accusative. The dative is meiner (feminine) or meinen (plural)",
      mein: "mein has no ending, so it's nominative. The dative needs meinem or meiner",
    },
    note: DAT_PRON,
    items: [
      ["Ich schenke {meinem} Bruder ein Buch.", "I'm giving my brother a book.", "mein", "m"],
      ["Was schenkst du {deinem} Vater zum Geburtstag?", "What are you giving your father for his birthday?", "dein", "m"],
      ["Wir schenken {der} Lehrerin Blumen.", "We're giving the teacher flowers.", "die", "f"],
      ["Ich schicke {meiner} Oma eine Karte.", "I'm sending my grandma a card.", "mein", "f"],
      ["Ich schenke {einer} Freundin einen Ring.", "I'm giving a friend a ring.", "ein", "f"],
      ["Er bringt {dem} Kind ein Glas Wasser.", "He brings the child a glass of water.", "das", "n"],
      ["Sie zeigt {den} Gästen die Wohnung.", "She shows the guests the flat.", "die (plural)", "pl"],
      ["Ich kaufe {meinen} Eltern einen Gutschein.", "I'm buying my parents a voucher.", "mein", "pl"],
      ["Kannst du {mir} das Buch geben?", "Can you give me the book?", "ich", "p-ich"],
      ["Ich schenke {dir} eine Kette.", "I'm giving you a necklace.", "du", "p-du"],
      ["Mein Bruder hat Geburtstag. Ich schenke {ihm} ein Spiel.", "It's my brother's birthday. I'm giving him a game.", "er", "p-er"],
      ["Meine Mutter liebt Blumen. Ich bringe {ihr} einen Blumenstrauß mit.", "My mother loves flowers. I'm bringing her a bunch of flowers.", "sie (she)", "p-sie"],
      ["Die Kinder haben Hunger. Ich gebe {ihnen} Brot.", "The children are hungry. I give them bread.", "sie (they)", "p-pl"],
      ["Wir haben Durst. Bringst du {uns} bitte Wasser?", "We're thirsty. Will you bring us some water, please?", "wir", "p-wir"],
      ["Kommt mit! Ich zeige {euch} die Stadt.", "Come along! I'll show you the city.", "ihr", "p-ihr"],
      ["Frau Weber, ich schicke {Ihnen} die Einladung morgen.", "Mrs Weber, I'll send you the invitation tomorrow.", "Sie", "p-Sie"],
      ["Ich gebe ___ das Geld.", "I give him the money.", ["ihm", "ihn", "er"], "p-er"],
      ["Tom schenkt ___ eine Kette.", "Tom gives her a necklace.", ["ihr", "sie", "ihm"], "p-sie"],
      ["___ schenkst du die Blumen?", "Who are you giving the flowers to?", ["Wem", "Wen", "Wer"], "wem"],
      ["Ich erzähle ___ Kindern eine Geschichte.", "I tell the children a story.", ["den", "die", "der"], "pl"],
    ],
  };
  C.BANK.datverbs = {
    title: "Dative verbs: fill in the gap", ctitle: "Which form is right?",
    why: {
      helfen: "<b>helfen</b> takes the dative: you give help <i>to</i> someone.",
      danken: "<b>danken</b> takes the dative: you give thanks <i>to</i> someone.",
      gratulieren: "<b>gratulieren</b> takes the dative: your congratulations go <i>to</i> someone.",
      antworten: "<b>antworten</b> takes the dative: you give an answer <i>to</i> someone.",
      gefallen: "<b>gefallen</b> works the other way round from 'like': the thing is the subject, and the person it pleases is in the dative.",
      schmecken: "<b>schmecken</b>: the food is the subject, and the person who likes the taste is in the dative.",
      passen: "<b>passen</b> (to fit, to suit): the thing is the subject, and the person is in the dative.",
      gehoeren: "<b>gehören</b>: the thing is the subject, and the owner is in the dative.",
      agree: "With gefallen the <b>thing</b> is the subject, so the verb agrees with the thing: one thing gefäll<b>t</b>, several things gefall<b>en</b>.",
      akk: "This verb is not on the dative list. The person is its direct object, so it's the <b>accusative</b>: mich, dich, ihn, sie.",
    },
    opt: {
      ihn: "ihn is the accusative of er", ihm: "ihm is the dative of er",
      dich: "dich is the accusative of du", dir: "dir is the dative of du",
      mich: "mich is the accusative of ich", mir: "mir is the dative of ich",
      ich: "ich is the nominative, for the subject", du: "du is the nominative, for the subject",
      ihr: "ihr as 'you (plural)' is the nominative, for the subject. As the dative it means 'her'",
      sie: "sie is nominative or accusative. The dative is ihr (she) or ihnen (they)",
      die: "die is nominative or accusative. The dative plural is den",
      meinen: "meinen is the accusative masculine. The dative is meinem",
      meine: "meine is nominative or accusative. The dative is meiner",
      "gefällt": "gefällt goes with one thing. Several things need gefallen",
      gefallen: "gefallen goes with several things. One thing needs gefällt",
    },
    note: `<p class="muted small">Dative verbs: helfen, danken, gratulieren, antworten · gefallen, schmecken, passen, gehören</p>`,
    items: [
      ["Kannst du {mir} bitte helfen?", "Can you help me, please?", "ich", "helfen"],
      ["Ich helfe {meiner} Mutter in der Küche.", "I help my mother in the kitchen.", "mein", "helfen"],
      ["Ich danke {dir} für das Geschenk.", "Thank you for the present.", "du", "danken"],
      ["Wir gratulieren {dir} zum Geburtstag!", "Happy birthday from us!", "du", "gratulieren"],
      ["Warum antwortest du {mir} nicht?", "Why don't you answer me?", "ich", "antworten"],
      ["Der Lehrer antwortet {den} Studenten.", "The teacher answers the students.", "die (plural)", "antworten"],
      ["Das Kleid gefällt {ihr} sehr gut.", "She likes the dress a lot.", "sie (she)", "gefallen"],
      ["Die Schuhe {gefallen} mir nicht.", "I don't like the shoes.", "gefallen", "agree"],
      ["Schmeckt {Ihnen} der Fisch?", "Do you like the fish? (polite)", "Sie", "schmecken"],
      ["Die Torte schmeckt {den} Kindern sehr gut.", "The children really like the cake.", "die (plural)", "schmecken"],
      ["Die Hose passt {ihm} nicht. Sie ist zu klein.", "The trousers don't fit him. They're too small.", "er", "passen"],
      ["Das Auto gehört {meinem} Bruder.", "The car belongs to my brother.", "mein", "gehoeren"],
      ["Ich helfe ___.", "I'm helping him.", ["ihm", "ihn"], "helfen"],
      ["Ich besuche ___ am Samstag.", "I'm visiting him on Saturday.", ["ihn", "ihm"], "akk"],
      ["Wir laden ___ zur Party ein.", "We're inviting you to the party.", ["dich", "dir"], "akk"],
      ["Ich rufe ___ morgen an.", "I'll call you tomorrow.", ["dich", "dir"], "akk"],
      ["Wem gehört die Tasche? — Sie gehört ___.", "Whose bag is it? — It's mine.", ["mir", "mich", "ich"], "gehoeren"],
      ["Passt ___ der Termin am Montag?", "Does the appointment on Monday suit you?", ["dir", "dich", "du"], "passen"],
      ["Kinder, wie gefällt ___ Berlin?", "Kids, how do you like Berlin?", ["euch", "ihr"], "gefallen"],
      ["Die Blumen ___ meiner Mutter.", "My mother likes the flowers.", ["gefallen", "gefällt"], "agree"],
    ],
  };
  C.ORDER.objorder = [
    ["I'm giving the man the book.", "ich|*gebe|dem Mann|das Buch", "."],
    ["I'm giving him the book.", "ich|*gebe|ihm|das Buch", "."],
    ["I'm giving it to the man. (it = das Buch)", "ich|*gebe|es|dem Mann", "."],
    ["I'm giving it to him. (it = das Buch)", "ich|*gebe|es|ihm", "."],
    ["She gives her mother flowers.", "sie|*schenkt|ihrer Mutter|Blumen", "."],
    ["Anna gives them to her mother. (them = die Blumen)", "Anna|*schenkt|sie|ihrer Mutter", "."],
    ["We're sending the grandparents a card.", "wir|*schicken|den Großeltern|eine Karte", "."],
    ["Tom brings the guests the wine.", "Tom|*bringt|den Gästen|den Wein", "."],
    ["Tom brings it to the guests. (it = der Wein)", "Tom|*bringt|ihn|den Gästen", "."],
    ["I'm buying my sister a ring.", "ich|*kaufe|meiner Schwester|einen Ring", "."],
    ["The teacher explains the grammar to us.", "die Lehrerin|*erklärt|uns|die Grammatik", "."],
    ["She tells the children a story.", "sie|*erzählt|den Kindern|eine Geschichte", "."],
    ["I'll show it to you. (it = die Stadt)", "ich|*zeige|sie|dir", "."],
    ["Can you show me the photo?", "*kannst|du|mir|das Foto|*zeigen", "?"],
    ["Can you show it to me? (it = das Foto)", "*kannst|du|es|mir|*zeigen", "?"],
    ["I gave the child the present.", "ich|*habe|dem Kind|das Geschenk|*gegeben", "."],
  ];
  C.ORDER_RULE.objorder = { strict: true, text: "Two nouns: <b>dative before accusative</b> (first the person, then the thing). A <b>pronoun</b> is short and already known, so it moves forward, right behind the verb. With two pronouns the order flips: <b>accusative before dative</b> (es ihm, sie dir)." };
  C.WRITE.push({ u: 17, task: "A friend has a birthday next week. Write what you and other people are giving him or her, and why (Ich schenke ihm / ihr …, weil …). What are you bringing to the party? Do the presents please your friend (… gefällt ihm / ihr)? Finish with your birthday wishes." });
  C.UNITS.push({
    u: 17, de: "Schenken & Feiern", en: "Presents, parties and the dative object", min: 9,
    lesson: [
      { id: "party", h: "Parties, presents and good wishes", html:
        exl([["Ich lade dich zu meiner Party ein.", "I'm inviting you to my party."], ["Vielen Dank für die Einladung! Ich komme gern.", "Thank you very much for the invitation! I'd love to come."],
          ["Was bringst du mit? — Eine Flasche Wein und einen Blumenstrauß.", "What are you bringing? — A bottle of wine and a bunch of flowers."], ["Herzlichen Glückwunsch!", "Congratulations!"], ["Alles Gute zum Geburtstag!", "Happy birthday!"]]) +
        `<p>The occasion comes after <b>zu</b> + dative: <b>zum</b> Geburtstag, <b>zur</b> Hochzeit. ${say("Was schenkst du ihm zum Geburtstag?")}</p>` +
        tbl(["der", "die", "das"], [
          [g("der", "Gutschein"), g("die", "Feier"), g("das", "Fest")], [g("der", "Ring"), g("die", "Einladung"), g("das", "Glas")],
          [g("der", "Wunsch"), g("die", "Hochzeit"), g("das", "Geschenk")], [g("der", "Blumenstrauß"), g("die", "Überraschung"), ""],
        ]) +
        tip(`${say("einladen")} is separable and changes its vowel: ich lade ein, du <b>lädst</b> ein, er <b>lädt</b> ein. Quantities need no 'of': eine Flasche Wein, ein Glas Wasser.`) },
      { id: "datobj", h: "Who gets it? The dative object", html:
        `<p>Giving needs three roles: someone gives (the subject, nominative), something is given (the direct object, accusative), and someone receives it. The receiver is the <b>indirect object</b>, and German puts it in the <b>dative</b>. The question word is <b>wem?</b> (to whom?).</p>` +
        tbl(["Wer? (Nominativ)", "Verb", "Wem? (Dativ)", "Was? (Akkusativ)"], [
          ["Ich", "schenke", "<mark>meinem Bruder</mark>", "ein Buch."], ["Anna", "schickt", "<mark>ihrer Oma</mark>", "eine Karte."], ["Wir", "bringen", "<mark>den Gästen</mark>", "den Wein."],
        ]) +
        `<p>English shows the receiver with word order or with 'to' (I give <i>my brother</i> a book, I give a book <i>to my brother</i>). German shows it with the article, so you can always see who gets what:</p>` +
        tbl(["", "der (m)", "die (f)", "das (n)", "plural"], [
          ["Nominativ", "der / ein / mein", "die / eine / meine", "das / ein / mein", "die / meine"],
          ["Dativ", "<mark>dem</mark> / einem / meinem", "<mark>der</mark> / einer / meiner", "<mark>dem</mark> / einem / meinem", "<mark>den</mark> / meinen + noun-n"],
        ]) +
        `<p>The pronouns in the dative:</p>` +
        tbl(["Nominativ", "ich", "du", "er", "sie", "es", "wir", "ihr", "sie / Sie"], [["Dativ", "mir", "dir", "ihm", "ihr", "ihm", "uns", "euch", "ihnen / Ihnen"]]) +
        tip(`The pronouns rhyme with the articles: de<b>m</b> → ih<b>m</b>, de<b>r</b> → ih<b>r</b>, de<b>n</b> → ihne<b>n</b>.`) +
        `<p>Typical verbs with a receiver: geben, schenken, bringen, mitbringen, schicken, zeigen, erklären, erzählen and kaufen.</p>` +
        warn(`In the dative plural the noun itself adds <b>-n</b>: die Kinder → den Kinder<b>n</b>, die Gäste → den Gäste<b>n</b>. Nouns that already end in -n or -s stay as they are: den Eltern, den Autos.`) },
      { id: "datverbs", h: "Verbs that want the dative", html:
        `<p>Most verbs with one object take the accusative (Ich sehe <b>dich</b>). A small group takes the <b>dative</b> instead. It helps to see why: with these verbs the person isn't acted on directly. They receive something, or they react to something.</p>` +
        tbl(["Verb", "The idea", "Example"], [
          ["helfen", "give help <i>to</i> someone", say("Ich helfe dir.")], ["danken", "give thanks <i>to</i> someone", say("Wir danken Ihnen.")],
          ["gratulieren", "give congratulations <i>to</i> someone", say("Ich gratuliere dir zum Geburtstag.")], ["antworten", "give an answer <i>to</i> someone", say("Warum antwortest du mir nicht?")],
          ["gefallen", "be pleasing <i>to</i> someone", say("Die Kette gefällt mir.")], ["schmecken", "taste good <i>to</i> someone", say("Schmeckt dir die Torte?")],
          ["passen", "fit or suit someone", say("Die Hose passt ihm nicht.")], ["gehören", "belong <i>to</i> someone", say("Das Auto gehört meiner Schwester.")],
        ]) +
        warn(`With gefallen, schmecken, passen and gehören the <b>thing</b> is the subject, so the verb agrees with the thing: Der Schuh gefäll<b>t</b> mir. Die Schuhe gefall<b>en</b> mir.`) +
        tip(`English says 'I like the shoes'. German says 'The shoes are pleasing to me': ${say("Die Schuhe gefallen mir.")} The person who likes something is always in the dative.`) +
        `<p>Not on the list: einladen, besuchen, anrufen, fragen and sehen. They take the accusative as usual: Ich lade <b>dich</b> ein. Ich rufe <b>ihn</b> an.</p>` },
      { id: "objorder", h: "Two objects: which one comes first?", html:
        `<p>When a sentence has both objects, their order follows one idea: <b>short, known information comes first</b>.</p>` +
        tbl(["", "Rule", "Example"], [
          ["two nouns", "dative before accusative: first the person, then the thing", say("Ich gebe dem Mann das Buch.")],
          ["one pronoun", "the pronoun goes first, whatever its case", say("Ich gebe ihm das Buch.") + " " + say("Ich gebe es dem Mann.")],
          ["two pronouns", "accusative before dative", say("Ich gebe es ihm.")],
        ]) +
        tip(`Two pronouns are the mirror image of two nouns: de<b>m</b> Mann da<b>s</b> Buch → e<b>s</b> ih<b>m</b>.`) +
        `<p>Pronouns stand right behind the conjugated verb, or behind the subject if the subject comes after the verb: ${say("Kannst du es mir zeigen?")} ${say("Ich habe es ihr gestern gegeben.")}</p>` +
        warn(`'It' follows the gender of the noun: der Wein → <b>ihn</b>, die Karte → <b>sie</b>, das Buch → <b>es</b>. ${say("Der Wein? Ich bringe ihn dir.")}`) },
    ],
  });

  // ====================================================================================================
  // Unit 18 — Aussehen & Kleidung
  // ====================================================================================================
  N(18, "das Haar", "-e", "hair", "body", { note: "For the hair on your head German mostly uses the plural: Sie hat lange Haare.", ex: ["Ihre Haare sind sehr lang.", "Her hair is very long."] });
  N(18, "der Bart", "¨-e", "beard", "body", { ex: ["Mein Vater hat einen Bart.", "My father has a beard."] });
  N(18, "das Gesicht", "-er", "face", "body", { r: "ge", ex: ["Das Gesicht kenne ich!", "I know that face!"] });
  N(18, "der Hut", "¨-e", "hat", "thing clothes", { ex: ["Der Hut steht dir gut.", "The hat suits you."] });
  N(18, "der Schal", "-s", "scarf", "thing clothes", { ex: ["Im Winter trage ich einen Schal.", "In winter I wear a scarf."] });
  N(18, "der Handschuh", "-e", "glove", "thing clothes", { r: "comp", b: "der Schuh", note: "Literally 'hand shoe'.", ex: ["Wo ist mein Handschuh?", "Where's my glove?"] });
  N(18, "der Stiefel", "-", "boot", "thing clothes", { ex: ["Die Stiefel sind aus Leder.", "The boots are made of leather."] });
  N(18, "der Gürtel", "-", "belt", "thing clothes", { ex: ["Der Gürtel ist zu kurz.", "The belt is too short."] });
  N(18, "die Krawatte", "-n", "tie", "thing clothes", { r: "e", ex: ["Bei der Arbeit trägt er eine Krawatte.", "He wears a tie at work."] });
  N(18, "der Anzug", "¨-e", "suit", "thing clothes", { ex: ["Zur Hochzeit trägt er einen Anzug.", "He's wearing a suit to the wedding."] });
  N(18, "die Jeans", "-", "jeans", "thing clothes", { note: "Singular in German, like die Hose: Die Jeans ist neu.", ex: ["Die Jeans ist mir zu eng.", "The jeans are too tight for me."] });
  N(18, "die Sonnenbrille", "-n", "sunglasses", "thing", { r: "comp", b: "die Brille", note: "Singular in German: eine Sonnenbrille = a pair of sunglasses.", ex: ["Im Sommer trage ich eine Sonnenbrille.", "In summer I wear sunglasses."] });
  N(18, "die Wolle", "/", "wool", "abs", { r: "e", m: 1, ex: ["Der Pullover ist aus Wolle.", "The jumper is made of wool."] });
  N(18, "das Leder", "/", "leather", "abs", { m: 1, ex: ["Die Tasche ist aus Leder.", "The bag is made of leather."] });
  N(18, "die Frisur", "-en", "hairstyle, haircut", "abs", { r: "ur", ex: ["Deine neue Frisur gefällt mir.", "I like your new haircut."] });
  Vb(18, "aussehen", "to look (appearance)", { sep: "aus", k: "e>ie", pp: "ausgesehen", pt: "sah", c: "müde", note: "aussehen wie = to look like: Er sieht aus wie sein Vater.", ex: ["Du siehst heute sehr gut aus.", "You look very good today."] });
  Vb(18, "ausziehen", "to take off (clothes)", { sep: "aus", pp: "ausgezogen", pt: "zog", c: "die Schuhe", note: "The opposite of anziehen.", ex: ["Zieh bitte die Schuhe aus.", "Please take your shoes off."] });
  Vb(18, "schneiden", "to cut", { pp: "geschnitten", pt: "schnitt", c: "das Brot", ex: ["Ich schneide das Brot.", "I'm cutting the bread."] });
  Vb(18, "beschreiben", "to describe", { pp: "beschrieben", pt: "beschrieb", c: "den Weg", ex: ["Kannst du den Mann beschreiben?", "Can you describe the man?"] });
  Vb(18, "erkennen", "to recognise", { pp: "erkannt", pt: "erkannte", c: "die Frau nicht", ex: ["Ich erkenne dich ohne Brille nicht.", "I don't recognise you without your glasses."] });
  W(18, "blond", "blond, fair-haired", { ex: ["Meine Schwester ist blond.", "My sister is blonde."] });
  W(18, "schlank", "slim", { ex: ["Er ist groß und schlank.", "He is tall and slim."] });
  W(18, "hübsch", "pretty", { ex: ["Das Kleid ist sehr hübsch.", "The dress is very pretty."] });
  W(18, "modern", "modern, fashionable", { ex: ["Die Jacke ist sehr modern.", "The jacket is very fashionable."] });
  W(18, "schick", "smart, chic", { ex: ["Du siehst heute schick aus!", "You look smart today!"] });
  W(18, "eng", "tight; narrow", { ex: ["Die Hose ist zu eng.", "The trousers are too tight."] });
  W(18, "zufrieden", "satisfied, happy (with)", { note: "zufrieden mit + dative: Ich bin mit dem Hotel zufrieden.", ex: ["Ich bin mit der Jacke sehr zufrieden.", "I'm very happy with the jacket."] });
  W(18, "welcher", "which (form for der-nouns)", { note: "Takes the endings of der, die, das: welcher Rock, welche Jacke, welches Hemd.", ex: ["Welcher Bus fährt zum Bahnhof?", "Which bus goes to the station?"] });
  W(18, "dieser", "this (form for der-nouns)", { note: "Takes the endings of der, die, das: dieser Rock, diese Jacke, dieses Hemd.", ex: ["Dieser Mantel ist zu teuer.", "This coat is too expensive."] });
  P(18, "Das steht dir gut.", "That suits you.", { note: "stehen + dative = to suit: Der Hut steht dir gut.", ex: ["Die Farbe ist schön. Das steht dir gut.", "The colour is nice. That suits you."] });
  P(18, "Wie sieht er aus?", "What does he look like?", { ex: ["Wie sieht er aus? — Er ist groß und hat kurze Haare.", "What does he look like? — He's tall and has short hair."] });

  C.SKILLS.push(
    { id: "adj:def", u: 18, title: "Adjective endings after der, die, das", concepts: ["adj:def"], a: "adj-def",
      sum: `In front of a noun every adjective needs an ending. After <b>der, die, das</b> the article already shows gender and case, so the adjective only takes a light ending: <b>-e</b> in the five basic slots (nominative singular, plus accusative feminine and neuter), <b>-en</b> everywhere else. der neu<mark>e</mark> Rock, den neu<mark>en</mark> Rock, mit dem neu<mark>en</mark> Rock, die neu<mark>en</mark> Schuhe.` },
    { id: "adj:indef", u: 18, title: "Adjective endings after ein, kein, mein", concepts: ["adj:indef"], a: "adj-indef",
      sum: `The same endings as after der, die, das, with three exceptions. <b>ein</b> has no ending for masculine nominative and for neuter nominative and accusative, so it can't show the gender. The adjective does it instead and takes the last letters of the article: de<b>r</b> → ein neu<mark>er</mark> Rock, da<b>s</b> → ein neu<mark>es</mark> Hemd.` },
    { id: "welch", u: 18, title: "welcher? dieser! Which one and this one", concepts: ["welch"], a: "welch",
      sum: `<b>welch-</b> (which) and <b>dies-</b> (this) take exactly the endings of der, die, das, because they stand in the article's place and do its job: de<b>r</b> → welch<mark>er</mark>, di<b>e</b> → welch<mark>e</mark>, da<b>s</b> → welch<mark>es</mark>, de<b>n</b> → welch<mark>en</mark>, de<b>m</b> → welch<mark>em</mark>.` },
  );
  Object.assign(C.CONCEPTS, {
    "adj:def": { label: "Adjective endings after der / die / das", u: 18, a: "adj-def" },
    "adj:indef": { label: "Adjective endings after ein / kein / mein", u: 18, a: "adj-indef" },
    welch: { label: "welcher and dieser", u: 18, a: "welch" },
  });
  const LIKE_DER = "welch- and dies- take the ending of the article. ";
  C.BANK.welch = {
    title: "welch- or dies-: add the ending", ctitle: "Which form fits?",
    why: {
      m: LIKE_DER + "The noun is masculine and it's the subject (nominative): de<b>r</b> → welch<mark>er</mark>, dies<mark>er</mark>.",
      f: LIKE_DER + "The noun is feminine: di<b>e</b> → welch<mark>e</mark>, dies<mark>e</mark>. Nominative and accusative look the same.",
      n: LIKE_DER + "The noun is neuter: da<b>s</b> → welch<mark>es</mark>, dies<mark>es</mark>. Nominative and accusative look the same.",
      akk: LIKE_DER + "The noun is masculine and it's the direct object (accusative): de<b>n</b> → welch<mark>en</mark>, dies<mark>en</mark>.",
      pl: LIKE_DER + "The noun is plural: di<b>e</b> → welch<mark>e</mark>, dies<mark>e</mark>.",
      datm: LIKE_DER + "After mit and zu comes the dative, and the noun is masculine: de<b>m</b> → welch<mark>em</mark>, dies<mark>em</mark>.",
      datf: LIKE_DER + "After in (wo?) comes the dative, and the noun is feminine: de<b>r</b> → welch<mark>er</mark>, dies<mark>er</mark>.",
    },
    opt: {
      welcher: "welcher matches der (masculine nominative) or der in the feminine dative", welche: "welche matches die (feminine or plural)", welches: "welches matches das (neuter)",
      welchen: "welchen matches den (masculine accusative)", welchem: "welchem matches dem (dative, masculine or neuter)",
      dieser: "dieser matches der (masculine nominative) or der in the feminine dative", diese: "diese matches die (feminine or plural)", dieses: "dieses matches das (neuter)",
      diesen: "diesen matches den (masculine accusative)", diesem: "diesem matches dem (dative, masculine or neuter)",
    },
    note: tbl(["", "der", "die", "das", "den", "dem"], [["welch-", "welch<b>er</b>", "welch<b>e</b>", "welch<b>es</b>", "welch<b>en</b>", "welch<b>em</b>"], ["dies-", "dies<b>er</b>", "dies<b>e</b>", "dies<b>es</b>", "dies<b>en</b>", "dies<b>em</b>"]]),
    items: [
      ["___ Rock gefällt dir?", "Which skirt do you like?", ["Welcher", "Welche", "Welches"], "m"],
      ["___ Jacke nimmst du?", "Which jacket are you taking?", ["Welche", "Welcher", "Welches"], "f"],
      ["___ Hemd passt zu der Hose?", "Which shirt goes with the trousers?", ["Welches", "Welcher", "Welche"], "n"],
      ["___ Mantel möchtest du anprobieren?", "Which coat would you like to try on?", ["Welchen", "Welcher", "Welches"], "akk"],
      ["___ Schuhe sind bequem?", "Which shoes are comfortable?", ["Welche", "Welcher", "Welches"], "pl"],
      ["Mit ___ Bus fährst du?", "Which bus do you take?", ["welchem", "welchen", "welcher"], "datm"],
      ["Ich nehme ___ Hut hier.", "I'll take this hat here.", ["diesen", "dieser", "dieses"], "akk"],
      ["___ Kleid ist zu teuer.", "This dress is too expensive.", ["Dieses", "Dieser", "Diese"], "n"],
      ["{Welche} Farbe hat dein Auto?", "What colour is your car?", "welch-", "f"],
      ["{Welches} Kleid ziehst du zur Party an?", "Which dress are you wearing to the party?", "welch-", "n"],
      ["{Welchen} Rock ziehst du heute an?", "Which skirt are you putting on today?", "welch-", "akk"],
      ["In {welcher} Größe brauchen Sie die Hose?", "In which size do you need the trousers?", "welch-", "datf"],
      ["{Dieser} Pullover ist schön warm.", "This jumper is nice and warm.", "dies-", "m"],
      ["Was kostet {dieser} Gürtel?", "How much is this belt?", "dies-", "m"],
      ["Ich finde {diese} Bluse sehr schick.", "I think this blouse is very smart.", "dies-", "f"],
      ["{Dieses} T-Shirt gibt es auch in Blau.", "This T-shirt also comes in blue.", "dies-", "n"],
      ["{Diese} Stiefel sind zu eng.", "These boots are too tight.", "dies-", "pl"],
      ["Zu {diesem} Anzug passt die Krawatte gut.", "The tie goes well with this suit.", "dies-", "datm"],
    ],
  };
  C.WRITE.push({ u: 18, task: "Describe two people you know: their hair, their eyes and what they usually wear. Use adjectives in front of the nouns (Er trägt einen blauen Pullover und eine schwarze Hose. Sie hat kurze Haare.). Then say which of their clothes you like (Die rote Jacke gefällt mir.)." });
  C.UNITS.push({
    u: 18, de: "Aussehen & Kleidung", en: "Describing people and clothes with adjective endings", min: 10,
    lesson: [
      { id: "looks", h: "What people look like and what they wear", html:
        `<p>To describe a person you need three verbs: <b>sein</b> for the overall look (Er ist groß und schlank), <b>haben</b> for hair, eyes and beard (Sie hat lange Haare), and <b>tragen</b> for clothes and glasses (Er trägt einen Anzug).</p>` +
        exl([["Wie sieht er aus?", "What does he look like?"], ["Er ist groß und schlank und hat einen Bart.", "He's tall and slim and has a beard."], ["Sie hat kurze, blonde Haare und blaue Augen.", "She has short blonde hair and blue eyes."],
          ["Heute trägt sie eine schwarze Jeans und einen roten Schal.", "Today she's wearing black jeans and a red scarf."], ["Der Hut steht dir gut!", "The hat suits you!"]]) +
        tbl(["der", "die", "das"], [
          [g("der", "Hut"), g("die", "Krawatte"), g("das", "Haar")], [g("der", "Schal"), g("die", "Jeans"), g("das", "Gesicht")], [g("der", "Gürtel"), g("die", "Sonnenbrille"), g("das", "Leder")],
          [g("der", "Anzug"), g("die", "Frisur"), ""], [g("der", "Stiefel"), g("die", "Wolle"), ""], [g("der", "Handschuh"), "", ""], [g("der", "Bart"), "", ""],
        ]) +
        `<p>Materials come after <b>aus</b>, without an article: ${say("Der Pullover ist aus Wolle.")} ${say("Die Stiefel sind aus Leder.")}</p>` +
        tip(`${say("aussehen")} is separable: Du <b>siehst</b> heute sehr gut <b>aus</b>. Clothes go on with anziehen and come off with ausziehen.`) },
      { id: "adj-why", h: "Why adjectives get endings", html:
        `<p>After sein, an adjective never changes: ${say("Der Rock ist neu.")} ${say("Die Schuhe sind neu.")} But <b>in front of a noun it always gets an ending</b>: der neu<mark>e</mark> Rock, ein neu<mark>er</mark> Rock.</p>` +
        `<p>One idea explains all the tables. Somewhere in front of the noun, <b>one</b> word has to show its gender and case with a clear signal: de<b>r</b>, da<b>s</b>, de<b>n</b>, de<b>m</b>. If the article already does that job, the adjective can relax and takes a weak ending, <b>-e</b> or <b>-en</b>. If the article can't do it, the adjective has to carry the signal itself.</p>` +
        `<p>So for every adjective, ask three questions:</p><ol><li>What is the <b>gender</b> of the noun, or is it plural?</li><li>Which <b>case</b> is it in? Subject = nominative, direct object = accusative, after mit, zu, bei … = dative.</li><li>Which kind of <b>article</b> stands in front: der-type or ein-type?</li></ol>` +
        tip(`Several adjectives in a row all take the same ending: ein schön<b>er</b>, neu<b>er</b>, rot<b>er</b> Schal.`) },
      { id: "adj-def", h: "After der, die, das: -e or -en", html:
        `<p>der, die, das and their forms (den, dem, der) always show gender and case themselves. So the adjective only needs one of two weak endings.</p>` +
        tbl(["", "der (m)", "die (f)", "das (n)", "plural"], [
          ["Nominativ", "der neu<mark>e</mark> Rock", "die neu<mark>e</mark> Jacke", "das neu<mark>e</mark> Hemd", "die neu<b>en</b> Schuhe"],
          ["Akkusativ", "den neu<b>en</b> Rock", "die neu<mark>e</mark> Jacke", "das neu<mark>e</mark> Hemd", "die neu<b>en</b> Schuhe"],
          ["Dativ", "dem neu<b>en</b> Rock", "der neu<b>en</b> Jacke", "dem neu<b>en</b> Hemd", "den neu<b>en</b> Schuhen"],
        ]) +
        `<p><b>-e</b> appears in exactly five slots: the three nominative singulars, plus accusative feminine and neuter, which look the same as the nominative anyway. In those five slots the noun still has the article from its dictionary entry: der Rock, die Jacke, das Hemd. As soon as the article changes shape (den, dem, der in the dative) or the noun is plural, the adjective takes <b>-en</b>.</p>` +
        exl([["Der blaue Mantel gefällt mir.", "I like the blue coat."], ["Ich nehme den blauen Mantel.", "I'll take the blue coat."], ["Ich bin mit dem blauen Mantel sehr zufrieden.", "I'm very happy with the blue coat."], ["Die neuen Stiefel sind zu eng.", "The new boots are too tight."]]) +
        tip(`The short version: a singular noun with its dictionary article (der Rock, die Jacke, das Hemd) → <b>-e</b>. Anything else → <b>-en</b>.`) +
        warn(`Adjectives ending in -er and -el drop that e before an ending: teuer → das teu<b>r</b>e Kleid, dunkel → der dun<b>kl</b>e Anzug.`) },
      { id: "adj-indef", h: "After ein, kein, mein: the adjective helps out", html:
        `<p>ein, kein and the possessives (mein, dein, sein, ihr, unser, euer) have a weak spot: in three slots they have <b>no ending at all</b>. ein Rock and ein Hemd look the same, so the article can't tell you whether the noun is der or das. There the adjective steps in and carries the signal of the article: de<b>r</b> → <b>-er</b>, da<b>s</b> → <b>-es</b>.</p>` +
        tbl(["", "der (m)", "die (f)", "das (n)", "plural"], [
          ["Nominativ", "ein neu<mark>er</mark> Rock", "eine neu<b>e</b> Jacke", "ein neu<mark>es</mark> Hemd", "keine neu<b>en</b> Schuhe"],
          ["Akkusativ", "einen neu<b>en</b> Rock", "eine neu<b>e</b> Jacke", "ein neu<mark>es</mark> Hemd", "keine neu<b>en</b> Schuhe"],
          ["Dativ", "einem neu<b>en</b> Rock", "einer neu<b>en</b> Jacke", "einem neu<b>en</b> Hemd", "keinen neu<b>en</b> Schuhen"],
        ]) +
        `<p>Everything else is the same as after der, die, das. Only the three marked cells differ, and they are exactly the cells where ein has no ending.</p>` +
        exl([["Das ist ein schöner Anzug.", "That's a nice suit."], ["Ich suche ein weißes Hemd.", "I'm looking for a white shirt."], ["Er trägt einen grauen Anzug und eine rote Krawatte.", "He's wearing a grey suit and a red tie."], ["Sie kommt mit ihrem neuen Freund.", "She's coming with her new boyfriend."]]) +
        tip(`Look at the article first. Does it have an ending (eine, einen, einem, einer)? Then it has done its job and the adjective takes -e or -en, as in the der-table. Is it bare (ein, kein, mein)? Then the adjective takes <b>-er</b> for a der-noun and <b>-es</b> for a das-noun.`) +
        `<p>With <b>no article</b> at all, the adjective has to do the whole job. You need that most often in the plural, where it takes the -e of die: lang<b>e</b> Haare, blau<b>e</b> Augen, neu<b>e</b> Schuhe. The full pattern comes at B1.</p>` },
      { id: "welch", h: "welcher? dieser! Which one and this one", html:
        `<p><b>welch-</b> asks 'which?' and <b>dies-</b> points at something: 'this, these'. Both stand in the article's place, so they do the article's job and take its last letters. If you know der, die, das in the right case, you know the ending.</p>` +
        tbl(["", "der (m)", "die (f)", "das (n)", "plural"], [
          ["Nominativ", "de<b>r</b> · welch<mark>er</mark> · dies<mark>er</mark>", "di<b>e</b> · welch<mark>e</mark> · dies<mark>e</mark>", "da<b>s</b> · welch<mark>es</mark> · dies<mark>es</mark>", "di<b>e</b> · welch<mark>e</mark> · dies<mark>e</mark>"],
          ["Akkusativ", "de<b>n</b> · welch<mark>en</mark> · dies<mark>en</mark>", "di<b>e</b> · welch<mark>e</mark> · dies<mark>e</mark>", "da<b>s</b> · welch<mark>es</mark> · dies<mark>es</mark>", "di<b>e</b> · welch<mark>e</mark> · dies<mark>e</mark>"],
          ["Dativ", "de<b>m</b> · welch<mark>em</mark> · dies<mark>em</mark>", "de<b>r</b> · welch<mark>er</mark> · dies<mark>er</mark>", "de<b>m</b> · welch<mark>em</mark> · dies<mark>em</mark>", "de<b>n</b> · welch<mark>en</mark> · dies<mark>en</mark>"],
        ]) +
        exl([["Welcher Rock gefällt dir? — Dieser hier.", "Which skirt do you like? — This one here."], ["Welche Jacke nimmst du? — Diese.", "Which jacket are you taking? — This one."], ["Welches Hemd passt zu dieser Hose?", "Which shirt goes with these trousers?"],
          ["Welchen Mantel möchten Sie anprobieren?", "Which coat would you like to try on?"], ["Mit welchem Bus fährst du?", "Which bus do you take?"]]) +
        `<p>You already know two questions built this way: ${say("Welche Größe haben Sie?")} ${say("Welche Farbe hat dein Auto?")}</p>` +
        tip(`An adjective after dieser or welcher behaves exactly as after der: dieser neu<b>e</b> Rock, mit diesem neu<b>en</b> Rock, welche neu<b>en</b> Schuhe?`) },
    ],
  });
})(typeof window !== "undefined" ? window : globalThis);

// ---------- units 19–22 (in their own scope, so their helper names can't clash with the ones above) ----------
(function (root) {
  "use strict";
  const C = root.DH_CONTENT;
  const { say, g, exl, tbl, brk, tip, warn, N, Vb, W, P } = C.H;
  // the same note for several forms of a word, for the "opt" explanations of a bank
  const optOf = (forms, note) => Object.fromEntries(forms.split(" ").map((f) => [f, note]));

  // ====================================================================================================
  // Unit 19 — Vergleichen
  // ====================================================================================================
  N(19, "das Dorf", "¨-er", "village", "place", { ex: ["Meine Großeltern wohnen in einem Dorf.", "My grandparents live in a village."] });
  N(19, "die Großstadt", "¨-e", "big city", "abs", { r: "comp", b: "die Stadt", ex: ["Berlin ist eine Großstadt.", "Berlin is a big city."] });
  N(19, "der Laden", "¨", "shop", "place in zu", { ex: ["Der Laden ist klein, aber sehr gut.", "The shop is small but very good."] });
  N(19, "der Markt", "¨-e", "market", "place zu", { note: "You shop auf dem Markt (at the market), not im Markt.", ex: ["Am Samstag kaufe ich Obst auf dem Markt.", "On Saturday I buy fruit at the market."] });
  N(19, "das Einkaufszentrum", "=Einkaufszentren", "shopping centre", "place in zu", { r: "comp", b: "das Zentrum", ex: ["Im Einkaufszentrum gibt es viele Läden.", "There are lots of shops in the shopping centre."] });
  N(19, "die Qualität", "-en", "quality", "abs", { r: "taet", ex: ["Die Qualität ist sehr gut.", "The quality is very good."] });
  N(19, "die Auswahl", "/", "selection, choice", "abs", { m: 1, ex: ["Im Supermarkt ist die Auswahl groß.", "The selection in the supermarket is big."] });
  N(19, "der Kunde", "-n", "customer (male)", "person", { r: "sex", wk: 1, note: "Takes -n in every form except the nominative singular: Ich helfe dem Kunden. A woman is die Kundin.", ex: ["Der Kunde möchte bezahlen.", "The customer would like to pay."] });
  N(19, "der Verkäufer", "-", "shop assistant, salesman", "person", { r: "er", note: "A woman is die Verkäuferin.", ex: ["Der Verkäufer ist sehr nett.", "The shop assistant is very nice."] });
  N(19, "der Unterschied", "-e", "difference", "abs", { ex: ["Der Unterschied ist nicht groß.", "The difference isn't big."] });
  N(19, "der Vorteil", "-e", "advantage", "abs", { ex: ["Das ist ein großer Vorteil.", "That's a big advantage."] });
  N(19, "der Nachteil", "-e", "disadvantage", "abs", { ex: ["Die hohe Miete ist ein Nachteil.", "The high rent is a disadvantage."] });
  N(19, "die Tüte", "-n", "bag (paper or plastic)", "thing", { r: "e", ex: ["Brauchen Sie eine Tüte?", "Do you need a bag?"] });
  N(19, "das Kilo", "-s", "kilo", "abs", { r: "o", note: "After a number it stays singular, and there is no word for 'of': zwei Kilo Äpfel.", ex: ["Ein Kilo Tomaten kostet drei Euro.", "A kilo of tomatoes costs three euros."] });
  N(19, "die Marke", "-n", "brand", "abs", { r: "e", ex: ["Diese Marke ist teuer, aber gut.", "This brand is expensive but good."] });
  N(19, "der Verkehr", "/", "traffic", "abs", { m: 1, ex: ["In der Stadt gibt es viel Verkehr.", "There's a lot of traffic in the city."] });
  Vb(19, "vergleichen", "to compare", { pp: "verglichen", pt: "verglich", c: "die Preise", ex: ["Ich vergleiche immer die Preise.", "I always compare prices."] });
  Vb(19, "sparen", "to save (money)", { pp: "gespart", c: "Geld", ex: ["Auf dem Markt spare ich Geld.", "At the market I save money."] });
  Vb(19, "ausgeben", "to spend (money)", { sep: "aus", k: "e>i", pp: "ausgegeben", pt: "gab", c: "viel Geld", ex: ["Er gibt viel Geld für Kleidung aus.", "He spends a lot of money on clothes."] });
  Vb(19, "aussuchen", "to pick out, to choose", { sep: "aus", pp: "ausgesucht", c: "ein Geschenk", ex: ["Sie sucht ein Geschenk für ihre Mutter aus.", "She's picking out a present for her mother."] });
  Vb(19, "wiegen", "to weigh", { pp: "gewogen", pt: "wog", c: "die Äpfel", ex: ["Der Fisch wiegt zwei Kilo.", "The fish weighs two kilos."] });
  Vb(19, "empfehlen", "to recommend", { k: "e>ie", pp: "empfohlen", pt: "empfahl", c: "das Restaurant", ex: ["Was empfehlen Sie?", "What do you recommend?"] });
  W(19, "günstig", "good value, inexpensive", { note: "Friendlier than billig, which can also mean 'cheap and nasty'.", ex: ["Das Angebot ist sehr günstig.", "The offer is very good value."] });
  W(19, "hoch", "high, tall (buildings, prices)", { note: "Before a noun it loses the c: ein hoher Preis, die hohe Miete.", ex: ["Der Preis ist zu hoch.", "The price is too high."] });
  W(19, "ruhig", "quiet, calm", { ex: ["Im Dorf ist es sehr ruhig.", "It's very quiet in the village."] });
  W(19, "sauber", "clean", { ex: ["Die Straßen sind hier sehr sauber.", "The streets are very clean here."] });
  W(19, "viel", "much, a lot (of)", { note: "viel for things you can't count (viel Zeit), viele for things you can (viele Läden).", ex: ["Ich habe heute nicht viel Zeit.", "I don't have much time today."] });
  W(19, "wenig", "little, not much", { ex: ["Im Dorf gibt es wenig Verkehr.", "There's little traffic in the village."] });
  P(19, "im Angebot", "on special offer", { ex: ["Die Äpfel sind heute im Angebot.", "The apples are on special offer today."] });
  P(19, "Das ist mir zu teuer.", "That's too expensive for me.", { note: "mir (dative) = for me, in my opinion: Das ist mir zu laut.", ex: ["Hundert Euro? Das ist mir zu teuer.", "A hundred euros? That's too expensive for me."] });

  C.SKILLS.push(
    { id: "komp", u: 19, title: "The comparative: größer, besser", concepts: ["komp"], a: "komp",
      sum: `To compare two things, add <b>-er</b> to the adjective, never <i>mehr</i>: billig → billig<mark>er</mark>. Many short adjectives with a, o or u also take an umlaut (alt → <mark>älter</mark>), and a few are irregular: gut → besser, viel → mehr, gern → lieber.` },
    { id: "sup", u: 19, title: "The superlative: am größten", concepts: ["sup"], a: "sup",
      sum: `After a verb the superlative is <b>am</b> + adjective + <b>-sten</b> (am schnellsten). Before a noun it is der / die / das + <b>-ste</b> (der schnellste Zug). After t, d or an s-sound an extra e keeps it pronounceable: am kält<mark>e</mark>sten.` },
    { id: "alswie", u: 19, title: "als or wie?", concepts: ["alswie"], a: "alswie",
      sum: `Unequal things take the comparative + <b>als</b>: größer <mark>als</mark>. Equal things take so / genauso + the basic form + <b>wie</b>: so groß <mark>wie</mark>.` },
  );
  Object.assign(C.CONCEPTS, {
    komp: { label: "Comparative (-er)", u: 19, a: "komp" },
    sup: { label: "Superlative (am -sten)", u: 19, a: "sup" },
    alswie: { label: "als or wie", u: 19, a: "alswie" },
  });
  C.BANK.komp = {
    title: "Fill in the comparative", ctitle: "Which form is right?",
    why: {
      reg: "Regular: the adjective simply adds <b>-er</b>. German never uses <i>mehr</i> + adjective, however long the word is.",
      uml: "A short, very common adjective with a, o or u: it adds <b>-er</b> and an <b>umlaut</b> (alt → älter, groß → größer, kurz → kürzer).",
      gut: "<b>gut</b> is irregular, just like English good → better: gut → <b>besser</b> → am besten.",
      viel: "<b>viel</b> is irregular: viel → <b>mehr</b> → am meisten. mehr never takes an ending.",
      gern: "<b>gern</b> is irregular: gern → <b>lieber</b> → am liebsten. Ich trinke lieber Tee = I prefer tea.",
      hoch: "<b>hoch</b> loses its c in the comparative: hoch → <b>höher</b> (and gets it back in am höchsten).",
      teuer: "Adjectives in -er and -el drop that e before the ending: teuer → <b>teurer</b>, dunkel → dunkler.",
      nomehr: "English says <i>more interesting</i>, but German builds every comparative with <b>-er</b>: interessanter, schöner, frischer.",
    },
    opt: {
      "mehr teuer": "German never builds the comparative with mehr. Add -er to the adjective.",
      "mehr interessant": "German never builds the comparative with mehr. Add -er to the adjective.",
      "mehr schön": "German never builds the comparative with mehr. Add -er to the adjective.",
      "mehr frisch": "German never builds the comparative with mehr. Add -er to the adjective.",
      "mehr gut": "German never builds the comparative with mehr, and gut is irregular: besser.",
      guter: "gut doesn't take -er. Its comparative is the irregular besser.",
      hocher: "hoch drops its c and takes an umlaut: höher.",
      höcher: "The c disappears in the comparative: höher.",
      teuerer: "The e before the r drops out: teurer.",
      alter: "alt takes an umlaut in the comparative: älter.",
      junger: "jung takes an umlaut in the comparative: jünger.",
      großer: "groß takes an umlaut in the comparative: größer.",
      kurzer: "kurz takes an umlaut in the comparative: kürzer.",
      warmer: "warm takes an umlaut in the comparative: wärmer.",
      hoher: "hoch takes an umlaut in the comparative: höher.",
      vieler: "viel is irregular: its comparative is mehr.",
      gerner: "gern is irregular: its comparative is lieber.",
      interessant: "That's the basic form. Before als you need the comparative with -er.",
      frisch: "That's the basic form. Before als you need the comparative with -er.",
      "am schönsten": "That's the superlative (the most … of all). To compare two things with als you need the comparative: -er.",
      teuerst: "That's a superlative stem. The comparative ends in -er.",
    },
    note: tbl(["", "comparative", "superlative"], [["gut", "besser", "am besten"], ["viel", "mehr", "am meisten"], ["gern", "lieber", "am liebsten"], ["hoch", "höher", "am höchsten"]]),
    items: [
      ["Der Zug ist {schneller} als der Bus.", "The train is faster than the bus.", "schnell", "reg"],
      ["Mein Bruder ist {älter} als ich.", "My brother is older than me.", "alt", "uml"],
      ["Im Dorf ist es {ruhiger} als in der Großstadt.", "It's quieter in the village than in the big city.", "ruhig", "reg"],
      ["Der Markt ist {billiger} als der Supermarkt.", "The market is cheaper than the supermarket.", "billig", "reg"],
      ["Diese Wohnung ist {größer} als meine.", "This flat is bigger than mine.", "groß", "uml"],
      ["Der Kaffee hier ist {besser} als zu Hause.", "The coffee here is better than at home.", "gut", "gut"],
      ["Ich trinke {lieber} Tee als Kaffee.", "I prefer tea to coffee.", "gern", "gern"],
      ["Im Einkaufszentrum gibt es {mehr} Auswahl als im Dorf.", "There's more choice in the shopping centre than in the village.", "viel", "viel"],
      ["Die Miete in München ist {höher} als in Leipzig.", "The rent in Munich is higher than in Leipzig.", "hoch", "hoch"],
      ["Die Jacke ist {teurer} als der Mantel.", "The jacket is more expensive than the coat.", "teuer", "teuer"],
      ["Im Winter sind die Tage {kürzer} als im Sommer.", "In winter the days are shorter than in summer.", "kurz", "uml"],
      ["Heute ist es {wärmer} als gestern.", "Today it's warmer than yesterday.", "warm", "uml"],
      ["Meine Schwester ist drei Jahre {jünger} als ich.", "My sister is three years younger than me.", "jung", "uml"],
      ["Das Auto ist ___ als das Fahrrad.", "The car is more expensive than the bike.", ["teurer", "mehr teuer", "teuerst"], "teuer"],
      ["Dieser Film ist ___ als das Buch.", "This film is more interesting than the book.", ["interessanter", "mehr interessant", "interessant"], "nomehr"],
      ["Ich finde das Dorf ___ als die Stadt.", "I think the village is nicer than the city.", ["schöner", "mehr schön", "am schönsten"], "nomehr"],
      ["Paul spricht ___ Deutsch als ich.", "Paul speaks better German than I do.", ["besser", "guter", "mehr gut"], "gut"],
      ["Der Berg ist ___ als das Haus.", "The mountain is higher than the house.", ["höher", "hocher", "höcher"], "hoch"],
      ["Auf dem Markt ist das Obst ___ als im Supermarkt.", "At the market the fruit is fresher than in the supermarket.", ["frischer", "mehr frisch", "frisch"], "nomehr"],
    ],
  };
  C.BANK.sup = {
    title: "Fill in the superlative", ctitle: "Which form is right?",
    why: {
      am: "The adjective doesn't stand in front of a noun here, so the superlative is the fixed phrase <b>am + adjective + -sten</b>. It never changes.",
      uml: "The superlative keeps the umlaut of the comparative: lang → länger → am <b>längsten</b>.",
      umlest: "Same umlaut as in the comparative (älter, kälter), and because the stem ends in -t an extra <b>e</b> is needed: am ält<b>e</b>sten, am kält<b>e</b>sten.",
      est: "The stem ends in an s-sound (ß), so an extra <b>e</b> keeps it pronounceable: heiß → am heiß<b>e</b>sten.",
      gern: "<b>gern</b> is irregular: gern → lieber → <b>am liebsten</b> (what you like best of all).",
      gut: "<b>gut</b> is irregular: gut → besser → <b>am besten</b>.",
      viel: "<b>viel</b> is irregular: viel → mehr → <b>am meisten</b>.",
      hoch: "hoch → höher → <b>am höchsten</b>: the c that vanished in the comparative is back.",
      gross: "groß → größer → <b>am größten</b>: umlaut, and only -ten, because the ß already supplies the s-sound.",
      attr: "In front of a noun the superlative behaves like any adjective: article + stem + <b>-st-</b> + adjective ending. In the nominative singular that ending is <b>-e</b>: der schnellste, die größte, das beste.",
      attrest: "In front of a noun: article + superlative + the ending -e. kurz ends in -z, so an extra e is needed: der kürz<b>e</b>ste Tag.",
    },
    opt: {
      billigste: "After am the ending is always -sten. The form in -ste needs der / die / das and a noun: der billigste Laden.",
      schnellste: "After am the ending is always -sten. The form in -ste needs der / die / das and a noun: der schnellste Zug.",
      billiger: "That's the comparative, for comparing two things. For the top of the scale you need am …-sten.",
      schneller: "That's the comparative, for comparing two things. For the top of the scale you need am …-sten.",
      teuersten: "After die in the nominative singular the adjective ending is -e: die teuerste Jacke.",
      "am teuersten": "am …-sten can't stand in front of a noun. There the superlative needs an article and an ending: die teuerste Jacke.",
      langsten: "lang takes an umlaut, as in the comparative länger: am längsten.",
      längesten: "No extra e here: lang doesn't end in t, d or an s-sound.",
      kaltesten: "kalt takes an umlaut, as in the comparative kälter: am kältesten.",
      ältsten: "After -t an extra e is needed: am ältesten.",
      kältsten: "After -t an extra e is needed: am kältesten.",
      gutesten: "gut is irregular: am besten.",
      vielsten: "viel is irregular: am meisten.",
      gernsten: "gern is irregular: am liebsten.",
      größesten: "groß only adds -ten: am größten.",
      höhsten: "The c comes back in the superlative: am höchsten.",
    },
    note: `<p class="note">After a verb: <b>am …-sten</b>. Before a noun: <b>der / die / das …-ste</b>.</p>`,
    items: [
      ["Der Bus ist schnell, die U-Bahn ist schneller, aber der Zug ist am {schnellsten}.", "The bus is fast, the underground is faster, but the train is the fastest.", "schnell", "am"],
      ["Im Dorf ist es am {ruhigsten}.", "It's quietest in the village.", "ruhig", "am"],
      ["Im Januar ist es am {kältesten}.", "It's coldest in January.", "kalt", "umlest"],
      ["Mein Opa ist in der Familie am {ältesten}.", "My grandpa is the oldest in the family.", "alt", "umlest"],
      ["Dieser Laden ist am {billigsten}.", "This shop is the cheapest.", "billig", "am"],
      ["Am {liebsten} esse ich Pizza.", "I like eating pizza best of all.", "gern", "gern"],
      ["Anna spricht am {besten} Deutsch.", "Anna speaks German best.", "gut", "gut"],
      ["Im Einkaufszentrum ist die Auswahl am {größten}.", "The selection is biggest in the shopping centre.", "groß", "gross"],
      ["Am Samstag arbeite ich am {meisten}.", "I work the most on Saturday.", "viel", "viel"],
      ["Im Juni sind die Tage am {längsten}.", "In June the days are longest.", "lang", "uml"],
      ["Die Miete ist im Zentrum am {höchsten}.", "The rent is highest in the centre.", "hoch", "hoch"],
      ["Im Juli ist es hier am {heißesten}.", "It's hottest here in July.", "heiß", "est"],
      ["Das ist der {schnellste} Zug.", "That's the fastest train.", "schnell", "attr"],
      ["Berlin ist die {größte} Stadt in Deutschland.", "Berlin is the biggest city in Germany.", "groß", "attr"],
      ["Das ist das {beste} Restaurant in der Stadt.", "That's the best restaurant in town.", "gut", "attr"],
      ["Heute ist der {kürzeste} Tag im Jahr.", "Today is the shortest day of the year.", "kurz", "attrest"],
      ["Welcher Laden ist am ___?", "Which shop is the cheapest?", ["billigsten", "billigste", "billiger"], "am"],
      ["Wer läuft am ___: Tom, Lisa oder Paul?", "Who runs fastest: Tom, Lisa or Paul?", ["schnellsten", "schneller", "schnellste"], "am"],
      ["Das ist die ___ Jacke im Laden.", "That's the most expensive jacket in the shop.", ["teuerste", "teuersten", "am teuersten"], "attr"],
      ["Im Winter sind die Nächte am ___.", "In winter the nights are longest.", ["längsten", "langsten", "längesten"], "uml"],
    ],
  };
  C.BANK.alswie = {
    title: "Compare: fill in the gaps",
    why: {
      als: "The adjective is in the comparative (<b>-er</b>), so the two things are different. That calls for <b>als</b> (than).",
      wie: "The two things are equal: <b>so / genauso</b> + the basic form + <b>wie</b> (as … as).",
      nichtso: "<b>nicht so … wie</b> = not as … as. The adjective stays in its basic form, so the partner word is still <b>wie</b>.",
      form_k: "Before <b>als</b> the adjective has to be in the comparative: <b>-er</b>.",
      form_g: "After <b>so</b> or <b>genauso</b> the adjective stays in its basic form. The comparison is made by so … wie, not by an ending.",
      case: "After als and wie the second person stays in the same case as the first, here the <b>nominative</b>. English says 'than me' and 'as you', German says <b>als ich</b> and <b>wie du</b>.",
    },
    opt: {
      wie: "wie belongs with so + the basic form (so groß wie). After a comparative in -er you need als.",
      als: "als follows a comparative in -er. After so, genauso or nicht so you need wie.",
      so: "so stands before the adjective (so groß wie), not after it.",
      mehr: "mehr is the comparative of viel. It can't link the two things you compare.",
      mich: "mich is accusative. The comparison is with the subject, so the nominative is needed.",
      mir: "mir is dative. The comparison is with the subject, so the nominative is needed.",
      dich: "dich is accusative. The comparison is with the subject, so the nominative is needed.",
      dir: "dir is dative. The comparison is with the subject, so the nominative is needed.",
      klein: "That's the basic form. With als you need the comparative: kleiner.",
      "so klein": "so klein goes with wie (so klein wie). With als you need the comparative: kleiner.",
      teurer: "teurer is the comparative, which goes with als. After so the adjective stays in its basic form.",
      "am teuersten": "That's the superlative. After so the adjective stays in its basic form.",
      älter: "älter is the comparative, which goes with als. After genauso the adjective stays in its basic form.",
      "am ältesten": "That's the superlative. After genauso the adjective stays in its basic form.",
    },
    note: `<p class="note">See <b>-er</b>, say <b>als</b>. See <b>so</b>, say <b>wie</b>.</p>`,
    items: [
      ["Berlin ist größer ___ München.", "Berlin is bigger than Munich.", ["als", "wie", "so"], "als"],
      ["Ich bin so groß ___ mein Bruder.", "I'm as tall as my brother.", ["wie", "als", "so"], "wie"],
      ["Der Bus ist nicht so schnell ___ der Zug.", "The bus isn't as fast as the train.", ["wie", "als", "mehr"], "nichtso"],
      ["Das Dorf ist ruhiger ___ die Stadt.", "The village is quieter than the city.", ["als", "wie", "so"], "als"],
      ["Die Hose kostet genauso viel ___ der Rock.", "The trousers cost just as much as the skirt.", ["wie", "als", "mehr"], "wie"],
      ["Heute ist es kälter ___ gestern.", "Today it's colder than yesterday.", ["als", "wie", "so"], "als"],
      ["Tom ist genauso ___ wie Lisa.", "Tom is just as old as Lisa.", ["alt", "älter", "am ältesten"], "form_g"],
      ["Ich esse lieber Fisch ___ Fleisch.", "I prefer fish to meat.", ["als", "wie", "so"], "als"],
      ["Mein Zimmer ist ___ als dein Zimmer.", "My room is smaller than your room.", ["kleiner", "klein", "so klein"], "form_k"],
      ["Der Mantel ist so ___ wie die Jacke.", "The coat is as expensive as the jacket.", ["teuer", "teurer", "am teuersten"], "form_g"],
      ["Meine Schwester ist älter als ___.", "My sister is older than me.", ["ich", "mich", "mir"], "case"],
      ["Er läuft nicht so schnell wie ___.", "He doesn't run as fast as you.", ["du", "dich", "dir"], "case"],
      ["Im Supermarkt ist das Gemüse nicht so frisch ___ auf dem Markt.", "In the supermarket the vegetables aren't as fresh as at the market.", ["wie", "als", "so"], "nichtso"],
      ["Der Film ist besser ___ das Buch.", "The film is better than the book.", ["als", "wie", "so"], "als"],
      ["Das Fahrrad ist {langsamer} {als} das Auto.", "The bike is slower than the car.", "langsam + than", "als"],
      ["Ich bin {so|genauso} müde {wie} du.", "I'm as tired as you.", "as … as", "wie"],
      ["Die U-Bahn ist {schneller} {als} der Bus.", "The underground is faster than the bus.", "schnell + than", "als"],
      ["→ Compare Tom and Lisa with so … wie", "Tom ist 30 Jahre alt. Lisa ist auch 30 Jahre alt.", ["Tom ist so alt wie Lisa.", "Tom ist genauso alt wie Lisa.", "Lisa ist so alt wie Tom.", "Lisa ist genauso alt wie Tom."], "wie", "Tom is as old as Lisa."],
      ["→ Compare them with the comparative and als. Start with: Der Zug", "Der Zug ist schnell. Der Bus ist nicht so schnell.", ["Der Zug ist schneller als der Bus."], "als", "The train is faster than the bus."],
      ["→ Say the same with nicht so … wie. Start with: Der Bus", "Der Zug ist schneller als der Bus.", ["Der Bus ist nicht so schnell wie der Zug."], "nichtso", "The bus isn't as fast as the train."],
    ],
  };
  C.WRITE.push({ u: 19, task: "Compare two places you know (two cities, or a city and a village) or two shops: which is bigger, cheaper, quieter? Use the comparative with als, one sentence with so … wie, and at least two superlatives (am …sten, der / die / das …ste)." });
  C.UNITS.push({
    u: 19, de: "Vergleichen", en: "Shopping, town and country, and comparing things", min: 8,
    lesson: [
      { id: "stadtland", h: "Shopping, and town versus country", html:
        tbl(["der", "die", "das"], [
          [g("der", "Laden"), g("die", "Auswahl"), g("das", "Dorf")], [g("der", "Markt"), g("die", "Qualität"), g("das", "Einkaufszentrum")],
          [g("der", "Kunde"), g("die", "Marke"), g("das", "Kilo")], [g("der", "Verkehr"), g("die", "Tüte"), g("das", "Angebot")],
        ]) +
        `<p>When you shop, or decide where to live, you compare all the time: cheaper, bigger, the best. This chapter gives you the three tools for that: the comparative (<b>billiger</b>), the superlative (<b>am billigsten</b>) and the two small words <b>als</b> and <b>wie</b>.</p>` +
        exl([["Auf dem Markt ist das Gemüse frisch, aber im Supermarkt ist es billiger.", "At the market the vegetables are fresh, but in the supermarket they're cheaper."], ["Im Dorf ist es ruhig, und es gibt wenig Verkehr.", "It's quiet in the village, and there's little traffic."], ["Ein Kilo Äpfel und einen Liter Milch, bitte.", "A kilo of apples and a litre of milk, please."]]) +
        tip(`Quantities need no word for 'of', and Kilo, Liter and Euro stay singular after a number: ${say("zwei Kilo Tomaten")}, ${say("drei Liter Wasser")}.`) +
        warn(`You are ${say("auf dem Markt")} and ${say("auf dem Land")} (in the country), but ${say("im Supermarkt")} and ${say("in der Stadt")}.`) },
      { id: "komp", h: "Bigger, cheaper, better: the comparative", html:
        `<p>To compare two things, add <b>-er</b> to the adjective. Always. English switches to <i>more</i> for long words (more interesting), but German never does: interessant → interessant<b>er</b>.</p>` +
        tbl(["basic form", "comparative", ""], [["klein", "klein<mark>er</mark>", "smaller"], ["billig", "billig<mark>er</mark>", "cheaper"], ["ruhig", "ruhig<mark>er</mark>", "quieter"], ["günstig", "günstig<mark>er</mark>", "better value"]]) +
        `<p>A small group of short, very common adjectives with <b>a, o</b> or <b>u</b> also takes an umlaut. They are old words, and the vowel change is an old habit, the way English still has old → <i>elder</i>:</p>` +
        tbl(["basic form", "comparative", ""], [["alt", "<mark>ä</mark>lter", "older"], ["jung", "j<mark>ü</mark>nger", "younger"], ["groß", "gr<mark>ö</mark>ßer", "bigger"], ["kalt", "k<mark>ä</mark>lter", "colder"], ["warm", "w<mark>ä</mark>rmer", "warmer"], ["lang", "l<mark>ä</mark>nger", "longer"], ["kurz", "k<mark>ü</mark>rzer", "shorter"]]) +
        `<p>Five everyday words are irregular, just as in English (good → better):</p>` +
        tbl(["basic form", "comparative", ""], [["gut", "<mark>besser</mark>", "better"], ["viel", "<mark>mehr</mark>", "more"], ["gern", "<mark>lieber</mark>", "rather, more gladly"], ["hoch", "<mark>höher</mark>", "higher (the c disappears)"], ["teuer", "<mark>teurer</mark>", "more expensive (the e before r disappears)"]]) +
        exl([["Der Zug ist schneller als der Bus.", "The train is faster than the bus."], ["Ich trinke lieber Tee.", "I prefer tea. (literally: I drink tea more gladly)"], ["Hier ist die Miete höher.", "The rent is higher here."]]) +
        warn(`Not every short adjective changes its vowel. The umlaut belongs to a fixed group (alt, jung, groß, kalt, warm, lang, kurz, nah, hoch, stark, krank). Others just add -er: ${say("lauter")}, ${say("schneller")}, ${say("froher")}.`) +
        tip(`In front of a noun the comparative takes the normal adjective ending after its -er: ${say("ein größeres Zimmer")}, ${say("mit einem schnelleren Zug")}.`) },
      { id: "sup", h: "The cheapest, the best: the superlative", html:
        `<p>For the top of the scale German has two shapes, and which one you need depends on where the adjective stands.</p>` +
        tbl(["where?", "pattern", "example"], [["after a verb", "<mark>am</mark> + adjective + <mark>-sten</mark>", say("Dieser Laden ist am billigsten.")], ["before a noun", "der / die / das + adjective + <mark>-ste</mark>", say("Das ist der billigste Laden.")]]) +
        `<p>English uses one form for both (the cheapest). German separates them because an adjective in front of a noun always needs an ending, while <b>am …-sten</b> is a fixed phrase that never changes.</p>` +
        `<p>The stem is the one from the comparative, so the umlaut stays: älter → am <b>ältesten</b>, größer → am <b>größten</b>, länger → am <b>längsten</b>.</p>` +
        `<p>After <b>-t, -d, -s, -ß, -z</b> or <b>-sch</b> an extra <b>e</b> makes the word pronounceable: am kält<mark>e</mark>sten, am kürz<mark>e</mark>sten, am heiß<mark>e</mark>sten, am weit<mark>e</mark>sten. One exception: groß → am größten.</p>` +
        tbl(["basic form", "comparative", "superlative"], [["gut", "besser", "am <mark>besten</mark>"], ["viel", "mehr", "am <mark>meisten</mark>"], ["gern", "lieber", "am <mark>liebsten</mark>"], ["hoch", "höher", "am <mark>höchsten</mark>"], ["nah", "näher", "am <mark>nächsten</mark>"]]) +
        exl([["Am liebsten esse ich Pizza.", "I like pizza best of all."], ["Berlin ist die größte Stadt in Deutschland.", "Berlin is the biggest city in Germany."], ["Welcher Zug ist am schnellsten?", "Which train is fastest?"]]) +
        tip(`gern → lieber → am liebsten is the easy way to rank what you like: ${say("Ich trinke gern Tee, lieber Kaffee und am liebsten Saft.")}`) },
      { id: "alswie", h: "als or wie?", html:
        `<p>English has <i>than</i> and <i>as</i>. German has <b>als</b> and <b>wie</b>, and you can read the right one off the adjective.</p>` +
        tbl(["the two are …", "adjective", "word", "example"], [
          ["different", "comparative (-er)", "<mark>als</mark>", say("Berlin ist größer als München.")],
          ["equal", "so / genauso + basic form", "<mark>wie</mark>", say("Tom ist so groß wie Lisa.")],
          ["not equal", "nicht so + basic form", "<mark>wie</mark>", say("Der Bus ist nicht so schnell wie der Zug.")],
        ]) +
        `<p>So you never have to guess: see <b>-er</b>, say <b>als</b>. See <b>so</b>, say <b>wie</b>.</p>` +
        exl([["Der Mantel kostet genauso viel wie die Jacke.", "The coat costs just as much as the jacket."], ["Ich esse lieber Fisch als Fleisch.", "I prefer fish to meat."]]) +
        warn(`After als and wie the second person or thing stays in the same case as the first, usually the nominative. English says 'older than <i>me</i>', German says ${say("älter als ich")}, not als mich.`) +
        tip(`In some regions you'll hear <i>größer wie</i>. In standard German, and in every exam, it's <b>größer als</b>.`) },
    ],
  });

  // ====================================================================================================
  // Unit 20 — Alltag & Gefühle
  // ====================================================================================================
  N(20, "die Seife", "-n", "soap", "thing", { r: "e", ex: ["Die Seife liegt im Bad.", "The soap is in the bathroom."] });
  N(20, "das Handtuch", "¨-er", "towel", "thing", { r: "comp", b: "das Tuch", ex: ["Ich brauche ein Handtuch.", "I need a towel."] });
  N(20, "die Zahnbürste", "-n", "toothbrush", "thing", { r: "comp", b: "die Bürste", ex: ["Meine Zahnbürste ist blau.", "My toothbrush is blue."] });
  N(20, "das Shampoo", "-s", "shampoo", "thing", { r: "o", ex: ["Das Shampoo steht in der Dusche.", "The shampoo is in the shower."] });
  N(20, "der Kamm", "¨-e", "comb", "thing", { ex: ["Hast du einen Kamm?", "Do you have a comb?"] });
  N(20, "die Gewohnheit", "-en", "habit", "abs", { r: "heit", ex: ["Kaffee am Morgen ist eine Gewohnheit.", "Coffee in the morning is a habit."] });
  N(20, "der Ärger", "/", "trouble, annoyance", "abs", { m: 1, note: "The noun to sich ärgern. Ärger haben = to be in trouble.", ex: ["Ich habe Ärger mit meinem Nachbarn.", "I'm having trouble with my neighbour."] });
  N(20, "die Freude", "-n", "joy, pleasure", "abs", { r: "e", ex: ["Die Freude war groß.", "The joy was great."] });
  N(20, "der Stress", "/", "stress", "abs", { m: 1, ex: ["Ich habe im Moment viel Stress.", "I have a lot of stress at the moment."] });
  N(20, "die Laune", "-n", "mood", "abs", { r: "e", note: "gute Laune haben = to be in a good mood.", ex: ["Heute habe ich gute Laune.", "I'm in a good mood today."] });
  N(20, "der Alltag", "/", "everyday life", "abs", { r: "comp", b: "der Tag", m: 1, ex: ["Im Alltag spreche ich viel Deutsch.", "In everyday life I speak a lot of German."] });
  N(20, "die Ruhe", "/", "peace and quiet, rest", "abs", { r: "e", m: 1, ex: ["Ich brauche jetzt Ruhe.", "I need some peace and quiet now."] });
  N(20, "der Schlaf", "/", "sleep", "abs", { m: 1, ex: ["Schlaf ist wichtig für die Gesundheit.", "Sleep is important for your health."] });
  N(20, "die Sorge", "-n", "worry", "abs", { r: "e", ex: ["Ich habe große Sorgen.", "I have big worries."] });
  Vb(20, "sich freuen", "to be glad, to be pleased", { pp: "gefreut", note: "sich freuen auf = to look forward to. sich freuen über = to be happy about.", ex: ["Ich freue mich sehr!", "I'm very pleased!"] });
  Vb(20, "sich fühlen", "to feel", { pp: "gefühlt", ex: ["Wie fühlst du dich heute?", "How do you feel today?"] });
  Vb(20, "sich beeilen", "to hurry", { pp: "beeilt", ex: ["Wir müssen uns beeilen!", "We have to hurry!"] });
  Vb(20, "sich ärgern", "to be annoyed, to get angry", { pp: "geärgert", note: "sich ärgern über + Akkusativ = to be annoyed about.", ex: ["Er ärgert sich über das Wetter.", "He's annoyed about the weather."] });
  Vb(20, "sich setzen", "to sit down", { pp: "gesetzt", note: "sich setzen is the action (wohin? + Akkusativ). sitzen is the position (wo? + Dativ).", ex: ["Sie setzt sich auf das Sofa.", "She sits down on the sofa."] });
  Vb(20, "sich ausruhen", "to rest, to have a rest", { sep: "aus", pp: "ausgeruht", ex: ["Am Sonntag ruhe ich mich aus.", "On Sunday I rest."] });
  Vb(20, "sich erinnern", "to remember", { pp: "erinnert", note: "sich erinnern an + Akkusativ: Ich erinnere mich an den Tag.", ex: ["Erinnerst du dich an Paul?", "Do you remember Paul?"] });
  Vb(20, "sich treffen", "to meet (each other)", { k: "e>i", pp: "getroffen", pt: "traf", note: "With sich the meeting is mutual: Wir treffen uns. Without it you need an object: Ich treffe Paul.", ex: ["Wir treffen uns um acht.", "We're meeting at eight."] });
  Vb(20, "sich waschen", "to wash (oneself)", { k: "a>ä", pp: "gewaschen", pt: "wusch", note: "With a body part the pronoun is dative: Ich wasche mir die Hände.", ex: ["Er wäscht sich jeden Morgen.", "He washes every morning."] });
  W(20, "nervös", "nervous", { ex: ["Vor dem Termin bin ich immer nervös.", "I'm always nervous before the appointment."] });
  W(20, "wütend", "angry, furious", { ex: ["Warum bist du so wütend?", "Why are you so angry?"] });
  W(20, "froh", "glad", { ex: ["Ich bin froh, dass du da bist.", "I'm glad that you're here."] });
  W(20, "aufgeregt", "excited, nervous", { note: "The feeling before something big: a trip, an exam, a first date.", ex: ["Die Kinder sind sehr aufgeregt.", "The children are very excited."] });
  W(20, "täglich", "daily, every day", { ex: ["Ich lerne täglich Deutsch.", "I study German every day."] });
  W(20, "meistens", "mostly, usually", { ex: ["Am Abend bin ich meistens zu Hause.", "In the evening I'm usually at home."] });
  P(20, "Was ist los?", "What's the matter? / What's going on?", { ex: ["Du bist so leise. Was ist los?", "You're so quiet. What's the matter?"] });
  P(20, "Mach dir keine Sorgen!", "Don't worry!", { note: "Literally 'Make yourself no worries'. Polite: Machen Sie sich keine Sorgen!", ex: ["Mach dir keine Sorgen! Alles wird gut.", "Don't worry! Everything will be fine."] });

  C.SKILLS.push(
    { id: "refl", u: 20, title: "Reflexive verbs: ich freue mich", concepts: ["refl"], a: "refl",
      sum: `Reflexive verbs carry a pronoun that points back at the subject: mich, dich, <b>sich</b>, uns, euch, sich. It stands right after the conjugated verb, or after a subject pronoun that follows the verb: Heute fühle ich <mark>mich</mark> gut.` },
    { id: "refldat", u: 20, title: "mich or mir? The dative reflexive", concepts: ["refldat"], a: "refldat",
      sum: `If the sentence names another accusative object (a body part, a piece of clothing), the reflexive pronoun moves to the dative: Ich wasche <mark>mich</mark>, but Ich wasche <mark>mir</mark> die Hände. Only ich (mir) and du (dir) change.` },
  );
  Object.assign(C.CONCEPTS, {
    refl: { label: "Reflexive verbs (mich, dich, sich)", u: 20, a: "refl" },
    refldat: { label: "Dative reflexive (mir, dir)", u: 20, a: "refldat" },
  });
  C.BANK.refl = {
    title: "Fill in the reflexive pronoun", ctitle: "Which pronoun?",
    why: {
      ich: "The subject is <b>ich</b>, and the reflexive pronoun has to match it: ich → <b>mich</b>.",
      du: "The subject is <b>du</b>, and the reflexive pronoun has to match it: du → <b>dich</b>.",
      er: "The subject is a third person (er / sie / es or a name). The third person has its own reflexive pronoun: <b>sich</b>. ihn or sie would mean somebody else.",
      wir: "The subject is <b>wir</b>, and the reflexive pronoun has to match it: wir → <b>uns</b>.",
      ihr: "The subject is <b>ihr</b>, and the reflexive pronoun has to match it: ihr → <b>euch</b>.",
      sie: "The subject is plural (sie = they, or several people). Like every third person it takes <b>sich</b>.",
      Sie: "The polite <b>Sie</b> behaves like sie (they), so its reflexive pronoun is <b>sich</b>, written small.",
      pos: "The reflexive pronoun stays as close to the conjugated verb as it can. Here a subject pronoun stands behind the verb, so the reflexive pronoun comes right after it.",
      perf: "Reflexive verbs always build the Perfekt with <b>haben</b>. The pronoun follows haben (or the subject pronoun behind it) and still matches the subject.",
    },
    opt: {
      mir: "mir is dative. A reflexive verb with no other object takes the accusative: mich.",
      dir: "dir is dative. A reflexive verb with no other object takes the accusative: dich.",
      sich: "sich is only for the third person: er, sie, es, sie (they) and Sie.",
      mich: "mich belongs to ich. The pronoun has to match the subject of this sentence.",
      dich: "dich belongs to du. The pronoun has to match the subject of this sentence.",
      uns: "uns belongs to wir. The pronoun has to match the subject of this sentence.",
      euch: "euch belongs to ihr. The pronoun has to match the subject of this sentence.",
      ihn: "ihn would be another person (him). When the subject acts on itself, the third person uses sich.",
      ihm: "ihm would be another person (to him). When the subject acts on itself, the third person uses sich.",
      ihr: "ihr would be another person (to her). When the subject acts on itself, the third person uses sich.",
      sie: "sie would be another person (her, them). When the subject acts on itself, the third person uses sich.",
      ihnen: "ihnen would be other people (to them). When the subject acts on itself, the third person uses sich.",
      Sie: "Sie is the subject here. Its reflexive pronoun is sich: Setzen Sie sich!",
    },
    note: tbl(["ich", "du", "er / sie / es", "wir", "ihr", "sie / Sie"], [["mich", "dich", "sich", "uns", "euch", "sich"]]),
    items: [
      ["Ich freue ___ auf das Wochenende.", "I'm looking forward to the weekend.", ["mich", "mir", "sich"], "ich"],
      ["Du musst ___ beeilen!", "You have to hurry!", ["dich", "dir", "sich"], "The subject is <b>du</b>, so the pronoun is <b>dich</b>. With a modal verb it follows the modal, and the infinitive goes to the end."],
      ["Anna fühlt ___ heute nicht gut.", "Anna doesn't feel well today.", ["sich", "ihr", "sie"], "er"],
      ["Wir treffen ___ um acht Uhr vor dem Kino.", "We're meeting at eight in front of the cinema.", ["uns", "sich", "euch"], "wir"],
      ["Warum ärgert ihr ___?", "Why are you annoyed?", ["euch", "sich", "uns"], "ihr"],
      ["Die Kinder freuen ___ über das Geschenk.", "The children are happy about the present.", ["sich", "ihnen", "euch"], "sie"],
      ["Setzen Sie ___ bitte!", "Please sit down! (polite)", ["sich", "Sie", "dich"], "Sie"],
      ["Paul ruht ___ nach der Arbeit aus.", "Paul has a rest after work.", ["sich", "ihn", "ihm"], "er"],
      ["Ich erinnere {mich} gern an den Urlaub.", "I like remembering the holiday.", "reflexive pronoun", "ich"],
      ["Fühlst du {dich} besser?", "Do you feel better?", "reflexive pronoun", "du"],
      ["Wir müssen {uns} beeilen.", "We have to hurry.", "reflexive pronoun", "The subject is <b>wir</b>, so the pronoun is <b>uns</b>. With a modal verb it follows the modal, and the infinitive goes to the end."],
      ["Er hat {sich} sehr gefreut.", "He was very pleased.", "reflexive pronoun", "The subject is <b>er</b>, and the third person takes <b>sich</b>. Reflexive verbs build the Perfekt with haben, and the pronoun follows haben."],
      ["Heute fühle ich {mich} nicht gut.", "I don't feel well today.", "reflexive pronoun", "The subject is <b>ich</b>, so the pronoun is <b>mich</b>. Because ich stands behind the verb here, the pronoun comes right after ich."],
      ["Tom und Lisa treffen {sich} am Bahnhof.", "Tom and Lisa are meeting at the station.", "reflexive pronoun", "sie"],
      ["Ich ärgere {mich} über den Verkehr.", "I'm annoyed about the traffic.", "reflexive pronoun", "ich"],
      ["Setz {dich} bitte!", "Please sit down! (to a friend)", "reflexive pronoun", "An imperative to a friend is a du form, so the pronoun is <b>dich</b>. It comes right after the verb: Setz dich!"],
      ["Am Sonntag ruhen wir {uns} aus.", "On Sunday we rest.", "reflexive pronoun", "The subject is <b>wir</b>, so the pronoun is <b>uns</b>. Because wir stands behind the verb here, the pronoun comes right after wir."],
      ["Habt ihr {euch} gestern getroffen?", "Did you meet yesterday?", "reflexive pronoun", "The subject is <b>ihr</b>, so the pronoun is <b>euch</b>. In the Perfekt it follows haben, or the subject pronoun behind it."],
      ["→ Start the sentence with: Heute", "Ich fühle mich gut.", ["Heute fühle ich mich gut."], "pos", "Today I feel good."],
      ["→ Put the sentence in the Perfekt", "Wir freuen uns sehr.", ["Wir haben uns sehr gefreut."], "perf", "We were very pleased."],
    ],
  };
  C.ORDER.refl = [
    ["I'm looking forward to the weekend.", "ich|*freue|mich|auf das Wochenende", "."],
    ["Today I don't feel well.", "heute|*fühle|ich|mich|nicht gut", "."],
    ["We're meeting at eight o'clock.", "wir|*treffen|uns|um acht Uhr", "."],
    ["You have to hurry.", "du|*musst|dich|*beeilen", "."],
    ["Are you happy about the present?", "*freust|du|dich|über das Geschenk", "?"],
    ["Anna is annoyed about the weather.", "Anna|*ärgert|sich|über das Wetter", "."],
    ["After work I have a rest.", "nach der Arbeit|*ruhe|ich|mich|*aus", "."],
    ["The children sit down on the sofa.", "die Kinder|*setzen|sich|auf das Sofa", "."],
    ["I remember the holiday.", "ich|*erinnere|mich|an den Urlaub", "."],
    ["We were very pleased.", "wir|*haben|uns|sehr|*gefreut", "."],
    ["Why are you hurrying?", "warum|*beeilst|du|dich", "?"],
    ["In the evening we meet in the park.", "am Abend|*treffen|wir|uns|im Park", "."],
  ];
  C.ORDER_RULE.refl = { strict: true, text: "The conjugated verb keeps its place. The reflexive pronoun comes <b>straight after it</b>. If a subject pronoun stands behind the verb (after a time phrase, or in a question), the reflexive pronoun follows that subject pronoun." };
  C.BANK.refldat = {
    title: "Accusative or dative? Fill in the pronoun",
    why: {
      dat: "The sentence names what is being washed, brushed or put on. That thing is the accusative object, so the person moves to the <b>dative</b>: ich → <b>mir</b>.",
      dat_du: "The sentence names what is being washed, brushed or put on. That thing is the accusative object, so the person moves to the <b>dative</b>: du → <b>dir</b>.",
      acc: "There is no other object: the person is the direct object, so the reflexive pronoun is <b>accusative</b> (mich, dich).",
      same: "There is another object, so the pronoun is dative. But only ich and du have a special dative form: for er / sie / es, wir, ihr and sie it looks the same as the accusative (sich, uns, euch).",
      buy: "Doing something for yourself: the thing is the accusative object and you are the one who benefits, in the <b>dative</b> (mir, dir).",
      sorgen: "sich Sorgen machen: <i>Sorgen</i> is the accusative object, so the person is in the <b>dative</b>: Mach dir keine Sorgen!",
    },
    opt: {
      mich: "mich is accusative. With a second object in the sentence the reflexive pronoun is dative: mir.",
      mir: "mir is dative, which needs another object in the sentence. Here you are the object yourself: mich.",
      dich: "dich is accusative. With a second object in the sentence the reflexive pronoun is dative: dir.",
      dir: "dir is dative, which needs another object in the sentence. Here the person is the object: dich.",
      sich: "sich belongs to the third person (er, sie, es, sie, Sie), not to ich or wir.",
      meine: "German doesn't use the possessive here. The dative pronoun mir says whose it is, and the noun keeps its plain article (mir die Hände, mir die Jacke).",
      deine: "German doesn't use the possessive here. The dative pronoun dir says whose it is, and the noun keeps its plain article (dir die Hände).",
      unsere: "German doesn't use the possessive here. The dative pronoun uns says whose it is, and the noun keeps its plain article (uns die Zähne).",
      mein: "A possessive can't fill this gap: the article ein is already there. You need the dative pronoun mir.",
      du: "du is the subject form. After the verb you need the reflexive pronoun.",
      ihm: "ihm would be another man. For the subject itself the third person uses sich, in the accusative and in the dative.",
      ihn: "ihn would be another man. For the subject itself the third person uses sich, in the accusative and in the dative.",
    },
    note: tbl(["", "ich", "du", "everyone else"], [["no other object → Akkusativ", "mich", "dich", "sich / uns / euch"], ["another object → Dativ", "mir", "dir", "sich / uns / euch"]]),
    items: [
      ["Ich wasche ___ die Hände.", "I wash my hands.", ["mir", "mich", "meine"], "dat"],
      ["Ich wasche ___.", "I wash (myself).", ["mich", "mir", "sich"], "acc"],
      ["Putzt du ___ die Zähne?", "Are you brushing your teeth?", ["dir", "dich", "du"], "dat_du"],
      ["Ich ziehe ___ die Jacke an.", "I put my jacket on.", ["mir", "mich", "meine"], "dat"],
      ["Ich ziehe ___ an.", "I get dressed.", ["mich", "mir", "sich"], "acc"],
      ["Du musst ___ die Hände waschen.", "You have to wash your hands.", ["dir", "dich", "deine"], "dat_du"],
      ["Er wäscht ___ die Hände.", "He washes his hands.", ["sich", "ihm", "ihn"], "same"],
      ["Ich kaufe ___ ein Fahrrad.", "I'm buying myself a bike.", ["mir", "mich", "mein"], "buy"],
      ["Mach ___ keine Sorgen!", "Don't worry!", ["dir", "dich", "du"], "sorgen"],
      ["Wir putzen ___ die Zähne.", "We brush our teeth.", ["uns", "sich", "unsere"], "same"],
      ["Er zieht ___ den Mantel an.", "He puts his coat on.", ["sich", "ihm", "ihn"], "same"],
      ["Kaufst du ___ das Kleid?", "Are you buying yourself the dress?", ["dir", "dich", "du"], "buy"],
      ["Ich putze {mir} die Zähne.", "I brush my teeth.", "mich or mir?", "dat"],
      ["Ich dusche {mich} jeden Morgen.", "I have a shower every morning.", "mich or mir?", "acc"],
      ["Ziehst du {dir} den Mantel an?", "Are you putting your coat on?", "dich or dir?", "dat_du"],
      ["Zieh {dich} bitte an!", "Please get dressed!", "dich or dir?", "acc"],
      ["Ich mache {mir} einen Tee.", "I'm making myself a tea.", "mich or mir?", "buy"],
      ["Hast du {dir} die Hände gewaschen?", "Have you washed your hands?", "dich or dir?", "dat_du"],
      ["Ich habe {mich} heute noch nicht gewaschen.", "I haven't washed yet today.", "mich or mir?", "acc"],
    ],
  };
  C.WRITE.push({ u: 20, task: "Describe a normal working day from morning to evening, and how you feel during it. Use at least four reflexive verbs (sich beeilen, sich freuen, sich ausruhen, sich ärgern …) and two sentences with mir (Ich putze mir …, Ich wasche mir …)." });
  C.UNITS.push({
    u: 20, de: "Alltag & Gefühle", en: "Daily routine, feelings and reflexive verbs", min: 8,
    lesson: [
      { id: "alltag", h: "Daily routine and feelings", html:
        tbl(["der", "die", "das"], [
          [g("der", "Alltag"), g("die", "Seife"), g("das", "Handtuch")], [g("der", "Kamm"), g("die", "Zahnbürste"), g("das", "Shampoo")],
          [g("der", "Stress"), g("die", "Laune"), g("das", "Gefühl")], [g("der", "Schlaf"), g("die", "Angst"), g("das", "Bad")],
        ]) +
        `<p>Many verbs for the daily routine and for feelings are <b>reflexive</b> in German: they come with a small pronoun that points back at the subject. In the word list they are shown with <b>sich</b>: sich freuen, sich beeilen, sich ausruhen.</p>` +
        exl([["Ich stehe um sieben Uhr auf und dusche.", "I get up at seven and have a shower."], ["Dann beeile ich mich, denn der Bus kommt um acht.", "Then I hurry, because the bus comes at eight."], ["Am Abend ruhe ich mich aus.", "In the evening I have a rest."], ["Heute habe ich gute Laune.", "I'm in a good mood today."]]) +
        tip(`Feelings often use <b>haben</b> where English uses 'be': ${say("Ich habe Angst.")} (I'm afraid), ${say("Ich habe Stress.")} (I'm stressed), ${say("Ich habe gute Laune.")} (I'm in a good mood).`) },
      { id: "refl", h: "Reflexive verbs: ich freue mich", html:
        `<p>A reflexive verb has an object that is the same person as the subject: I wash <i>myself</i>. English often leaves that word out (I hurry, I sit down, I feel good). German keeps it, because these verbs need their object slot filled:</p>` +
        tbl(["", "sich freuen", "pronoun"], [["ich", "freue", "<mark>mich</mark>"], ["du", "freust", "<mark>dich</mark>"], ["er / sie / es", "freut", "<mark>sich</mark>"], ["wir", "freuen", "<mark>uns</mark>"], ["ihr", "freut", "<mark>euch</mark>"], ["sie / Sie", "freuen", "<mark>sich</mark>"]]) +
        `<p>These are the accusative pronouns you know from Unit 13 (mich, dich, uns, euch). Only the third person is new: <b>sich</b> for er, sie, es, sie (they) and Sie. It keeps two meanings apart: ${say("Er wäscht sich.")} (himself) but ${say("Er wäscht ihn.")} (someone else).</p>` +
        `<p><b>Where does the pronoun go?</b> As close to the conjugated verb as it can get:</p>` +
        brk(["Position 1", "Verb", "Pronoun", "Middle", "End"], ["x", "v", "x", "x", "e"], [["Ich", "freue", "mich", "auf das Wochenende.", ""], ["Heute", "fühle", "ich mich", "nicht gut.", ""], ["Wir", "müssen", "uns", "", "beeilen."], ["Ich", "habe", "mich", "sehr", "gefreut."]]) +
        `<p>If a subject pronoun stands behind the verb, the reflexive pronoun waits until right after it: Heute fühle <b>ich mich</b> … The same happens in questions: ${say("Freust du dich?")}</p>` +
        exl([["Setz dich!", "Sit down! (to a friend)"], ["Setzen Sie sich bitte!", "Please sit down! (polite)"], ["Wir treffen uns um acht.", "We're meeting at eight."]]) +
        warn(`Reflexive verbs always form the Perfekt with <b>haben</b>, never with sein: ${say("Ich habe mich beeilt.")} ${say("Wir haben uns getroffen.")}`) +
        tip(`The dictionary form is the clue: a verb that is listed with <b>sich</b> needs its pronoun in every sentence.`) },
      { id: "refldat", h: "Ich wasche mir die Hände: the dative pronoun", html:
        `<p>A verb like waschen has room for one accusative object. In <b>Ich wasche mich</b> that object is <i>mich</i>. But as soon as you name the thing you wash, <i>that</i> becomes the accusative object, and the person moves over to the dative:</p>` +
        tbl(["", "what is washed?", ""], [[say("Ich wasche mich."), "mich (Akkusativ)", "I wash (myself)."], [say("Ich wasche mir die Hände."), "die Hände (Akkusativ), so the person is <mark>mir</mark> (Dativ)", "I wash my hands."]]) +
        `<p>Only <b>ich</b> and <b>du</b> show the difference. Everywhere else accusative and dative look the same:</p>` +
        tbl(["", "ich", "du", "er / sie / es", "wir", "ihr", "sie / Sie"], [["Akkusativ", "<mark>mich</mark>", "<mark>dich</mark>", "sich", "uns", "euch", "sich"], ["Dativ", "<mark>mir</mark>", "<mark>dir</mark>", "sich", "uns", "euch", "sich"]]) +
        exl([["Ich putze mir die Zähne.", "I brush my teeth."], ["Ziehst du dir eine Jacke an?", "Are you putting a jacket on?"], ["Er wäscht sich die Hände.", "He washes his hands."], ["Ich kaufe mir ein neues Handy.", "I'm buying myself a new phone."]]) +
        warn(`English uses a possessive (<i>my</i> hands, <i>my</i> teeth). German uses the dative pronoun plus the plain article: ${say("Ich wasche mir die Hände.")} The pronoun already says whose hands they are.`) +
        tip(`Quick test: is there another object after the verb (die Hände, die Zähne, eine Jacke)? Then <b>mir / dir</b>. Nothing else? Then <b>mich / dich</b>.`) +
        `<p>The same dative turns up when you do something for yourself: ${say("Ich mache mir einen Tee.")} ${say("Mach dir keine Sorgen!")}</p>` },
    ],
  });

  // ====================================================================================================
  // Unit 21 — Höflich & indirekt
  // ====================================================================================================
  N(21, "das Konto", "=Konten", "(bank) account", "abs", { r: "o", ex: ["Ich brauche ein Konto bei der Bank.", "I need an account at the bank."] });
  N(21, "die Überweisung", "-en", "bank transfer", "abs", { r: "ung", ex: ["Ich bezahle die Miete mit einer Überweisung.", "I pay the rent by bank transfer."] });
  N(21, "der Geldautomat", "-en", "cash machine, ATM", "abs", { r: "comp", b: "der Automat", wk: 1, note: "Takes -en in every form except the nominative singular: am Geldautomaten.", ex: ["Wo ist hier ein Geldautomat?", "Where is there a cash machine here?"] });
  N(21, "die Kreditkarte", "-n", "credit card", "abs", { r: "comp", b: "die Karte", ex: ["Kann ich mit Kreditkarte bezahlen?", "Can I pay by credit card?"] });
  N(21, "die Briefmarke", "-n", "stamp", "thing", { r: "comp", b: "die Marke", ex: ["Ich brauche eine Briefmarke für den Brief.", "I need a stamp for the letter."] });
  N(21, "der Brief", "-e", "letter", "abs", { ex: ["Der Brief ist für dich.", "The letter is for you."] });
  N(21, "das Paket", "-e", "parcel, package", "abs", { ex: ["Das Paket ist für Frau Weber.", "The parcel is for Mrs Weber."] });
  N(21, "das Formular", "-e", "form", "abs", { ex: ["Bitte füllen Sie das Formular aus.", "Please fill in the form."] });
  N(21, "die Unterschrift", "-en", "signature", "abs", { r: "comp", b: "die Schrift", ex: ["Hier fehlt noch Ihre Unterschrift.", "Your signature is still missing here."] });
  N(21, "der Ausweis", "-e", "ID card", "abs", { ex: ["Haben Sie einen Ausweis?", "Do you have ID?"] });
  N(21, "das Amt", "¨-er", "(government) office, authority", "abs", { note: "You go aufs Amt, and you are auf dem Amt.", ex: ["Morgen muss ich aufs Amt gehen.", "Tomorrow I have to go to the government office."] });
  N(21, "die Auskunft", "¨-e", "information (that you ask for)", "abs", { ex: ["Können Sie mir eine Auskunft geben?", "Can you give me some information?"] });
  N(21, "die Öffnungszeiten", "pl", "opening hours", "abs", { r: "pl", ex: ["Die Öffnungszeiten stehen an der Tür.", "The opening hours are on the door."] });
  N(21, "die Frage", "-n", "question", "abs", { r: "e", ex: ["Ich habe eine Frage.", "I have a question."] });
  Vb(21, "wiederholen", "to repeat", { pp: "wiederholt", np: 1, c: "die Frage", note: "Not separable: wieder- stays on the verb, and the participle has no ge- (wiederholt).", ex: ["Können Sie das bitte wiederholen?", "Could you repeat that, please?"] });
  Vb(21, "abholen", "to pick up, to collect", { sep: "ab", pp: "abgeholt", c: "das Paket", ex: ["Ich hole das Paket morgen ab.", "I'll pick up the parcel tomorrow."] });
  Vb(21, "ausfüllen", "to fill in (a form)", { sep: "aus", pp: "ausgefüllt", c: "das Formular", ex: ["Füllen Sie bitte das Formular aus.", "Please fill in the form."] });
  Vb(21, "unterschreiben", "to sign", { pp: "unterschrieben", pt: "unterschrieb", np: 1, c: "das Formular", note: "Not separable: unter- stays on the verb, and the participle has no ge- (unterschrieben).", ex: ["Bitte unterschreiben Sie hier.", "Please sign here."] });
  Vb(21, "abheben", "to withdraw (money)", { sep: "ab", pp: "abgehoben", pt: "hob", c: "Geld", ex: ["Ich hebe am Geldautomaten Geld ab.", "I'm withdrawing money at the cash machine."] });
  Vb(21, "bitten", "to ask (for), to request", { pp: "gebeten", pt: "bat", c: "um Hilfe", note: "bitten um + Akkusativ = to ask for something. fragen is for questions.", ex: ["Ich bitte Sie um Hilfe.", "I'm asking you for help."] });
  Vb(21, "zurückrufen", "to call back", { sep: "zurück", pp: "zurückgerufen", pt: "rief", c: "später", ex: ["Ich rufe Sie morgen zurück.", "I'll call you back tomorrow."] });
  Vb(21, "buchstabieren", "to spell", { pp: "buchstabiert", c: "den Namen", ex: ["Können Sie das bitte buchstabieren?", "Could you spell that, please?"] });
  W(21, "höflich", "polite", { ex: ["Die Frau am Telefon war sehr höflich.", "The woman on the phone was very polite."] });
  W(21, "möglich", "possible", { ex: ["Ist ein Termin am Montag möglich?", "Is an appointment on Monday possible?"] });
  W(21, "ob", "whether, if", { note: "Opens an indirect yes/no question and sends the verb to the end: Ich weiß nicht, ob er kommt.", ex: ["Weißt du, ob Anna heute kommt?", "Do you know whether Anna is coming today?"] });
  W(21, "geöffnet", "open (shops, offices)", { ex: ["Die Post ist bis 18 Uhr geöffnet.", "The post office is open until 6 pm."] });
  W(21, "geschlossen", "closed", { ex: ["Am Sonntag ist die Bank geschlossen.", "The bank is closed on Sunday."] });
  P(21, "Könnten Sie mir bitte helfen?", "Could you help me, please?", { alt: ["Könnten Sie mir helfen?", "Könnten Sie mir helfen, bitte?"], ex: ["Entschuldigung, könnten Sie mir bitte helfen?", "Excuse me, could you help me, please?"] });
  P(21, "Ich hätte eine Frage.", "I have a question. (polite)", { note: "hätte (would have) sounds softer than habe.", ex: ["Guten Tag, ich hätte eine Frage.", "Hello, I have a question."] });
  P(21, "Einen Moment, bitte.", "One moment, please.", { alt: ["Moment, bitte."], ex: ["Einen Moment, bitte. Ich bin gleich da.", "One moment, please. I'll be right there."] });

  C.SKILLS.push(
    { id: "hoeflich", u: 21, title: "Polite requests: Könnten Sie …?", concepts: ["hoeflich"], a: "hoeflich",
      sum: `Requests sound polite with the softened forms <b>könnte, würde, hätte, dürfte</b>, just as English moves from can to could: <mark>Könnten</mark> Sie mir helfen? Ich <mark>hätte</mark> gern … They work like modal verbs: the infinitive goes to the end.` },
    { id: "indfrage", u: 21, title: "Indirect questions: Wissen Sie, wo …?", concepts: ["indfrage"], a: "indfrage",
      sum: `After an introduction like Können Sie mir sagen, … a question becomes a subordinate clause: the question word stays (or <b>ob</b> for a yes/no question) and the verb goes to the <b>end</b>: …, wo die Post <mark>ist</mark>.` },
  );
  Object.assign(C.CONCEPTS, {
    hoeflich: { label: "Polite requests (könnte, würde, hätte)", u: 21, a: "hoeflich" },
    indfrage: { label: "Indirect questions (wo …, ob …)", u: 21, a: "indfrage" },
  });
  C.BANK.hoeflich = {
    title: "Make it polite: fill in the verb",
    why: {
      koennten: "<b>könnten</b> is the softened form of können: 'could you …?'. It is more polite than Können Sie …? With Sie the form ends in -n.",
      koenntest: "<b>könntest</b> is the softened form of können for <b>du</b>: 'could you …?'.",
      wuerden: "<b>würden</b> + infinitive = 'would you …?', a polite request. The infinitive goes to the end.",
      wuerdest: "<b>würdest</b> + infinitive = 'would you …?' to a friend (du). The infinitive goes to the end.",
      haette: "<b>hätte gern</b> + a noun in the accusative = 'would like'. It's the polite way to ask for a thing: far softer than Ich will, and as polite as Ich möchte.",
      duerfte: "<b>Dürfte ich …?</b> = 'Might I …?', an extra polite way to ask for permission.",
      waere: "<b>wäre</b> = 'would be', the softened form of sein: Das wäre nett = That would be kind.",
      inf: "The polite verb takes the verb position, and the second verb goes to the end as an <b>infinitive</b>. A separable verb is written together there: anrufen.",
    },
    opt: {
      Könnten: "könnten is the form for Sie (and wir, sie). With du it's könntest.",
      Könntest: "könntest is the du form. With Sie it's könnten.",
      Würden: "würden is the form for Sie (and wir, sie). With du it's würdest.",
      Hätten: "hätten = would have. It asks for a thing (Ich hätte gern …) and can't be combined with an infinitive.",
      Hättest: "hättest = would have. It asks for a thing and can't be combined with an infinitive.",
      Hätte: "hätte = would have. It asks for a thing and can't be combined with an infinitive.",
      Wären: "wären = would be. It can't be combined with an infinitive like unterschreiben.",
      Wäre: "wäre = would be. It can't be combined with an infinitive like fragen.",
      hätte: "hätte = would have. It goes with gern + a thing: Ich hätte gern einen Kaffee.",
      hättet: "hättet is the ihr form. With wir it's hätten.",
      würde: "würde needs an infinitive at the end (Ich würde gern … nehmen). With gern + a noun, or with an adjective, you need hätte or wäre.",
      würden: "würden needs an infinitive at the end (Wir würden gern … machen). With gern + a noun use hätten.",
      könnte: "könnte needs an infinitive at the end. To ask for a thing with gern, use hätte.",
      können: "Können Sie …? is correct German, but the softened form is more polite: könnten.",
      kannst: "Kannst du …? is correct German, but the softened form is more polite: könntest.",
      habe: "Ich habe gern … means 'I like having …'. To ask for something politely you need hätte.",
      werden: "werden makes the future. The polite form has an umlaut: würden.",
      wirst: "wirst makes the future. The polite form is würdest.",
      darf: "Darf ich …? is fine and polite. The softened form is even more polite: dürfte.",
    },
    note: tbl(["", "ich", "du", "Sie"], [["können", "könnte", "könntest", "könnten"], ["werden", "würde", "würdest", "würden"], ["haben", "hätte", "hättest", "hätten"]]),
    items: [
      ["___ Sie mir bitte helfen?", "Could you help me, please?", ["Könnten", "Könntest", "Hätten"], "koennten"],
      ["___ du mir bitte das Formular geben?", "Could you give me the form, please?", ["Könntest", "Könnten", "Hättest"], "koenntest"],
      ["Ich ___ gern eine Briefmarke.", "I'd like a stamp.", ["hätte", "würde", "könnte"], "haette"],
      ["___ Sie bitte hier unterschreiben?", "Would you sign here, please?", ["Würden", "Hätten", "Wären"], "wuerden"],
      ["___ ich Sie etwas fragen?", "Might I ask you something?", ["Dürfte", "Hätte", "Wäre"], "duerfte"],
      ["___ du bitte das Fenster öffnen?", "Would you open the window, please?", ["Würdest", "Würden", "Hättest"], "wuerdest"],
      ["Wir ___ gern einen Termin.", "We'd like an appointment.", ["hätten", "hättet", "würden"], "haette"],
      ["Das ___ sehr nett von Ihnen.", "That would be very kind of you.", ["wäre", "hätte", "würde"], "waere"],
      ["{Könnten} Sie das bitte wiederholen?", "Could you repeat that, please?", "können → polite", "koennten"],
      ["{Könntest} du mich später zurückrufen?", "Could you call me back later?", "können → polite", "koenntest"],
      ["Ich {hätte} gern ein Formular, bitte.", "I'd like a form, please.", "haben → polite", "haette"],
      ["{Würden} Sie mir bitte Ihre Telefonnummer geben?", "Would you give me your phone number, please?", "werden → polite", "wuerden"],
      ["{Dürfte} ich kurz Ihren Stift haben?", "Might I have your pen for a moment?", "dürfen → polite", "duerfte"],
      ["{Würdest} du mir bitte helfen?", "Would you help me, please?", "werden → polite", "wuerdest"],
      ["{Könnten} Sie mir bitte Ihren Ausweis zeigen?", "Could you show me your ID, please?", "können → polite", "koennten"],
      ["→ Make it a polite request with: Könnten Sie …?", "Helfen Sie mir!", ["Könnten Sie mir helfen?", "Könnten Sie mir bitte helfen?", "Könnten Sie mir helfen, bitte?", "Bitte könnten Sie mir helfen?"], "koennten", "Could you help me?"],
      ["→ Make it a polite request with: Könntest du …?", "Ruf mich morgen an!", ["Könntest du mich morgen anrufen?", "Könntest du mich bitte morgen anrufen?", "Könntest du mich morgen bitte anrufen?", "Könntest du mich morgen anrufen, bitte?"], "inf", "Could you call me tomorrow?"],
      ["→ Make it polite with: Ich hätte gern …", "Ich will einen Kaffee.", ["Ich hätte gern einen Kaffee.", "Ich hätte gerne einen Kaffee.", "Ich hätte gern einen Kaffee, bitte.", "Ich hätte gerne einen Kaffee, bitte."], "haette", "I'd like a coffee."],
      ["→ Make it a polite request with: Würden Sie …?", "Warten Sie einen Moment!", ["Würden Sie einen Moment warten?", "Würden Sie bitte einen Moment warten?", "Würden Sie einen Moment warten, bitte?"], "wuerden", "Would you wait a moment?"],
    ],
  };
  C.BANK.indfrage = {
    title: "Indirect question: fill in the gap",
    why: {
      w: "The direct question has a question word. In the indirect question that word stays and opens the clause, and the verb moves to the <b>end</b>.",
      ob: "A yes/no question has no question word, so the indirect question opens with <b>ob</b> (whether), and the verb moves to the <b>end</b>.",
      end: "An indirect question is a subordinate clause, like a weil- or dass-clause. So the conjugated verb goes to the <b>very end</b>, not to position 2.",
      sep: "At the end of a subordinate clause a separable verb is written as <b>one word</b> again: Wann kommt der Zug an? → …, wann der Zug ankommt.",
      modal: "With two verbs the conjugated one (the modal, or haben / sein) goes last, <b>after</b> the infinitive or participle.",
      obwenn: "English 'if' has two German translations. If you could also say 'whether', it's <b>ob</b>. <b>wenn</b> is 'if / when' as a condition.",
      wann: "A question about time keeps its question word <b>wann</b>. wenn is not a question word: it means 'if' or 'whenever'.",
    },
    opt: {
      wenn: "wenn means 'if / whenever' as a condition. For 'whether' use ob, and a time question keeps wann.",
      dass: "dass = 'that'. It reports a fact, not a question.",
      ob: "ob stands for a yes/no question. This question has a question word, and that word stays.",
      wo: "wo asks about a place. This question is about something else.",
      was: "was asks about a thing. Here the question is a yes/no question, which needs ob.",
      "wann öffnet die Bank": "That's the word order of a direct question. In an indirect question the verb goes to the end.",
      "wann die Bank öffnen": "The verb is at the end, but it still has to match its subject: die Bank öffnet.",
      "wo wohnt Paul": "That's the word order of a direct question. In an indirect question the verb goes to the end.",
      "wo Paul wohnen": "The verb is at the end, but it still has to match its subject: Paul wohnt.",
      "wann der Kurs fängt an": "In a subordinate clause the separable verb is not split. It goes to the end in one piece: anfängt.",
      "wann fängt der Kurs an": "That's the word order of a direct question. In an indirect question the verb goes to the end: anfängt.",
      "ob ich kann morgen kommen": "The conjugated verb (kann) can't stay near the front. It goes to the very end, after kommen.",
      "ob kann ich morgen kommen": "After ob comes the subject. The conjugated verb (kann) goes to the very end, after kommen.",
      kommt: "The gap is at the end of the clause and the verb is separable: write it as one word, ankommt.",
      "kommt an": "At the end of a subordinate clause the separable verb is one word: ankommt.",
      ankommen: "The verb has to match its subject: der Bus ankommt.",
    },
    note: `<p class="note">Question word or <b>ob</b> first, conjugated verb last.</p>`,
    items: [
      ["Können Sie mir sagen, ___ die Post ist?", "Can you tell me where the post office is?", ["wo", "ob", "dass"], "w"],
      ["Wissen Sie, ___ die Bank heute geöffnet ist?", "Do you know whether the bank is open today?", ["ob", "wo", "wenn"], "ob"],
      ["Ich weiß nicht, ___ der Zug ankommt.", "I don't know when the train arrives.", ["wann", "wenn", "dass"], "wann"],
      ["Weißt du, ___ Anna morgen kommt?", "Do you know whether Anna is coming tomorrow?", ["ob", "wenn", "was"], "obwenn"],
      ["Ich möchte wissen, ___.", "I'd like to know when the bank opens.", ["wann die Bank öffnet", "wann öffnet die Bank", "wann die Bank öffnen"], "end"],
      ["Weißt du, ___?", "Do you know where Paul lives?", ["wo Paul wohnt", "wo wohnt Paul", "wo Paul wohnen"], "end"],
      ["Können Sie mir sagen, ___?", "Can you tell me when the course starts?", ["wann der Kurs anfängt", "wann der Kurs fängt an", "wann fängt der Kurs an"], "sep"],
      ["Ich weiß nicht, ___.", "I don't know whether I can come tomorrow.", ["ob ich morgen kommen kann", "ob ich kann morgen kommen", "ob kann ich morgen kommen"], "modal"],
      ["Er fragt, ___ wir Zeit haben.", "He asks whether we have time.", ["ob", "wenn", "dass"], "obwenn"],
      ["Wissen Sie, ___ das Formular kostet?", "Do you know what the form costs?", ["was", "ob", "wo"], "w"],
      ["Können Sie mir sagen, wo der Geldautomat {ist}?", "Can you tell me where the cash machine is?", "sein", "end"],
      ["Ich weiß nicht, {ob} er heute arbeitet.", "I don't know whether he's working today.", "whether", "ob"],
      ["Wissen Sie, wann der Bus {ankommt}?", "Do you know when the bus arrives?", "ankommen", "sep"],
      ["Kannst du mir sagen, wie spät es {ist}?", "Can you tell me what time it is?", "sein", "end"],
      ["Ich möchte wissen, {ob} das Amt am Samstag geöffnet ist.", "I'd like to know whether the office is open on Saturday.", "whether", "ob"],
      ["Weißt du, wo ich das Paket abholen {kann}?", "Do you know where I can pick up the parcel?", "können", "modal"],
      ["→ Make it an indirect question. Start with: Können Sie mir sagen, …", "Wo ist der Bahnhof?", ["Können Sie mir sagen, wo der Bahnhof ist?"], "w", "Can you tell me where the station is?"],
      ["→ Make it an indirect question. Start with: Weißt du, …", "Kommt Paul heute?", ["Weißt du, ob Paul heute kommt?"], "ob", "Do you know whether Paul is coming today?"],
      ["→ Make it an indirect question. Start with: Ich weiß nicht, …", "Wann fängt der Film an?", ["Ich weiß nicht, wann der Film anfängt."], "sep", "I don't know when the film starts."],
      ["→ Make it an indirect question. Start with: Wissen Sie, …", "Ist die Post heute geöffnet?", ["Wissen Sie, ob die Post heute geöffnet ist?"], "ob", "Do you know whether the post office is open today?"],
      ["→ Make it an indirect question. Start with: Können Sie mir sagen, …", "Was kostet eine Briefmarke?", ["Können Sie mir sagen, was eine Briefmarke kostet?"], "w", "Can you tell me what a stamp costs?"],
      ["→ Make it an indirect question. Start with: Ich möchte wissen, …", "Kann ich hier Geld abheben?", ["Ich möchte wissen, ob ich hier Geld abheben kann."], "modal", "I'd like to know whether I can withdraw money here."],
    ],
  };
  C.ORDER.indfrage = [
    ["Can you tell me where the station is?", "*können|Sie|mir sagen,|wo|der Bahnhof|*ist", "?"],
    ["Do you know whether the bank is open today?", "*wissen|Sie,|ob|die Bank|heute geöffnet|*ist", "?"],
    ["I don't know when the train arrives.", "ich|*weiß|nicht,|wann|der Zug|*ankommt", "."],
    ["Do you know where Paul lives?", "*weißt|du,|wo|Paul|*wohnt", "?"],
    ["I'd like to know what the parcel costs.", "ich|*möchte|wissen,|was|das Paket|*kostet", "."],
    ["Can you tell me whether the doctor has time today?", "*können|Sie|mir sagen,|ob|der Arzt|heute Zeit|*hat", "?"],
    ["He asks whether we're coming along.", "er|*fragt,|ob|wir|*mitkommen", "."],
    ["Do you know where I can pick up the parcel?", "*wissen|Sie,|wo|ich|das Paket|abholen|*kann", "?"],
    ["I don't know whether she has called.", "ich|*weiß|nicht,|ob|sie|angerufen|*hat", "."],
    ["Can you tell me what time it is?", "*kannst|du|mir sagen,|wie spät|es|*ist", "?"],
    ["We'd like to know when the office opens.", "wir|*möchten|wissen,|wann|das Amt|*öffnet", "."],
    ["Do you know how much a stamp costs?", "*weißt|du,|wie viel|eine Briefmarke|*kostet", "?"],
  ];
  C.ORDER_RULE.indfrage = { strict: true, text: "The introduction before the comma keeps its normal word order. The indirect question after it is a subordinate clause: it opens with the question word (or <b>ob</b>), and its conjugated verb goes to the <b>very end</b>." };
  C.WRITE.push({ u: 21, task: "You are at the post office or at the bank. Write five polite sentences: ask for two things (Ich hätte gern …), ask for help (Könnten Sie …?) and ask two indirect questions (Können Sie mir sagen, wo / wann / ob …?)." });
  C.UNITS.push({
    u: 21, de: "Höflich & indirekt", en: "Bank, post office and phone: polite requests and indirect questions", min: 9,
    lesson: [
      { id: "service", h: "At the bank, at the post office, on the phone", html:
        tbl(["der", "die", "das"], [
          [g("der", "Brief"), g("die", "Briefmarke"), g("das", "Paket")], [g("der", "Ausweis"), g("die", "Unterschrift"), g("das", "Formular")],
          [g("der", "Geldautomat"), g("die", "Kreditkarte"), g("das", "Konto")], [g("der", "Termin"), g("die", "Auskunft"), g("das", "Amt")],
        ]) +
        `<p>In offices, banks and shops Germans say <b>Sie</b> and keep a fairly formal tone. A bare imperative like ${say("Geben Sie mir ein Formular!")} is correct grammar, but it sounds like an order. This chapter shows the two things that make you sound polite: softened verb forms and indirect questions.</p>` +
        exl([["Ich möchte ein Paket nach Spanien schicken.", "I'd like to send a parcel to Spain."], ["Bitte füllen Sie das Formular aus und unterschreiben Sie hier.", "Please fill in the form and sign here."], ["Ich möchte Geld abheben.", "I'd like to withdraw money."], ["Die Öffnungszeiten stehen an der Tür.", "The opening hours are on the door."]]) +
        `<p>On the phone you say your name first, and you say goodbye with <i>hören</i> (to hear) instead of <i>sehen</i> (to see):</p>` +
        exl([["Guten Tag, hier ist Anna Weber.", "Hello, this is Anna Weber."], ["Kann ich bitte Herrn Klein sprechen?", "May I speak to Mr Klein, please?"], ["Können Sie mich bitte zurückrufen?", "Can you call me back, please?"], ["Auf Wiederhören!", "Goodbye! (on the phone)"]]) },
      { id: "hoeflich", h: "Könnten Sie …? Polite requests", html:
        `<p>English softens a request by moving the verb one step away from reality: can → <i>could</i>, will → <i>would</i>. German does exactly the same. The softened forms are called <b>Konjunktiv II</b>, and for polite requests you need only five of them:</p>` +
        tbl(["direct", "softened", "meaning"], [["können", "<mark>könnte</mark>", "could"], ["werden", "<mark>würde</mark>", "would"], ["haben", "<mark>hätte</mark>", "would have, would like"], ["dürfen", "<mark>dürfte</mark>", "might"], ["sein", "<mark>wäre</mark>", "would be"]]) +
        `<p>They all take the endings you know from <b>möchte</b> (which is itself the softened form of mögen): ich and er / sie / es are identical.</p>` +
        tbl(["", "können", "werden", "haben"], [["ich", "könnte", "würde", "hätte"], ["du", "könnte<mark>st</mark>", "würde<mark>st</mark>", "hätte<mark>st</mark>"], ["er / sie / es", "könnte", "würde", "hätte"], ["wir", "könnte<mark>n</mark>", "würde<mark>n</mark>", "hätte<mark>n</mark>"], ["ihr", "könnte<mark>t</mark>", "würde<mark>t</mark>", "hätte<mark>t</mark>"], ["sie / Sie", "könnte<mark>n</mark>", "würde<mark>n</mark>", "hätte<mark>n</mark>"]]) +
        `<p>Four patterns cover almost every situation:</p>` +
        tbl(["you want …", "pattern", "example"], [
          ["someone to do something", "Könnten Sie / Würden Sie … + infinitive", say("Könnten Sie mir bitte helfen?")],
          ["a thing", "Ich hätte gern + Akkusativ", say("Ich hätte gern eine Briefmarke.")],
          ["permission", "Dürfte ich / Könnte ich … + infinitive", say("Dürfte ich Sie etwas fragen?")],
          ["to react in a friendly way", "Das wäre …", say("Das wäre sehr nett.")],
        ]) +
        `<p>The word order is that of a yes/no question with a modal verb: the softened verb comes first, the infinitive goes to the end.</p>` +
        exl([["Könntest du mich morgen anrufen?", "Could you call me tomorrow?"], ["Würden Sie bitte hier unterschreiben?", "Would you sign here, please?"]]) +
        warn(`The two dots matter. ${say("Ich konnte")} = I was able to (past). ${say("Ich könnte")} = I could (polite, or possible). The same goes for hatte (had) and <b>hätte</b> (would have).`) +
        tip(`<b>bitte</b> usually goes after the subject and any pronoun: ${say("Könnten Sie mir bitte sagen …")}`) },
      { id: "indfrage", h: "Wissen Sie, wo …? Indirect questions", html:
        `<p>A direct question to a stranger can sound abrupt. Wrapping it in a short introduction makes it polite. The same pattern lets you say what you don't know.</p>` +
        tbl(["direct", "indirect"], [[say("Wo ist die Post?"), say("Können Sie mir sagen, wo die Post ist?")], [say("Wann kommt der Bus?"), say("Wissen Sie, wann der Bus kommt?")], [say("Ist die Bank geöffnet?"), say("Ich weiß nicht, ob die Bank geöffnet ist.")]]) +
        `<p>The question turns into a <b>subordinate clause</b>, like the weil- and dass-clauses of Unit 16. So the same rule applies: a comma, and then the conjugated verb goes to the <b>very end</b>.</p>` +
        brk(["Introduction", "Opener", "Middle", "Verb at the end"], ["x", "x", "x", "e"], [["Können Sie mir sagen,", "wo", "die Post", "ist?"], ["Wissen Sie,", "wann", "der Zug", "ankommt?"], ["Ich weiß nicht,", "ob", "er heute", "arbeitet."], ["Weißt du,", "wo", "ich das Paket abholen", "kann?"]]) +
        `<ul><li><b>Question with a question word</b> (wo, wann, was, wie viel …): the question word stays.</li>` +
        `<li><b>Yes/no question</b>: there is no question word, so the clause opens with <b>ob</b> (whether).</li>` +
        `<li><b>Separable verbs</b> come back together at the end: Wann kommt der Zug an? → …, wann der Zug <b>ankommt</b>.</li>` +
        `<li><b>Two verbs</b>: the conjugated one goes last: …, wo ich das Paket abholen <b>kann</b>.</li></ul>` +
        `<p>Useful introductions: ${say("Können Sie mir sagen, …")} ${say("Wissen Sie, …")} ${say("Weißt du, …")} ${say("Ich möchte wissen, …")} ${say("Ich weiß nicht, …")}</p>` +
        warn(`English uses <i>if</i> for two different things. German keeps them apart: <b>ob</b> = if / whether (a question: ${say("Ich weiß nicht, ob er kommt.")}), <b>wenn</b> = if / when (a condition: ${say("Wenn er kommt, essen wir.")}). If you can say 'whether', it's ob.`) +
        tip(`The sentence ends in a question mark only when the introduction itself is a question: ${say("Wissen Sie, wo die Post ist?")} but ${say("Ich weiß nicht, wo die Post ist.")}`) },
    ],
  });

  // ====================================================================================================
  // Unit 22 — Pläne & Zukunft
  // ====================================================================================================
  N(22, "der Plan", "¨-e", "plan", "abs", { ex: ["Hast du schon einen Plan für das Wochenende?", "Do you already have a plan for the weekend?"] });
  N(22, "die Zukunft", "/", "future", "abs", { m: 1, ex: ["Was sind deine Pläne für die Zukunft?", "What are your plans for the future?"] });
  N(22, "die Ausbildung", "-en", "training, apprenticeship", "abs", { r: "ung", note: "Usually three years of work and school combined: the normal way into many jobs in Germany.", ex: ["Sie macht eine Ausbildung bei der Bank.", "She's doing an apprenticeship at the bank."] });
  N(22, "das Studium", "=Studien", "(university) studies, degree course", "abs", { r: "um", ex: ["Nach dem Studium möchte er reisen.", "After his degree he'd like to travel."] });
  N(22, "das Praktikum", "=Praktika", "internship, work placement", "abs", { r: "um", ex: ["Im Sommer mache ich ein Praktikum.", "In the summer I'm doing an internship."] });
  N(22, "die Stelle", "-n", "job, position", "abs", { r: "e", ex: ["Sie sucht eine neue Stelle.", "She's looking for a new job."] });
  N(22, "der Chef", "-s", "boss (male)", "person", { r: "sex", note: "A woman is die Chefin.", ex: ["Mein Chef ist sehr nett.", "My boss is very nice."] });
  N(22, "die Besprechung", "-en", "meeting (at work)", "abs", { r: "ung", ex: ["Die Besprechung beginnt um zehn Uhr.", "The meeting starts at ten."] });
  N(22, "die Firma", "=Firmen", "company, firm", "abs", { ex: ["Er arbeitet bei einer großen Firma.", "He works for a big company."] });
  N(22, "das Büro", "-s", "office", "place in", { r: "o", ex: ["Ich arbeite in einem Büro.", "I work in an office."] });
  N(22, "das Gehalt", "¨-er", "salary", "abs", { r: "ge", ex: ["Das Gehalt ist gut.", "The salary is good."] });
  N(22, "der Vertrag", "¨-e", "contract", "abs", { ex: ["Morgen unterschreibe ich den Vertrag.", "Tomorrow I'm signing the contract."] });
  N(22, "der Feierabend", "-e", "end of the working day", "abs", { r: "comp", b: "der Abend", note: "Feierabend haben = to finish work for the day. Colleagues say Schönen Feierabend! when they leave.", ex: ["Um fünf Uhr habe ich Feierabend.", "I finish work at five."] });
  N(22, "die Prüfung", "-en", "exam, test", "abs", { r: "ung", ex: ["Nächste Woche habe ich eine Prüfung.", "Next week I have an exam."] });
  Vb(22, "werden", "to become; will (future)", { f: ["werde", "wirst", "wird", "werden", "werdet", "werden"], pp: "geworden", pt: "wurde", aux: "s", auxWhy: "is a change of state", note: "On its own it means 'to become': Sie wird Ärztin. With an infinitive it makes the future: Sie wird kommen.", ex: ["Mein Bruder wird Lehrer.", "My brother is going to be a teacher."] });
  Vb(22, "planen", "to plan", { pp: "geplant", c: "eine Reise", ex: ["Wir planen eine Reise nach Wien.", "We're planning a trip to Vienna."] });
  Vb(22, "vorhaben", "to have planned, to intend", { sep: "vor", f: ["habe", "hast", "hat", "haben", "habt", "haben"], pp: "vorgehabt", pt: "hatte", c: "viel", ex: ["Hast du am Samstag etwas vor?", "Do you have any plans on Saturday?"] });
  Vb(22, "verdienen", "to earn", { pp: "verdient", c: "gut", ex: ["In der neuen Firma verdient sie mehr.", "She earns more at the new company."] });
  Vb(22, "sich bewerben", "to apply (for a job)", { k: "e>i", pp: "beworben", pt: "bewarb", note: "sich bewerben um + Akkusativ: Ich bewerbe mich um die Stelle.", ex: ["Sie bewirbt sich bei einer Bank.", "She's applying to a bank."] });
  Vb(22, "sich interessieren", "to be interested", { pp: "interessiert", note: "sich interessieren für + Akkusativ: German says 'for', not 'in'.", ex: ["Ich interessiere mich für Musik.", "I'm interested in music."] });
  Vb(22, "träumen", "to dream", { pp: "geträumt", c: "von einer Reise", note: "träumen von + Dativ = to dream of.", ex: ["Er träumt von einem Haus am Meer.", "He dreams of a house by the sea."] });
  Vb(22, "teilnehmen", "to take part", { sep: "teil", k: "e>i", f: ["nehme", "nimmst", "nimmt", "nehmen", "nehmt", "nehmen"], pp: "teilgenommen", pt: "nahm", c: "am Kurs", note: "teilnehmen an + Dativ = to take part in.", ex: ["Ich nehme an einem Deutschkurs teil.", "I'm taking part in a German course."] });
  Vb(22, "verschieben", "to postpone, to move (a date)", { pp: "verschoben", pt: "verschob", c: "den Termin", ex: ["Können wir den Termin verschieben?", "Can we move the appointment?"] });
  Vb(22, "absagen", "to cancel", { sep: "ab", pp: "abgesagt", c: "den Termin", ex: ["Ich muss den Termin leider absagen.", "Unfortunately I have to cancel the appointment."] });
  W(22, "übermorgen", "the day after tomorrow", { ex: ["Übermorgen habe ich frei.", "I'm off the day after tomorrow."] });
  W(22, "wahrscheinlich", "probably", { ex: ["Morgen wird es wahrscheinlich regnen.", "It will probably rain tomorrow."] });
  W(22, "bestimmt", "definitely, certainly", { ex: ["Morgen wird es bestimmt schön.", "It will definitely be nice tomorrow."] });
  W(22, "arbeitslos", "unemployed", { ex: ["Er ist seit einem Jahr arbeitslos.", "He has been unemployed for a year."] });
  P(22, "Was hast du vor?", "What are your plans? / What are you up to?", { ex: ["Was hast du am Wochenende vor?", "What are your plans for the weekend?"] });
  P(22, "Viel Erfolg!", "Good luck! / Every success!", { note: "Before an exam, an interview or a new job.", ex: ["Viel Erfolg bei der Prüfung!", "Good luck in the exam!"] });

  C.SKILLS.push(
    { id: "futur", u: 22, title: "The future with werden", concepts: ["futur"], a: "futur",
      sum: `Futur I = <b>werden</b> in the verb position + infinitive at the end: Ich <mark>werde</mark> dich <mark>besuchen</mark>. German uses it for predictions, promises and firm intentions. With a time word the present tense is enough: Morgen fahre ich nach Berlin.` },
    { id: "verbprep", u: 22, title: "Verbs with a fixed preposition", concepts: ["verbprep"], a: "verbprep",
      sum: `Many verbs bring their own preposition, and it decides the case: warten <b>auf</b> + Akkusativ, träumen <b>von</b> + Dativ, sich interessieren <b>für</b> + Akkusativ. The preposition is often not the English one, so learn verb, preposition and case as one unit.` },
  );
  Object.assign(C.CONCEPTS, {
    futur: { label: "Future (werden + infinitive)", u: 22, a: "futur" },
    verbprep: { label: "Verbs with prepositions (warten auf …)", u: 22, a: "verbprep" },
  });
  const WERDEN = ["werde", "wirst", "wird", "werden", "werdet", "werden"];
  C.FORMS.futur = {
    title: "Future: fill in the right form of werden", hint: "Futur",
    note: `<p>Futur I: <b>werden</b> takes the verb position and the infinitive closes the sentence. Only du (<b>wirst</b>) and er / sie / es (<b>wird</b>) are irregular.</p>`,
    sets: [
      { inf: "werden", en: "will: plans", forms: WERDEN, comps: ["morgen nach Berlin fahren", "nächstes Jahr mehr Sport machen", "am Wochenende die Großeltern besuchen", "im Sommer ans Meer fahren"] },
      { inf: "werden", en: "will: predictions", forms: WERDEN, comps: ["morgen wahrscheinlich zu Hause bleiben", "bald sehr gut Deutsch sprechen", "heute Abend sicher müde sein", "in zehn Jahren wahrscheinlich in einem Dorf wohnen"] },
      { inf: "werden", en: "will: promises", forms: WERDEN, comps: ["das nie vergessen", "am Abend anrufen", "beim Umzug helfen", "morgen früh kommen"] },
      { inf: "werden", en: "will: after a time phrase", forms: WERDEN, comps: ["Morgen ___ {S} zu Hause bleiben.", "Nächste Woche ___ {S} viel lernen.", "Im Sommer ___ {S} oft schwimmen gehen.", "Bald ___ {S} mehr Zeit haben."] },
      { inf: "werden", en: "will: questions", forms: WERDEN, comps: ["___ {S} morgen kommen?", "___ {S} am Samstag mitkommen?", "Wann ___ {S} wieder gesund sein?", "Was ___ {S} nach dem Kurs machen?"] },
    ],
  };
  C.BANK.verbprep = {
    title: "Fill in the preposition and the article", ctitle: "Which preposition?",
    why: {
      warten: "<b>warten auf</b> + Akkusativ = to wait for. The preposition belongs to the verb: English 'for' is not für here.",
      freuen_auf: "<b>sich freuen auf</b> + Akkusativ = to look forward to something that is still to come.",
      freuen_ueber: "<b>sich freuen über</b> + Akkusativ = to be happy about something that is already here or has happened.",
      denken: "<b>denken an</b> + Akkusativ = to think of.",
      interess: "<b>sich interessieren für</b> + Akkusativ = to be interested in. German says 'for', not 'in'.",
      traeumen: "<b>träumen von</b> + Dativ = to dream of.",
      sprechen_mit: "<b>sprechen mit</b> + Dativ = to talk to a person.",
      sprechen_ueb: "<b>sprechen über</b> + Akkusativ = to talk about a topic.",
      teil: "<b>teilnehmen an</b> + Dativ = to take part in. One of the few fixed combinations where an takes the dative.",
      bewerben: "<b>sich bewerben um</b> + Akkusativ = to apply for (a job).",
      angst: "<b>Angst haben vor</b> + Dativ = to be afraid of.",
      hoffen: "<b>hoffen auf</b> + Akkusativ = to hope for.",
      aergern: "<b>sich ärgern über</b> + Akkusativ = to be annoyed about.",
      erinnern: "<b>sich erinnern an</b> + Akkusativ = to remember.",
    },
    opt: {
      für: "für is the guess from English 'for', but this verb has its own fixed preposition.",
      in: "in is the guess from English, but this verb has its own fixed preposition.",
    },
    note: tbl(["case", "fixed prepositions"], [["Akkusativ", "auf, über, für, um, an (denken an, sich erinnern an)"], ["Dativ", "mit, von, vor, an (teilnehmen an)"]]),
    items: [
      ["Ich warte ___ den Bus.", "I'm waiting for the bus.", ["auf", "für", "an"], "warten"],
      ["Wir freuen uns schon ___ das Wochenende.", "We're already looking forward to the weekend.", ["auf", "über", "für"], "freuen_auf"],
      ["Danke! Ich freue mich sehr ___ das Geschenk.", "Thank you! I'm very happy about the present.", ["über", "auf", "an"], "freuen_ueber"],
      ["Ich denke oft ___ meine Familie.", "I often think of my family.", ["an", "auf", "von"], "denken"],
      ["Interessierst du dich ___ Musik?", "Are you interested in music?", ["für", "in", "an"], "interess"],
      ["Sie träumt ___ einem Haus am Meer.", "She dreams of a house by the sea.", ["von", "über", "an"], "traeumen"],
      ["Ich möchte ___ dem Chef sprechen.", "I'd like to speak to the boss.", ["mit", "auf", "über"], "sprechen_mit"],
      ["Wir sprechen ___ die Arbeit.", "We're talking about work.", ["über", "von", "mit"], "sprechen_ueb"],
      ["Nimmst du ___ dem Kurs teil?", "Are you taking part in the course?", ["an", "in", "bei"], "teil"],
      ["Er bewirbt sich ___ die Stelle.", "He's applying for the job.", ["um", "an", "über"], "bewerben"],
      ["Hast du Angst ___ der Prüfung?", "Are you afraid of the exam?", ["vor", "von", "für"], "angst"],
      ["Wir hoffen ___ gutes Wetter.", "We're hoping for good weather.", ["auf", "für", "an"], "hoffen"],
      ["Ich ärgere mich ___ den Verkehr.", "I'm annoyed about the traffic.", ["über", "auf", "von"], "aergern"],
      ["Erinnerst du dich ___ den Urlaub in Spanien?", "Do you remember the holiday in Spain?", ["an", "auf", "über"], "erinnern"],
      ["Ich warte {auf den} Zug.", "I'm waiting for the train.", "for the", "<b>warten auf</b> + Akkusativ. der Zug is masculine, and the masculine accusative is <b>den</b>."],
      ["Sie interessiert sich {für die} Stelle.", "She's interested in the job.", "in the", "<b>sich interessieren für</b> + Akkusativ. die Stelle is feminine, and the feminine accusative stays <b>die</b>."],
      ["Er träumt {von einem} neuen Auto.", "He dreams of a new car.", "of a", "<b>träumen von</b> + Dativ. das Auto is neuter, and the dative of ein is <b>einem</b>."],
      ["Ich habe Angst {vor dem} Hund.", "I'm afraid of the dog.", "of the", "<b>Angst haben vor</b> + Dativ. der Hund is masculine, and the masculine dative is <b>dem</b>."],
      ["Wir nehmen {am|an dem} Kurs teil.", "We're taking part in the course.", "in the", "<b>teilnehmen an</b> + Dativ. der Kurs is masculine: an + dem, usually shortened to <b>am</b>."],
      ["Ich denke {an den} Termin morgen.", "I'm thinking of the appointment tomorrow.", "of the", "<b>denken an</b> + Akkusativ. der Termin is masculine, and the masculine accusative is <b>den</b>."],
      ["Ich spreche gern {mit dem} Kollegen.", "I like talking to the colleague.", "to the", "<b>sprechen mit</b> + Dativ. der Kollege is masculine, and the masculine dative is <b>dem</b> (Kollege also adds -n)."],
      ["Wir freuen uns {auf das|aufs} Wochenende.", "We're looking forward to the weekend.", "to the", "<b>sich freuen auf</b> + Akkusativ, because the weekend is still to come. das Wochenende is neuter, and the neuter accusative stays <b>das</b>."],
      ["Sie bewirbt sich {um die} Stelle.", "She's applying for the job.", "for the", "<b>sich bewerben um</b> + Akkusativ. die Stelle is feminine, and the feminine accusative stays <b>die</b>."],
      ["Ich ärgere mich {über das} Wetter.", "I'm annoyed about the weather.", "about the", "<b>sich ärgern über</b> + Akkusativ. das Wetter is neuter, and the neuter accusative stays <b>das</b>."],
    ],
  };
  C.WRITE.push({ u: 22, task: "Write about your plans for next year: work or training, learning German, travel. Use werden + infinitive at least three times, and three verbs with a fixed preposition (sich freuen auf, träumen von, sich interessieren für, hoffen auf …)." });
  C.UNITS.push({
    u: 22, de: "Pläne & Zukunft", en: "Work, plans and the future tense", min: 9,
    lesson: [
      { id: "arbeit", h: "Work, training and plans", html:
        tbl(["der", "die", "das"], [
          [g("der", "Plan"), g("die", "Zukunft"), g("das", "Büro")], [g("der", "Chef"), g("die", "Ausbildung"), g("das", "Studium")],
          [g("der", "Feierabend"), g("die", "Stelle"), g("das", "Praktikum")], [g("der", "Vertrag"), g("die", "Firma"), g("das", "Gehalt")],
        ]) +
        exl([["Nach der Schule macht sie eine Ausbildung.", "After school she's doing an apprenticeship."], ["Ich bewerbe mich um eine Stelle in Hamburg.", "I'm applying for a job in Hamburg."], ["Was hast du am Wochenende vor?", "What are your plans for the weekend?"], ["Leider muss ich den Termin verschieben.", "Unfortunately I have to move the appointment."]]) +
        tip(`Jobs take no article after sein and werden: ${say("Ich bin Lehrer.")} ${say("Sie wird Ärztin.")}`) +
        tip(`${say("der Feierabend")} is the moment work stops for the day, and the free evening after it: ${say("Um fünf habe ich Feierabend.")} Colleagues wish each other ${say("Schönen Feierabend!")}`) },
      { id: "futur", h: "The future: werden + infinitive", html:
        `<p>German has a future tense, the <b>Futur I</b>. It is built like a sentence with a modal verb: <b>werden</b> takes the verb position, and the infinitive goes to the very end.</p>` +
        brk(["Position 1", "werden", "Middle", "Infinitive"], ["x", "v", "x", "e"], [["Ich", "werde", "nächstes Jahr in Wien", "studieren."], ["Morgen", "wird", "es wahrscheinlich", "regnen."], ["Wir", "werden", "dich", "besuchen."]]) +
        tbl(["", "werden"], [["ich", "werde"], ["du", "<mark>wirst</mark>"], ["er / sie / es", "<mark>wird</mark>"], ["wir", "werden"], ["ihr", "werdet"], ["sie / Sie", "werden"]]) +
        `<p><b>Most of the time you don't need it.</b> If a time word already shows that you mean the future, German simply uses the present tense. English can't do that as freely, which is why learners use werden too often.</p>` +
        tbl(["when?", "German", "English"], [
          ["a plan with a time word → present tense", say("Morgen fahre ich nach Berlin."), "I'm going to Berlin tomorrow."],
          ["a prediction or a guess", say("Es wird bald regnen."), "It's going to rain soon."],
          ["a promise or a firm intention", say("Ich werde dich nie vergessen."), "I will never forget you."],
          ["no time word, but the future must be clear", say("Sie wird Medizin studieren."), "She's going to study medicine."],
        ]) +
        warn(`<b>ich will</b> is not 'I will'. It means 'I want to': ${say("Ich will schlafen.")} = I want to sleep. 'I will sleep' is ${say("Ich werde schlafen.")}`) +
        tip(`werden without an infinitive means <b>to become</b>: ${say("Sie wird Ärztin.")} ${say("Es wird kalt.")}`) },
      { id: "verbprep", h: "warten auf, träumen von: verbs with a fixed preposition", html:
        `<p>Many verbs bring their own preposition, and it's often not the one English would choose: you wait <i>for</i> the bus, but in German you wait <b>auf</b> the bus. The preposition has lost its literal meaning here (nobody is standing on the bus). It is simply part of the verb, so learn the two together, with the case: <b>warten auf + Akkusativ</b>.</p>` +
        tbl(["verb + preposition", "case", "example"], [
          ["warten <mark>auf</mark>", "Akkusativ", say("Ich warte auf den Bus.")],
          ["sich freuen <mark>auf</mark>", "Akkusativ", say("Ich freue mich auf den Urlaub.")],
          ["sich freuen <mark>über</mark>", "Akkusativ", say("Ich freue mich über das Geschenk.")],
          ["sich ärgern <mark>über</mark>", "Akkusativ", say("Er ärgert sich über den Verkehr.")],
          ["hoffen <mark>auf</mark>", "Akkusativ", say("Wir hoffen auf gutes Wetter.")],
          ["denken <mark>an</mark>", "Akkusativ", say("Ich denke an dich.")],
          ["sich erinnern <mark>an</mark>", "Akkusativ", say("Erinnerst du dich an den Film?")],
          ["sich interessieren <mark>für</mark>", "Akkusativ", say("Sie interessiert sich für Musik.")],
          ["sich bewerben <mark>um</mark>", "Akkusativ", say("Er bewirbt sich um die Stelle.")],
          ["sprechen <mark>mit</mark> / <mark>über</mark>", "Dativ / Akkusativ", say("Ich spreche mit dem Chef über das Gehalt.")],
          ["träumen <mark>von</mark>", "Dativ", say("Sie träumt von einem Haus am Meer.")],
          ["teilnehmen <mark>an</mark>", "Dativ", say("Wir nehmen an dem Kurs teil.")],
          ["Angst haben <mark>vor</mark>", "Dativ", say("Ich habe Angst vor der Prüfung.")],
        ]) +
        `<p><b>Which case?</b> für and um always take the accusative, and mit and von always take the dative, as you already know. For the two-way prepositions there is no wo? or wohin? to ask here, so use this rule of thumb: in fixed combinations <b>auf</b> and <b>über</b> take the <b>accusative</b>, <b>vor</b> takes the <b>dative</b>, and <b>an</b> is usually accusative (denken an, sich erinnern an), with teilnehmen an + Dativ as the one to memorise.</p>` +
        warn(`<b>sich freuen auf</b> looks ahead: ${say("Ich freue mich auf das Wochenende.")} (it's still coming). <b>sich freuen über</b> is about something that is already here: ${say("Ich freue mich über die Blumen.")}`) +
        tip(`Learn each verb as a small formula with an example that matters to you: <i>träumen von + Dativ: Ich träume von einem Garten.</i>`) },
    ],
  });
})(typeof window !== "undefined" ? window : globalThis);
