/* Küçük Python renklendiricisi: tek düzenli ifade, tek geçiş. */
var Renklendir = (function () {
  var ANAHTAR = new Set(("False None True and as assert async await break class continue def del elif else except " +
    "finally for from global if import in is lambda nonlocal not or pass raise return try while with yield").split(" "));
  var YERLESIK = new Set(("abs all any bool dict enumerate float int isinstance len list max min print range round " +
    "set sorted str sum tuple type zip map filter reversed open iter next ValueError TypeError KeyError").split(" "));
  var PARCA = new RegExp([
    "(#[^\\n]*)",                                                              // 1 yorum
    "((?:[rRbBuUfF]{1,2})?(?:\"\"\"[\\s\\S]*?\"\"\"|'''[\\s\\S]*?'''|\"(?:\\\\.|[^\"\\\\\\n])*\"|'(?:\\\\.|[^'\\\\\\n])*'))", // 2 dize
    "(\\b(?:0[xX][\\da-fA-F]+|\\d[\\d_]*(?:\\.\\d*)?(?:[eE][+-]?\\d+)?j?)|\\.\\d+(?:[eE][+-]?\\d+)?)", // 3 sayı
    "(@[A-Za-z_][\\w.]*)(?=\\s*\\n)",                                           // 4 süsleyici
    "([A-Za-z_]\\w*)"                                                          // 5 ad
  ].join("|"), "g");

  function kacir(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function sar(sinif, s) { return '<span class="' + sinif + '">' + kacir(s) + "</span>"; }

  function dize(s) {
    var onek = /^[a-zA-Z]*/.exec(s)[0];
    if (!/f/i.test(onek)) return sar("k-dize", s);
    // f-dizelerde {ifade} bölümleri kod olarak renklendirilir
    return s.split(/(\{\{|\}\}|\{[^{}]*\})/).map(function (p) {
      if (!p) return "";
      if (p.length > 2 && p[0] === "{" && p[1] !== "{") return sar("k-isaret", "{") + python(p.slice(1, -1)) + sar("k-isaret", "}");
      return sar("k-dize", p);
    }).join("");
  }

  function python(kod) {
    var cikti = "", son = 0, onceki = "", m;
    var re = new RegExp(PARCA.source, "g");
    while ((m = re.exec(kod))) {
      cikti += kacir(kod.slice(son, m.index));
      son = re.lastIndex;
      var s = m[0];
      if (m[1]) cikti += sar("k-yorum", s);
      else if (m[2]) cikti += dize(s);
      else if (m[3]) cikti += sar("k-sayi", s);
      else if (m[4]) cikti += sar("k-cagri", s);
      else {
        var ardi = kod.slice(son), noktali = kod[m.index - 1] === ".";
        if (!noktali && ANAHTAR.has(s)) cikti += sar("k-anahtar", s);
        else if (onceki === "def" || onceki === "class") cikti += sar("k-cagri", s);
        else if (!noktali && YERLESIK.has(s) && /^\s*\(/.test(ardi)) cikti += sar("k-yerlesik", s);
        else if (/^\s*\(/.test(ardi)) cikti += sar("k-cagri", s);
        else if (/^=(?!=)/.test(ardi)) cikti += sar("k-param", s);
        else cikti += kacir(s);
        onceki = s;
      }
    }
    return cikti + kacir(kod.slice(son));
  }

  // Örnek çıktılarında (1025, 230) gibi dizi şekilleri öne çıkarılır
  function cikti(metin) {
    return kacir(metin).replace(/\((?:\d+,|\d+(?:, \d+)+)\)/g, '<span class="k-sekil">$&</span>');
  }

  return { python: python, cikti: cikti, kacir: kacir };
})();
