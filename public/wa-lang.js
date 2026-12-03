/* sp-wa-lang: WhatsApp message in the visitor's language (country from the time zone, then the device language). */
(function () {
  if (window.__spWaLang) return; window.__spWaLang = 1;
  var TZ = {
    "Europe/Berlin": ["de"], "Europe/Vienna": ["de"], "Europe/Zurich": ["de", "fr", "it"], "Europe/Busingen": ["de"],
    "Europe/Paris": ["fr"], "Europe/Monaco": ["fr"], "Europe/Brussels": ["fr", "nl"], "Europe/Luxembourg": ["fr", "de"],
    "Europe/Amsterdam": ["nl"], "Europe/Madrid": ["es"], "Atlantic/Canary": ["es"], "Africa/Ceuta": ["es"],
    "Europe/Rome": ["it"], "Europe/Lisbon": ["pt"], "Atlantic/Madeira": ["pt"], "Atlantic/Azores": ["pt"],
    "Europe/Istanbul": ["tr"], "Asia/Istanbul": ["tr"], "Europe/Warsaw": ["pl"],
    "Europe/London": ["en"], "Europe/Dublin": ["en"], "Australia/Sydney": ["en"], "Australia/Melbourne": ["en"],
    "Africa/Casablanca": ["fr", "ar"], "Africa/Algiers": ["fr", "ar"], "Africa/Tunis": ["fr", "ar"],
    "America/Montreal": ["fr", "en"], "America/Toronto": ["en", "fr"], "America/Sao_Paulo": ["pt"],
    "America/Mexico_City": ["es"], "America/Bogota": ["es"], "America/Argentina/Buenos_Aires": ["es"],
    "America/Lima": ["es"], "America/Santiago": ["es"], "America/Caracas": ["es"],
    "Asia/Dubai": ["ar", "en"], "Asia/Riyadh": ["ar", "en"], "Asia/Qatar": ["ar", "en"], "Asia/Kuwait": ["ar", "en"],
    "Africa/Cairo": ["ar", "en"]
  };
  var SUP = ["en", "fr", "de", "es", "it", "nl", "pt", "tr", "ar", "pl"];
  function visitorLang() {
    var nav = (navigator.languages || [navigator.language || "en"]).map(function (l) { return String(l).slice(0, 2).toLowerCase(); });
    var tz = ""; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    var c = TZ[tz];
    if (c) { for (var i = 0; i < nav.length; i++) if (c.indexOf(nav[i]) >= 0) return nav[i]; return c[0]; }
    for (var j = 0; j < nav.length; j++) if (SUP.indexOf(nav[j]) >= 0) return nav[j];
    return "en";
  }
  function msgLang(t) {
    t = " " + t.toLowerCase() + " ";
    if (/merhaba|istiyorum|paket(ini)?\b|bağlantı/.test(t)) return "tr";
    if (/\b(ik wil|ik heb|goedendag|jullie|maanden|alstublieft)\b/.test(t)) return "nl";
    if (/\b(hallo|ich|möchte|interessiere|verbindung|monate)\b/.test(t)) return "de";
    if (/\b(bonjour|salut|je |j'ai|souhaite|abonnement|mois|écran)/.test(t)) return "fr";
    if (/\b(hola|quiero|meses|información)\b/.test(t)) return "es";
    if (/\b(ciao|buongiorno|vorrei|mesi)\b/.test(t)) return "it";
    if (/\b(goedendag|ik wil|maanden)\b/.test(t)) return "nl";
    if (/\b(olá|ola|gostaria|meses)\b/.test(t)) return "pt";
    if (/\b(dzień dobry|chciałbym|miesięcy)\b/.test(t)) return "pl";
    if (/[؀-ۿ]/.test(t)) return "ar";
    return "en";
  }
  var L = {
    en: { hi: "Hello!", q: "I have a question about your IPTV service ({s}).", help: "I need some help with my IPTV ({s}).",
          order: "I would like to order {p} ({s}):", plan: "the {n} plan", any: "an IPTV subscription", m: "{x} months", m1: "1 month",
          free: "+{x} free", c: "{x} connection(s)", next: "Please send me the next steps." },
    fr: { hi: "Bonjour !", q: "J'ai une question sur votre service IPTV ({s}).", help: "J'ai besoin d'aide pour mon IPTV ({s}).",
          order: "Je souhaite commander {p} ({s}) :", plan: "l'offre {n}", any: "un abonnement IPTV", m: "{x} mois", m1: "1 mois",
          free: "+{x} offerts", c: "{x} connexion(s)", next: "Merci de m'indiquer les prochaines étapes." },
    de: { hi: "Hallo!", q: "Ich habe eine Frage zu Ihrem IPTV-Angebot ({s}).", help: "Ich brauche Hilfe mit meinem IPTV ({s}).",
          order: "Ich möchte {p} bestellen ({s}):", plan: "das {n}-Paket", any: "ein IPTV-Abo", m: "{x} Monate", m1: "1 Monat",
          free: "+{x} gratis", c: "{x} Verbindung(en)", next: "Bitte senden Sie mir die nächsten Schritte." },
    es: { hi: "¡Hola!", q: "Tengo una pregunta sobre su servicio IPTV ({s}).", help: "Necesito ayuda con mi IPTV ({s}).",
          order: "Quiero contratar {p} ({s}):", plan: "el plan {n}", any: "una suscripción IPTV", m: "{x} meses", m1: "1 mes",
          free: "+{x} gratis", c: "{x} conexión(es)", next: "Por favor, envíeme los siguientes pasos." },
    it: { hi: "Ciao!", q: "Ho una domanda sul vostro servizio IPTV ({s}).", help: "Ho bisogno di aiuto con il mio IPTV ({s}).",
          order: "Vorrei ordinare {p} ({s}):", plan: "il piano {n}", any: "un abbonamento IPTV", m: "{x} mesi", m1: "1 mese",
          free: "+{x} gratis", c: "{x} connessione/i", next: "Per favore, inviatemi i prossimi passi." },
    nl: { hi: "Hallo!", q: "Ik heb een vraag over jullie IPTV-dienst ({s}).", help: "Ik heb hulp nodig met mijn IPTV ({s}).",
          order: "Ik wil {p} bestellen ({s}):", plan: "het {n}-pakket", any: "een IPTV-abonnement", m: "{x} maanden", m1: "1 maand",
          free: "+{x} gratis", c: "{x} verbinding(en)", next: "Stuur me alstublieft de volgende stappen." },
    pt: { hi: "Olá!", q: "Tenho uma pergunta sobre o seu serviço IPTV ({s}).", help: "Preciso de ajuda com o meu IPTV ({s}).",
          order: "Gostaria de encomendar {p} ({s}):", plan: "o plano {n}", any: "uma assinatura IPTV", m: "{x} meses", m1: "1 mês",
          free: "+{x} grátis", c: "{x} conexão(ões)", next: "Por favor, envie-me os próximos passos." },
    tr: { hi: "Merhaba!", q: "IPTV hizmetiniz hakkında bir sorum var ({s}).", help: "IPTV'm için yardıma ihtiyacım var ({s}).",
          order: "{p} sipariş etmek istiyorum ({s}):", plan: "{n} paketini", any: "Bir IPTV aboneliği", m: "{x} ay", m1: "1 ay",
          free: "+{x} ücretsiz", c: "{x} bağlantı", next: "Lütfen sonraki adımları iletin." },
    ar: { hi: "مرحباً!", q: "لدي سؤال حول خدمة IPTV الخاصة بكم ({s}).", help: "أحتاج إلى مساعدة في IPTV الخاص بي ({s}).",
          order: "أرغب في طلب {p} ({s}):", plan: "باقة {n}", any: "اشتراك IPTV", m: "{x} أشهر", m1: "شهر واحد",
          free: "+{x} مجاناً", c: "{x} اتصال", next: "يرجى إرسال الخطوات التالية." },
    pl: { hi: "Dzień dobry!", q: "Mam pytanie dotyczące Państwa usługi IPTV ({s}).", help: "Potrzebuję pomocy z moim IPTV ({s}).",
          order: "Chciałbym zamówić {p} ({s}):", plan: "pakiet {n}", any: "subskrypcję IPTV", m: "{x} mies.", m1: "1 miesiąc",
          free: "+{x} gratis", c: "{x} połączenie/a", next: "Proszę o przesłanie kolejnych kroków." }
  };
  function f(s, o) { return s.replace(/\{(\w)\}/g, function (_, k) { return o[k] == null ? "" : o[k]; }); }
  function translate(t, lang) {
    var T = L[lang] || L.en, s = location.hostname.replace(/^www\./, "");
    var price = (t.match(/(?:[$€£]\s?\d+(?:[.,]\d{1,2})?|\d+(?:[.,]\d{1,2})?\s?(?:€|\$|£|EUR|USD|GBP|CAD|TL|₺)(?![a-z]))/i) || [])[0];
    var mo = t.match(/(\d+)\s*(?:months?|mois|monate?n?|monat|ay\b|meses|mes\b|mesi|mese|maanden|maand|mies)/i);
    var bonus = t.match(/\+\s?(\d+)/);
    var con = t.match(/(\d+)\s*(?:connections?|connexions?|verbindung(?:en)?|bağlantı|écrans?|screens?|conexi|connession|schermi|apparaten|ekran)/i)
           || t.match(/(?:écrans?|screens?|connections?)\s*:\s*(\d+)/i);
    var name = (t.match(/\b(Bronze|Silver|Gold|Platinum|Premium|Exclusive|Exclusif|Diamond|Basic|Standard|VIP|Starter|Pro|Ultra)\b/i) || [])[1];
    if (!mo && /\b(yearly|annual|year|jährlich|jahres|annuel|annuelle|yıllık|anual|annuale|jaarlijks|roczn)/i.test(t)) mo = [0, "12"];
    if (price || mo || name) {
      var d = [];
      if (mo) d.push((mo[1] === "1" ? T.m1 : f(T.m, { x: mo[1] })) + (bonus ? " " + f(T.free, { x: bonus[1] }) : ""));
      if (con) d.push(f(T.c, { x: con[1] }));
      if (price) d.push(price.trim());
      return T.hi + " " + f(T.order, { p: name ? f(T.plan, { n: name }) : T.any, s: s }) + (d.length ? " " + d.join(" · ") + "." : "") + " " + T.next;
    }
    if (/need (some )?help|besoin d'aide|brauche hilfe|yardıma ihtiyacım|necesito ayuda|bisogno di aiuto|hulp nodig|preciso de ajuda|potrzebuję pomocy|probl[eè]m|not working|ne (marche|fonctionne) pas|funktioniert nicht|çalışmıyor|no funciona|support/i.test(t))
      return T.hi + " " + f(T.help, { s: s });
    return T.hi + " " + f(T.q, { s: s });
  }
  var WA = /^(?:https?:)?\/\/(?:wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)\//i;
  function fix(url) {
    try {
      if (!WA.test(url)) return url;
      var u = new URL(url, location.href), lang = visitorLang(), t = u.searchParams.get("text") || "";
      if (t && msgLang(t) === lang) return url;
      u.searchParams.set("text", translate(t, lang));
      return u.toString();
    } catch (e) { return url; }
  }
  window.spWaFix = fix;
  function onPress(e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a || !WA.test(a.getAttribute("href") || "")) return;
    var nu = fix(a.href);
    if (nu !== a.href) a.setAttribute("href", nu);
  }
  /* window + capture: runs before the site's own click handlers; pointer/touch/key come before the click itself */
  ["pointerdown", "mousedown", "touchstart", "keydown", "click"].forEach(function (t) {
    window.addEventListener(t, onPress, { capture: true, passive: true });
  });
  var op = window.open;
  window.open = function (url) {
    var args = Array.prototype.slice.call(arguments);
    if (typeof url === "string") args[0] = fix(url);
    return op.apply(window, args);
  };
})();
