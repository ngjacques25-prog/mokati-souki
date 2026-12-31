/* MOKATI SOUKI — application autonome, portée depuis index.tsx (React / TanStack). */
(() => {
  "use strict";

  const IMG = {
    hero: "images/hero-braids.jpg",
    family: "images/family-afro.jpg",
    girl: "images/kid-girl-braids.jpg",
    boy: "images/kid-boy-fade.jpg",
    woman: "images/style-knotless.jpg",
    man: "images/style-fade-man.jpg",
  };
  const SPECIALTIES = ["Tresses", "Locks", "Perruques", "Barber / coupes homme", "Coloration", "Soins naturels"];
  const OTHER = "Autre ville";
  const CITIES = ["Paris", "Île-de-France", "Lyon", OTHER];
  const PEOPLE = ["Femmes", "Hommes", "Filles", "Garçons"];
  const CONTACT = "mokatisouki@gmail.com";

  /* ---------- Base de données en ligne (Supabase) ----------
     À remplir avec Project URL et la clé « publishable » (ou « anon ») :
     Supabase > Project Settings > API. Cette clé est faite pour être publique ;
     la sécurité vient des règles du fichier supabase/schema.sql (ajout seulement).
     Tant que ces deux valeurs sont vides, l'application garde l'envoi par e-mail. */
  const SUPABASE_URL = "https://thtmiofjzoybcbtluesk.supabase.co";
  const SUPABASE_KEY = "sb_publishable_WAVcBemB-LrrE8R9tUo6cw_6SU-FYov";
  const TABLES = { client: "liste_attente", coiffeur: "candidatures_fondateurs" };
  const COLUMNS = {
    client: ["prenom", "email", "ville", "pour", "specialite"],
    coiffeur: ["prenom", "nom", "email", "telephone", "specialite", "ville", "instagram"],
  };
  async function sendOnline(entry) {
    if (!SUPABASE_URL || !SUPABASE_KEY) return false;
    const row = { consentement: true };
    for (const k of COLUMNS[entry.type]) if (entry[k]) row[k] = entry[k];
    try {
      const res = await fetch(`${SUPABASE_URL.replace(/\/+$/, "")}/rest/v1/${TABLES[entry.type]}`, {
        method: "POST",
        headers: { apikey: SUPABASE_KEY, "Content-Type": "application/json", Prefer: "return=minimal" },
        body: JSON.stringify(row),
        // Au bout de 10 secondes sans réponse, on abandonne : l'e-mail de secours est alors proposé.
        signal: AbortSignal.timeout ? AbortSignal.timeout(10000) : undefined,
      });
      // 409 : cet e-mail est déjà enregistré (règle « un e-mail, une inscription » de la base).
      return res.ok ? "ok" : res.status === 409 ? "doublon" : false;
    } catch { return false; }
  }
  const EMAIL = '<a href="mailto:mokatisouki@gmail.com">mokatisouki@gmail.com</a>';

  const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
  const ICON = {
    home: svg('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>'),
    scissors: svg('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>'),
    list: svg('<path d="m3 6 1.5 1.5L7 5M3 17l1.5 1.5L7 16M11 6h10M11 12h10M11 18h10"/>'),
    search: svg('<circle cx="11" cy="11" r="7"/><path d="m21 21-5-5"/>'),
    arrow: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    back: svg('<path d="m15 18-6-6 6-6"/>'),
    image: svg('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-4-4L6 21"/>'),
    check: svg('<path d="m5 12 5 5L20 7"/>'),
  };

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
  const $ = (sel, root = document) => root.querySelector(sel);

  /* ---------- Données (navigateur de cet appareil uniquement) ---------- */
  const KEY = "mokati-inscriptions";
  const load = () => {
    try {
      const v = JSON.parse(localStorage.getItem(KEY));
      // Une entrée abîmée est ignorée au lieu de bloquer la page.
      return Array.isArray(v) ? v.filter((e) => e && typeof e.id === "string" && Object.hasOwn(FORMS, e.type)) : [];
    } catch { return []; }
  };
  // Brouillon : conservé le temps de l'onglet, effacé après l'enregistrement.
  const draft = {
    get(type) { try { return JSON.parse(sessionStorage.getItem("mokati-brouillon-" + type)) || {}; } catch { return {}; } },
    set(type, v) { try { v ? sessionStorage.setItem("mokati-brouillon-" + type, JSON.stringify(v)) : sessionStorage.removeItem("mokati-brouillon-" + type); } catch { /* stockage bloqué */ } },
  };
  const save = (list) => {
    try { localStorage.setItem(KEY, JSON.stringify(list)); return true; } catch { return false; }
  };

  /* ---------- Formulaires ---------- */
  const FORMS = {
    client: {
      title: "Formulaire d'inscription",
      button: "Rejoindre la liste",
      subject: "Inscription à la liste d'attente MOKATI SOUKI",
      fields: [
        { id: "prenom", label: "Prénom", auto: "given-name", req: "Indique ton prénom." },
        { id: "email", label: "E-mail", type: "email", auto: "email", req: "Indique ton e-mail." },
        { id: "ville", label: "Ville", options: CITIES, req: "Choisis ta ville." },
        { id: "autreVille", label: "Quelle ville ?", auto: "address-level2", when: "ville", req: "Indique ta ville." },
        { id: "pour", label: "Pour qui ?", multi: PEOPLE },
        { id: "specialite", label: "Coiffure recherchée", options: SPECIALTIES },
      ],
    },
    coiffeur: {
      title: "Candidature fondateur·rice",
      button: "Envoyer ma candidature",
      subject: "Candidature coiffeur fondateur MOKATI SOUKI",
      fields: [
        { id: "prenom", label: "Prénom", auto: "given-name", req: "Indique ton prénom." },
        { id: "nom", label: "Nom", auto: "family-name", req: "Indique ton nom." },
        { id: "email", label: "E-mail", type: "email", auto: "email", req: "Indique ton e-mail." },
        { id: "telephone", label: "Téléphone", type: "tel", auto: "tel" },
        { id: "specialite", label: "Spécialité", options: SPECIALTIES, req: "Choisis ta spécialité." },
        { id: "ville", label: "Ville", options: CITIES, req: "Choisis ta ville." },
        { id: "autreVille", label: "Quelle ville ?", auto: "address-level2", when: "ville", req: "Indique ta ville." },
        { id: "instagram",label: "Instagram ou autre réseau" },
      ],
    },
  };

  function formHtml(type, preset = {}) {
    const f = FORMS[type];
    return `<section class="section"><h2>${f.title}</h2><div class="card" id="formbox"><form novalidate data-form="${type}">
      <p class="small">Tous les champs sont obligatoires, sauf mention « facultatif ».</p>
      ${f.fields.map((x) => {
        if (x.multi) return `<fieldset id="f-${x.id}"><legend>${x.label} <i>(facultatif)</i></legend><div class="picks">${x.multi.map((o) => `<label class="check"><input type="checkbox" name="${x.id}" value="${o}"${preset[x.id] === o ? " checked" : ""}><span>${o}</span></label>`).join("")}</div><p class="err" id="e-${x.id}"></p></fieldset>`;
        const attrs = `id="f-${x.id}" name="${x.id}" aria-describedby="e-${x.id}"${x.req ? " required" : ""}`;
        const control = x.options
          ? `<select ${attrs}><option value="">Choisir…</option>${x.options.map((o) => `<option${preset[x.id] === o ? " selected" : ""}>${o}</option>`).join("")}</select>`
          : `<input ${attrs} type="${x.type || "text"}" autocomplete="${x.auto || "off"}" maxlength="120">`;
        return `<div id="w-${x.id}"${x.when ? " hidden" : ""}><label for="f-${x.id}">${x.label}${x.req ? "" : " <i>(facultatif)</i>"}</label>${control}<p class="err" id="e-${x.id}"></p></div>`;
      }).join("")}
      <div class="hp" aria-hidden="true"><label for="f-site">Ne pas remplir</label><input id="f-site" name="site" type="text" tabindex="-1" autocomplete="off"></div>
      <div><label class="check"><input type="checkbox" id="f-accord" name="accord" required aria-describedby="e-accord"><span>J'accepte d'être recontacté·e pour le lancement. <a href="#/confidentialite">Confidentialité</a></span></label><p class="small">Tu as moins de 15 ans ? Demande à un parent de s'inscrire pour toi.</p><p class="err" id="e-accord"></p></div>
      <div><p class="err" id="e-form" role="alert"></p><button class="btn wide" type="submit">${f.button}</button></div>
    </form></div></section>`;
  }

  const read = (form, x) => x.multi
    ? [...form.querySelectorAll(`[name="${x.id}"]:checked`)].map((i) => i.value).join(", ")
    : form.elements[x.id].value.trim();
  const EMAIL_OK = /^[\p{L}\d_%+'-]+(\.[\p{L}\d_%+'-]+)*@([\p{L}\d]([\p{L}\d-]*[\p{L}\d])?\.)+\p{L}{2,}$/iu;
  const phoneOk = (v) => /^\+?[\d\s.()-]+$/.test(v) && /^\d{8,15}$/.test(v.replace(/\D/g, ""));

  function bindForm(params) {
    const form = $("form[data-form]");
    if (!form) return;
    const type = form.dataset.form;
    const conf = FORMS[type];
    // Lien « Commencer avec mon prénom » : va au champ sans changer de page.
    document.querySelectorAll("[data-goto]").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      const field = document.getElementById(a.dataset.goto);
      field?.scrollIntoView({ block: "center" });
      field?.focus({ preventScroll: true });
    }));

    const sync = () => {
      for (const x of conf.fields) if (x.when) $(`#w-${x.id}`).hidden = form.elements[x.when].value !== OTHER;
      if (type === "coiffeur") updateProfile(form);
    };
    const saved = draft.get(type);
    for (const x of conf.fields) {
      if (params.has(x.id) || typeof saved[x.id] !== "string") continue;
      if (x.multi) form.querySelectorAll(`[name="${x.id}"]`).forEach((i) => { i.checked = saved[x.id].split(", ").includes(i.value); });
      else form.elements[x.id].value = saved[x.id];
    }
    sync();

    form.addEventListener("input", () => {
      sync();
      draft.set(type, Object.fromEntries(conf.fields.map((x) => [x.id, read(form, x)])));
    });

    form.addEventListener("submit", async (ev) => {
      ev.preventDefault();
      const button = form.querySelector('button[type="submit"]');
      if (button.disabled) return;
      // Piège à robots : ce champ est invisible pour les humains. S'il est rempli, on n'envoie rien.
      if (form.elements.site.value) { form.innerHTML = '<p class="lead">Merci !</p>'; return; }
      const entry = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), type, date: new Date().toISOString() };
      const errors = {};
      for (const x of conf.fields) {
        if (x.when && form.elements[x.when].value !== OTHER) continue;
        const v = read(form, x);
        entry[x.id] = v;
        if (x.req && !v) errors[x.id] = x.req;
      }
      entry.email = entry.email.toLowerCase();
      if (!errors.email && !EMAIL_OK.test(entry.email)) errors.email = "Cet e-mail n'est pas valide. Exemple : nom@mail.fr";
      if (entry.telephone && !phoneOk(entry.telephone)) errors.telephone = "Ce numéro n'est pas valide. Exemple : 06 12 34 56 78";
      if (!form.elements.accord.checked) errors.accord = "Coche cette case pour continuer.";
      if (entry.autreVille) entry.ville = entry.autreVille;
      delete entry.autreVille;
      if (entry.instagram) entry.instagram = entry.instagram.replace(/^@+/, "");

      // Un e-mail déjà inscrit met à jour l'inscription existante.
      const all = load();
      const list = all.filter((e) => !(e.type === type && e.email === entry.email));
      const updated = list.length < all.length;

      for (const id of [...conf.fields.map((x) => x.id), "accord"]) {
        $(`#e-${id}`).textContent = errors[id] || "";
        $(`#f-${id}`).setAttribute("aria-invalid", errors[id] ? "true" : "false");
      }
      const order = [...conf.fields.map((x) => x.id), "accord"];
      const wrong = order.filter((id) => errors[id]);
      $("#e-form").textContent = wrong.length ? `${wrong.length} ${wrong.length > 1 ? "champs sont" : "champ est"} à corriger.` : "";
      if (wrong.length) { $(`#f-${wrong[0]}`).focus(); return; }

      // Envoi en ligne d'abord. En cas d'échec, on garde l'ancienne méthode (copie locale + e-mail).
      button.disabled = true;
      const label = button.textContent;
      button.textContent = "Envoi en cours…";
      const sent = await sendOnline(entry);
      button.disabled = false;
      button.textContent = label;
      if (sent) {
        draft.set(type, null);
        showSent(entry, sent === "doublon");
        return;
      }
      const stored = save([...list, entry]);
      if (stored) draft.set(type, null);
      showDone(entry, conf, stored, updated);
    });
  }

  const LABELS = { prenom: "Prénom", nom: "Nom", email: "E-mail", telephone: "Téléphone", ville: "Ville", pour: "Pour", specialite: "Spécialité", instagram: "Réseau" };

  // Inscription bien reçue par la base en ligne : rien d'autre à faire, rien n'est gardé sur l'appareil.
  function showSent(entry, already) {
    const box = $("#formbox");
    box.innerHTML = `<div class="done" tabindex="-1">
      <h3>${already ? `${esc(entry.prenom)}, tu es déjà inscrit·e` : `Merci ${esc(entry.prenom)}, c'est noté`}</h3>
      <p class="lead">${already
        ? `Nous avons déjà ${entry.type === "coiffeur" ? "une candidature" : "une inscription"} avec l'e-mail ${esc(entry.email)}. Pas besoin de recommencer : nous te recontacterons.`
        : entry.type === "coiffeur"
        ? "Ta candidature de coiffeur·se fondateur·rice est bien arrivée. Nous te recontactons très vite."
        : "Tu es sur la liste d'attente. Nous te préviendrons dès que la réservation ouvrira près de chez toi."}</p>
      <p class="note">Une question ou une correction ? Écris-nous à ${CONTACT}.</p>
      <a class="pill" href="#/">Retour à l'accueil</a></div>`;
    box.firstElementChild.focus();
  }

  // Sans serveur, la demande n'arrive chez MOKATI SOUKI que si la personne envoie l'e-mail préparé.
  function showDone(entry, conf, stored, updated) {
    const recap = Object.entries(LABELS).filter(([k]) => entry[k]).map(([k, l]) => `${l} : ${entry[k]}`).join("\r\n");
    const mail = `mailto:${CONTACT}?subject=${encodeURIComponent(conf.subject)}&body=${encodeURIComponent(recap)}`;
    const box = $("#formbox");
    box.innerHTML = `<div class="done" tabindex="-1">
      <h3>Merci ${esc(entry.prenom)}, plus qu'une étape</h3>
      <p class="lead">Envoie-nous l'e-mail préparé ci-dessous. Sans cet envoi, nous ne recevrons pas ta demande.</p>
      <pre id="recap">${esc(recap)}</pre>
      <a class="btn wide" href="${esc(mail)}">Envoyer par e-mail</a>
      <div class="row"><button class="btn alt" type="button" id="copy">Copier le texte</button>${stored ? '<button class="btn alt" type="button" id="cancel">Effacer mes infos</button>' : ""}</div>
      <p class="small" id="copied" role="status"></p>
      <p class="note">Pas de messagerie sur cet appareil ? Copie le texte et envoie-le à ${CONTACT}.<br>${stored ? `${updated ? "Ton inscription précédente a été mise à jour" : "Une copie est gardée"} sur cet appareil.` : "Cet appareil n'a pas pu garder de copie : envoie l'e-mail maintenant."}</p></div>`;
    $("#copy").addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(recap);
        $("#copied").textContent = "Texte copié.";
      } catch {
        getSelection().selectAllChildren($("#recap"));
        $("#copied").textContent = "Texte sélectionné : copie-le avec Ctrl + C.";
      }
    });
    $("#cancel")?.addEventListener("click", () => {
      if (!confirm("Effacer tes informations de cet appareil ?")) return;
      save(load().filter((e) => e.id !== entry.id));
      render();
      scrollTo(0, 0);
      $("#app").focus({ preventScroll: true });
    });
    box.firstElementChild.focus();
  }

  function updateProfile(form) {
    const val = (id) => form.elements[id].value.trim();
    $("#p-name").textContent = val("prenom") || "Ton prénom";
    $("#p-spec").textContent = val("specialite") || "Ta spécialité";
    $("#p-city").textContent = (val("ville") === OTHER ? val("autreVille") : val("ville")) || "Ta ville";
    $("#p-avatar").textContent = ([...val("prenom")][0] || "M").toUpperCase();
  }

  /* ---------- Pages ---------- */
  const home = () => `
    <header>
      <div class="hero">
        <img src="${IMG.hero}" alt="Femme afro aux tresses">
        <div class="logo"><b>M</b>Mokati Souki</div>
        <h1>Le plus grand salon de coiffure du monde… sans salon</h1>
      </div>
      <p class="intro">Bientôt : réserve ton coiffeur afro près de chez toi en 3 clics, à domicile ou en salon. Paris, Île-de-France et Lyon.</p>
      <a class="cta dark" href="#/fondateurs"><span class="ico">${ICON.scissors}</span><span class="txt"><strong>Je suis coiffeur·se</strong><span>Deviens fondateur</span></span>${ICON.arrow}</a>
      <a class="cta" href="#/liste-attente"><span class="ico">${ICON.search}</span><span class="txt"><strong>Je cherche un·e coiffeur·se</strong><span>Rejoins la liste d'attente</span></span>${ICON.arrow}</a>
    </header>
    <section class="section"><h2>Spécialités</h2>
      <ul class="chips">${SPECIALTIES.map((s) => `<li><a class="chip" href="#/liste-attente?specialite=${encodeURIComponent(s)}">${s}</a></li>`).join("")}</ul>
    </section>
    <section class="section"><div class="titleline"><h2>Comment ça marchera</h2><span class="tag">Bientôt</span></div>
      <ol class="steps">
        <li><b>1</b><span>Choisis ta coiffure<small>Tresses, locks, perruques, barber…</small></span></li>
        <li><b>2</b><span>Trouve ton coiffeur·se<small>Près de chez toi, à domicile ou en salon</small></span></li>
        <li><b>3</b><span>Réserve<small>En quelques clics</small></span></li>
      </ol>
    </section>
    <section class="section"><p class="eyebrow">Toute la famille</p><h2>Pensé pour chacun·e</h2>
      <p class="small">Femmes, hommes, enfants : tous les cheveux afro.</p>
      <div class="grid2">${[
        [IMG.woman, "Femmes", "Tresses · Perruques"],
        [IMG.man, "Hommes", "Barber · Coupes"],
        [IMG.girl, "Filles", "Tresses · Perles"],
        [IMG.boy, "Garçons", "Coupes enfant"],
      ].map(([src, l, t]) => `<a class="tile" href="#/liste-attente?pour=${encodeURIComponent(l)}"><img src="${src}" alt="Coiffure afro pour ${l.toLowerCase()}" loading="lazy"><div><b>${l}</b><span>${t}</span></div></a>`).join("")}</div>
      <div class="family"><img src="${IMG.family}" alt="Famille afro souriante" loading="lazy">
        <div><h3>Toute la famille, bientôt au même endroit</h3><a class="pill" href="#/liste-attente">Rejoins la liste ${ICON.arrow}</a></div>
      </div>
    </section>`;

  const founders = () => `<div class="page">
    <p class="eyebrow">Coiffeurs & coiffeuses</p>
    <h1>Rejoins les 50 coiffeurs fondateurs MOKATI SOUKI</h1>
    <p class="lead">Concentre-toi sur ton talent. MOKATI SOUKI s'occupera du reste : visibilité, réservations, fidélisation de ta clientèle (bientôt).</p>
    <section class="section"><h2>Vois ton profil prendre forme</h2>
      <p class="small">Remplis le formulaire plus bas : ton prénom, ta spécialité et ta ville s'affichent ici en direct. <a href="#f-prenom" data-goto="f-prenom">Commencer avec mon prénom</a></p>
      <div class="card profile"><span class="tag">Exemple — aperçu</span>
        <div class="head"><div class="avatar" id="p-avatar" aria-hidden="true">M</div>
          <div><p class="name" id="p-name">Ton prénom</p><p class="small meta"><span id="p-spec">Ta spécialité</span><span id="p-city">Ta ville</span></p></div></div>
        <div class="folio" aria-hidden="true">${`<div>${ICON.image}</div>`.repeat(3)}</div><p class="small">Ton portfolio ici</p>
        <p class="small badges-title">Badges bientôt disponibles</p>
        <div class="badges">${["Expert Tresses", "Expert Locks", "Expert Barber", "Coiffeur Certifié MOKATI SOUKI"].map((b) => `<span>${b}</span>`).join("")}</div>
      </div>
    </section>
    <section class="section"><h2>Ce qui reste à toi</h2>
      <ul class="steps">
        <li><b>1</b><span>Tes prix et tes créneaux<small>C'est toi qui les fixes.</small></span></li>
        <li><b>2</b><span>Ta clientèle<small>Tes clients restent les tiens : aucune commission sur les clients que tu amènes toi-même. MOKATI SOUKI se rémunère seulement sur les nouveaux clients qu'il t'apporte.</small></span></li>
        <li><b>3</b><span>Candidater est gratuit<small>Sans engagement : on en parle ensemble avant le lancement.</small></span></li>
      </ul>
    </section>
    <section class="section"><div class="titleline"><h2>L'offre fondateur</h2><span class="tag">50 places</span></div>
      <ul class="steps">
        <li><b>1</b><span>Badge Fondateur<small>Affiché sur ton profil, pour toujours.</small></span></li>
        <li><b>2</b><span>Mis en avant au lancement<small>Ton profil parmi les premiers que verront les clients.</small></span></li>
        <li><b>3</b><span>Tes avantages fondateur à vie<small>Ils restent les tiens, même quand MOKATI SOUKI grandira.</small></span></li>
        <li><b>4</b><span>Ta page MOKATI à partager<small>Bientôt : un lien à mettre dans ta bio Instagram pour que tes clients réservent directement.</small></span></li>
      </ul>
    </section>${formHtml("coiffeur")}</div>`;

  const waitlist = (params) => `<div class="page">
    <p class="eyebrow">Clients</p><h1>Rejoins la liste d'attente</h1>
    <p class="lead">Sois parmi les premier·e·s prévenu·e·s quand tu pourras réserver ton coiffeur afro à Paris, en Île-de-France ou à Lyon.</p>
    ${formHtml("client", { specialite: params.get("specialite"), pour: params.get("pour") })}</div>`;

  function entries() {
    const list = load();
    const group = (type, title) => {
      const rows = list.filter((e) => e.type === type).reverse();
      return `<section class="section"><h2>${title} (${rows.length})</h2>${rows.length ? rows.map((e) => `<div class="entry"><div>
        <b>${esc([e.prenom, e.nom].filter(Boolean).join(" "))}</b><br>${esc(e.email)}<br>
        <span class="small">${esc([e.ville, e.pour, e.specialite, e.telephone, e.instagram].filter(Boolean).join(" · "))}</span></div>
        <button type="button" data-del="${esc(e.id)}" aria-label="Supprimer ${esc(e.prenom)}">Supprimer</button></div>`).join("") : '<p class="small">Aucune inscription pour le moment.</p>'}</section>`;
    };
    return `<div class="page"><p class="eyebrow">Suivi</p><h1>Inscriptions</h1>
      <p class="lead">Seulement les inscriptions qui n'ont pas pu partir en ligne depuis cet appareil. Toutes les autres sont dans Supabase (Table Editor). Cette page n'est pas protégée par un mot de passe.</p>
      ${list.length ? '<div class="row"><button class="btn" id="csv" type="button">Exporter pour Excel (CSV)</button><button class="btn alt" id="wipe" type="button">Tout effacer</button></div>' : ""}
      ${group("client", "Liste d'attente")}${group("coiffeur", "Coiffeurs fondateurs")}</div>`;
  }

  function bindEntries() {
    document.querySelectorAll("[data-del]").forEach((b) => b.addEventListener("click", () => {
      if (!confirm("Supprimer cette inscription ? Cette action est définitive.")) return;
      save(load().filter((e) => e.id !== b.dataset.del));
      render();
    }));
    $("#wipe")?.addEventListener("click", () => {
      if (!confirm(`Effacer les ${load().length} inscriptions de cet appareil ? Cette action est définitive.`)) return;
      save([]);
      render();
    });
    $("#csv")?.addEventListener("click", () => {
      // L'apostrophe empêche Excel d'interpréter une saisie comme une formule.
      const cell = (v) => { v = String(v ?? ""); return `"${(/^[=+\-@\t\r]/.test(v) ? "'" + v : v).replace(/"/g, '""')}"`; };
      // Forme ="06…" : Excel garde le zéro initial. Seuls les chiffres et le + sont conservés.
      const phone = (v) => { v = String(v ?? "").replace(/[^\d+]/g, ""); return v ? `"=""${v}"""` : '""'; };
      const when = (v) => { const d = new Date(v); return isNaN(d) ? "" : d.toLocaleString("fr-FR"); };
      const keys = Object.keys(LABELS);
      const text = "﻿" + [["Date", "Type", ...Object.values(LABELS)].map(cell).join(";"),
        ...load().map((e) => [cell(when(e.date)), cell(e.type), ...keys.map((k) => (k === "telephone" ? phone : cell)(e[k]))].join(";"))].join("\r\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([text], { type: "text/csv;charset=utf-8" }));
      a.download = "inscriptions-mokati-souki.csv";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    });
  }

  const legal = (title, sections) => `<article class="page legal"><p class="eyebrow">Informations</p><h1>${title}</h1>
    ${sections.map(([h, ...ps]) => `<section><h2>${h}</h2>${ps.map((p) => `<p>${p}</p>`).join("")}</section>`).join("")}</article>`;

  const ROUTES = {
    "/": { title: "Le plus grand salon de coiffure du monde… sans salon", view: home },
    "/fondateurs": { title: "Coiffeurs fondateurs", view: founders, bind: bindForm },
    "/liste-attente": { title: "Liste d'attente", view: waitlist, bind: bindForm },
    "/inscriptions": { title: "Inscriptions", view: entries, bind: bindEntries },
    "/mentions-legales": { title: "Mentions légales", view: () => legal("Mentions légales", [
      ["Éditeur", "Jacques Nguenguema, entrepreneur individuel (EI), sous le nom commercial MOKATI SOUKI", "SIREN : 134 391 713 (immatriculation au registre du commerce et des sociétés de Paris en cours)", "Code APE : 63.12Z — Portails Internet", "Adresse : [à compléter]", "Directeur de la publication : Jacques Nguenguema", `Contact : ${EMAIL}`],
      ["Hébergeur", "GitHub, Inc. (service GitHub Pages), 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis. Site : github.com"],
    ]) },
    "/confidentialite": { title: "Confidentialité", view: () => legal("Politique de confidentialité", [
      ["Responsable du traitement", `Jacques Nguenguema, entrepreneur individuel, MOKATI SOUKI (SIREN 134 391 713). Contact : ${EMAIL}.`],
      ["Données collectées", "Via le formulaire coiffeurs fondateurs : identité, coordonnées de contact, spécialité, ville et réseaux sociaux.", "Via la liste d'attente clients : prénom, e-mail, ville, personnes à coiffer et coiffure recherchée."],
      ["Finalité", "Ces données servent uniquement à te recontacter pour le lancement de MOKATI SOUKI."],
      ["Base légale", `Ton consentement, donné en cochant la case du formulaire. Tu peux le retirer à tout moment en écrivant à ${EMAIL}. Si tu as moins de 15 ans, un parent doit s'inscrire pour toi.`],
      ["Où sont-elles ?", SUPABASE_URL
        ? "Elles sont enregistrées dans une base de données hébergée par Supabase, sur des serveurs situés dans l'Union européenne. Seule l'équipe MOKATI SOUKI peut les consulter. Si l'envoi en ligne échoue, une copie reste dans le navigateur de l'appareil et un e-mail prêt à envoyer t'est proposé."
        : `Une copie reste dans le navigateur de l'appareil utilisé. MOKATI SOUKI ne les reçoit que si tu envoies l'e-mail préparé à la fin du formulaire.`, `En cas de copie sur un appareil partagé, d'autres personnes pourraient voir cette copie. Tu peux l'effacer avec le bouton « Effacer mes infos » affiché après ton inscription, ou depuis la page <a href="#/inscriptions">Inscriptions de cet appareil</a>.`],
      ["Qui reçoit ces données ?", "Seulement MOKATI SOUKI et ses prestataires techniques : Supabase Inc. (base de données, serveurs dans l'Union européenne), GitHub, Inc. (hébergement du site) et Google (boîte Gmail qui reçoit les inscriptions envoyées par e-mail). Elles ne sont ni vendues ni louées."],
      ["Durée de conservation", "Jusqu'au lancement de MOKATI SOUKI, puis 12 mois au maximum si tu ne donnes pas suite. Tu peux demander leur suppression à tout moment."],
      ["Tes droits", `Tu peux demander l'accès, la rectification, la suppression, la limitation ou la portabilité de tes données, t'opposer à leur utilisation et retirer ton consentement, en écrivant à ${EMAIL}.`, "Tu peux aussi adresser une réclamation à la CNIL (cnil.fr)."],
      ["Cookies et mesure d'audience", "L'application ne dépose pas de cookie et ne mesure pas l'audience. Les polices sont fournies par le site lui-même : aucune donnée n'est envoyée à Google.", "Le site est hébergé par GitHub Pages (GitHub, Inc., États-Unis), qui enregistre l'adresse IP des visiteurs pour la sécurité du service."],
    ]) },
    "/cgu": { title: "Conditions d'utilisation", view: () => legal("Conditions générales d'utilisation", [
      ["Un service en préparation", "MOKATI SOUKI est en cours de préparation. Cette application est un aperçu : elle présente le projet et permet de rejoindre la liste d'attente ou de candidater comme coiffeur·se fondateur·rice."],
      ["Pas de réservation ni de paiement", "Aucune réservation et aucun paiement ne sont possibles pour l'instant."],
      ["Responsabilité", "MOKATI SOUKI veille à l'exactitude des informations présentées, sans pouvoir garantir l'absence d'erreur. L'aperçu peut évoluer ou être interrompu à tout moment. La responsabilité de MOKATI SOUKI ne peut être engagée qu'en cas de faute prouvée, dans les limites prévues par la loi."],
      ["Droit applicable", "Ces conditions sont soumises au droit français. En cas de désaccord, une solution amiable sera recherchée en priorité, en écrivant à l'adresse de contact. À défaut, les tribunaux français sont compétents, sous réserve des règles qui protègent les consommateurs."],
      ["Contact", EMAIL],
    ]) },
  };
  const NOT_FOUND = { title: "Page introuvable", view: () => '<div class="page"><h1>Page introuvable</h1><p class="lead">Cette page n\'existe pas ou a été déplacée.</p><a class="pill" href="#/">Retour à l\'accueil</a></div>' };

  const TABS = [["/", "Accueil", ICON.home], ["/fondateurs", "Coiffeurs", ICON.scissors], ["/liste-attente", "Liste d'attente", ICON.list]];

  /* ---------- Navigation ---------- */
  let visits = 0;
  function render() {
    const [rawPath, query = ""] = (location.hash.slice(1) || "/").split("?");
    const path = rawPath.replace(/\/+$/, "") || "/";
    const params = new URLSearchParams(query);
    const route = Object.hasOwn(ROUTES, path) ? ROUTES[path] : NOT_FOUND;
    document.title = `${route.title} — MOKATI SOUKI`;
    $("#app").innerHTML = route.view(params);
    $("#back").hidden = path === "/";
    $("#tabs").innerHTML = TABS.map(([to, label, icon]) => `<a href="#${to}"${to === path ? ' aria-current="page"' : ""}>${icon}<span>${label}</span></a>`).join("");
    route.bind?.(params);
  }

  $(".skip").addEventListener("click", (e) => { e.preventDefault(); $("#app").focus(); });
  // Une inscription faite dans un autre onglet met la liste à jour.
  addEventListener("storage", () => { if (location.hash.startsWith("#/inscriptions")) render(); });

  const backBtn = $("#back button");
  backBtn.innerHTML = ICON.back;
  backBtn.addEventListener("click", () => { if (visits > 0) history.back(); else location.hash = "#/"; });

  // Une photo indisponible laisse place au fond brun de la marque.
  document.addEventListener("error", (e) => { if (e.target.tagName === "IMG") e.target.remove(); }, true);

  addEventListener("hashchange", () => {
    visits++;
    render();
    scrollTo(0, 0);
    $("#app").focus({ preventScroll: true });
  });
  render();
})();
