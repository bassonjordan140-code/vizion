/* ============================================================
   ViZion — Rétrocommissioning (pages/retro.html)
   Écrans : choix de l'hôtel → onglets (une fiche par onglet orange du
   classeur Outil_RC, Synthèse, Photos, Export). Tout ce qui est saisi est
   enregistré tout de suite (par hôtel). L'export produit le JSON que
   Bungalow 2 sait écrire dans le modèle Excel, plus les photos renommées.
   Dépend de js/retro-manager.js (données, calculs, contrôles, export).
============================================================ */

(function () {

    var R = window.RetroManager;
    var SCHEMA = R.schema;

    var hotelIndex = "";
    var data = null;
    var currentTab = "";
    var saveTimer = null;
    var rows = [];        // champs de la fiche affichée : { node, item }
    var groupNodes = [];  // groupes de la fiche affichée : { node, g }
    var calcNodes = [];   // résultats calculés : { node, item }
    var ligneNodes = [];  // lignes d'éclairage : { out, item }
    var issuesNode = null;
    var lightboxPhoto = null;
    var statusTimer = null;

    var pickerEl = document.getElementById("retroPicker");
    var workspaceEl = document.getElementById("retroWorkspace");
    var tabsEl = document.getElementById("retroTabs");
    var panelEl = document.getElementById("retroPanel");
    var statusEl = document.getElementById("retroStatus");

    /* =========================
       OUTILS
    ========================= */

    function esc(text) {
        return String(text === undefined || text === null ? "" : text)
            .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
    }

    function h(tag, cls, html) {
        var el = document.createElement(tag);
        if (cls) el.className = cls;
        if (html !== undefined) el.innerHTML = html;
        return el;
    }

    function btn(cls, html, onClick) {
        var b = h("button", cls, html);
        b.type = "button";
        if (onClick) b.addEventListener("click", onClick);
        return b;
    }

    function status(msg, kind) {
        if (!msg) { statusEl.classList.add("hidden"); return; }
        statusEl.textContent = msg;
        statusEl.className = "retro-status" + (kind ? " is-" + kind : "");
        clearTimeout(statusTimer);
        if (kind === "ok" || kind === "warn") statusTimer = setTimeout(function () { statusEl.classList.add("hidden"); }, 7000);
    }

    function today() {
        var d = new Date();
        var m = d.getMonth() + 1, day = d.getDate();
        return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
    }

    function scheduleSave() {
        clearTimeout(saveTimer);
        saveTimer = setTimeout(flushSave, 250);
    }

    function flushSave() {
        clearTimeout(saveTimer);
        saveTimer = null;
        if (hotelIndex !== "" && data) {
            try { R.save(hotelIndex, data); }
            catch (e) { status("Enregistrement impossible (stockage plein ?) : " + e.message, "error"); }
        }
    }

    window.addEventListener("pagehide", flushSave);
    document.addEventListener("visibilitychange", function () { if (document.hidden) flushSave(); });

    function setVal(fd, cell, value) {
        if (fd.auto) delete fd.auto[cell];   // saisie à la main : on ne la recalcule plus
        if (value === undefined || value === null || value === "" || (typeof value === "number" && isNaN(value))) {
            delete fd.vals[cell];
        } else {
            fd.vals[cell] = value;
        }
    }

    /* =========================
       CHOIX DE L'HÔTEL
    ========================= */

    function hotelLabel(index) {
        var ref = R.hotelRef(index);
        return ref ? ref.nom : "Hôtel " + index;
    }

    function renderPicker() {
        var select = document.getElementById("retroHotelSelect");
        var open = document.getElementById("retroOpenButton");
        select.innerHTML = '<option value="">— Sélectionner un hôtel —</option>';
        (window.HOTELS || []).forEach(function (hotel, i) {
            var o = document.createElement("option");
            o.value = String(i);
            o.textContent = hotel.nom + " — " + hotel.commune;
            select.appendChild(o);
        });
        select.onchange = function () { open.disabled = !select.value; };
        open.onclick = function () { if (select.value) openHotel(select.value); };

        var list = document.getElementById("retroInProgressList");
        var wrap = document.getElementById("retroInProgress");
        list.innerHTML = "";
        var started = R.hotelsWithData().sort(function (a, b) { return Number(a) - Number(b); });
        wrap.classList.toggle("hidden", !started.length);
        started.forEach(function (index) {
            var d = R.load(index);
            var nb = SCHEMA.fiches.filter(function (f) { return R.isConcernee(d, f.id); }).length;
            var card = h("div", "dashboard-card retro-hotel-card");
            card.tabIndex = 0;
            card.setAttribute("role", "button");
            card.innerHTML = '<div class="dashboard-header"><strong>' + esc(hotelLabel(index)) + '</strong><span>' + nb + ' fiche(s)</span></div>' +
                '<small>' + (d.meta.dateVisite ? "Visite du " + esc(R.frDate(d.meta.dateVisite)) : "Date de visite à saisir") + '</small>';
            card.addEventListener("click", function () { openHotel(index); });
            list.appendChild(card);
        });

        pickerEl.classList.remove("hidden");
        workspaceEl.classList.add("hidden");
    }

    function openHotel(index) {
        flushSave();
        hotelIndex = String(index);
        data = R.load(hotelIndex);
        R.setCurrentHotel(hotelIndex);
        if (!data.meta.dateVisite) data.meta.dateVisite = today();
        var repris = R.seedKnown(hotelIndex, data);

        document.getElementById("retroHotelName").textContent = hotelLabel(hotelIndex);
        var ref = R.hotelRef(hotelIndex);
        document.getElementById("retroHotelSub").textContent = ref ? ref.commune + " · " + ref.activite : "";

        var agent = document.getElementById("retroAgent");
        var date = document.getElementById("retroDate");
        agent.value = data.meta.agent || "";
        date.value = data.meta.dateVisite || "";
        agent.oninput = function () { data.meta.agent = agent.value; scheduleSave(); };
        date.oninput = function () { data.meta.dateVisite = date.value; scheduleSave(); };

        pickerEl.classList.add("hidden");
        workspaceEl.classList.remove("hidden");
        status("");
        renderTabs();
        selectTab(currentTab && currentTab !== "" ? currentTab : SCHEMA.fiches[0].id);
        updateKpis();
        scheduleSave();
        if (repris) status("Plaques signalétiques relevées sur les photos de l'audit reprises dans la fiche Piscine.", "ok");
    }

    document.getElementById("retroChangeHotel").addEventListener("click", function () {
        flushSave();
        R.setCurrentHotel("");
        hotelIndex = "";
        data = null;
        renderPicker();
    });

    document.getElementById("retroBackButton").addEventListener("click", function () {
        flushSave();
        window.location.href = "../index.html";
    });

    /* =========================
       ONGLETS
    ========================= */

    var EXTRA_TABS = [
        { id: "synthese", titre: "Synthèse" },
        { id: "photos", titre: "Photos" },
        { id: "export", titre: "Export" }
    ];

    function tabState(fid) {
        if (EXTRA_TABS.some(function (t) { return t.id === fid; })) return { cls: "", badge: "" };
        if (!R.isConcernee(data, fid)) return { cls: "is-off", badge: "–" };
        var an = R.analyze(data, fid);
        var err = an.alertes.some(function (a) { return a.niv === "erreur"; });
        if (err) return { cls: "is-error", badge: "!" };
        if (an.pct >= 100) return { cls: "is-done", badge: "✓" };
        return { cls: "is-partial", badge: an.pct + "%" };
    }

    function renderTabs() {
        tabsEl.innerHTML = "";
        SCHEMA.fiches.concat(EXTRA_TABS).forEach(function (t) {
            var b = btn("retro-tab", "", function () { selectTab(t.id); });
            b.dataset.tab = t.id;
            b.setAttribute("role", "tab");
            var st = tabState(t.id);
            if (st.cls) b.classList.add(st.cls);
            b.innerHTML = '<span class="retro-tab-name">' + esc(t.titre) + '</span>' +
                (st.badge ? '<span class="retro-tab-badge">' + esc(st.badge) + '</span>' : "");
            tabsEl.appendChild(b);
        });
    }

    function refreshTabBadges() {
        Array.prototype.forEach.call(tabsEl.children, function (b) {
            var st = tabState(b.dataset.tab);
            b.classList.remove("is-off", "is-error", "is-done", "is-partial");
            if (st.cls) b.classList.add(st.cls);
            var badge = b.querySelector(".retro-tab-badge");
            if (st.badge) {
                if (!badge) { badge = h("span", "retro-tab-badge"); b.appendChild(badge); }
                badge.textContent = st.badge;
            } else if (badge) { badge.remove(); }
        });
    }

    function selectTab(id) {
        currentTab = id;
        Array.prototype.forEach.call(tabsEl.children, function (b) {
            var on = b.dataset.tab === id;
            b.classList.toggle("is-active", on);
            b.setAttribute("aria-selected", on ? "true" : "false");
            if (on && b.scrollIntoView) b.scrollIntoView({ block: "nearest", inline: "center" });
        });
        rows = []; groupNodes = []; calcNodes = []; ligneNodes = []; issuesNode = null;
        panelEl.innerHTML = "";
        if (id === "synthese") renderSynthese();
        else if (id === "photos") renderPhotosTab();
        else if (id === "export") renderExport();
        else renderFiche(id);
        updateKpis();
    }

    function updateKpis() {
        var el = document.getElementById("retroKpis");
        if (!data) return;
        var fiches = SCHEMA.fiches.filter(function (f) { return R.isConcernee(data, f.id); });
        var done = 0, total = 0, alertes = 0;
        fiches.forEach(function (f) {
            var an = R.analyze(data, f.id);
            done += an.done; total += an.total;
            alertes += an.alertes.filter(function (a) { return a.niv !== "info"; }).length;
        });
        var photos = R.photoOrder(data).length;
        var actions = R.allActions(data).length;
        function kpi(v, l, cls) { return '<div class="retro-kpi' + (cls ? " " + cls : "") + '"><b>' + v + '</b><span>' + l + '</span></div>'; }
        el.innerHTML = kpi(fiches.length + "/" + SCHEMA.fiches.length, "fiches retenues") +
            kpi(total ? Math.round(100 * done / total) + " %" : "–", "renseigné") +
            kpi(actions, "actions") +
            kpi(photos + "/" + R.MAX_PHOTOS, "photos", photos > R.MAX_PHOTOS ? "is-warn" : "") +
            kpi(alertes, "à vérifier", alertes ? "is-warn" : "");
        refreshTabBadges();
    }

    /* =========================
       FICHE
    ========================= */

    var windows = [];      // « sous-fenêtres » de la fiche affichée : { node, level, g, rows, counter }
    var actionRows = [];   // lignes d'action : { sel, ta, item }
    var pompeRows = [];    // plaques signalétiques : { out, item }

    function nomAffiche(nom) {
        return String(nom || "").replace(/\s*\(Pr[ée]ciser[^)]*\)\s*/i, " ").trim();
    }

    // « Nombre de piscines » : le modèle Excel n'a que 2 blocs, les suivants sont exportés à part
    function instanceStepper(fid, fiche, fd) {
        var m = fiche.multi;
        var wrap = h("div", "retro-stepper");
        wrap.appendChild(h("span", "retro-stepper-label", "Nombre de " + esc(m.pluriel)));
        var n = R.getInstances(data, fid);
        var minus = btn("retro-stepper-btn", "−", function () { change(-1); });
        minus.setAttribute("aria-label", "Retirer une " + m.libelle);
        var plus = btn("retro-stepper-btn", "+", function () { change(1); });
        plus.setAttribute("aria-label", "Ajouter une " + m.libelle);
        wrap.appendChild(minus);
        wrap.appendChild(h("b", "retro-stepper-val", String(n)));
        wrap.appendChild(plus);
        minus.disabled = n <= 1;
        plus.disabled = n >= 8;
        if (n > m.copieDe) {
            wrap.appendChild(h("small", "retro-note",
                "Le modèle Excel prévoit " + m.copieDe + " " + esc(m.pluriel) + " : les suivantes sont exportées à part (Bungalow 2 / Excel à adapter)."));
        }
        function change(d) {
            var cur = R.getInstances(data, fid);
            var next = cur + d;
            if (next < 1 || next > 8) return;
            if (d < 0) {
                var filled = fiche.items.some(function (x) { return x.inst === cur && x.k !== "group" && R.itemFilled(fd, x); });
                if (filled && !confirm("Retirer la " + m.libelle + " " + cur + " ? Ce qui a été saisi pour ce bloc ne sera plus exporté.")) return;
            }
            R.setInstances(data, fid, next);
            flushSave();
            selectTab(fid);
        }
        return wrap;
    }

    function renderFiche(fid) {
        var fiche = R.ficheDef(fid, data);
        var fd = R.ficheData(data, fid);
        windows = []; actionRows = []; pompeRows = [];

        // en-tête de fiche
        var head = h("div", "module-detail-card retro-fiche-head");
        head.innerHTML = '<h2 class="section-title">' + esc(fiche.titre) + '</h2>';
        var sw = h("label", "retro-switch");
        var cb = h("input");
        cb.type = "checkbox";
        cb.checked = R.isConcernee(data, fid);
        cb.addEventListener("change", function () { data.coches[fid] = cb.checked; scheduleSave(); updateKpis(); updateIssues(); });
        sw.appendChild(cb);
        sw.appendChild(h("span", "", "Fiche retenue dans le rapport"));
        head.appendChild(sw);
        head.appendChild(h("p", "section-hint retro-hint",
            "Cochée automatiquement dès qu'une donnée est saisie. Décochez-la si le système n'existe pas sur le site : " +
            "elle n'apparaîtra pas dans le rapport. Les consommations annuelles (Wiffor) et les économies (Bungalow 2) ne se saisissent pas ici."));
        if (fiche.multi) head.appendChild(instanceStepper(fid, fiche, fd));
        var gen = h("div", "retro-general-photo");
        gen.appendChild(photoButton(fid, "_general", "Photo générale de la fiche"));
        var genThumbs = h("div", "retro-thumbs");
        genThumbs.dataset.cell = "_general";
        gen.appendChild(genThumbs);
        head.appendChild(gen);
        panelEl.appendChild(head);
        renderThumbs(fid, "_general", genThumbs);

        issuesNode = h("details", "retro-issues module-detail-card");
        panelEl.appendChild(issuesNode);

        var card = null, target = null, secWin = null, l1 = null, l2 = null;

        function wins() { return [secWin, l1, l2].filter(Boolean); }
        function addRow(entry) {
            rows.push(entry);
            wins().forEach(function (w) { w.rows.push(entry); });
        }

        function makeWindow(it, level, parentEl) {
            var node = h("div", "retro-group retro-win retro-win-l" + level);
            var gh = h("div", "retro-group-head");
            gh.appendChild(h("span", "retro-group-name", esc(nomAffiche(it.nom))));
            var counter = h("span", "retro-win-count");
            gh.appendChild(counter);
            if (it.presence) {
                gh.appendChild(photoButton(fid, it.presence, it.nom));
                gh.appendChild(segmented(fd, it.presence, ["Oui", "Non"], "Présent ?"));
            }
            node.appendChild(gh);
            if (it.presence) {
                var th = h("div", "retro-thumbs");
                th.dataset.cell = it.presence;
                node.appendChild(th);
                renderThumbs(fid, it.presence, th);
            }
            var body = h("div", "retro-group-body");
            node.appendChild(body);
            parentEl.appendChild(node);
            var win = { node: node, body: body, g: it, level: level, rows: [], counter: counter };
            windows.push(win);
            groupNodes.push({ node: node, body: body, g: it, win: win });
            return win;
        }

        fiche.items.forEach(function (it) {
            if (it.k === "section") {
                card = h("section", "module-detail-card retro-card");
                var title = h("h2", "section-title", esc(it.nom));
                var secCount = h("span", "retro-win-count");
                title.appendChild(secCount);
                card.appendChild(title);
                panelEl.appendChild(card);
                target = card;
                secWin = { node: card, level: 0, g: null, rows: [], counter: secCount };
                windows.push(secWin);
                l1 = null; l2 = null;
                return;
            }
            if (!card) return;
            if (it.k === "sub") {
                target.appendChild(h("h3", "retro-sub", esc(it.nom)));
                return;
            }
            if (it.k === "group") {
                if (it.niv === 1) {
                    l1 = makeWindow(it, 1, card);
                    l2 = null;
                    target = l1.body;
                } else {
                    l2 = makeWindow(it, 2, l1 ? l1.body : card);
                    target = l2.body;
                }
                return;
            }
            if (it.k === "field") {
                var row = fieldRow(fid, fd, it);
                target.appendChild(row);
                addRow({ node: row, item: it });
                return;
            }
            if (it.k === "pompe") {
                var pr = pompeRow(fid, fd, it);
                target.appendChild(pr.node);
                pompeRows.push({ out: pr.out, node: pr.node, item: it });
                addRow({ node: pr.node, item: it });
                return;
            }
            if (it.k === "ligne2") {
                var lr = ligneRow(fd, it);
                target.appendChild(lr.node);
                ligneNodes.push({ out: lr.out, item: it });
                addRow({ node: lr.node, item: it });
                return;
            }
            if (it.k === "calc") {
                var cr = h("div", "retro-calc");
                cr.innerHTML = '<span class="retro-calc-label">' + esc(it.label) + '</span><b class="retro-calc-out"></b>' +
                    (it.noteModele ? '<small class="retro-note">' + esc(it.noteModele) + '</small>' : "");
                target.appendChild(cr);
                calcNodes.push({ node: cr.querySelector(".retro-calc-out"), row: cr, item: it });
                return;
            }
            if (it.k === "action") {
                var ta = h("textarea", "retro-action");
                ta.rows = 2;
                ta.placeholder = (it.nature === "retro" ? "Action de rétro-commissioning n°" : "Action MDE n°") + it.n;
                ta.value = fd.vals[it.cell] || "";
                ta.addEventListener("input", function () {
                    setVal(fd, it.cell, ta.value);
                    onChange();
                });
                var wrap = h("div", "retro-action-row");
                wrap.dataset.cell = it.cell;
                wrap.appendChild(h("span", "retro-action-n", it.n));
                var box = h("div", "retro-action-box");
                var cat = fiche.catalogue || {};
                var sel = null;
                if (it.nature === "retro" && Object.keys(cat).length) {
                    sel = h("select", "retro-input retro-action-select");
                    sel.setAttribute("aria-label", "Action de la liste TIPEE n°" + it.n);
                    sel.appendChild(new Option("Choisir une action de la liste TIPEE…", ""));
                    Object.keys(cat).forEach(function (code) {
                        var o = new Option(code + " — " + cat[code], code);
                        o.dataset.code = code;
                        sel.appendChild(o);
                    });
                    sel.addEventListener("change", function () {
                        if (!sel.value) return;
                        ta.value = sel.value + " - " + cat[sel.value];
                        setVal(fd, it.cell, ta.value);
                        onChange();
                    });
                    box.appendChild(sel);
                }
                box.appendChild(ta);
                wrap.appendChild(box);
                target.appendChild(wrap);
                actionRows.push({ sel: sel, ta: ta, item: it });
                return;
            }
            if (it.k === "libre") {
                var lib = libreRow(fd, it);
                target.appendChild(lib);
                return;
            }
        });

        refresh();
    }

    /* ----- contrôles ----- */

    function segmented(fd, cell, options, ariaLabel, classes) {
        var wrap = h("div", "retro-seg");
        wrap.setAttribute("role", "group");
        wrap.setAttribute("aria-label", ariaLabel || "Choix");
        options.forEach(function (opt, i) {
            var b = btn("retro-seg-btn" + (classes ? " " + classes[i] : ""), esc(opt), function () {
                setVal(fd, cell, fd.vals[cell] === opt ? undefined : opt);
                mark();
                onChange();
            });
            b.dataset.v = opt;
            wrap.appendChild(b);
        });
        function mark() {
            Array.prototype.forEach.call(wrap.children, function (b) {
                var on = fd.vals[cell] === b.dataset.v;
                b.classList.toggle("is-on", on);
                b.setAttribute("aria-pressed", on ? "true" : "false");
            });
        }
        mark();
        wrap._sync = mark;
        return wrap;
    }

    function control(fd, it) {
        var cell = it.cell;
        if (it.type === "oui_non") return segmented(fd, cell, ["Oui", "Non"], it.label);
        if (it.type === "etat") return segmented(fd, cell, ["Bon", "Moyen", "Mauvais"], it.label, ["is-bon", "is-moyen", "is-mauvais"]);

        if (it.type === "liste") {
            var sel = h("select", "retro-input");
            sel.appendChild(new Option("—", ""));
            it.options.forEach(function (o) { sel.appendChild(new Option(o, o)); });
            sel.value = fd.vals[cell] || "";
            sel.addEventListener("change", function () { setVal(fd, cell, sel.value); onChange(); });
            sel._sync = function () { sel.value = fd.vals[cell] || ""; };
            return sel;
        }

        if (it.type === "liste_multiple") {
            var chips = h("div", "retro-chips");
            function selected() { return it.cells.map(function (c) { return fd.vals[c]; }).filter(Boolean); }
            function paint() {
                var cur = selected();
                Array.prototype.forEach.call(chips.children, function (c) {
                    c.classList.toggle("is-on", cur.indexOf(c.dataset.v) !== -1);
                });
            }
            it.options.forEach(function (o) {
                var c = btn("retro-chip", esc(o), function () {
                    var cur = selected();
                    var i = cur.indexOf(o);
                    if (i !== -1) cur.splice(i, 1);
                    else if (cur.length < it.max) cur.push(o);
                    else { status("Le modèle accepte au plus " + it.max + " choix ici.", "warn"); return; }
                    it.cells.forEach(function (cc, k) { setVal(fd, cc, cur[k]); });
                    paint();
                    onChange();
                });
                c.dataset.v = o;
                chips.appendChild(c);
            });
            paint();
            return chips;
        }

        var wrap = h("div", "retro-input-wrap");
        var input = h("input", "retro-input");
        if (it.type === "nombre") {
            input.type = "number"; input.step = "any"; input.inputMode = "decimal";
            input.value = fd.vals[cell] !== undefined ? fd.vals[cell] : "";
            input.addEventListener("input", function () {
                setVal(fd, cell, input.value === "" ? undefined : Number(input.value));
                onChange();
            });
        } else {
            input.type = "text";
            input.value = fd.vals[cell] || "";
            input.addEventListener("input", function () { setVal(fd, cell, input.value); onChange(); });
        }
        wrap.appendChild(input);
        if (it.unite) wrap.appendChild(h("span", "retro-unit", esc(it.unite)));
        wrap._sync = function () {
            var v = fd.vals[cell];
            input.value = v === undefined || v === null ? "" : v;
        };
        return wrap;
    }

    function fieldRow(fid, fd, it) {
        var row = h("div", "retro-field");
        row.dataset.cell = it.cell;

        var top = h("div", "retro-field-top");
        var label = h("div", "retro-label", esc(it.label.replace(/\s*\((Préciser[^)]*)\)\s*/i, " ").replace(/\s*:\s*$/, "")));
        if (it.noteModele) label.appendChild(h("small", "retro-note", esc(it.noteModele)));
        top.appendChild(label);

        var ctl = h("div", "retro-field-ctl");
        var ctlEl = control(fd, it);
        ctl.appendChild(ctlEl);
        row._sync = function () { if (ctlEl._sync) ctlEl._sync(); };
        top.appendChild(ctl);

        var tools = h("div", "retro-field-tools");
        if (it.comment) {
            var cbtn = btn("retro-icon-btn", "💬", function () {
                comment.classList.toggle("hidden");
                if (!comment.classList.contains("hidden")) comment.querySelector("input").focus();
            });
            cbtn.title = "Commentaire";
            cbtn.setAttribute("aria-label", "Commentaire");
            tools.appendChild(cbtn);
            row._commentBtn = cbtn;
        }
        tools.appendChild(photoButton(fid, it.cell, it.label));
        top.appendChild(tools);
        row.appendChild(top);

        var comment = h("div", "retro-comment hidden");
        if (it.comment) {
            var ci = h("input");
            ci.type = "text";
            ci.placeholder = "Commentaire (écrit dans la colonne « Commentaires » du modèle)";
            ci.value = fd.coms[it.cell] || "";
            ci.addEventListener("input", function () {
                if (ci.value) fd.coms[it.cell] = ci.value; else delete fd.coms[it.cell];
                onChange();
            });
            comment.appendChild(ci);
            if (ci.value) comment.classList.remove("hidden");
            row.appendChild(comment);
        }
        row._comment = comment;

        var thumbs = h("div", "retro-thumbs");
        thumbs.dataset.cell = it.cell;
        row.appendChild(thumbs);
        renderThumbs(fid, it.cell, thumbs);
        return row;
    }

    function ligneRow(fd, it) {
        var node = h("div", "retro-ligne");
        node.appendChild(h("div", "retro-label", esc(it.label)));
        var fields = h("div", "retro-ligne-fields");
        var inputB = null;
        [[it.cellA, "Nombre", "retro-ligne-a", ""], [it.cellB, "Puissance unitaire", "retro-ligne-b", "W"]].forEach(function (d) {
            var wrap = h("div", "retro-input-wrap");
            var inp = h("input", "retro-input");
            inp.type = "number"; inp.step = "any"; inp.inputMode = "decimal";
            inp.placeholder = d[0] === it.cellB && it.defautW ? "Type : " + it.defautW : d[1];
            inp.value = fd.vals[d[0]] !== undefined ? fd.vals[d[0]] : "";
            inp.setAttribute("aria-label", it.label + " — " + d[1]);
            inp.addEventListener("input", function () {
                setVal(fd, d[0], inp.value === "" ? undefined : Number(inp.value));
                onChange();
            });
            wrap.appendChild(inp);
            if (d[3]) wrap.appendChild(h("span", "retro-unit", d[3]));
            fields.appendChild(wrap);
            if (d[0] === it.cellB) inputB = inp;
        });
        var out = h("div", "retro-ligne-out");
        fields.appendChild(out);
        node.appendChild(fields);
        // puissances courantes : un appui renseigne la puissance unitaire
        if (it.choixW && inputB) {
            var chips = h("div", "retro-chips retro-chips-mini");
            it.choixW.forEach(function (w) {
                chips.appendChild(btn("retro-chip", w + " W", function () {
                    inputB.value = w;
                    setVal(fd, it.cellB, w);
                    onChange();
                }));
            });
            node.appendChild(chips);
        }
        return { node: node, out: out };
    }

    // Plaque signalétique d'une pompe de filtration : saisie + contrôle du dimensionnement
    function pompeRow(fid, fd, it) {
        var key = it.cell;
        var node = h("div", "retro-pompe");
        node.dataset.cell = it.cell;
        var head = h("div", "retro-pompe-head");
        head.appendChild(h("b", "", esc(it.label)));
        head.appendChild(photoButton(fid, it.cell, it.label));
        node.appendChild(head);
        var thumbs = h("div", "retro-thumbs");
        thumbs.dataset.cell = it.cell;
        node.appendChild(thumbs);
        renderThumbs(fid, it.cell, thumbs);

        var grid = h("div", "retro-pompe-grid");
        function numField(suffix, label, unit, step) {
            var cell = h("label", "retro-pompe-cell");
            cell.appendChild(h("span", "", esc(label)));
            var wrap = h("div", "retro-input-wrap");
            var inp = h("input", "retro-input");
            inp.type = "number"; inp.step = step || "any"; inp.inputMode = "decimal";
            inp.value = fd.vals[key + suffix] !== undefined ? fd.vals[key + suffix] : "";
            inp.addEventListener("input", function () {
                setVal(fd, key + suffix, inp.value === "" ? undefined : Number(inp.value));
                onPompeChange(fid);
            });
            wrap.appendChild(inp);
            if (unit) wrap.appendChild(h("span", "retro-unit", esc(unit)));
            cell.appendChild(wrap);
            grid.appendChild(cell);
        }
        // Texte libre avec suggestions : une pompe absente du catalogue se saisit quand même
        function textField(suffix, label, suggestions) {
            var cell = h("label", "retro-pompe-cell retro-pompe-texte");
            cell.appendChild(h("span", "", esc(label)));
            var inp = h("input", "retro-input");
            inp.type = "text"; inp.autocomplete = "off";
            inp.value = fd.vals[key + suffix] || "";
            var list = h("datalist");
            list.id = "pompe" + suffix.replace(".", "-") + "-" + key.replace(/[^A-Za-z0-9]/g, "");
            suggestions.forEach(function (s) { var o = h("option"); o.value = s; list.appendChild(o); });
            inp.setAttribute("list", list.id);
            inp.addEventListener("input", function () {
                setVal(fd, key + suffix, inp.value.trim() || undefined);
                onPompeChange(fid);
            });
            cell.appendChild(inp);
            cell.appendChild(list);
            grid.appendChild(cell);
        }
        function choiceField(suffix, label, options) {
            var cell = h("div", "retro-pompe-cell");
            cell.appendChild(h("span", "", esc(label)));
            var wrap = h("div", "retro-seg");
            options.forEach(function (o) {
                var b = btn("retro-seg-btn", esc(o[1]), function () {
                    setVal(fd, key + suffix, o[0]);
                    mark();
                    onPompeChange(fid);
                });
                b.dataset.v = o[0];
                wrap.appendChild(b);
            });
            function mark() {
                var cur = fd.vals[key + suffix] || options[0][0];
                Array.prototype.forEach.call(wrap.children, function (b) { b.classList.toggle("is-on", b.dataset.v === cur); });
            }
            mark();
            cell.appendChild(wrap);
            grid.appendChild(cell);
        }
        var catalogue = (window.RETRO_OVERLAY && window.RETRO_OVERLAY.pompesCatalogue) || [];
        textField(".m", "Marque", catalogue.map(function (c) { return c.marque; }).filter(function (m, i, a) { return a.indexOf(m) === i; }));
        textField(".mod", "Modèle", catalogue.map(function (c) { return c.modele; }));
        numField(".p", "Puissance de la plaque", "W");
        choiceField(".pt", "Cette puissance est…", [["utile", "utile"], ["absorbee", "absorbée"]]);
        numField(".u", "Tension", "V");
        numField(".i", "Intensité", "A");
        choiceField(".ph", "Alimentation", [["mono", "mono"], ["tri", "tri"]]);
        numField(".q", "Débit (si indiqué)", "m³/h");
        node.appendChild(grid);

        var out = h("div", "retro-pompe-out");
        node.appendChild(out);
        return { node: node, out: out };
    }

    // une valeur de plaque a changé : on recalcule ce qu'on peut déduire et on met à jour les champs concernés
    function onPompeChange(fid) {
        var changed = R.autoFill(data, fid);
        rows.forEach(function (r) {
            if (changed.indexOf(r.item.cell) !== -1 && r.node._sync) r.node._sync();
        });
        onChange();
    }

    function libreRow(fd, it) {
        var wrap = h("div", "retro-libre");
        wrap.dataset.n = it.n;
        var inp = h("input", "retro-input");
        inp.type = "text";
        inp.placeholder = it.label;
        inp.value = fd.vals[it.cell] || "";
        inp.addEventListener("input", function () { setVal(fd, it.cell, inp.value); onChange(); });
        wrap.appendChild(inp);
        wrap.hidden = it.n > 3 && !inp.value;
        if (it.n === 4) {
            // le bouton "ajouter" est porté par la première ligne cachée
        }
        wrap._input = inp;
        wrap._n = it.n;
        // petit bouton d'ajout progressif sous la dernière ligne visible
        setTimeout(function () { ensureLibreAdd(wrap.parentNode); }, 0);
        return wrap;
    }

    function ensureLibreAdd(parent) {
        if (!parent || parent.querySelector(".retro-libre-add")) return;
        var lines = parent.querySelectorAll(".retro-libre");
        if (!lines.length) return;
        var add = btn("secondary-button retro-libre-add", "+ Ajouter un poste mesuré", function () {
            for (var i = 0; i < lines.length; i++) {
                if (lines[i].hidden) { lines[i].hidden = false; lines[i]._input.focus(); break; }
            }
            if (!Array.prototype.some.call(lines, function (l) { return l.hidden; })) add.hidden = true;
        });
        parent.appendChild(add);
        if (!Array.prototype.some.call(lines, function (l) { return l.hidden; })) add.hidden = true;
    }

    /* ----- changements ----- */

    function onChange() {
        scheduleSave();
        refresh();
        updateKpis();
    }

    function refresh() {
        var fid = currentTab;
        var fiche = R.ficheDef(fid, data);
        if (!fiche) return;
        var fd = R.ficheData(data, fid);
        var vals = fd.vals;

        rows.forEach(function (r) {
            r.node.hidden = R.itemHidden(fiche, r.item, vals);
            r.node.classList.toggle("is-auto", !!(fd.auto && fd.auto[r.item.cell]));
        });

        groupNodes.forEach(function (gn) {
            var hidden = R.groupHidden(fiche, gn.g, vals);
            gn.node.hidden = hidden;
            if (gn.body && gn.g.presence) gn.body.hidden = vals[gn.g.presence] === "Non";
        });

        calcNodes.forEach(function (c) {
            c.row.hidden = R.itemHidden(fiche, c.item, vals);
            var v = R.calcValue(data, fid, c.item);
            c.node.textContent = (typeof v === "number" ? R.formatNumber(v) : v) + (typeof v === "number" && c.item.unite ? " " + c.item.unite : "");
        });

        ligneNodes.forEach(function (l) {
            var info = R.ligneInfo(data, fid, l.item);
            l.out.textContent = info.total ? R.formatNumber(info.total / 1000) + " kW" : "";
            l.out.classList.toggle("is-estime", !!info.estimee);
            l.out.title = info.estimee ? "Puissance unitaire estimée (" + info.unitaire + " W, valeur type de l'audit) : saisissez la vraie valeur si vous la connaissez." : "";
            if (info.estimee) l.out.textContent += " · " + info.unitaire + " W estimés";
        });

        pompeRows.forEach(function (p) { renderPompeOut(fiche, vals, p); });

        // choix TIPEE : reflète le code écrit, grise les codes déjà pris (un code ne sert qu'une fois par fiche)
        var pris = {};
        actionRows.forEach(function (a) {
            Object.keys(fiche.catalogue || {}).forEach(function (code) {
                if ((a.ta.value || "").indexOf(code + " ") === 0 || a.ta.value === code) pris[code] = a;
            });
        });
        actionRows.forEach(function (a) {
            if (!a.sel) return;
            var mine = "";
            Object.keys(pris).forEach(function (code) { if (pris[code] === a) mine = code; });
            if (a.sel.value !== mine) a.sel.value = mine;
            Array.prototype.forEach.call(a.sel.options, function (o) {
                if (o.dataset.code) o.disabled = !!pris[o.dataset.code] && pris[o.dataset.code] !== a;
            });
        });

        // champs dont le commentaire est demandé par le modèle
        var an = R.analyze(data, fid);
        var need = {};
        an.precisions.forEach(function (p) { need[p.cell] = true; });
        rows.forEach(function (r) {
            var wants = !!need[r.item.cell];
            r.node.classList.toggle("needs-comment", wants);
            if (wants && r.node._comment) r.node._comment.classList.remove("hidden");
            r.node.classList.toggle("is-missing-flag", false);
        });

        updateWindows(fiche, fd, vals);
        updateIssues(an);
    }

    function fmt(x) { return String(x).replace(".", ","); }

    function renderPompeOut(fiche, vals, p) {
        var it = p.item;
        var pc = R.pompeCalc(fiche, vals, it);
        var src = vals[it.cell + ".src"];
        var html = "";
        if (!pc.saisi) {
            html = '<span class="retro-pompe-todo">📷 Pas de plaque pour cette pompe : prenez-la en photo et relevez la marque, le modèle, la puissance, la tension, l\'intensité (et le débit s\'il est indiqué). ' +
                'L\'application en déduit la puissance de la pompe et son dimensionnement.</span>';
        } else {
            if (pc.pAbs) html += '<div>Puissance absorbée ≈ <b>' + fmt(pc.pAbs) + ' W</b> <small>(' + esc(pc.methode) + ')</small></div>';
            if (pc.q) {
                html += '<div>Débit ' + (pc.certain ? 'de la plaque' : (pc.qSource === "catalogue" ? 'de catalogue (indicatif)' : 'estimé (indicatif)')) + ' : <b>' + fmt(pc.q) + ' m³/h</b>' +
                    (pc.certain ? "" : pc.qSource === "catalogue" ? ' <small>(annoncé à 10 m de hauteur : le débit réel dépend de l\'installation)</small>' : ' <small>(1,75 m³/h par 100 W absorbés : à confirmer avec la fiche technique du modèle)</small>') + '</div>';
            }
            if (pc.verdict) {
                var txt = pc.verdict === "ok" ? "adaptée" : (pc.verdict === "sous" ? "sous-dimensionnée" : "surdimensionnée");
                html += '<div class="retro-pompe-verdict is-' + pc.verdict + (pc.certain ? "" : " is-indicatif") + '">Bassin de ' + fmt(pc.vol) + ' m³ : le modèle attend ' +
                    fmt(pc.min) + ' à ' + fmt(pc.max) + ' m³/h (1/4 à 1/2 du volume) → <b>' + txt + '</b>' + (pc.certain ? "" : " (indicatif)") + '</div>';
            } else if (!(pc.vol > 0)) {
                html += '<div class="retro-pompe-todo">Renseignez le volume du bassin pour juger le dimensionnement.</div>';
            }
            if (!pc.releve) html += '<div class="retro-pompe-todo">Relevez aussi la puissance, la tension et l\'intensité de la plaque.</div>';
            if (src) html += '<small class="retro-note">Valeurs relevées sur la photo de l\'audit (' + esc(src) + ').</small>';
        }
        p.out.innerHTML = html;
    }

    // Couleur des sous-fenêtres : plus foncée quand elle est ouverte (Oui), verte quand tout est renseigné,
    // grise quand l'équipement est absent.
    function updateWindows(fiche, fd, vals) {
        windows.forEach(function (w) {
            var visible = w.rows.filter(function (r) { return !R.itemHidden(fiche, r.item, vals); });
            var pres = w.g && w.g.presence ? vals[w.g.presence] : null;
            var absent = pres === "Non";
            var lignes = visible.filter(function (r) { return r.item.k === "ligne2"; });
            var autres = visible.filter(function (r) { return r.item.k !== "ligne2"; });
            var total = autres.length + (lignes.length ? 1 : 0);
            var done = autres.filter(function (r) { return R.itemFilled(fd, r.item); }).length +
                (lignes.length && lignes.some(function (r) { return R.itemFilled(fd, r.item); }) ? 1 : 0);
            var presenceOk = !w.g || !w.g.presence || pres === "Oui";
            var complete = !absent && presenceOk && total > 0 && done === total;
            if (w.level > 0 && w.g && !w.g.presence && !total) w.node.hidden = true;
            else if (w.level > 0 && !(R.groupHidden(fiche, w.g, vals))) w.node.hidden = false;
            w.node.classList.toggle("is-open", pres === "Oui");
            w.node.classList.toggle("is-complete", complete);
            w.node.classList.toggle("is-absent", absent);
            w.node.classList.toggle("is-todo", !complete && !absent && total > 0);
            if (w.counter) {
                w.counter.textContent = absent ? "absent" : (!total ? "" : (complete ? "✓ complet" : done + "/" + total));
            }
        });
    }

    function goTo(cell) {
        var node = panelEl.querySelector('[data-cell="' + cell + '"]');
        if (!node) return;
        var parentDetails = node.closest("details");
        if (parentDetails) parentDetails.open = true;
        node.scrollIntoView({ behavior: "smooth", block: "center" });
        node.classList.add("retro-flash");
        setTimeout(function () { node.classList.remove("retro-flash"); }, 1600);
    }

    function addActionFromConstat(fid, c) {
        var fiche = R.ficheDef(fid, data);
        var fd = R.ficheData(data, fid);
        var slot = null;
        fiche.items.forEach(function (it) {
            if (!slot && it.k === "action" && it.nature === "retro" && !(fd.vals[it.cell] || "").trim()) slot = it;
        });
        if (!slot) { status("Les 5 lignes d'action de rétro-commissioning sont déjà remplies.", "warn"); return; }
        // code de la liste TIPEE correspondant au constat, s'il existe et n'est pas déjà pris
        var cat = fiche.catalogue || {};
        var dejaPris = fiche.items.some(function (it) { return it.k === "action" && c.code && (fd.vals[it.cell] || "").indexOf(c.code + " ") === 0; });
        if (c.code && cat[c.code] && !dejaPris) fd.vals[slot.cell] = c.code + " - " + cat[c.code];
        else fd.vals[slot.cell] = "À traiter : " + c.label + " (constaté : " + c.valeur + ")";
        flushSave();
        selectTab(fid);
        goTo(slot.cell);
    }

    function updateIssues(an) {
        if (!issuesNode) return;
        var fid = currentTab;
        an = an || R.analyze(data, fid);
        var wasOpen = issuesNode.open;
        var nbAl = an.alertes.length + an.precisions.length;
        var cls = an.alertes.some(function (a) { return a.niv === "erreur"; }) ? "is-error" : (nbAl ? "is-warn" : "is-ok");
        issuesNode.className = "retro-issues module-detail-card " + cls;
        issuesNode.innerHTML = "";
        var sum = h("summary", "retro-issues-sum");
        sum.innerHTML = '<span class="retro-issues-title">Pour ne rien oublier</span>' +
            '<span class="retro-issues-count">' +
            (an.total ? an.done + "/" + an.total + " renseignés" : "rien à renseigner") +
            (nbAl ? " · " + nbAl + " point(s) à vérifier" : "") + '</span>';
        issuesNode.appendChild(sum);

        var bar = h("div", "retro-progress");
        var fill = h("div", "retro-progress-fill");
        fill.style.width = an.pct + "%";
        bar.appendChild(fill);
        issuesNode.appendChild(bar);

        function section(title, items, render) {
            if (!items.length) return;
            var s = h("div", "retro-issues-block");
            s.appendChild(h("h4", "", esc(title) + " (" + items.length + ")"));
            var ul = h("ul");
            items.forEach(function (x) { ul.appendChild(render(x)); });
            s.appendChild(ul);
            issuesNode.appendChild(s);
        }

        section("Incohérences possibles", an.alertes, function (a) {
            var li = h("li", "is-" + a.niv);
            li.innerHTML = (a.label ? "<b>" + esc(a.label) + "</b> — " : "") + esc(a.msg);
            if (a.cell) li.addEventListener("click", function () { goTo(a.cell); });
            return li;
        });
        section("Précisions demandées", an.precisions, function (p) {
            var li = h("li", "is-attention");
            li.innerHTML = "<b>" + esc(p.label) + "</b> — " + esc(p.msg);
            li.addEventListener("click", function () { goTo(p.cell); });
            return li;
        });
        section("Constats défavorables : une action est-elle prévue ?", an.constats, function (c) {
            var li = h("li", "is-constat");
            li.innerHTML = "<span><b>" + esc(c.label) + "</b> — " + esc(c.valeur) + "</span>";
            var b = btn("retro-mini-btn", "+ action", function (e) { e.stopPropagation(); addActionFromConstat(fid, c); });
            li.appendChild(b);
            li.querySelector("span").addEventListener("click", function () { goTo(c.cell); });
            return li;
        });
        var manques = an.manques.slice(0, 60);
        section("Champs à renseigner", manques, function (m) {
            var li = h("li", "is-manque", esc(m.label));
            li.addEventListener("click", function () { goTo(m.cell === "tableau" ? "" : m.cell); });
            return li;
        });
        if (an.manques.length > manques.length) {
            issuesNode.appendChild(h("p", "section-hint", "… et " + (an.manques.length - manques.length) + " autre(s)."));
        }
        if (!nbAl && !an.manques.length && !an.constats.length) {
            issuesNode.appendChild(h("p", "section-hint retro-ok", "Rien à signaler sur cette fiche."));
        }
        issuesNode.open = wasOpen;
    }

    /* =========================
       PHOTOS
    ========================= */

    function photoButton(fid, cell, label) {
        var lab = h("label", "retro-icon-btn retro-photo-btn");
        lab.title = "Ajouter une photo";
        lab.innerHTML = "📷";
        var input = h("input");
        input.type = "file";
        input.accept = "image/*";
        input.multiple = true;
        input.hidden = true;
        input.addEventListener("change", function () {
            var files = Array.prototype.slice.call(input.files || []);
            input.value = "";
            if (!files.length) return;
            status("Enregistrement de " + files.length + " photo(s)…");
            files.reduce(function (chain, f) {
                return chain.then(function () { return R.addPhoto(hotelIndex, data, fid, cell, f); });
            }, Promise.resolve()).then(function () {
                status("");
                refreshThumbsEverywhere();
                updateKpis();
                if (R.photoOrder(data).length > R.MAX_PHOTOS) {
                    status("Le modèle Excel n'a que " + R.MAX_PHOTOS + " emplacements photo : au-delà, les photos sont exportées mais sans emplacement.", "warn");
                }
            }).catch(function (e) { status("Photo non enregistrée : " + e.message, "error"); });
        });
        lab.appendChild(input);
        return lab;
    }

    function renderThumbs(fid, cell, container) {
        container.innerHTML = "";
        var fd = R.ficheData(data, fid);
        var refs = R.refsByPhoto(data);
        (fd.photos[cell] || []).forEach(function (id) {
            var meta = data.photos[id];
            if (!meta) return;
            var t = h("button", "retro-thumb");
            t.type = "button";
            t.innerHTML = '<img alt="Photo" src="' + meta.thumb + '"><b>' + (refs[id] ? "Réf. " + refs[id] : "Réf. –") + '</b>';
            t.addEventListener("click", function () { openLightbox(id); });
            container.appendChild(t);
        });
        container.hidden = !container.children.length;
    }

    function refreshThumbsEverywhere() {
        var nodes = panelEl.querySelectorAll(".retro-thumbs");
        Array.prototype.forEach.call(nodes, function (n) {
            if (SCHEMA.fiches.some(function (f) { return f.id === currentTab; })) renderThumbs(currentTab, n.dataset.cell, n);
        });
        if (currentTab === "photos") { panelEl.innerHTML = ""; renderPhotosTab(); }
    }

    var lightboxUrl = null;
    var lightbox = document.getElementById("retroLightbox");
    var lightboxImg = document.getElementById("retroLightboxImg");
    var lightboxCaption = document.getElementById("retroLightboxCaption");

    function openLightbox(id) {
        var meta = data.photos[id];
        if (!meta) return;
        lightboxPhoto = id;
        var fiche = R.ficheDef(meta.fiche, data);
        var ref = R.refsByPhoto(data)[id];
        document.getElementById("retroLightboxInfo").textContent =
            (ref ? "Réf. " + ref + " · " : "") + fiche.titre + " · " + R.labelOfCell(fiche, meta.cell);
        lightboxCaption.value = meta.legende || "";
        lightboxImg.src = meta.thumb;
        lightbox.classList.remove("hidden");
        R.getPhotoBlob(hotelIndex, id).then(function (blob) {
            if (!blob || lightboxPhoto !== id) return;
            if (lightboxUrl) URL.revokeObjectURL(lightboxUrl);
            lightboxUrl = URL.createObjectURL(blob);
            lightboxImg.src = lightboxUrl;
        });
    }

    function closeLightbox() {
        lightbox.classList.add("hidden");
        if (lightboxUrl) { URL.revokeObjectURL(lightboxUrl); lightboxUrl = null; }
        lightboxImg.removeAttribute("src");
        lightboxPhoto = null;
    }

    lightboxCaption.addEventListener("input", function () {
        if (lightboxPhoto && data.photos[lightboxPhoto]) {
            data.photos[lightboxPhoto].legende = lightboxCaption.value;
            scheduleSave();
        }
    });
    document.getElementById("retroLightboxClose").addEventListener("click", function () {
        closeLightbox();
        if (currentTab === "photos") { panelEl.innerHTML = ""; renderPhotosTab(); }
    });
    document.getElementById("retroLightboxDelete").addEventListener("click", function () {
        if (!lightboxPhoto) return;
        if (!confirm("Supprimer cette photo ?")) return;
        var id = lightboxPhoto;
        closeLightbox();
        R.removePhoto(hotelIndex, data, id).then(function () {
            refreshThumbsEverywhere();
            updateKpis();
        });
    });

    function renderPhotosTab() {
        var order = R.photoOrder(data);
        var card = h("div", "module-detail-card");
        card.innerHTML = '<h2 class="section-title">Photos (' + order.length + "/" + R.MAX_PHOTOS + ')</h2>' +
            '<p class="section-hint">Numérotation automatique : fiches dans l\'ordre des onglets, puis champs dans l\'ordre de la fiche. ' +
            'À l\'export, chaque photo est renommée <b>Réf<i>NN</i>_Fiche_Champ.jpg</b>, rangée dans le dossier <b>photos/</b>, et sa référence ' +
            '(« Réf. : 3 ») est ajoutée au commentaire du champ dans l\'Excel. Le modèle contient ' + R.MAX_PHOTOS + ' emplacements.</p>';
        if (order.length > R.MAX_PHOTOS) {
            card.appendChild(h("p", "retro-warn", (order.length - R.MAX_PHOTOS) + " photo(s) dépassent les " + R.MAX_PHOTOS + " emplacements du modèle."));
        }
        if (!order.length) {
            card.appendChild(h("p", "section-hint", "Aucune photo pour l'instant. Utilisez le bouton 📷 sur chaque fiche."));
        }
        var grid = h("div", "retro-photo-grid");
        order.forEach(function (p) {
            var meta = data.photos[p.id];
            var fiche = R.ficheDef(p.fiche, data);
            var item = h("div", "retro-photo-item" + (p.ref > R.MAX_PHOTOS ? " is-over" : ""));
            var im = h("button", "retro-photo-img");
            im.type = "button";
            im.innerHTML = '<img alt="Photo" src="' + meta.thumb + '"><b>Réf. ' + p.ref + '</b>';
            im.addEventListener("click", function () { openLightbox(p.id); });
            item.appendChild(im);
            var info = h("div", "retro-photo-info");
            info.innerHTML = "<b>" + esc(fiche.titre) + "</b><span>" + esc(R.labelOfCell(fiche, p.cell)) + "</span>";
            var cap = h("input");
            cap.type = "text";
            cap.placeholder = "Légende";
            cap.value = meta.legende || "";
            cap.addEventListener("input", function () { meta.legende = cap.value; scheduleSave(); });
            info.appendChild(cap);
            item.appendChild(info);
            grid.appendChild(item);
        });
        card.appendChild(grid);
        panelEl.appendChild(card);
    }

    /* =========================
       SYNTHÈSE
    ========================= */

    var SYN_FIELDS = [
        ["date", "Date de la vérification", "date"],
        ["acteur", "Acteur concerné", "text"],
        ["description", "État constaté — description", "area"],
        ["derive", "Constat de dérive sur le site", "area"],
        ["cause", "Cause possible du problème", "area"],
        ["action", "Action à mener", "area"],
        ["impactInstallation", "Impact sur l'installation", "area"],
        ["acteurAction", "Acteur concerné (résolution)", "text"],
        ["dateResolution", "Date de résolution", "date"],
        ["impactEconomie", "Impact sur l'économie d'énergie", "text"]
    ];

    function renderSynthese() {
        var syn = SCHEMA.synthese;

        // actions recensées par les fiches
        var actions = R.allActions(data);
        var card = h("div", "module-detail-card");
        card.innerHTML = '<h2 class="section-title">Actions recensées par l\'audit (' + actions.length + ')</h2>' +
            '<p class="section-hint">Reprises automatiquement des fiches : à l\'export, elles sont ajoutées à la suite du tableau de synthèse de l\'Excel ' +
            '(colonnes Lot, Point de vérification, Action à mener).</p>';
        if (!actions.length) {
            card.appendChild(h("p", "section-hint", "Aucune action saisie pour l'instant. Elles se saisissent en bas de chaque fiche."));
        } else {
            var ul = h("ul", "retro-actions-list");
            actions.forEach(function (a) {
                var li = h("li");
                li.innerHTML = '<span class="retro-tag ' + (a.nature === "retro" ? "is-retro" : "is-mde") + '">' +
                    (a.nature === "retro" ? "Rétro-commissioning" : "MDE") + '</span><b>' + esc(a.titre) + '</b> — ' + esc(a.texte);
                li.addEventListener("click", function () { selectTab(a.fiche); setTimeout(function () { goTo(a.cell); }, 50); });
                ul.appendChild(li);
            });
            card.appendChild(ul);
        }
        panelEl.appendChild(card);

        // points de vérification prédéfinis
        var pts = h("div", "module-detail-card");
        var vus = Object.keys(data.synthese.vus).filter(function (k) { return data.synthese.vus[k]; }).length;
        pts.innerHTML = '<h2 class="section-title">Points de vérification (' + vus + "/" + syn.points.length + ' vérifiés)</h2>' +
            '<p class="section-hint">Les 27 points du tableau « Synthèse » du modèle. Cochez « Point vérifié » quand c\'est fait ; ' +
            'ne remplissez que ce qui est utile (un point conforme peut rester vide).</p>';
        var lastLot = "";
        syn.points.forEach(function (pt) {
            if (pt.lot !== lastLot) {
                pts.appendChild(h("h3", "retro-sub", esc(pt.lot)));
                lastLot = pt.lot;
            }
            var saisie = data.synthese.points[pt.ligne] || (data.synthese.points[pt.ligne] = {});
            var d = h("details", "retro-point");
            var filled = SYN_FIELDS.some(function (f) { return (saisie[f[0]] || "").toString().trim(); });
            if (filled) d.classList.add("has-values");
            var sm = h("summary", "retro-point-sum");
            sm.innerHTML = '<span class="retro-point-title">' + (pt.numero ? "<i>" + esc(pt.numero) + "</i> " : "") + esc(pt.point) + '</span>' +
                '<span class="retro-point-state"></span>';
            d.appendChild(sm);
            function paintState() {
                var f2 = SYN_FIELDS.some(function (f) { return (saisie[f[0]] || "").toString().trim(); });
                d.classList.toggle("has-values", f2);
                sm.querySelector(".retro-point-state").textContent = data.synthese.vus[pt.ligne] ? "✓ vérifié" : (f2 ? "saisi" : "");
            }
            if (pt.vigilance) d.appendChild(h("p", "section-hint retro-vigilance", esc(pt.vigilance)));
            var vu = h("label", "retro-switch");
            var vcb = h("input");
            vcb.type = "checkbox";
            vcb.checked = !!data.synthese.vus[pt.ligne];
            vcb.addEventListener("change", function () {
                if (vcb.checked) data.synthese.vus[pt.ligne] = true; else delete data.synthese.vus[pt.ligne];
                paintState();
                scheduleSave();
            });
            vu.appendChild(vcb);
            vu.appendChild(h("span", "", "Point vérifié"));
            d.appendChild(vu);
            var grid = h("div", "retro-point-fields");
            SYN_FIELDS.forEach(function (f) {
                var g = h("div", "field-group");
                g.appendChild(h("label", "", esc(f[1])));
                var inp;
                if (f[2] === "area") { inp = h("textarea"); inp.rows = 2; }
                else { inp = h("input"); inp.type = f[2] === "date" ? "date" : "text"; }
                inp.value = saisie[f[0]] || "";
                inp.addEventListener("input", function () {
                    if (inp.value) saisie[f[0]] = inp.value; else delete saisie[f[0]];
                    paintState();
                    scheduleSave();
                });
                g.appendChild(inp);
                grid.appendChild(g);
            });
            d.appendChild(grid);
            paintState();
            pts.appendChild(d);
        });
        panelEl.appendChild(pts);
    }

    /* =========================
       EXPORT
    ========================= */

    function renderExport() {
        var an = R.analyzeAll(data);
        var card = h("div", "module-detail-card");
        card.innerHTML = '<h2 class="section-title">Export pour Bungalow 2</h2>' +
            '<p class="section-hint">Le fichier <b>JSON</b> contient, cellule par cellule, ce qu\'il faut écrire dans le modèle Excel ' +
            '(« Outil_RC »). Déposez-le dans l\'artefact Bungalow 2 avec le dossier <b>photos/</b> : l\'Excel final est généré, ' +
            'avec la synthèse, les fiches et les photos à leur emplacement.</p>';

        var list = h("div", "retro-export-list");
        SCHEMA.fiches.forEach(function (f) {
            var concernee = R.isConcernee(data, f.id);
            var a = an[f.id];
            var row = h("button", "retro-export-row" + (concernee ? "" : " is-off"));
            row.type = "button";
            var errs = a.alertes.filter(function (x) { return x.niv === "erreur"; }).length;
            var info = !concernee ? "non retenue" : (a.done + "/" + a.total + " renseignés" +
                (a.alertes.length + a.precisions.length ? " · " + (a.alertes.length + a.precisions.length) + " à vérifier" : "") +
                (a.nbRetro + a.nbMde ? " · " + (a.nbRetro + a.nbMde) + " action(s)" : ""));
            row.innerHTML = '<span class="retro-export-name">' + esc(f.titre) + '</span><span class="retro-export-info' + (errs ? " is-error" : "") + '">' + esc(info) + '</span>';
            row.addEventListener("click", function () { selectTab(f.id); });
            list.appendChild(row);
        });
        card.appendChild(list);

        var vus = Object.keys(data.synthese.vus).filter(function (k) { return data.synthese.vus[k]; }).length;
        var notes = [];
        if (!data.meta.agent) notes.push("L'agent de rétro-commissionnement n'est pas renseigné (en haut de page).");
        if (!data.meta.dateVisite) notes.push("La date de la visite n'est pas renseignée.");
        if (!SCHEMA.fiches.some(function (f) { return R.isConcernee(data, f.id); })) notes.push("Aucune fiche n'est retenue : l'Excel sortirait vide.");
        if (vus < SCHEMA.synthese.points.length) notes.push((SCHEMA.synthese.points.length - vus) + " point(s) de la synthèse ne sont pas marqués « vérifié ».");
        var nbPh = R.photoOrder(data).length;
        if (nbPh > R.MAX_PHOTOS) notes.push((nbPh - R.MAX_PHOTOS) + " photo(s) au-delà des " + R.MAX_PHOTOS + " emplacements du modèle.");
        if (notes.length) {
            var n = h("div", "retro-export-notes");
            n.innerHTML = "<h4>À vérifier avant d'exporter</h4><ul>" + notes.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
            card.appendChild(n);
        }

        var b1 = btn("primary-button retro-export-btn", "Exporter le dossier complet (JSON + photos)", function () { doExport(true, b1); });
        var b2 = btn("secondary-button retro-export-btn", "Exporter le JSON seul", function () { doExport(false, b2); });
        card.appendChild(b1);
        card.appendChild(b2);
        panelEl.appendChild(card);
    }

    function exportBaseName() {
        var ref = R.hotelRef(hotelIndex);
        var slug = (ref ? ref.nom : "hotel").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
            .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
        return "RC_" + slug + "_" + (data.meta.dateVisite || today());
    }

    function doExport(withPhotos, button) {
        flushSave();
        var base = exportBaseName();
        var out = R.buildExport(hotelIndex, data);
        var text = JSON.stringify(out.json, null, 1);
        var jsonBlob = new Blob([text], { type: "application/json" });
        button.disabled = true;
        status("Export en cours…");

        var job;
        if (!withPhotos) {
            job = BackupManager.exportFile(base + ".json", jsonBlob);
        } else {
            job = BackupManager.exportZipFile(base + ".zip", function (zip) {
                return zip.addText("retro.json", text).then(function () {
                    return out.photoJobs.reduce(function (chain, p, i) {
                        return chain.then(function () {
                            status("Écriture des photos (" + (i + 1) + "/" + out.photoJobs.length + ")…");
                            return R.getPhotoBlob(hotelIndex, p.id).then(function (blob) {
                                if (blob) return zip.addBlob(p.path, blob);
                            });
                        });
                    }, Promise.resolve());
                });
            });
        }

        job.then(function (delivery) {
            var where = delivery && delivery.downloads ? " dans Téléchargements" : "";
            status("Export terminé" + where + " : " + base + (withPhotos ? ".zip (retro.json + " + out.photoJobs.length + " photo(s))" : ".json"), "ok");
        }).catch(function (e) {
            console.error(e);
            status("Échec de l'export : " + (e && e.message ? e.message : e), "error");
        }).then(function () { button.disabled = false; });
    }

    /* =========================
       DÉMARRAGE
    ========================= */

    var last = R.getCurrentHotel();
    if (last !== "" && R.hotelRef(last)) {
        openHotel(last);
    } else {
        renderPicker();
    }

})();
