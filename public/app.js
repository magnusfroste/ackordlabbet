/* Ackordlabbet – bygg ackordet. Musik åk 7–9, MU.7-9.2.5.
   Allt ljud skapas med WebAudio; talade rader spelas från ljud/<hash>.mp3 via rosten.js. */
(function () {
  "use strict";

  var D = window.ACK;
  var S = { niva: 1, i: 0, stjarnor: 0, valda: {}, fel: 0, klar: false, ljud: true, last: 0 };
  var $ = function (id) { return document.getElementById(id); };

  /* ---------- kodsnutten ---------- */
  function event(namn, varde) {
    if (window.skolappar && window.skolappar.event) {
      try { window.skolappar.event(namn, varde); } catch (e) {}
    }
  }

  /* ---------- röst: bara mp3, aldrig talsyntes ---------- */
  function säg(text) {
    if (!S.ljud) return;
    if (window.__rost) { window.__rost(text); return; }
    try { console.warn("saknar mp3:", text); } catch (e) {}
  }

  /* ---------- ljud ---------- */
  var AC = null;
  function ac() {
    if (!AC) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      AC = new C();
    }
    if (AC.state === "suspended") AC.resume();
    return AC;
  }
  function ton(midi, nar, langd) {
    var c = ac(); if (!c) return;
    var t0 = (nar || c.currentTime);
    var f = 440 * Math.pow(2, (midi - 69) / 12);
    var g = c.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.22, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + (langd || 0.9));
    g.connect(c.destination);
    [["triangle", 1], ["sine", 0.5]].forEach(function (p) {
      var o = c.createOscillator();
      o.type = p[0];
      o.frequency.value = f * (p[1] === 1 ? 1 : 2);
      var pg = c.createGain(); pg.gain.value = p[1];
      o.connect(pg); pg.connect(g);
      o.start(t0); o.stop(t0 + (langd || 0.9) + 0.05);
    });
  }
  function ackordstoner(ids) {
    var c = ac(); if (!c) return;
    var nar = c.currentTime;
    ids.forEach(function (id, k) { ton(D.MIDI[id], nar + k * 0.02, 1.6); });
  }
  function blipp(upp) {
    var c = ac(); if (!c) return;
    ton(upp ? 84 : 55, c.currentTime, 0.18);
  }

  /* ---------- Kotten: egen SVG, fem uttryck ---------- */
  function kotten(uttryck) {
    var ogon, mun, extra = "";
    if (uttryck === "tanker") {
      ogon = '<circle cx="34" cy="42" r="5" fill="#2b2b2b"/><circle cx="54" cy="42" r="5" fill="#2b2b2b"/>';
      mun = '<path d="M38 55 q6 3 12 0" stroke="#2b2b2b" stroke-width="3" fill="none" stroke-linecap="round"/>';
      extra = '<circle cx="62" cy="30" r="3" fill="#8a5a2b" opacity=".55"/>';
    } else if (uttryck === "hejar") {
      ogon = '<path d="M29 42 q5 -6 10 0" stroke="#2b2b2b" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M49 42 q5 -6 10 0" stroke="#2b2b2b" stroke-width="3" fill="none" stroke-linecap="round"/>';
      mun = '<path d="M34 52 q10 10 20 0" stroke="#2b2b2b" stroke-width="3" fill="none" stroke-linecap="round"/>';
      extra = '<path d="M12 40 l-8 -6 M12 50 l-9 0" stroke="#8a5a2b" stroke-width="3" stroke-linecap="round"/>';
    } else if (uttryck === "firar") {
      ogon = '<path d="M29 40 q5 6 10 0" stroke="#2b2b2b" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M49 40 q5 6 10 0" stroke="#2b2b2b" stroke-width="3" fill="none" stroke-linecap="round"/>';
      mun = '<path d="M33 50 q11 14 22 0 z" fill="#2b2b2b"/>';
      extra = '<circle cx="20" cy="20" r="3" fill="#e8b53a"/><circle cx="66" cy="22" r="2.6" fill="#e8b53a"/><circle cx="70" cy="44" r="2.2" fill="#e8b53a"/>';
    } else if (uttryck === "undrar") {
      ogon = '<circle cx="34" cy="41" r="6" fill="#fff" stroke="#2b2b2b" stroke-width="2"/><circle cx="34" cy="42" r="2.6" fill="#2b2b2b"/><circle cx="54" cy="41" r="6" fill="#fff" stroke="#2b2b2b" stroke-width="2"/><circle cx="54" cy="42" r="2.6" fill="#2b2b2b"/>';
      mun = '<circle cx="44" cy="56" r="3.4" fill="#2b2b2b"/>';
    } else {
      ogon = '<circle cx="34" cy="41" r="6.5" fill="#fff"/><circle cx="34" cy="42" r="3.4" fill="#2b2b2b"/><circle cx="54" cy="41" r="6.5" fill="#fff"/><circle cx="54" cy="42" r="3.4" fill="#2b2b2b"/>';
      mun = '<path d="M35 53 q9 8 18 0" stroke="#2b2b2b" stroke-width="3" fill="none" stroke-linecap="round"/>';
    }
    return '<svg viewBox="0 0 88 88" role="img" aria-label="Kotten">' +
      '<g stroke="#5f3c1a" stroke-width="3" stroke-linejoin="round" fill="#a9743f">' +
      '<path d="M44 6 l7 10 11 -6 3 12 12 2 -5 11 10 8 -10 8 5 11 -12 2 -3 12 -11 -6 -7 10 -7 -10 -11 6 -3 -12 -12 -2 5 -11 -10 -8 10 -8 -5 -11 12 -2 3 -12 11 6 z"/>' +
      '</g><circle cx="44" cy="45" r="22" fill="#c98b4b"/>' +
      '<ellipse cx="44" cy="57" rx="10" ry="7" fill="#f0d3ae" opacity=".85"/>' +
      ogon + mun + extra +
      '<path d="M24 62 q4 5 9 3" stroke="#8a5a2b" stroke-width="2" fill="none" opacity=".6"/>' +
      '</svg>';
  }

  /* ---------- klaviaturet ---------- */
  var svartaEfter = { C: 0, D: 1, F: 3, G: 4, A: 5 };
  function byggKlaviatur() {
    var kl = $("klaviatur");
    kl.innerHTML = "";
    var vita = D.TONER.filter(function (t) { return t.vit; });
    vita.forEach(function (t) {
      var b = document.createElement("button");
      b.className = "tangent vit";
      b.type = "button";
      b.dataset.ton = t.id;
      b.setAttribute("aria-label", "Tangent " + t.svar);
      b.setAttribute("aria-pressed", "false");
      b.textContent = t.namn;
      b.addEventListener("click", function () { tryck(t.id); });
      kl.appendChild(b);
    });
    var svarta = D.TONER.filter(function (t) { return !t.vit; });
    svarta.forEach(function (t) {
      var före = t.id[0];
      var idx = svartaEfter[före];
      var b = document.createElement("button");
      b.className = "tangent svart";
      b.type = "button";
      b.dataset.ton = t.id;
      b.setAttribute("aria-label", "Tangent " + t.svar);
      b.setAttribute("aria-pressed", "false");
      b.textContent = t.namn;
      b.style.left = "calc(" + ((idx + 1) * (100 / 7)) + "% - 4.1%)";
      b.addEventListener("click", function () { tryck(t.id); });
      kl.appendChild(b);
    });
  }

  function tangent(id) { return document.querySelector('.tangent[data-ton="' + id + '"]'); }

  /* ---------- en uppgift ---------- */
  function uppgifter(niva) { return D.UPPGIFTER.filter(function (u) { return u.niva === niva; }); }
  function uppgift() { return uppgifter(S.niva)[S.i]; }

  function ritaUppgift() {
    var u = uppgift();
    S.valda = {}; S.fel = 0; S.klar = false; S.tips = false;
    $("ackord").textContent = u.symbol;
    $("ackordtyp").textContent = u.sagd;
    $("fragrad").textContent = D.FRAGA;
    $("svar").hidden = true;
    $("svar").textContent = "";
    $("svar").className = "svar";
    $("hudniva").textContent = "Nivå " + S.niva;
    $("hudupg").textContent = (S.i + 1) + "/" + uppgifter(S.niva).length;
    $("hudstjarnor").textContent = S.stjarnor + " ★";
    document.querySelectorAll(".tangent").forEach(function (t) {
      t.classList.remove("vald", "ratt", "puls");
      t.setAttribute("aria-pressed", "false");
    });
    säg(D.FRAGA + " " + u.sagd + ".");
  }

  function tryck(id) {
    if (S.klar) return;
    var t = tangent(id); if (!t) return;
    if (S.valda[id]) {
      delete S.valda[id];
      t.classList.remove("vald");
      t.setAttribute("aria-pressed", "false");
      // after the hint, a chord tone that is let go turns green again
      if (S.tips && uppgift().toner.indexOf(id) >= 0) t.classList.add("puls");
      return;
    }
    S.valda[id] = true;
    t.classList.add("vald");
    t.setAttribute("aria-pressed", "true");
    ton(D.MIDI[id], null, 0.8);
    t.classList.remove("puls");
  }

  function valdaLista() { return Object.keys(S.valda); }

  function klart() {
    if (S.klar) return;
    var u = uppgift();
    var valda = valdaLista();
    if (!valda.length) { visa("Välj minst en tangent först.", "fel"); return; }
    var ratt = u.toner.slice().sort().join(",");
    var gissat = valda.slice().sort().join(",");
    if (ratt === gissat) {
      S.klar = true;
      S.stjarnor++;
      $("hudstjarnor").textContent = S.stjarnor + " ★";
      u.toner.forEach(function (id) { var t = tangent(id); if (t) { t.classList.remove("vald"); t.classList.add("ratt"); } });
      visa("Rätt! " + u.forklaring, "ratt");
      ackordstoner(u.toner);
      blipp(true);
      säg("Rätt! " + u.forklaring);
      setTimeout(nasta, 2600);
    } else {
      S.fel++;
      if (S.fel === 1) {
        visa(D.FEL[0], "fel");
        blipp(false);
        säg(D.FEL[0]);
      } else {
        visa(D.FEL[1], "fel");
        säg(D.FEL[1]);
        if (!S.tips) event("hint");
        S.tips = true;
        // the hint: wrong keys are let go, the chord's keys still to press turn green
        valdaLista().forEach(function (id) {
          if (u.toner.indexOf(id) >= 0) return;
          delete S.valda[id];
          var w = tangent(id);
          if (w) { w.classList.remove("vald"); w.setAttribute("aria-pressed", "false"); }
        });
        u.toner.forEach(function (id) {
          var t = tangent(id);
          if (t && !S.valda[id]) t.classList.add("puls");
        });
      }
    }
  }

  function visa(text, slag) {
    var el = $("svar");
    el.hidden = false;
    el.textContent = text;
    el.className = "svar " + (slag || "");
  }

  function nasta() {
    if (!S.klar) return;
    S.i++;
    if (S.i < uppgifter(S.niva).length) { ritaUppgift(); return; }
    nivaKlar();
  }

  /* ---------- nivåer och skärmar ---------- */
  function nivaKlar() {
    event("round_done", 100);
    var n = uppgifter(S.niva).length;
    $("niva-titel").textContent = S.niva < 3 ? D.NIVA_KLAR : D.ALLA_KLARA;
    $("niva-stjarnor").textContent = n + " av " + n + " ackord i nivån";
    $("niva-kott").innerHTML = kotten("firar");
    var knapp = $("niva-vidare");
    if (S.niva < 3) {
      knapp.textContent = "Nästa nivå";
      knapp.onclick = function () { startaNiva(S.niva + 1); };
      säg(D.NIVA_KLAR);
    } else {
      knapp.textContent = "Till slutet";
      knapp.onclick = slut;
      säg(D.ALLA_KLARA);
    }
    $("nivaklar").hidden = false;
  }

  function slut() {
    $("nivaklar").hidden = true;
    $("slutskarm").hidden = false;
    $("slut-stjarnor").textContent = "★ " + S.stjarnor + " av " + D.UPPGIFTER.length;
    $("slut-kott").innerHTML = kotten("firar");
    säg(D.SLUT_RAD);
  }

  function startaNiva(n) {
    S.niva = n; S.i = 0;
    $("nivaklar").hidden = true;
    $("slutskarm").hidden = true;
    $("startskarm").hidden = true;
    $("spela").hidden = false;
    ritaUppgift();
    event("level", n);
    event("round_start", n);
    var intro = D.NIVAER[n - 1].intro;
    setTimeout(function () { säg(intro); }, 900);
  }

  /* ---------- ljud av/på ---------- */
  function ljudknapp() {
    S.ljud = !S.ljud;
    $("ljudknapp").textContent = S.ljud ? "🔊" : "🔇";
    $("ljudknapp").setAttribute("aria-label", S.ljud ? "Stäng av ljud" : "Sätt på ljud");
    if (!S.ljud) {
      if (window.__rostStopp) window.__rostStopp();
      event("sound_off");
    }
  }

  /* ---------- start ---------- */
  function init() {
    byggKlaviatur();
    $("start-kott").innerHTML = kotten("hejar");
    $("niva-kott").innerHTML = kotten("firar");
    $("slut-kott").innerHTML = kotten("firar");
    $("klarknapp").addEventListener("click", klart);
    $("spelaknapp").addEventListener("click", function () {
      var v = valdaLista();
      if (!v.length) { visa("Tryck på några tangenter först.", "fel"); return; }
      ackordstoner(v);
    });
    $("ljudknapp").addEventListener("click", ljudknapp);
    document.querySelector("#startskarm .play").addEventListener("click", function () { startaNiva(1); });
    $("spela-igen").addEventListener("click", function () {
      S.stjarnor = 0; $("slutskarm").hidden = true; startaNiva(1);
    });
    document.addEventListener("pointerdown", function () { ac(); }, { once: true });
    /* dev-hake för test */
    window.__ack = { S: S, startaNiva: startaNiva, klart: klart, tryck: tryck, uppgift: uppgift, kotten: kotten };
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
