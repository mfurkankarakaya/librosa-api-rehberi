/* Giriş sayfası: canlı STFT deneyi ve başlangıç metinleri. */
var Giris = (function () {
  var MAGMA = [[0,0,4],[28,16,68],[79,18,123],[129,37,129],[181,54,122],[229,80,100],[251,135,97],[254,194,135],[252,253,191]];
  var PALET = (function () {
    var p = new Uint8ClampedArray(256 * 3);
    for (var i = 0; i < 256; i++) {
      var x = i / 255 * (MAGMA.length - 1), k = Math.min(Math.floor(x), MAGMA.length - 2), f = x - k;
      for (var c = 0; c < 3; c++) p[i * 3 + c] = MAGMA[k][c] * (1 - f) + MAGMA[k + 1][c] * f;
    }
    return p;
  })();
  var SURE = 1.2, UST_HZ = 1600;

  // Deney sinyali: yarım ton aralıklı iki ses ve 45 ms arayla iki tık
  function sinyal(sr) {
    var n = Math.round(SURE * sr), y = new Float64Array(n), i;
    for (i = 0; i < n; i++) {
      var t = i / sr, z = Math.min(1, Math.min(t - .04, SURE - .04 - t) / .02);
      if (z > 0) y[i] = z * .32 * (Math.sin(2 * Math.PI * 440 * t) + Math.sin(2 * Math.PI * 466.16 * t));
    }
    [.6, .645].forEach(function (t) {
      var b = Math.round(t * sr), m = Math.round(.0012 * sr);
      for (var j = 0; j < m; j++) y[b + j] += 2.2 * Math.exp(-4 * j / m) * (j % 2 ? -.4 : 1);
    });
    return y;
  }

  function fft(re, im) {
    var n = re.length, i, j = 0, k, t;
    for (i = 1; i < n; i++) {
      var bit = n >> 1;
      for (; j & bit; bit >>= 1) j ^= bit;
      j ^= bit;
      if (i < j) { t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; }
    }
    for (var len = 2; len <= n; len <<= 1) {
      var a = -2 * Math.PI / len, wr = Math.cos(a), wi = Math.sin(a), h = len >> 1;
      for (i = 0; i < n; i += len) {
        var cr = 1, ci = 0;
        for (k = 0; k < h; k++) {
          var u = i + k, v = u + h, xr = re[v] * cr - im[v] * ci, xi = re[v] * ci + im[v] * cr;
          re[v] = re[u] - xr; im[v] = im[u] - xi; re[u] += xr; im[u] += xi;
          t = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t;
        }
      }
    }
  }

  function ciz(tuval, sr, N, hop) {
    var y = sinyal(sr), kare = 1 + Math.floor(y.length / hop), satir = Math.min(N / 2, Math.ceil(UST_HZ * N / sr) + 1);
    var P = new Float32Array(kare * satir), w = new Float64Array(N), tepe = 1e-12, i, t;
    for (i = 0; i < N; i++) w[i] = .5 - .5 * Math.cos(2 * Math.PI * i / N);
    for (t = 0; t < kare; t++) {
      var re = new Float64Array(N), im = new Float64Array(N), b = t * hop - N / 2;
      for (i = 0; i < N; i++) if (b + i >= 0 && b + i < y.length) re[i] = y[b + i] * w[i];
      fft(re, im);
      for (i = 0; i < satir; i++) { var g = (re[i] * re[i] + im[i] * im[i]) / (N * N); P[t * satir + i] = g; if (g > tepe) tepe = g; }
    }
    // Her STFT hücresi bir piksel; büyütme yumuşatılmadan yapılır ki ızgara görünsün
    var kucuk = document.createElement("canvas"); kucuk.width = kare; kucuk.height = satir;
    var kx = kucuk.getContext("2d"), r = kx.createImageData(kare, satir);
    for (t = 0; t < kare; t++) for (i = 0; i < satir; i++) {
      var db = 10 * Math.log10(P[t * satir + i] / tepe + 1e-12), c = Math.max(0, Math.min(255, Math.round((db + 55) / 55 * 255)));
      var o = ((satir - 1 - i) * kare + t) * 4;
      r.data[o] = PALET[c * 3]; r.data[o + 1] = PALET[c * 3 + 1]; r.data[o + 2] = PALET[c * 3 + 2]; r.data[o + 3] = 255;
    }
    kx.putImageData(r, 0, 0);
    var o2 = Math.min(2, window.devicePixelRatio || 1);
    tuval.width = Math.max(1, Math.round(tuval.clientWidth * o2)); tuval.height = Math.max(1, Math.round(tuval.clientHeight * o2));
    var x = tuval.getContext("2d"); x.imageSmoothingEnabled = false;
    x.drawImage(kucuk, 0, 0, tuval.width, tuval.height);
  }

  function sayi(v, h) { return v.toLocaleString("tr-TR", { maximumFractionDigits: h, minimumFractionDigits: 0 }); }

  function html(R) {
    var toplam = 0;
    var satirlar = R.moduller.map(function (m) {
      var n = m.bolumler.reduce(function (a, b) { return a + b.fonksiyonlar.length; }, 0); toplam += n;
      return '<li><a href="#/' + m.id + '"><span class="no">' + m.no + '</span><b>' + m.ad + "<small>" + m.en + '</small></b><span class="ac">' +
        Renklendir.kacir(R.tirnak()(m.giris[0].replace(/`/g, ""))) + '</span><span class="say">' + n + " madde</span></a></li>";
    }).join("");
    return '<div class="sayfa ana"><h1>Librosa 1.1.0 Türkçe API rehberi</h1>' +
      '<p class="giris">Kütüphanedeki ' + toplam + " fonksiyon ve sınıfın hepsi burada. Her madde önce ne işe yaradığını anlatır, " +
      "sonra çalıştırılmış bir örnek verir; ince ayrıntılar açılır notlarda durur.</p>" +
      '<section class="deney" aria-label="STFT deneyi"><div class="deney-resim"><canvas role="img" aria-label="Seçilen ayarlarla hesaplanan spektrogram"></canvas>' +
      '<span style="left:.75rem;top:.6rem">1600 Hz</span><span style="left:.75rem;bottom:.6rem">0 Hz</span><span style="right:.75rem;bottom:.6rem">1,2 saniye</span></div>' +
      '<div class="deney-alt"><div class="ayarlar">' +
      '<div class="ayar"><label for="d-nfft"><code>n_fft</code></label><input id="d-nfft" type="range" min="8" max="13" step="1" value="11"><output for="d-nfft"></output></div>' +
      '<div class="ayar"><label for="d-hop"><code>hop_length</code></label><input id="d-hop" type="range" min="6" max="11" step="1" value="9"><output for="d-hop"></output></div>' +
      '<div class="ayar"><label for="d-sr"><code>sr</code></label><input id="d-sr" type="range" min="0" max="4" step="1" value="2"><output for="d-sr"></output></div>' +
      '<div class="ayar"><label for="d-sure">Kayıt süresi</label><input id="d-sure" type="range" min="1" max="300" step="1" value="30"><output for="d-sure"></output></div>' +
      '</div><div class="sekil-kutu"><p class="sekil-sonuc" aria-live="polite"></p><dl class="olcu"></dl></div></div></section>' +
      '<p class="deney-not">Resimde yarım ton aralıklı iki nota (A4 ve A♯4) ile 45 ms arayla iki tık var. <code>n_fft</code>’yi büyütün: notalar ayrılır, tıklar birleşir. ' +
      'Küçültün: tam tersi olur. Zaman ile frekans çözünürlüğü arasındaki bu ödünleşim, <a href="#/spectral/librosa.stft"><code>librosa.stft</code></a> ile yapılan her seçimin temelidir.</p>' +
      '<h2>MIR’a yeni başlıyorsanız</h2><p class="dar">Bu sırayla okuyun. Sekiz maddenin sonunda bir kaydı açıp çizebilir, özelliklerini çıkarabilir ve temposunu bulabilirsiniz.</p><ol class="yol">' +
      [["core/librosa.load", "load", "Ses dosyasını sayı dizisine çevirin."],
       ["display/librosa.display.waveshow", "waveshow", "Dalga formuna bakın."],
       ["spectral/librosa.stft", "stft", "Hangi frekans, ne zaman? Spektrogramı hesaplayın."],
       ["core/librosa.amplitude_to_db", "amplitude_to_db", "Genliği kulağın ölçeğine getirin."],
       ["display/librosa.display.specshow", "specshow", "Sonucu doğru eksenlerle çizin."],
       ["feature/librosa.feature.melspectrogram", "melspectrogram", "Modellerin sevdiği özeti çıkarın."],
       ["feature/librosa.feature.chroma_cqt", "chroma_cqt", "Hangi notaların duyulduğuna bakın."],
       ["beat/librosa.beat.beat_track", "beat_track", "Tempoyu ve vuruşları bulun."]].map(function (a) {
        return '<li><a href="#/' + a[0] + '"><code>' + a[1] + "</code></a>" + a[2] + "</li>"; }).join("") + "</ol>" +
      '<h2>Bütün modüller</h2><ul class="mod-liste">' + satirlar + "</ul>" +
      '<h2>Önceki sürümlerden geliyorsanız</h2><p class="dar">Eski kodu sessizce etkileyen ya da bozan değişiklikler:</p><ul class="maddeler">' + [
        "<code>stream</code> artık varsayılan olarak 22050 Hz’e çevirir. Dosyanın kendi hızı için <code>sr=None</code> yazın. " + b("core/librosa.stream", "Ayrıntı"),
        "<code>note_to_hz</code> sent değerlerini artık yuvarlamaz: <code>\"A4+25\"</code> 440 değil 446,4 Hz verir (1.0). " + b("conversions/librosa.note_to_hz", "Ayrıntı"),
        "<code>hybrid_cqt</code> ve <code>pseudo_cqt</code> kullanımdan kaldırıldı; 2.0.0’da silinecek. " + b("spectral/librosa.cqt", "cqt maddesi"),
        "<code>recurrence_matrix(sym=...)</code> yerine <code>mutual=...</code>, <code>onset_strength</code> ve <code>pcen</code> için <code>ref=...</code> yerine <code>S_ref=...</code> yazılır.",
        "<code>griffinlim(random_state=...)</code> yerine <code>rng=...</code> kullanılır; eski ad 1.2’de silinecek. " + b("spectral/librosa.griffinlim", "Ayrıntı"),
        "<code>phase_vocoder</code> artık <code>hop_length</code> ve <code>n_fft</code> almaz; <code>display.cmap</code> yerine <code>display.infer_cmap</code> gelir.",
        "<code>yin</code> ve <code>pyin</code> için <code>win_length</code> kaldırıldı (1.0); <code>audioread</code> desteği de bitti, çözme işi yalnız <code>soundfile</code> ile yapılır.",
        "<code>waveshow</code> ve <code>wavebars</code> için stereo girdi kullanımdan kaldırıldı. " + b("display/librosa.display.multiplot", "multiplot kullanın"),
        "Hatalar artık daha ayrıntılı sınıflardan gelir; eski <code>except</code> satırlarınız çalışmaya devam eder. " + b("exceptions", "İstisnalar"),
        "En düşük Python sürümü 3.13’tür."
      ].map(function (s) { return "<li>" + s + "</li>"; }).join("") + "</ul>" +
      '<h2>Örnekleri çalıştırmak</h2><div class="dar"><p>Sayfadaki bütün çıktılar ve grafikler, librosa 1.1.0 kurulu bir ortamda gösterilen kod çalıştırılarak üretildi. ' +
      "Grafiklerin renkleri bu sitenin temasına uyarlandı; sizde Matplotlib’in kendi renkleri görünür.</p>" +
      kodKutusu('pip install "librosa==1.1.0" matplotlib', "Kurulum") +
      "<p><code>librosa.loadx(\"trumpet\")</code> gibi çağrılar örnek kaydı ilk seferde internetten indirir ve saklar. Kendi kaydınızla denemek için o satırı " +
      '<code>librosa.load("dosya.wav")</code> ile değiştirin.</p></div></div>';
  }
  function b(yol, ad) { return '<a href="#/' + yol + '">' + ad + "</a>."; }
  function kodKutusu(kod, ad) { return '<div class="kod"><div class="kod-ust"><span>' + ad + '</span><button class="kopyala" type="button">Kopyala</button></div><pre tabindex="0"><code>' + Renklendir.kacir(kod) + "</code></pre></div>"; }

  function baslat(kok) {
    var HIZ = [8000, 16000, 22050, 44100, 48000], $ = function (s) { return kok.querySelector(s); };
    var tuval = $("canvas"), g = { n: $("#d-nfft"), h: $("#d-hop"), s: $("#d-sr"), d: $("#d-sure") }, bekleyen = 0, sonAnahtar = "";
    function guncelle() {
      var N = 1 << g.n.value, hop = 1 << g.h.value, sr = HIZ[g.s.value], sure = +g.d.value;
      g.n.nextElementSibling.textContent = N; g.h.nextElementSibling.textContent = hop; g.s.nextElementSibling.textContent = sr;
      g.d.nextElementSibling.textContent = sure < 60 ? sure + " sn" : Math.floor(sure / 60) + ":" + String(sure % 60).padStart(2, "0");
      var satir = 1 + N / 2, sutun = 1 + Math.floor(sure * sr / hop);
      $(".sekil-sonuc").innerHTML = "<span>librosa.stft(y, n_fft=" + N + ", hop_length=" + hop + ").shape</span>(" + satir + ", " + sutun + ")";
      $(".olcu").innerHTML = [["Kutu aralığı", sayi(sr / N, 1) + " Hz"], ["Kare aralığı", sayi(1000 * hop / sr, 1) + " ms"],
        ["Pencere süresi", sayi(1000 * N / sr, 0) + " ms"], ["Örtüşme", hop >= N ? "yok; sinyalin bir bölümü atlanabilir" : "%" + sayi(100 * (1 - hop / N), 0)],
        ["Bellek (complex64)", sayi(satir * sutun * 8 / 1e6, 1) + " MB"]].map(function (a) { return "<dt>" + a[0] + "</dt><dd>" + a[1] + "</dd>"; }).join("");
      var anahtar = [N, hop, sr, tuval.clientWidth].join();
      if (anahtar !== sonAnahtar) { sonAnahtar = anahtar; cancelAnimationFrame(bekleyen); bekleyen = requestAnimationFrame(function () { if (tuval.isConnected) ciz(tuval, sr, N, hop); }); }
    }
    Object.keys(g).forEach(function (k) { g[k].addEventListener("input", guncelle); });
    window.addEventListener("resize", function r() { tuval.isConnected ? guncelle() : window.removeEventListener("resize", r); });
    guncelle();
  }
  return { html: html, baslat: baslat };
})();
