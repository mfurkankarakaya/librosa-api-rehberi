/* Yönlendirme, çizim, gezinme, arama ve tema. */
(function () {
  "use strict";
  var R = REHBER, $ = function (s, k) { return (k || document).querySelector(s); }, kok = document.documentElement;
  var kacir = Renklendir.kacir, icerik = $("#icerik"), kenar = $("#kenar"), perde = $("#perde"), arama = $("#arama");
  var gezinme = $("#gezinme"), sonuclar = $("#sonuclar"), mobil = window.matchMedia("(max-width: 900px)");
  R.moduller.sort(function (a, b) { return a.no - b.no; });

  function sakla(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function oku(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  /* ---------- Dizin ---------- */
  var dizin = new Map(), kisaAd = new Map(), tumu = [];
  R.moduller.forEach(function (m) {
    m.bolumler.forEach(function (b) {
      b.fonksiyonlar.forEach(function (f) {
        f.m = m; f.kisa = f.ad.split(".").pop(); f.yol = "#/" + m.id + "/" + f.ad;
        dizin.set(f.ad, f); tumu.push(f);
        kisaAd.set(f.kisa, kisaAd.has(f.kisa) ? null : f);
      });
    });
  });

  /* ---------- Metin biçimleme ---------- */
  function bicim(s, ben) {
    var tirnak = R.tirnak();
    return s.split(/(`[^`]+`)/).map(function (p) {
      if (p[0] === "`" && p.length > 2) {
        var ic = p.slice(1, -1), f = dizin.get(ic) || (/_/.test(ic) ? kisaAd.get(ic) : null);
        var kod = "<code>" + kacir(ic) + "</code>";
        return f && f.ad !== ben ? '<a href="' + f.yol + '">' + kod + "</a>" : kod;
      }
      return kacir(tirnak(p)).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>").replace(/(^|[\s(])\*([^*\s][^*]*)\*/g, "$1<em>$2</em>");
    }).join("");
  }

  /* ---------- Fonksiyon maddesi ---------- */
  var ETIKET = { yeni11: ["1.1 ile geldi", ""], yeni10: ["1.0 ile geldi", ""], eski: ["Kullanımdan kaldırıldı", " eski"] };
  var KOPYA = '<svg viewBox="0 0 20 20" aria-hidden="true"><rect x="7" y="7" width="9" height="9" rx="1.5"/><path d="M4 13V5.5A1.5 1.5 0 0 1 5.5 4H13"/></svg><span>Kopyala</span>';

  function imza(f) {
    if (!f.imza.length && f.m.id === "exceptions") return "";
    var parca = f.imza.map(function (t, i) {
      var son = i < f.imza.length - 1 ? ", " : "";
      if (t === "*") return '<span class="yildiz" title="Yıldızdan sonraki parametreler yalnız adıyla verilir">*</span>' + son;
      var e = t.indexOf("=");
      return "<span>" + (e > 0 ? kacir(t.slice(0, e)) + '<span class="p">=</span><span class="d">' + kacir(t.slice(e + 1)) + "</span>" : kacir(t)) + "</span>" + son;
    }).join("");
    return '<p class="imza">' + kacir(f.ad) + "(" + parca + ")</p>";
  }

  function parametreler(f) {
    var P = f.parametreler; if (!P.length) return "";
    var anahtarBasladi = false, konumVar = P.some(function (p) { return !p[3]; });
    var g = P.map(function (p) {
      var ayrac = "", kip = p[3] || "", eski = /eski/.test(kip);
      if (kip && !anahtarBasladi && p[0][0] !== "*") { anahtarBasladi = true; if (konumVar) ayrac = '</dl><p class="ayrac">Yalnız adıyla verilenler</p><dl class="param">'; }
      var alt = p[1] ? "<small>" + kacir(p[1]) + "</small>" : "";
      return ayrac + "<div><dt>" + kacir(p[0]) + (p[2] !== null ? "<small>= " + kacir(p[2]) + "</small>" : "") + (eski ? ' <span class="etiket eski">eski ad</span>' : "") +
        "</dt><dd>" + bicim(p[4], f.ad) + alt + "</dd></div>";
    }).join("");
    return "<details" + (P.length <= 8 ? " open" : "") + '><summary class="alt-baslik">Parametreler (' + P.length + ")</summary><dl class=\"param\">" + g + "</dl></details>";
  }

  function madde(f) {
    var on = f.ad.slice(0, -f.kisa.length), tema = kok.dataset.tema;
    var h = '<article class="madde" id="' + f.ad + '"><h3><span><span class="on">' + on + "</span><wbr>" + kacir(f.kisa) + "</span>" +
      f.etiket.map(function (e) { return '<span class="etiket' + ETIKET[e][1] + '">' + ETIKET[e][0] + "</span>"; }).join("") +
      '<a class="capa" href="' + f.yol + '" aria-label="' + f.ad + ' maddesine bağlantı">#</a></h3>' +
      '<div class="govde"><p class="ozet">' + bicim(f.ozet, f.ad) + "</p>" + f.metin.map(function (p) { return "<p>" + bicim(p, f.ad) + "</p>"; }).join("") +
      '<p class="ne-zaman"><strong>Ne zaman?</strong> ' + bicim(f.neZaman, f.ad) + "</p></div>";
    if (f.notlar.length) h += '<div class="notlar">' + f.notlar.map(function (n) { return '<p class="not"><b>Dikkat:</b> ' + bicim(n, f.ad) + "</p>"; }).join("") + "</div>";
    h += '<div class="teknik">' + imza(f) +
      '<div class="kod"><div class="kod-ust"><span>Örnek</span><button class="kopyala" type="button">' + KOPYA + '</button></div><pre tabindex="0" aria-label="Python örneği"><code>' + Renklendir.python(f.kod) + "</code></pre>" +
      (f.cikti ? '<div class="cikti"><p>Çıktı</p><pre tabindex="0" aria-label="Örnek çıktısı"><code>' + Renklendir.cikti(f.cikti) + "</code></pre></div>" : "") +
      f.sekil.map(function (s) { return '<figure class="sekil"><img data-sekil="' + s.ad + '" src="varlik/sekil/' + s.ad + "-" + tema + '.webp" width="' + s.en + '" height="' + s.boy + '" style="max-width:min(100%,' + Math.round(s.en * .652) + 'px)" loading="lazy" decoding="async" alt="' + f.ad + ' örneğinin ürettiği grafik"></figure>'; }).join("") + "</div>" +
      (f.doner ? '<p class="doner"><strong>Döndürür:</strong> ' + bicim(f.doner, f.ad) + "</p>" : "") + parametreler(f);
    if (f.ileri.length) h += '<div class="ileri"><p>İleri düzey</p>' + f.ileri.map(function (n) {
      return "<details" + (ileriAcik ? " open" : "") + "><summary><span>" + bicim(n[0], f.ad).replace(/<\/?a[^>]*>/g, "") + "</span></summary><div>" + bicim(n[1], f.ad) + "</div></details>"; }).join("") + "</div>";
    if (f.bkz.length) h += '<p class="bkz">İlgili: ' + f.bkz.map(function (a) { return '<a href="' + dizin.get(a).yol + '"><code>' + a.replace(/^librosa\./, "") + "</code></a>"; }).join(" ") + "</p>";
    return h + "</div></article>";
  }

  /* ---------- Modül sayfası ---------- */
  var ileriAcik = oku("rehber-ileri") === "acik";
  function modulHtml(m) {
    var hepsi = [].concat.apply([], m.bolumler.map(function (b) { return b.fonksiyonlar; })), tek = m.bolumler.length === 1;
    var i = R.moduller.indexOf(m), once = R.moduller[i - 1], sonra = R.moduller[i + 1];
    return '<div class="sayfa"><header class="mod-ust"><h1>' + m.ad + '</h1><p class="ingilizce" lang="en">' + m.en + "</p>" +
      '<div class="dar">' + m.giris.map(function (p, k) { return "<p" + (k ? "" : ' class="giris"') + ">" + bicim(p) + "</p>"; }).join("") + "</div>" +
      '<div class="mod-araclar"><button class="duz-dugme" type="button" id="ileri-dugme" aria-pressed="' + ileriAcik + '">' + ileriYazi() + "</button></div>" +
      '<details class="liste-ac"><summary class="alt-baslik">Bu modüldeki ' + hepsi.length + ' madde</summary><ul class="fn-liste">' +
      hepsi.map(function (f) { return '<li><a href="' + f.yol + '"><code>' + f.kisa + "</code></a><span>" + bicim(f.ozet).replace(/<\/?a[^>]*>/g, "") + "</span></li>"; }).join("") + "</ul></details></header>" +
      m.bolumler.map(function (b) {
        return '<section id="bolum-' + b.id + '">' + '<header class="' + (tek ? "gizli" : "bolum-ust") + '"><h2>' + b.ad + '</h2><p class="ingilizce" lang="en">' + b.en + "</p>" + '<div class="dar">' +
          b.giris.map(function (p) { return "<p>" + bicim(p) + "</p>"; }).join("") + "</div></header>" + b.fonksiyonlar.map(madde).join("") + "</section>";
      }).join("") +
      '<nav class="sayfa-gec" aria-label="Modüller arası geçiş">' + (once ? '<a href="#/' + once.id + '"><small>Önceki modül</small><b>' + once.ad + "</b></a>" : "") +
      (sonra ? '<a href="#/' + sonra.id + '"><small>Sonraki modül</small><b>' + sonra.ad + "</b></a>" : "") + "</nav></div>";
  }
  function ileriYazi() { return ileriAcik ? "İleri düzey notları kapat" : "İleri düzey notları aç"; }

  /* ---------- Yönlendirme ---------- */
  var acikModul = null, gozcu = null, ilk = true;
  function yonlendir() {
    var p = decodeURIComponent(location.hash.replace(/^#\/?/, "")).split("/"), m = R.moduller.find(function (x) { return x.id === p[0]; });
    if (location.hash === "#icerik") { icerik.focus(); return; }
    if (!m) {
      if (acikModul !== "ana") { acikModul = "ana"; icerik.innerHTML = Giris.html(R); Giris.baslat(icerik); }
      document.title = "Librosa 1.1.0 Türkçe API Rehberi"; etkin(null, null); window.scrollTo(0, 0);
    } else {
      if (acikModul !== m.id) { icerik.innerHTML = modulHtml(m); acikModul = m.id; izle(); }
      document.title = (p[1] && dizin.has(p[1]) ? p[1] : m.ad) + " | Librosa 1.1.0 rehberi";
      var hedef = p[1] && (document.getElementById(p[1]) || document.getElementById("bolum-" + p[1]));
      if (hedef) hedef.scrollIntoView(); else window.scrollTo(0, 0);
      etkin(m.id, p[1] && dizin.has(p[1]) ? p[1] : null, true);
    }
    cekmece(false);
    if (!ilk) { icerik.focus({ preventScroll: true }); }
    ilk = false;
  }

  /* ---------- Gezinme ağacı ---------- */
  gezinme.innerHTML = R.moduller.map(function (m) {
    var tek = m.bolumler.length === 1;
    return '<div class="gm" data-m="' + m.id + '"><div class="gm-baslik"><a href="#/' + m.id + '"><span>' + m.no + "</span>" + m.ad + '</a><button type="button" aria-expanded="false" aria-controls="gm-' + m.id + '" aria-label="' + m.ad + ' maddelerini göster"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 4 6 6-6 6"/></svg></button></div>' +
      '<div class="gm-icerik" id="gm-' + m.id + '" hidden>' + m.bolumler.map(function (b) {
        return (tek ? "" : '<a class="gm-bolum" href="#/' + m.id + "/" + b.id + '">' + b.ad + "</a>") + "<ul>" + b.fonksiyonlar.map(function (f) {
          return '<li><a href="' + f.yol + '" data-f="' + f.ad + '">' + f.kisa + "</a></li>"; }).join("") + "</ul>";
      }).join("") + "</div></div>";
  }).join("");
  function grupAc(gm, ac) { $(".gm-baslik button", gm).setAttribute("aria-expanded", ac); $(".gm-icerik", gm).hidden = !ac; }
  gezinme.addEventListener("click", function (e) {
    var d = e.target.closest(".gm-baslik button");
    if (d) grupAc(d.closest(".gm"), d.getAttribute("aria-expanded") !== "true");
  });
  function etkin(mid, ad, ac) {
    gezinme.querySelectorAll(".gm").forEach(function (g) {
      var e = g.dataset.m === mid; $(".gm-baslik", g).classList.toggle("etkin", e);
      if (e) { $(".gm-baslik a", g).setAttribute("aria-current", "page"); if (ac) grupAc(g, true); } else $(".gm-baslik a", g).removeAttribute("aria-current");
    });
    var eski = $("li a.etkin", gezinme), yeni = ad && $('[data-f="' + CSS.escape(ad) + '"]', gezinme);
    if (eski && eski !== yeni) eski.classList.remove("etkin");
    if (yeni) {
      yeni.classList.add("etkin");
      var k = $(".kenar-govde"), a = yeni.getBoundingClientRect(), b = k.getBoundingClientRect();
      if (a.height && (a.top < b.top + 40 || a.bottom > b.bottom - 40)) k.scrollTop += a.top - b.top - b.height / 3;
    }
  }
  function izle() {
    if (gozcu) gozcu.disconnect();
    if (!("IntersectionObserver" in window)) return;
    gozcu = new IntersectionObserver(function (g) {
      g.forEach(function (x) { if (x.isIntersecting) etkin(acikModul, x.target.id); });
    }, { rootMargin: "-12% 0px -80% 0px" });
    icerik.querySelectorAll(".madde").forEach(function (m) { gozcu.observe(m); });
  }

  /* ---------- Arama ---------- */
  var HARF = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "â": "a", "î": "i", "û": "u", "♯": "#", "♭": "b" };
  function sade(s) { return s.replace(/İ/g, "i").toLowerCase().replace(/\u0307/g, "").replace(/[çğıöşüâîû♯♭]/g, function (c) { return HARF[c]; }); }
  tumu.forEach(function (f) {
    f.s = { ad: sade(f.ad), kisa: sade(f.kisa), ara: sade(f.ara), ozet: sade(f.ozet), modul: sade(f.m.ad + " " + f.m.en), metin: sade([f.neZaman, f.m.ad].concat(f.metin, f.notlar, f.ileri.map(function (i) { return i.join(" "); }), f.parametreler.map(function (p) { return p[0]; })).join(" ")) };
  });
  function ara(q) {
    var kelime = sade(q).trim().replace(/^librosa\.(?=\w)/, "").split(/\s+/).filter(Boolean), bitisik = kelime.join("_");
    if (!kelime.length) return [];
    return tumu.map(function (f) {
      var s = f.s, p = 0;
      if (s.kisa === bitisik) p += 1000; else if (s.kisa.startsWith(bitisik)) p += 500 - s.kisa.length; else if (s.kisa.includes(bitisik)) p += 250 - s.kisa.length;
      for (var i = 0; i < kelime.length; i++) {
        var k = kelime[i], t = 0, kb = new RegExp("(^|[^a-z0-9])" + k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
        if (s.ad.includes(k)) t = 60; else if (kb.test(s.ara)) t = 45 + Math.max(0, 20 - 4 * (s.ara.slice(0, s.ara.search(kb)).match(/ /g) || []).length); else if (s.ara.includes(k)) t = 25; else if (kb.test(s.modul)) t = 32; else if (kb.test(s.ozet)) t = 30; else if (kb.test(s.metin)) t = 8;
        if (!t) return null; p += t;
      }
      if (f.tur === "sınıf" && f.m.id === "display") p -= 15;      // biçimleyiciler aynı adlı özelliklerin önüne geçmesin
      return { f: f, p: p };
    }).filter(Boolean).sort(function (a, b) { return b.p - a.p || a.f.m.no - b.f.m.no; }).slice(0, 40).map(function (x) { return x.f; });
  }
  var secili = -1;
  function isaretle(ad, q) {
    var k = sade(q).trim().replace(/^librosa\./, "").replace(/\s+/g, "_"), i = k ? sade(ad).indexOf(k) : -1;
    return i < 0 ? kacir(ad) : kacir(ad.slice(0, i)) + "<mark>" + kacir(ad.slice(i, i + k.length)) + "</mark>" + kacir(ad.slice(i + k.length));
  }
  function aramaCiz() {
    var q = arama.value, var_ = q.trim().length > 0, l = var_ ? ara(q) : [];
    gezinme.hidden = var_; sonuclar.hidden = !var_; arama.setAttribute("aria-expanded", var_); secili = l.length ? 0 : -1;
    sonuclar.innerHTML = l.map(function (f, i) {
      return '<li role="option" id="s-' + i + '" aria-selected="' + (i === 0) + '"><a href="' + f.yol + '" tabindex="-1"><code>' + isaretle(f.ad.replace(/^librosa\./, ""), q) + "</code><span>" + bicim(f.ozet).replace(/<\/?a[^>]*>/g, "") + "</span></a></li>";
    }).join("") || (var_ ? '<li class="bos">“' + kacir(q.trim()) + "” için sonuç yok. İngilizce fonksiyon adını ya da daha kısa bir kelimeyi deneyin.</li>" : "");
    $("#arama-durum").textContent = var_ ? l.length + " sonuç" : "";
    if (secili >= 0) arama.setAttribute("aria-activedescendant", "s-0"); else arama.removeAttribute("aria-activedescendant");
    $(".kenar-govde").scrollTop = 0;
  }
  arama.addEventListener("input", aramaCiz);
  arama.addEventListener("keydown", function (e) {
    var l = sonuclar.querySelectorAll("[role=option]");
    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && l.length) {
      e.preventDefault(); l[secili].setAttribute("aria-selected", "false");
      secili = (secili + (e.key === "ArrowDown" ? 1 : l.length - 1)) % l.length;
      l[secili].setAttribute("aria-selected", "true"); l[secili].scrollIntoView({ block: "nearest" }); arama.setAttribute("aria-activedescendant", "s-" + secili);
    } else if (e.key === "Enter" && l[secili]) { e.preventDefault(); git($("a", l[secili]).getAttribute("href")); }
    else if (e.key === "Escape") { e.stopPropagation(); if (arama.value) { arama.value = ""; aramaCiz(); } else { arama.blur(); cekmece(false); } }
  });
  function git(h) { arama.value = ""; aramaCiz(); if (location.hash === h) yonlendir(); else location.hash = h; }
  sonuclar.addEventListener("click", function (e) { var a = e.target.closest("a"); if (a && !e.ctrlKey && !e.metaKey) { e.preventDefault(); git(a.getAttribute("href")); } });

  /* ---------- Menü ve çekmece ---------- */
  var donus = null, acMi = false;
  function cekmece(ac, odak) {
    if (ac === acMi || (ac && !mobil.matches)) return;
    acMi = ac; kenar.classList.toggle("acik", ac); perde.hidden = !ac;
    icerik.inert = ac; $(".alt-cubuk").inert = ac; document.body.style.overflow = ac ? "hidden" : "";
    $("#mobil-menu").setAttribute("aria-expanded", ac);
    if (ac) { donus = document.activeElement; (odak || $("#kenar-kapat")).focus(); var e = $("li a.etkin", gezinme); if (e && !odak) e.scrollIntoView({ block: "center" }); }
    else if (donus) { donus.focus({ preventScroll: true }); donus = null; }
  }
  function kenarAyar(ac) { if (ac) delete kok.dataset.kenar; else kok.dataset.kenar = "kapali"; sakla("rehber-kenar", ac ? "acik" : "kapali"); $(ac ? "#kenar-kapat" : "#kenar-ac").focus(); }
  $("#kenar-kapat").addEventListener("click", function () { mobil.matches ? cekmece(false) : kenarAyar(false); });
  $("#kenar-ac").addEventListener("click", function () { kenarAyar(true); });
  $("#mobil-menu").addEventListener("click", function () { cekmece(true); });
  $("#mobil-ara").addEventListener("click", function () { cekmece(true, arama); });
  perde.addEventListener("click", function () { cekmece(false); });
  mobil.addEventListener("change", function () { cekmece(false); });
  kenar.addEventListener("click", function (e) { var a = e.target.closest('a[href^="#/"]'); if (a && a.getAttribute("href") === location.hash) yonlendir(); });
  var dx = null;
  kenar.addEventListener("touchstart", function (e) { dx = [e.touches[0].clientX, e.touches[0].clientY]; }, { passive: true });
  kenar.addEventListener("touchend", function (e) {
    if (!dx) return; var x = e.changedTouches[0].clientX - dx[0], y = e.changedTouches[0].clientY - dx[1]; dx = null;
    if (x < -60 && Math.abs(x) > 1.8 * Math.abs(y)) cekmece(false);
  }, { passive: true });
  document.addEventListener("keydown", function (e) {
    var yaziyor = /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) && e.target.type !== "range";
    if ((e.key === "/" && !yaziyor && !e.ctrlKey && !e.metaKey && !e.altKey) || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault();
      if (mobil.matches) cekmece(true, arama); else { if (kok.dataset.kenar) kenarAyar(true); arama.focus(); arama.select(); }
    } else if (e.key === "Escape") cekmece(false);
    else if (e.key === "Tab" && acMi) {
      var o = [].filter.call(kenar.querySelectorAll("a, button, input"), function (x) { return x.offsetParent && x.tabIndex >= 0; }), b = o[0], s = o[o.length - 1];
      if (e.shiftKey && document.activeElement === b) { e.preventDefault(); s.focus(); } else if (!e.shiftKey && document.activeElement === s) { e.preventDefault(); b.focus(); }
    }
  });

  /* ---------- Tema ---------- */
  var AY = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7Z"/></svg>';
  var GUNES = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="3.4"/><path d="M10 2v1.6M10 16.4V18M2 10h1.6M16.4 10H18M4.3 4.3l1.2 1.2M14.5 14.5l1.2 1.2M4.3 15.7l1.2-1.2M14.5 5.5l1.2-1.2"/></svg>';
  function temaYaz() {
    var koyu = kok.dataset.tema === "koyu";
    document.querySelectorAll("[data-tema-degistir]").forEach(function (d) {
      d.innerHTML = (koyu ? GUNES : AY) + "<span>" + (koyu ? "Açık tema" : "Koyu tema") + "</span>";
      d.title = koyu ? "Açık temaya geç" : "Koyu temaya geç";
    });
    icerik.querySelectorAll("img[data-sekil]").forEach(function (i) { i.src = "varlik/sekil/" + i.dataset.sekil + "-" + kok.dataset.tema + ".webp"; });
  }
  document.querySelectorAll("[data-tema-degistir]").forEach(function (d) {
    d.addEventListener("click", function () { kok.dataset.tema = kok.dataset.tema === "koyu" ? "acik" : "koyu"; sakla("rehber-tema", kok.dataset.tema); temaYaz(); });
  });

  /* ---------- Sayfa içi düğmeler ---------- */
  function yedekKopya(s) {
    var t = document.createElement("textarea"); t.value = s; t.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(t); t.select();
    var ok = false; try { ok = document.execCommand("copy"); } catch (e) {} t.remove(); return ok;
  }
  icerik.addEventListener("click", function (e) {
    var d = e.target.closest(".kopyala");
    if (d) {
      var s = $("pre", d.closest(".kod")).textContent;
      var bitti = function (ok) {
        clearTimeout(d.z); d.classList.toggle("oldu", ok); if (!d.eski) d.eski = d.innerHTML; d.textContent = ok ? "Kopyalandı" : "Kopyalanamadı";
        d.z = setTimeout(function () { d.innerHTML = d.eski; d.classList.remove("oldu"); }, 1600);
      };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(s).then(function () { bitti(true); }, function () { bitti(yedekKopya(s)); });
      else bitti(yedekKopya(s));
      return;
    }
    if (e.target.closest("#ileri-dugme")) {
      ileriAcik = !ileriAcik; sakla("rehber-ileri", ileriAcik ? "acik" : "kapali");
      icerik.querySelectorAll(".ileri details").forEach(function (x) { x.open = ileriAcik; });
      var b = $("#ileri-dugme"); b.textContent = ileriYazi(); b.setAttribute("aria-pressed", ileriAcik); return;
    }
    var a = e.target.closest('a[href^="#/"]');
    if (a && a.getAttribute("href") === location.hash) yonlendir();   // aynı adrese yeniden tıklama
  });

  window.addEventListener("hashchange", yonlendir);
  temaYaz(); yonlendir();
})();
