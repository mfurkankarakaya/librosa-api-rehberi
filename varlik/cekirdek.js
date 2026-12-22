/* Veri dosyaları bu nesneye kaydolur. fetch kullanılmaz; bu sayede
   index.html çift tıklanarak (file://) açıldığında da her şey çalışır. */
var REHBER = {
  moduller: [],
  modul: function (m) { this.moduller.push(m); },

  // Düz tırnak ve kesme işaretlerini tipografik biçimlerine çevirir (kod dışındaki metinde)
  tirnak: function () {
    var acik = false;
    return function (s) {
      return s.replace(/"/g, function () { acik = !acik; return acik ? "\u201c" : "\u201d"; }).replace(/'/g, "\u2019");
    };
  }
};
