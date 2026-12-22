/* Modül 3: Görselleştirme */
REHBER.modul({
  no: 3,
  id: "display",
  ad: "Görselleştirme",
  en: "Display",
  giris: ["Sayıları okunur grafiklere çevirir. Bütün fonksiyonlar Matplotlib üzerine kuruludur; yaptıkları asıl iş eksenleri doğru birimle (saniye, Hz, nota, vuruş/dakika) etiketlemektir.", "Matplotlib, librosa'nın zorunlu bağımlılığı değildir. Eksikse `pip install matplotlib` ile kurun."],
  bolumler: [
    {
      id: "viz",
      ad: "Veri görselleştirme",
      en: "Data visualization",
      giris: ["Spektrogram ve dalga formu çizen altı ana fonksiyon."],
      fonksiyonlar: [
        {
          ad: "librosa.display.specshow",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Spektrogram, kroma, CQT, tempogram gibi matrisleri doğru eksenlerle çizer.",
          metin: ["Matris yalnızca satır ve sütundur; kaçıncı satırın kaç Hz olduğunu bilmez. `specshow`'a satırların ne anlama geldiğini `y_axis` ile söylersiniz, o da eksenleri sizin yerinize yazar.", "En sık kullanılanlar: STFT için `\"log\"` ya da `\"linear\"`, mel için `\"mel\"`, CQT için `\"cqt_note\"`, kroma için `\"chroma\"`, tempogram için `\"tempo\"`. Zaman ekseni için `x_axis=\"time\"` yeterlidir."],
          neZaman: "İki boyutlu her özelliği çizerken. MIR yazılarındaki şekillerin çoğu bu fonksiyonla üretilir.",
          imza: ["data", "*", "x_coords=None", "y_coords=None", "x_axis=None", "y_axis=None", "vscale=None", "sr=22050", "hop_length=512", "n_fft=None", "win_length=None", "fmin=None", "fmax=None", "tempo_min=16", "tempo_max=480", "tuning=0.0", "bins_per_octave=12", "key='C:maj'", "fifths_base='C'", "Sa=None", "mela=None", "thaat=None", "auto_aspect=True", "htk=False", "unicode=True", "intervals=None", "unison=None", "top_db=80.0", "cmap_seq='magma'", "cmap_bool='gray_r'", "cmap_div='coolwarm'", "cmap_cyclic='twilight_shifted'", "div_thresh=0.0", "ax=None", "**kwargs"],
          parametreler: [
            ["data", "ndarray [shape=(d, n)]", null, "", "Çizilecek matris, `(d, n)`. Çok kanallı veride tek kanal seçin ya da `librosa.display.multiplot` kullanın."],
            ["x_coords", "ndarray [shape=data.shape[0 veya 1]]", "None", "anahtar", "Sütunların konumlarını kendiniz verin (ör. vuruşa eşlenmiş özelliklerde vuruş zamanları)."],
            ["y_coords", "ndarray [shape=data.shape[0 veya 1]]", "None", "anahtar", "Satırların konumlarını kendiniz verin."],
            ["x_axis", "None veya str", "None", "anahtar", "Yatay eksen türü: `\"time\"`, `\"s\"`, `\"ms\"`, `\"frames\"`, `\"lag\"`, `\"tempo\"` ..."],
            ["y_axis", "None veya str", "None", "anahtar", "Dikey eksen türü: `\"log\"`, `\"linear\"`, `\"mel\"`, `\"cqt_note\"`, `\"chroma\"`, `\"chroma_fifths\"`, `\"tempo\"`, `\"tonnetz\"` ..."],
            ["vscale", "str", "None", "anahtar", "Değer dönüşümü: `\"dB\"`, `\"dB[power]\"`, `\"dBFS\"`, `\"dBFS[power]\"`, `\"phase\"`, `\"dphase\"`. Verilirse dB'ye ayrıca çevirmeniz gerekmez."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["hop_length", "int > 0", "512", "anahtar", "Zaman ekseni bununla hesaplanır; veriyi üretirken kullandığınız değer olmalı."],
            ["n_fft", "int > 0 veya None", "None", "anahtar", "Satır sayısından bulunur; yalnız tek sayıysa verin."],
            ["win_length", "int > 0 veya None", "None", "anahtar", "Fourier tempogramında tek sayı pencere için."],
            ["fmin", "float > 0, str veya None", "None", "anahtar", "En alt satırın frekansı. CQT/VQT eksenlerinde varsayılan C1'dir."],
            ["fmax", "float > 0, str veya None", "None", "anahtar", "Mel ekseninin üst sınırı."],
            ["tempo_min", "float > 0", "16", "anahtar", "Tempo ekseninin alt sınırı (vuruş/dakika)."],
            ["tempo_max", "float > 0", "480", "anahtar", "Tempo ekseninin üst sınırı."],
            ["tuning", "float", "0.0", "anahtar", "A4=440 Hz akordundan sapma, kutu kesri cinsinden. `None` verilen yerlerde sinyalden kestirilir."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["key", "str", "'C:maj'", "anahtar", "Nota adlarının yazımını belirleyen tonalite."],
            ["fifths_base", "str veya int", "'C'", "anahtar", "`\"chroma_fifths\"` ekseninin başlangıç notası."],
            ["Sa", "float veya int", "None", "anahtar", "Svara eksenlerinde tonik (Hz ya da kroma sırası)."],
            ["mela", "str veya int", "None", "anahtar", "Karnatik svara için melakarta raga."],
            ["thaat", "str", "None", "anahtar", "Hindustani svara için thaat adı."],
            ["auto_aspect", "bool", "True", "anahtar", "İki eksen aynı türdeyse kare en-boy oranı kullanılır."],
            ["htk", "bool", "False", "anahtar", "`True` ise HTK mel formülü, `False` ise Slaney (Auditory Toolbox) formülü kullanılır."],
            ["unicode", "bool", "True", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."],
            ["intervals", "str veya [1, 2) aralığında float dizisi", "None", "anahtar", "FJS eksenlerinde aralık sistemi."],
            ["unison", "str", "None", "anahtar", "FJS eksenlerinde birim sesin nota adı."],
            ["top_db", "float", "80.0", "anahtar", "dB ölçeklerinde tepenin kaç dB altının gösterileceği."],
            ["cmap_seq", "str veya matplotlib.colors.Colormap", "'magma'", "anahtar", "Tek yönlü veriler için renk haritası."],
            ["cmap_bool", "str veya matplotlib.colors.Colormap", "'gray_r'", "anahtar", "Mantıksal veriler için renk haritası."],
            ["cmap_div", "str veya matplotlib.colors.Colormap", "'coolwarm'", "anahtar", "Hem negatif hem pozitif veriler için renk haritası."],
            ["cmap_cyclic", "str veya matplotlib.colors.Colormap", "'twilight_shifted'", "anahtar", "Faz verisi için döngüsel renk haritası."],
            ["div_thresh", "float", "0.0", "anahtar", "Iraksak renk haritasının orta noktası."],
            ["ax", "matplotlib.axes.Axes veya None", "None", "anahtar", "Çizilecek eksen. `None` ise geçerli eksen."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`matplotlib.pyplot.pcolormesh`'e iletilir."]
          ],
          doner: "`QuadMesh` nesnesi. Renk çubuğu eklemek için saklayın.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("nutcracker", duration=15)
M = librosa.feature.melspectrogram(y=y, sr=sr)
kroma = librosa.feature.chroma_cqt(y=y, sr=sr)

fig, ax = plt.subplots(2, 1, sharex=True, figsize=(7.2, 4.6))
img = librosa.display.specshow(M, sr=sr, x_axis="time", y_axis="mel",
                               vscale="dBFS[power]", ax=ax[0])
librosa.display.colorbar_db(img, ax=ax[0])
img2 = librosa.display.specshow(kroma, sr=sr, x_axis="time",
                                y_axis="chroma", ax=ax[1])
fig.colorbar(img2, ax=ax[1])
ax[0].label_outer()
print(type(img).__name__)
plt.show()`,
          cikti: "QuadMesh",
          sekil: [
            {
              ad: "display-specshow",
              en: 1080,
              boy: 690
            }
          ],
          notlar: ["`hop_length`, `sr`, `fmin`, `bins_per_octave` değerlerini veriyi üretirken kullandıklarınızla **aynı** verin. Uyuşmazlık hata vermez, eksenleri yanlış yazar.", "`D` karmaşıksa önce `np.abs(D)` alın; dB'ye çevirmeyi unutursanız resim neredeyse tamamen siyah görünür."],
          ileri: [
            ["`vscale` ile elle dönüşüm farkı", "1.0'dan beri `vscale=\"dBFS\"` yazmak `amplitude_to_db(np.abs(S), ref=np.max)` yerine geçer. Veri mel gibi güç ölçeğindeyse mutlaka `[power]` ekleyin; aksi halde dB aralığı iki kat görünür."],
            ["Dosyalar arası karşılaştırma", "Her şekil kendi renk aralığını seçer. Yan yana koyacağınız resimlerde `vmin` ve `vmax` değerlerini `kwargs` ile sabitleyin."],
            ["Beşliler çemberi görünümü", "1.1 ile gelen `y_axis=\"chroma_fifths\"` satırları do–sol–re–la… sırasına dizer; yakın tonaliteler komşu satırlara düşer. Bu eksen veriyi yeniden sıralar, bu yüzden `\"chroma\"` ekseniyle `sharey` yapmayın."],
            ["Yayın için çıktı", "Ağ yapısı rasterleştirilir (`rasterized=True`), böylece PDF dosyaları küçük kalır ve yazılar vektörel olur. Kaydederken `dpi=300` verin."]
          ],
          bkz: ["librosa.display.multiplot", "librosa.display.colorbar_db", "librosa.display.infer_cmap", "librosa.amplitude_to_db"],
          ara: "spektrogram çizme grafik görsel plot"
        },
        {
          ad: "librosa.display.waveshow",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Dalga formunu çizer; yakınlaştırınca örnekleri, uzaklaştırınca zarfı gösterir.",
          metin: ["Beş dakikalık bir kayıtta altı milyondan çok nokta vardır; hepsini çizmek hem yavaş hem anlamsızdır. `waveshow` uzaktan bakarken yalnız dış hatları çizer, yeterince yaklaştığınızda gerçek örneklere geçer."],
          neZaman: "Bir kaydın genel dinamiğini, sessiz bölümlerini ve ataklarını göz ucuyla görmek istediğinizde.",
          imza: ["y", "*", "sr=22050", "max_points=11025", "axis='time'", "offset=0.0", "marker=''", "where='post'", "label=None", "transpose=False", "mask=None", "ax=None", "invert=False", "invert_color=None", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(n,) veya (2,n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["max_points", "int > 0", "11025", "anahtar", "Bundan az örnek görünüyorsa ham örnekler, çoksa zarf çizilir."],
            ["axis", "str veya None", "'time'", "anahtar", "Zaman ekseni biçimi: `\"time\"`, `\"s\"`, `\"ms\"`, `\"m\"`, `\"h\"`, `\"lag\"` ya da `None`."],
            ["offset", "float", "0.0", "anahtar", "Çizimin başlayacağı saniye; kesit çizerken gerçek zamanı göstermek için."],
            ["marker", "str", "''", "anahtar", "Örnek noktası simgesi (`\".\"` gibi); yalnız ham görünümde."],
            ["where", "{'pre', 'mid', 'post'}", "'post'", "anahtar", "Basamak çiziminde ara değer yönü: `\"pre\"`, `\"mid\"`, `\"post\"`."],
            ["label", "str veya None", "None", "anahtar", "Lejant etiketi."],
            ["transpose", "bool", "False", "anahtar", "`True` ise dikey çizer."],
            ["mask", "ndarray [shape=(n,)] veya None", "None", "anahtar", "`wavef0`'ın kullandığı maske; doğrudan kullanmanız önerilmez."],
            ["ax", "matplotlib.axes.Axes veya None", "None", "anahtar", "Çizilecek eksen."],
            ["invert", "bool", "False", "anahtar", "`True` ise ön plan ile arka plan yer değiştirir."],
            ["invert_color", "str, demet, None", "None", "anahtar", "Ters görünümde dalganın rengi."],
            ["**kwargs", "", null, "", "`fill_between` ve `step` için ortak Matplotlib seçenekleri (`color`, `alpha`)."]
          ],
          doner: "Çizimi yöneten `AdaptiveWaveplot` nesnesi.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")

fig, ax = plt.subplots(1, 2, sharey=True)
librosa.display.waveshow(y, sr=sr, ax=ax[0])
ax[0].set(title="bütünü (zarf)")
librosa.display.waveshow(y, sr=sr, ax=ax[1], marker=".")
ax[1].set(title="15 ms (örnekler)", xlim=[1.0, 1.015])
ax[1].locator_params(axis="x", nbins=4)
print(len(y), "örnek,", round(len(y) / sr, 2), "saniye")
plt.show()`,
          cikti: "117601 örnek, 5.33 saniye",
          sekil: [
            {
              ad: "display-waveshow",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Stereo girdi 1.1'de kullanımdan kaldırıldı, 1.2'de silinecek. Kanalları ayrı göstermek için `librosa.display.multiplot` kullanın."],
          ileri: [
            ["Zarf görünümü yanıltabilir", "Çizilen zarf simetriktir: mutlak tepe değeri yukarı ve aşağı yansıtılır. Doğru akım kayması ya da asimetrik dalga biçimi bu görünümde görülmez. 1.2 sürümünde varsayılanın işaretli alt/üst zarfa döneceği duyuruldu."],
            ["Etkileşimli kullanım", "Jupyter'de `%matplotlib widget` ile yakınlaştırdıkça görünüm kendiliğinden değişir; sabit resimlerde ise karar çizim anındaki `xlim`'e göre verilir."]
          ],
          bkz: ["librosa.display.wavebars", "librosa.display.multiplot", "librosa.display.AdaptiveWaveplot", "librosa.envelope"],
          ara: "dalga formu waveform çizme"
        },
        {
          ad: "librosa.display.wavebars",
          tur: "fonksiyon",
          etiket: ["yeni10"],
          ozet: "Dalga formunu müzik uygulamalarındaki gibi çubuklarla çizer.",
          metin: ["Sesli mesajlarda gördüğünüz yuvarlak uçlu çubukların aynısıdır. Ayrıntı değil izlenim verir; küçük alanlarda çok daha temiz görünür."],
          neZaman: "Sunum, afiş, web sayfası ya da ders materyali için sade bir dalga görseli isterken.",
          imza: ["y", "*", "sr=22050", "n_bars=100", "gap_ratio=0.4", "rounding_ratio=0.5", "axis='time'", "offset=0.0", "invert=False", "invert_color=None", "transpose=False", "label=None", "ax=None", "**patch_kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(n,) veya (2,n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["n_bars", "int > 0", "100", "anahtar", "Çubuk sayısı."],
            ["gap_ratio", "float, [0, 1]", "0.4", "anahtar", "Çubuk genişliğinin ne kadarının boşluk bırakılacağı (0–1)."],
            ["rounding_ratio", "float, [0, 1]", "0.5", "anahtar", "Köşe yuvarlaklığı; 0 dikdörtgen, 0.5 yuvarlak uç."],
            ["axis", "str veya None", "'time'", "anahtar", "Zaman ekseni biçimi."],
            ["offset", "float", "0.0", "anahtar", "Başlangıç saniyesi."],
            ["invert", "bool", "False", "anahtar", "Ön plan ve arka planı değiştirir."],
            ["invert_color", "str, demet, None", "None", "anahtar", "Ters görünümde dalga rengi."],
            ["transpose", "bool", "False", "anahtar", "`True` ise dikey çizer."],
            ["label", "str veya None", "None", "anahtar", "Lejant etiketi."],
            ["ax", "matplotlib.axes.Axes veya None", "None", "anahtar", "Çizilecek eksen."],
            ["**patch_kwargs", "dict", null, "", "`FancyBboxPatch` seçenekleri (`color`, `alpha`)."]
          ],
          doner: "`PatchCollection` nesnesi.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
fig, ax = plt.subplots(figsize=(7.2, 1.8))
cubuk = librosa.display.wavebars(y, sr=sr, n_bars=80, ax=ax)
print(type(cubuk).__name__)
plt.show()`,
          cikti: "PatchCollection",
          sekil: [
            {
              ad: "display-wavebars",
              en: 1080,
              boy: 270
            }
          ],
          notlar: ["Stereo girdi 1.1'de kullanımdan kaldırıldı; kanalları ayrı çizin."],
          ileri: [
            ["Ölçüm için değil", "Her çubuk bölmesinin mutlak tepesidir. Kısa bir tıklama bütün çubuğu yükseltir; karşılaştırmalı dinamik incelemesi için `librosa.feature.rms` çizin."]
          ],
          bkz: ["librosa.display.waveshow", "librosa.display.waveloop"],
          ara: "çubuk dalga sesli mesaj görsel"
        },
        {
          ad: "librosa.display.wavef0",
          tur: "fonksiyon",
          etiket: ["yeni10"],
          ozet: "Dalga formunu perde çizgisinin üzerinde gezdirerek çizer.",
          metin: ["Tek resimde iki bilgi verir: çizginin yüksekliği hangi perdenin çalındığını, kalınlığı ne kadar güçlü çalındığını gösterir."],
          neZaman: "Şarkı söyleme, taksim, tek sesli çalgı ya da konuşma ezgisini nota benzeri bir görünümle anlatırken.",
          imza: ["y", "*", "f0", "sr=22050", "hop_length=512", "bins_per_octave=12", "time_axis='time'", "freq_axis='cqt_note'", "offset=0.0", "key='C:maj'", "Sa=None", "mela=None", "thaat=None", "unicode=True", "ax=None", "method='waveshow'", "transpose=False", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(n,) veya (2,n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["f0", "ndarray [shape=(m,)]", null, "anahtar", "Kare başına temel frekans (Hz). `NaN` kareler çizilmez."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["hop_length", "int > 0", "512", "anahtar", "`f0` hesaplanırken kullanılan atlama uzunluğu."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Kalınlığın ölçeği; küçük değer dalgayı daha şişkin gösterir."],
            ["time_axis", "str", "'time'", "anahtar", "Zaman ekseni biçimi."],
            ["freq_axis", "str", "'cqt_note'", "anahtar", "Frekans ekseni: `\"cqt_note\"`, `\"cqt_hz\"`, `\"cqt_oct3\"`, `\"cqt_svara\"`."],
            ["offset", "float", "0.0", "anahtar", "Başlangıç saniyesi."],
            ["key", "str", "'C:maj'", "anahtar", "Nota adlarının yazımını belirleyen tonalite."],
            ["Sa", "float veya None", "None", "anahtar", "`\"cqt_svara\"` için tonik frekansı (Hz); nota adı kabul edilmez."],
            ["mela", "str veya int veya None", "None", "anahtar", "Karnatik svara için melakarta."],
            ["thaat", "str veya None", "None", "anahtar", "Hindustani svara için thaat."],
            ["unicode", "bool", "True", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."],
            ["ax", "matplotlib.axes.Axes veya None", "None", "anahtar", "Çizilecek eksen."],
            ["method", "str", "'waveshow'", "anahtar", "`\"waveshow\"` ya da `\"wavebars\"`."],
            ["transpose", "bool", "False", "anahtar", "`True` ise dikey çizer."],
            ["**kwargs", "dict", null, "", "Seçilen çizim fonksiyonuna iletilir."]
          ],
          doner: "`method`'a göre `AdaptiveWaveplot` ya da `PatchCollection`.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
f0, sesli, olasilik = librosa.pyin(y, sr=sr, fmin="C2", fmax="C7")

fig, ax = plt.subplots()
librosa.display.wavef0(y, f0=f0, sr=sr, ax=ax)
print("f0:", f0.shape, " sesli kare:", int(sesli.sum()))
plt.show()`,
          cikti: "f0: (230,)  sesli kare: 188",
          sekil: [
            {
              ad: "display-wavef0",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["`f0` ile aynı `sr` ve `hop_length` değerlerini verin."],
          ileri: [
            ["Perde doğruluğu", "Çizim yalnız `f0`'ı gösterir, denetlemez. Oktav hatalarını görmek için aynı eksende CQT üzerine `f0` çizin."]
          ],
          bkz: ["librosa.pyin", "librosa.display.waveshow", "librosa.display.Transformf0"],
          ara: "perde çizgisi melodi görsel f0"
        },
        {
          ad: "librosa.display.waveloop",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Dalga formunu saat kadranı gibi daire üzerine sarar.",
          metin: ["Loop'lar başladığı yere dönen döngülerdir; düz çizgide bu dönüş görünmez. Dairede ise son ile baş yan yana gelir, ek yerindeki sıçrama hemen göze çarpar."],
          neZaman: "Davul döngüsü, ostinato ya da usul gibi döngüsel kalıpları gösterirken.",
          imza: ["y", "*", "sr=22050", "duration=None", "r_range=(0.5, 1.0)", "method='waveshow'", "offset=0.0", "peak_norm=True", "time_axis='time'", "theta_offset=1.5707963267948966", "direction='clockwise'", "decorate=True", "ax=None", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(n,) veya (2,n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["duration", "float > 0 veya None", "None", "anahtar", "Bir tam turun süresi. `None` ise sinyalin süresi. Sinyal bundan uzun olamaz."],
            ["r_range", "(float, float) demeti", "(0.5, 1.0)", "anahtar", "Dalganın çizileceği iç ve dış yarıçap."],
            ["method", "{'waveshow', 'wavebars'}", "'waveshow'", "anahtar", "`\"waveshow\"` ya da `\"wavebars\"`."],
            ["offset", "float", "0.0", "anahtar", "Sinyalin döngü içindeki başlangıç saniyesi."],
            ["peak_norm", "bool", "True", "anahtar", "`True` ise çizmeden önce tepe değere göre ölçeklenir."],
            ["time_axis", "str, int, float dizisi, ndarray veya None", "'time'", "anahtar", "Etiketler: `\"time\"`, birim adı, eşit bölme sayısı (ör. usulün zaman sayısı), saniye listesi ya da `None`."],
            ["theta_offset", "float", "1.5707963267948966", "anahtar", "Sıfırıncı saniyenin açısı. `π/2` saat 12 yönüdür."],
            ["direction", "{'clockwise', 'counterclockwise', -1, 1}", "'clockwise'", "anahtar", "`\"clockwise\"` ya da `\"counterclockwise\"`."],
            ["decorate", "bool", "True", "anahtar", "`False` ise eksene dokunmaz; iç içe birkaç halka çizerken kullanışlıdır."],
            ["ax", "matplotlib.axes.Axes veya None", "None", "anahtar", "Kutupsal eksen. Boş bir dik eksen verirseniz kutupsala çevrilir."],
            ["**kwargs", "", null, "", "Seçilen çizim fonksiyonuna iletilir."]
          ],
          doner: "`AdaptiveWaveplot` ya da `PatchCollection`.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
fig, ax = plt.subplots(1, 2, subplot_kw={"projection": "polar"},
                       figsize=(7.2, 3.8))
librosa.display.waveloop(y, sr=sr, time_axis=8, ax=ax[0])
librosa.display.waveloop(y, sr=sr, time_axis=8, method="wavebars",
                         n_bars=72, ax=ax[1])
print(round(librosa.get_duration(y=y, sr=sr), 2), "saniyelik döngü")
plt.show()`,
          cikti: "5.33 saniyelik döngü",
          sekil: [
            {
              ad: "display-waveloop",
              en: 1080,
              boy: 570
            }
          ],
          notlar: ["İçinde çizim bulunan dik eksene uygulanamaz; `ParameterValueError` alırsınız."],
          ileri: [
            ["Usul gösterimi", "Döngüyü ölçü uzunluğunda kesip `time_axis=9` verirseniz kadran 9 zamana bölünür; aksak usullerde vuruşların yerini görmek için uygundur. Ölçü sınırlarını `librosa.beat.beat_track` ile bulabilirsiniz ama aksak usullerde sonucu elle doğrulayın."]
          ],
          bkz: ["librosa.display.waveshow", "librosa.display.wavebars"],
          ara: "döngü loop daire dairesel polar usul"
        },
        {
          ad: "librosa.display.multiplot",
          tur: "fonksiyon",
          etiket: ["yeni10"],
          ozet: "Birden çok dalgayı ya da spektrogramı alt alta ya da yan yana çizer.",
          metin: ["Stereo kaydın iki kanalı, çok izli bir kaydın çalgıları ya da karşılaştıracağınız birkaç spektrogram için döngü yazma derdini ortadan kaldırır."],
          neZaman: "Çok kanallı verileri ya da aynı kaydın farklı işlenmiş hallerini karşılaştırırken.",
          imza: ["func", "*data", "axes=None", "fig=None", "orient='v'", "share_properties=None", "fig_kw=None", "sharex=None", "sharey=None", "label_outer=None", "labels=None", "titles=None", "prop_cycle=None", "**kwargs"],
          parametreler: [
            ["func", "str", null, "", "Kullanılacak fonksiyon: `\"waveshow\"`, `\"wavebars\"`, `\"specshow\"`, `\"waveloop\"`."],
            ["*data", "bir veya daha çok ndarray", null, "", "Tek çok kanallı dizi ya da birkaç ayrı dizi."],
            ["axes", "matplotlib.axes.Axes, ndarray veya None", "None", "anahtar", "Hazır eksenler. `None` ise yeni şekil oluşturulur."],
            ["fig", "matplotlib.figure.FigureBase veya None", "None", "anahtar", "Eksenlerin ekleneceği şekil."],
            ["orient", "str {'h', 'v'}", "'v'", "anahtar", "`\"v\"` alt alta, `\"h\"` yan yana."],
            ["share_properties", "bool, str, ndarray veya None", "None", "anahtar", "Renk gibi özelliklerin hangi panellerde ortak olacağı: `True`, `\"row\"`, `\"col\"` ya da grup dizisi."],
            ["fig_kw", "dict veya None", "None", "anahtar", "`plt.subplots`'a iletilen seçenekler (ör. `figsize`)."],
            ["sharex", "bool veya None", "None", "anahtar", "Yatay eksen ortak mı?"],
            ["sharey", "bool veya None", "None", "anahtar", "Dikey eksen ortak mı?"],
            ["label_outer", "bool veya None", "None", "anahtar", "Etiketler yalnız dış eksenlerde mi yazılsın?"],
            ["labels", "str dizisi veya None", "None", "anahtar", "Lejant etiketleri."],
            ["titles", "str dizisi veya None", "None", "anahtar", "Panel başlıkları."],
            ["prop_cycle", "cycler.Cycler veya None", "None", "anahtar", "Renk döngüsü."],
            ["**kwargs", "", null, "", "Çizim fonksiyonuna iletilir (`sr`, `x_axis`, ...)."]
          ],
          doner: "Panel düzeniyle aynı şekilde, çizim nesnelerinden oluşan dizi.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
armonik, vurmali = librosa.effects.hpss(y)

cizim = librosa.display.multiplot("waveshow", y, armonik, vurmali, sr=sr,
                                  titles=["özgün", "harmonik", "vurmalı"],
                                  fig_kw=dict(figsize=(7.2, 4.6)))
print(cizim.shape)
plt.show()`,
          cikti: "(3,)",
          sekil: [
            {
              ad: "display-multiplot",
              en: 1080,
              boy: 690
            }
          ],
          notlar: [],
          ileri: [
            ["Spektrogramlarda renk aralığı", "`\"specshow\"` ile her panel kendi aralığını seçer. Adil karşılaştırma için `vmin`/`vmax` verin ya da veriyi önceden ortak `ref` ile dB'ye çevirin."]
          ],
          bkz: ["librosa.display.specshow", "librosa.display.waveshow", "librosa.display.legend_for_axes"],
          ara: "çoklu çizim panel kanal karşılaştırma subplot"
        }
      ]
    },
    {
      id: "helpers",
      ad: "Yardımcılar",
      en: "Display utilities",
      giris: ["Renk çubuğu, vurgu, renk haritası ve lejant işlerini kısaltan küçük araçlar."],
      fonksiyonlar: [
        {
          ad: "librosa.display.colorbar_db",
          tur: "fonksiyon",
          etiket: ["yeni10"],
          ozet: "Şekle desibel biçiminde bir renk çubuğu ekler.",
          metin: ["`fig.colorbar(img, format=\"%+2.0f dB\")` satırının kısa ve düzgün halidir. Görüntüden hangi eksene ekleneceğini kendisi bulur."],
          neZaman: "dB ölçeğindeki her `specshow` çiziminden sonra.",
          imza: ["im", "*", "ax=None", "fig=None", "format='% -3.f'", "**kwargs"],
          parametreler: [
            ["im", "matplotlib.cm.ScalarMappable", null, "", "`specshow`'un döndürdüğü nesne."],
            ["ax", "matplotlib.axes.Axes veya None", "None", "anahtar", "Çubuğun yaslanacağı eksen ya da eksenler. `None` ise görüntünün ekseni."],
            ["fig", "matplotlib.figure.Figure, SubFigure veya None", "None", "anahtar", "Çubuğun ekleneceği şekil."],
            ["format", "str", "'% -3.f'", "anahtar", "Sayı biçimi."],
            ["**kwargs", "", null, "", "`fig.colorbar`'a iletilir (`label`, `shrink`, ...)."]
          ],
          doner: "Matplotlib `Colorbar` nesnesi.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
S = np.abs(librosa.stft(y))
fig, ax = plt.subplots()
img = librosa.display.specshow(S, sr=sr, x_axis="time", y_axis="log",
                               vscale="dBFS", ax=ax)
cbar = librosa.display.colorbar_db(img)
print(type(cbar).__name__, [round(float(v)) for v in cbar.get_ticks()][:3], "...")
plt.show()`,
          cikti: "Colorbar [-80, -70, -60] ...",
          sekil: [
            {
              ad: "display-colorbar_db",
              en: 1080,
              boy: 465
            }
          ],
          notlar: [],
          ileri: [
            ["Ortak çubuk", "Birkaç panel için tek çubuk isterseniz `ax=eksen_dizisi` verin; bu ancak panellerin `vmin`/`vmax` değerleri aynıysa doğru olur."]
          ],
          bkz: ["librosa.display.specshow", "librosa.display.colorbar_phase"],
          ara: "renk çubuğu colorbar desibel"
        },
        {
          ad: "librosa.display.colorbar_phase",
          tur: "fonksiyon",
          etiket: ["yeni10"],
          ozet: "Faz görselleri için π katlarıyla etiketlenmiş renk çubuğu ekler.",
          metin: ["Fazda 3.14 yerine π görmek ister insan; bu fonksiyon işaretleri π/4 adımlarıyla yazar."],
          neZaman: "`vscale=\"phase\"` ya da `\"dphase\"` ile çizdiğiniz görsellerde.",
          imza: ["im", "*", "numticks=9", "ax=None", "fig=None", "**kwargs"],
          parametreler: [
            ["im", "matplotlib.cm.ScalarMappable", null, "", "`specshow`'un döndürdüğü nesne."],
            ["numticks", "int > 0", "9", "anahtar", "İşaret sayısı. Varsayılan 9, π/4 aralığına denk gelir."],
            ["ax", "matplotlib.axes.Axes veya None", "None", "anahtar", "Çubuğun yaslanacağı eksen."],
            ["fig", "matplotlib.figure.Figure, SubFigure veya None", "None", "anahtar", "Çubuğun ekleneceği şekil."],
            ["**kwargs", "", null, "", "`fig.colorbar`'a iletilir."]
          ],
          doner: "Matplotlib `Colorbar` nesnesi.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet", duration=1.5)
D = librosa.stft(y, hop_length=64)          # küçük hop: faz izlenebilir
fig, ax = plt.subplots()
img = librosa.display.specshow(D, sr=sr, hop_length=64, x_axis="time",
                               y_axis="fft", vscale="dphase", ax=ax)
ax.set(ylim=[200, 2500])
cbar = librosa.display.colorbar_phase(img, numticks=5)
print(len(cbar.get_ticks()), "işaret")
plt.show()`,
          cikti: "5 işaret",
          sekil: [
            {
              ad: "display-colorbar_phase",
              en: 1080,
              boy: 465
            }
          ],
          notlar: [],
          ileri: [
            ["Faz farkı neden daha okunaklı?", "Ham faz her karede döner ve gürültü gibi görünür. `\"dphase\"`, sabit frekans varsayımından sapmayı gösterir: durağan harmonikler sıfıra yakın düz bantlar, onsetler ani kırılmalar olarak ortaya çıkar."]
          ],
          bkz: ["librosa.display.specshow", "librosa.display.colorbar_db", "librosa.util.phasor"],
          ara: "faz renk çubuğu pi radyan"
        },
        {
          ad: "librosa.display.highlight",
          tur: "fonksiyon",
          etiket: ["yeni10"],
          ozet: "Çizginin çevresine kontrast bir kenar ekler; koyu görüntüde de açık görüntüde de okunur kalır.",
          metin: ["Haritalarda yol adlarının etrafındaki ince beyaz çerçeveyi düşünün. Alttaki resmin parlaklığına bakıp rengi kendisi seçer."],
          neZaman: "Spektrogram üzerine perde çizgisi, onset işareti ya da yazı eklerken.",
          imza: ["*", "artist=None", "ax=None", "color=None", "bright_color='white'", "dark_color='black'", "luminance_threshold=0.5", "**kwargs"],
          parametreler: [
            ["artist", "matplotlib.artist.Artist", "None", "anahtar", "Vurgunun uygulanacağı çizgi ya da yazı."],
            ["ax", "matplotlib.axes.Axes", "None", "anahtar", "Parlaklığı ölçülecek eksen."],
            ["color", "renk tanımı", "None", "anahtar", "Rengi doğrudan seçer, otomatik karar devre dışı kalır."],
            ["bright_color", "renk tanımı", "'white'", "anahtar", "Koyu zeminde kullanılacak renk."],
            ["dark_color", "renk tanımı", "'black'", "anahtar", "Açık zeminde kullanılacak renk."],
            ["luminance_threshold", "float", "0.5", "anahtar", "Zeminin açık sayılacağı parlaklık eşiği."],
            ["**kwargs", "dict", null, "", "`matplotlib.patheffects.withStroke`'a iletilir (`linewidth`, `alpha`)."]
          ],
          doner: "Yol efektlerinin listesi. `artist` verildiyse efekt zaten uygulanmıştır.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
f0, _, _ = librosa.pyin(y, sr=sr, fmin="C2", fmax="C7")
S = np.abs(librosa.stft(y))

fig, ax = plt.subplots()
librosa.display.specshow(S, sr=sr, x_axis="time", y_axis="log",
                         vscale="dBFS", ax=ax)
cizgi, = ax.plot(librosa.times_like(f0, sr=sr), f0, lw=2, label="f0")
etki = librosa.display.highlight(artist=cizgi, linewidth=5)
ax.set(ylim=[200, 4000])
print(len(etki), "yol efekti")
plt.show()`,
          cikti: "1 yol efekti",
          sekil: [
            {
              ad: "display-highlight",
              en: 1080,
              boy: 465
            }
          ],
          notlar: [],
          ileri: [],
          bkz: ["librosa.display.specshow", "librosa.pyin"],
          ara: "kontrast vurgu kenar çizgi"
        },
        {
          ad: "librosa.display.infer_cmap",
          tur: "fonksiyon",
          etiket: ["yeni10"],
          ozet: "Veriye bakıp uygun renk haritasını seçer.",
          metin: ["Üç durum vardır: değerler evet/hayır ise siyah-beyaz, hem artı hem eksi ise iki uçlu, yalnız tek yönlü ise düz artan bir harita."],
          neZaman: "Kendi `pcolormesh` ya da `imshow` çizimlerinizde librosa'nın renk kurallarına uymak istediğinizde.",
          imza: ["data", "*", "robust=True", "cmap_seq='magma'", "cmap_bool='gray_r'", "cmap_div='coolwarm'", "div_thresh=0.0"],
          parametreler: [
            ["data", "ndarray", null, "", "Girdi verisi."],
            ["robust", "bool", "True", "anahtar", "`True` ise aralık hesabında en uçtaki %2'lik değerler atılır."],
            ["cmap_seq", "str veya matplotlib.colors.Colormap", "'magma'", "anahtar", "Tek yönlü renk haritası."],
            ["cmap_bool", "str veya matplotlib.colors.Colormap", "'gray_r'", "anahtar", "Mantıksal veri haritası."],
            ["cmap_div", "str veya matplotlib.colors.Colormap", "'coolwarm'", "anahtar", "İki uçlu renk haritası."],
            ["div_thresh", "float", "0.0", "anahtar", "Orta nokta."]
          ],
          doner: "Matplotlib `Colormap` nesnesi.",
          kod: String.raw`import librosa
import numpy as np

print(librosa.display.infer_cmap(np.array([True, False])).name)
print(librosa.display.infer_cmap(np.array([0.0, 1.0, 2.0])).name)
print(librosa.display.infer_cmap(np.array([-1.0, 0.0, 2.0])).name)`,
          cikti: String.raw`gray_r
magma
coolwarm`,
          sekil: [],
          notlar: ["Eski adı `librosa.display.cmap` 1.1'de kaldırıldı."],
          ileri: [
            ["Algısal doğruluk", "Varsayılan `magma` algısal olarak düzgündür ve gri tonlu baskıda sırasını korur. `jet` gibi haritalar veride olmayan sınırlar gösterir; akademik yayında kaçının."]
          ],
          bkz: ["librosa.display.specshow"],
          ara: "renk haritası colormap palet"
        },
        {
          ad: "librosa.display.legend_for_axes",
          tur: "fonksiyon",
          etiket: ["yeni10"],
          ozet: "Birkaç panelin lejantını tek bir yerde toplar.",
          metin: ["Üç alt grafiğin her birinde ayrı lejant yerine, şeklin yanında tek bir liste oluşturur."],
          neZaman: "Çok panelli şekillerde aynı etiketlerin yinelenmesini önlemek için.",
          imza: ["axes=None", "*", "fig=None", "**kwargs"],
          parametreler: [
            ["axes", "matplotlib.axes.Axes veya Axes dizisi", "None", "", "Etiketleri toplanacak eksenler. `None` ise şeklin bütün eksenleri."],
            ["fig", "matplotlib.figure.Figure", "None", "anahtar", "Lejantın ekleneceği şekil."],
            ["**kwargs", "", null, "", "`Figure.legend`'e iletilir (`loc`, `ncols`, ...)."]
          ],
          doner: "Matplotlib `Legend` nesnesi.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
merkez = librosa.feature.spectral_centroid(y=y, sr=sr)[0]
enerji = librosa.feature.rms(y=y)[0]
t = librosa.times_like(merkez, sr=sr)

fig, ax = plt.subplots(2, 1, sharex=True)
ax[0].plot(t, merkez, label="spektral merkez")
ax[1].plot(t, enerji, label="RMS", color="tab:orange")
lejant = librosa.display.legend_for_axes(ax, loc="outside upper right", ncols=2)
print([m.get_text() for m in lejant.get_texts()])
plt.show()`,
          cikti: "['spektral merkez', 'RMS']",
          sekil: [
            {
              ad: "display-legend_for_axes",
              en: 1080,
              boy: 465
            }
          ],
          notlar: [],
          ileri: [
            ["Konum", "`loc=\"outside ...\"` değerleri yalnız `layout=\"constrained\"` ile çalışır; şekli `plt.subplots(..., layout=\"constrained\")` ile oluşturun."]
          ],
          bkz: ["librosa.display.multiplot"],
          ara: "lejant etiket açıklama"
        }
      ]
    },
    {
      id: "classes",
      ad: "Nesne başvurusu",
      en: "Display object reference",
      giris: ["Eksen yazılarını üreten biçimleyiciler ve iki yardımcı sınıf. `specshow` bunları sizin yerinize kullanır; yalnız kendi Matplotlib çizimlerinizde elle gerekir."],
      fonksiyonlar: [
        {
          ad: "librosa.display.TimeFormatter",
          tur: "sınıf",
          etiket: [],
          ozet: "Zaman eksenini saniye, dakika ya da saat olarak yazar.",
          metin: ["Eksen 5 saniyelikse saniye, 3 dakikalıksa `dakika:saniye` gösterir. Yakınlaştırdığınızda biçim kendiliğinden değişir."],
          neZaman: "`plt.plot` ile çizdiğiniz bir özelliğin yatay eksenini düzgün zamanla yazmak istediğinizde.",
          imza: ["lag=False", "unit=None"],
          parametreler: [
            ["lag", "bool", "False", "", "`True` ise yarıdan sonrası negatif gecikme olarak yazılır."],
            ["unit", "str veya None", "None", "", "Birimi sabitler: `\"h\"`, `\"m\"`, `\"s\"`, `\"ms\"`. `None` süreye göre seçer."]
          ],
          doner: "Eksene takılacak biçimleyici nesnesi.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("nutcracker")
rms = librosa.feature.rms(y=y)[0]

fig, ax = plt.subplots()
ax.plot(librosa.times_like(rms, sr=sr), rms)
ax.xaxis.set_major_formatter(librosa.display.TimeFormatter())
ax.set(xlabel="zaman", ylabel="RMS")
fig.canvas.draw()
print([e.get_text() for e in ax.get_xticklabels()][1:5])
plt.show()`,
          cikti: "['0:00', '0:20', '0:40', '1:00']",
          sekil: [
            {
              ad: "display-TimeFormatter",
              en: 1080,
              boy: 465
            }
          ],
          notlar: [],
          ileri: [
            ["Birim beklentisi", "Eksen verisi saniye olmalıdır. Kare numarası çizdiyseniz önce `librosa.frames_to_time` ile çevirin; biçimleyici dönüşüm yapmaz."]
          ],
          bkz: ["librosa.display.waveshow", "librosa.frames_to_time"],
          ara: "zaman ekseni biçim dakika saniye"
        },
        {
          ad: "librosa.display.NoteFormatter",
          tur: "sınıf",
          etiket: [],
          ozet: "Hz değerlerini eksende nota adı olarak yazar.",
          metin: ["440 yerine A4 görmek istediğinizde kullanılır. Eksen verisi yine Hz'tir, yalnız yazı değişir."],
          neZaman: "Perde eğrilerini kendi grafiğinizde çizerken.",
          imza: ["octave=True", "major=True", "key='C:maj'", "unicode=True"],
          parametreler: [
            ["octave", "bool", "True", "", "Oktav numarası yazılsın mı?"],
            ["major", "bool", "True", "", "`False` ise yalnız görünen aralık 2 oktavdan darsa yazılır (küçük işaretler için)."],
            ["key", "str", "'C:maj'", "", "Diyez mi bemol mü yazılacağını belirleyen tonalite."],
            ["unicode", "bool", "True", "", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "Biçimleyici nesnesi.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

fmt = librosa.display.NoteFormatter(key="F:maj")

fig, ax = plt.subplots(figsize=(7.2, 2.4))
frek = librosa.midi_to_hz(range(60, 73))
ax.plot(frek, marker="o")
ax.set_yscale("log", base=2)
ax.set_yticks(librosa.note_to_hz(["C4", "E4", "G4", "Bb4", "C5"]))
ax.yaxis.set_major_formatter(fmt)
fig.canvas.draw()
print([e.get_text() for e in ax.get_yticklabels()])
plt.show()`,
          cikti: "['C4', 'E4', 'G4', 'B♭4', 'C5']",
          sekil: [
            {
              ad: "display-NoteFormatter",
              en: 1080,
              boy: 360
            }
          ],
          notlar: [],
          ileri: [
            ["Küçük aralıklar", "Eksen 2 oktavdan dar olduğunda sent sapması da gösterilebilir; bu özellik entonasyon grafiklerinde yararlıdır."]
          ],
          bkz: ["librosa.hz_to_note", "librosa.display.specshow"],
          ara: "nota ekseni biçim"
        },
        {
          ad: "librosa.display.SvaraFormatter",
          tur: "sınıf",
          etiket: [],
          ozet: "Hz değerlerini Hint müziği svara adlarıyla yazar.",
          metin: ["Nota adları mutlak yüksekliktir, svara ise toniğe göre görelidir; bu yüzden toniğin (Sa) frekansını vermeniz gerekir."],
          neZaman: "Hindustani ya da Karnatik müzik perde grafiklerinde.",
          imza: ["Sa", "octave=True", "major=True", "abbr=False", "mela=None", "unicode=True"],
          parametreler: [
            ["Sa", "sayı > 0", null, "", "Toniğin frekansı (Hz)."],
            ["octave", "bool", "True", "", "Oktav işareti yazılsın mı?"],
            ["major", "bool", "True", "", "`False` ise yalnız dar aralıklarda yazılır."],
            ["abbr", "bool", "False", "", "`True` ise kısaltılmış adlar (S, R, G) kullanılır."],
            ["mela", "str veya int", "None", "", "Karnatik için melakarta adı ya da numarası. `None` Hindustani adlarını seçer."],
            ["unicode", "bool", "True", "", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "Biçimleyici nesnesi.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

svaralar = librosa.midi_to_hz([57, 59, 61, 62, 64, 66, 68, 69])
fig, ax = plt.subplots(figsize=(7.2, 2.6))
ax.plot(svaralar, marker="o")
ax.set_yscale("log", base=2)
ax.set_yticks(svaralar)
ax.yaxis.set_major_formatter(
    librosa.display.SvaraFormatter(Sa=220, unicode=False))
fig.canvas.draw()
print([e.get_text() for e in ax.get_yticklabels()])
plt.show()`,
          cikti: "['Sa', 'Re', 'Ga', 'ma', 'Pa', 'Dha', 'Ni', \"Sa'\"]",
          sekil: [
            {
              ad: "display-SvaraFormatter",
              en: 1080,
              boy: 390
            }
          ],
          notlar: [],
          ileri: [
            ["12 perdeye yuvarlama", "Frekanslar en yakın yarım tona yuvarlanır. Şruti ayrımları ya da koma farkları bu etiketlerde görünmez."]
          ],
          bkz: ["librosa.hz_to_svara_h", "librosa.hz_to_svara_c", "librosa.display.ChromaSvaraFormatter"],
          ara: "hint müziği svara raga"
        },
        {
          ad: "librosa.display.FJSFormatter",
          tur: "sınıf",
          etiket: [],
          ozet: "Ekseni Functional Just System (FJS) nota yazımıyla etiketler.",
          metin: ["FJS, tam oranlı aralıkları (3/2, 5/4 gibi) sıradan nota adlarına küçük üst ve alt simgeler ekleyerek yazar. Böylece Pisagor üçlüsü ile doğal üçlü farklı görünür."],
          neZaman: "`librosa.vqt` ile tam (just) akort kullandığınız çizimlerde; `y_axis=\"vqt_fjs\"` bunu kendiliğinden yapar.",
          imza: ["*", "fmin", "n_bins", "bins_per_octave", "intervals", "major=True", "unison=None", "unicode=True"],
          parametreler: [
            ["fmin", "float", null, "anahtar", "Birim sesin frekansı."],
            ["n_bins", "int > 0", null, "anahtar", "Toplam frekans kutusu sayısı."],
            ["bins_per_octave", "int > 0", null, "anahtar", "Oktavdaki kutu sayısı; `intervals` ile uyumlu olmalı."],
            ["intervals", "str veya [1, 2) aralığında float dizisi", null, "anahtar", "Aralık sistemi: ad ya da oran dizisi."],
            ["major", "bool", "True", "anahtar", "`False` ise yalnız dar aralıklarda yazılır."],
            ["unison", "str", "None", "anahtar", "Birim sesin nota adı. Verilmezse `fmin`'den bulunur."],
            ["unicode", "bool", "True", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "Biçimleyici nesnesi.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
V = np.abs(librosa.vqt(y, sr=sr, fmin="F2", n_bins=48, intervals="ji5"))

fig, ax = plt.subplots()
librosa.display.specshow(V, sr=sr, x_axis="time", y_axis="vqt_fjs",
                         fmin="F2", intervals="ji5", vscale="dBFS", ax=ax)
fig.canvas.draw()
print(type(ax.yaxis.get_major_formatter()).__name__)
plt.show()`,
          cikti: "FJSFormatter",
          sekil: [
            {
              ad: "display-FJSFormatter",
              en: 1080,
              boy: 465
            }
          ],
          notlar: [],
          ileri: [],
          bkz: ["librosa.interval_to_fjs", "librosa.hz_to_fjs", "librosa.vqt"],
          ara: "fjs just intonation doğal akort"
        },
        {
          ad: "librosa.display.LogHzFormatter",
          tur: "sınıf",
          etiket: [],
          ozet: "Logaritmik frekans eksenini Hz sayılarıyla yazar.",
          metin: ["Matplotlib'in `10³` biçimindeki yazımı yerine `1024` gibi doğrudan sayılar gösterir."],
          neZaman: "CQT benzeri logaritmik eksenlerde nota yerine Hz görmek istediğinizde.",
          imza: ["major=True"],
          parametreler: [
            ["major", "bool", "True", "", "`False` ise yalnız görünen aralık 2 oktavdan darsa yazılır."]
          ],
          doner: "Biçimleyici nesnesi.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

f = np.geomspace(32, 8192, 200)
fig, ax = plt.subplots(figsize=(7.2, 2.4))
ax.plot(f, librosa.A_weighting(f))
ax.set_xscale("log", base=2)
ax.xaxis.set_major_formatter(librosa.display.LogHzFormatter())
ax.set(xlabel="Hz", ylabel="A ağırlığı (dB)")
fig.canvas.draw()
print([e.get_text() for e in ax.get_xticklabels()][1:6])
plt.show()`,
          cikti: "['32', '64', '128', '256', '512']",
          sekil: [
            {
              ad: "display-LogHzFormatter",
              en: 1080,
              boy: 360
            }
          ],
          notlar: [],
          ileri: [],
          bkz: ["librosa.display.NoteFormatter", "librosa.display.specshow"],
          ara: "hz ekseni logaritmik"
        },
        {
          ad: "librosa.display.ChromaFormatter",
          tur: "sınıf",
          etiket: [],
          ozet: "0–11 arası kroma satırlarını nota adlarıyla yazar.",
          metin: ["Kroma matrisinde satır 0 do, satır 1 do diyezdir. Biçimleyici bu numaraları ada çevirir; tonaliteyi verirseniz doğru yazımı (la diyez mi, si bemol mü) seçer."],
          neZaman: "Kroma verisini `imshow` ya da çubuk grafikle kendiniz çizerken.",
          imza: ["key='C:maj'", "unicode=True"],
          parametreler: [
            ["key", "str", "'C:maj'", "", "Yazımı belirleyen tonalite."],
            ["unicode", "bool", "True", "", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "Biçimleyici nesnesi.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
profil = librosa.feature.chroma_cqt(y=y, sr=sr).mean(axis=1)

fig, ax = plt.subplots(figsize=(7.2, 2.6))
ax.bar(range(12), profil)
ax.set_xticks(range(12))
ax.xaxis.set_major_formatter(librosa.display.ChromaFormatter(key="Eb:maj"))
ax.set(ylabel="ortalama kroma")
fig.canvas.draw()
print([e.get_text() for e in ax.get_xticklabels()])
plt.show()`,
          cikti: "['C', 'D♭', 'D', 'E♭', 'E', 'F', 'G♭', 'G', 'A♭', 'A', 'B♭', 'B']",
          sekil: [
            {
              ad: "display-ChromaFormatter",
              en: 1080,
              boy: 390
            }
          ],
          notlar: [],
          ileri: [],
          bkz: ["librosa.feature.chroma_cqt", "librosa.key_to_notes", "librosa.display.ChromaFifthsFormatter"],
          ara: "kroma ekseni nota adı"
        },
        {
          ad: "librosa.display.ChromaFifthsFormatter",
          tur: "sınıf",
          etiket: ["yeni11"],
          ozet: "Kroma satırlarını beşliler çemberi sırasıyla yazar.",
          metin: ["Do, sol, re, la… Bu dizilişte armonik olarak yakın sesler komşu olur; bir tonalitenin sesleri yan yana bir öbek oluşturur."],
          neZaman: "Tonalite ve modülasyon incelemelerinde. Çoğu zaman `y_axis=\"chroma_fifths\"` yazmak yeterlidir.",
          imza: ["key='C:maj'", "unicode=True", "fifths_base='C'"],
          parametreler: [
            ["key", "str", "'C:maj'", "", "Yazımı belirleyen tonalite."],
            ["unicode", "bool", "True", "", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."],
            ["fifths_base", "str veya int", "'C'", "", "Sıfırıncı konumdaki nota: ad ya da 0–11 arası sayı."]
          ],
          doner: "Biçimleyici nesnesi. `order_` özniteliği satırların kromatik sırasını verir.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

fmt = librosa.display.ChromaFifthsFormatter(key="C:maj", fifths_base="F")
print([fmt(i) for i in range(12)])
print(fmt.order_)

y, sr = librosa.loadx("trumpet")
kroma = librosa.feature.chroma_cqt(y=y, sr=sr)
fig, ax = plt.subplots()
librosa.display.specshow(kroma, sr=sr, x_axis="time", y_axis="chroma_fifths",
                         fifths_base="F", ax=ax)
plt.show()`,
          cikti: String.raw`['F', 'C', 'G', 'D', 'A', 'E', 'B', 'F♯', 'C♯', 'G♯', 'D♯', 'A♯']
[ 5  0  7  2  9  4 11  6  1  8  3 10]`,
          sekil: [
            {
              ad: "display-ChromaFifthsFormatter",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Biçimleyici yalnız yazıları değiştirir. Kendi çiziminizde veriyi de `kroma[fmt.order_]` ile yeniden sıralayın; `specshow` bunu kendisi yapar."],
          ileri: [],
          bkz: ["librosa.display.ChromaFormatter", "librosa.display.specshow"],
          ara: "beşliler çemberi circle of fifths tonalite"
        },
        {
          ad: "librosa.display.ChromaSvaraFormatter",
          tur: "sınıf",
          etiket: [],
          ozet: "Kroma satırlarını svara adlarıyla yazar.",
          metin: ["`ChromaFormatter`'ın Hint müziği karşılığıdır; satır numarasını toniğe göre svaraya çevirir."],
          neZaman: "Hint müziği kayıtlarında kroma çizerken; `y_axis=\"chroma_h\"` ve `\"chroma_c\"` bunu kullanır.",
          imza: ["Sa=None", "mela=None", "abbr=True", "unicode=True"],
          parametreler: [
            ["Sa", "float veya None", "None", "", "Toniğin kroma sırası (0 = do). `None` ise 0."],
            ["mela", "str, int veya None", "None", "", "Karnatik için melakarta. `None` Hindustani adlarını seçer."],
            ["abbr", "bool", "True", "", "Kısaltılmış adlar kullanılsın mı?"],
            ["unicode", "bool", "True", "", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "Biçimleyici nesnesi.",
          kod: String.raw`import librosa

hindustani = librosa.display.ChromaSvaraFormatter(Sa=5, unicode=False)
karnatik = librosa.display.ChromaSvaraFormatter(Sa=5, mela=29, unicode=False)
print([hindustani(i) for i in range(12)])
print([karnatik(i) for i in range(12)])`,
          cikti: String.raw`['P', 'd', 'D', 'n', 'N', 'S', 'r', 'R', 'g', 'G', 'm', 'M']
['P', 'D1', 'D2', 'N2', 'N3', 'S', 'R1', 'R2', 'G2', 'G3', 'M1', 'M2']`,
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.display.SvaraFormatter", "librosa.midi_to_svara_h"],
          ara: "svara kroma hint"
        },
        {
          ad: "librosa.display.ChromaFJSFormatter",
          tur: "sınıf",
          etiket: [],
          ozet: "Kroma satırlarını FJS yazımıyla etiketler.",
          metin: ["Kroma satırları tam oranlı aralıklarla hesaplandıysa eksendeki adlar da o oranları göstermelidir."],
          neZaman: "`librosa.feature.chroma_vqt` çıktısını çizerken; `y_axis=\"chroma_fjs\"` bunu kullanır.",
          imza: ["*", "intervals", "unison='C'", "unicode=True", "bins_per_octave=None"],
          parametreler: [
            ["intervals", "str veya [1, 2) aralığında float dizisi", null, "anahtar", "Aralık sistemi: ad ya da oran dizisi."],
            ["unison", "str", "'C'", "anahtar", "Birim sesin (tonik) adı."],
            ["unicode", "bool", "True", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."],
            ["bins_per_octave", "int veya None", "None", "anahtar", "Oktavdaki kutu sayısı. `None` ise `intervals` dizisinden bulunur; ad verdiyseniz siz yazın."]
          ],
          doner: "Biçimleyici nesnesi.",
          kod: String.raw`import librosa

fmt = librosa.display.ChromaFJSFormatter(intervals="ji5", unison="C",
                                         bins_per_octave=12, unicode=False)
print([fmt(i) for i in range(12)])`,
          cikti: "['C', 'Db_5', 'D', 'Eb_5', 'E^5', 'F', 'F#^5', 'G', 'Ab_5', 'A^5', 'Bb_5', 'B^5']",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.feature.chroma_vqt", "librosa.display.FJSFormatter"],
          ara: "fjs kroma just"
        },
        {
          ad: "librosa.display.TonnetzFormatter",
          tur: "sınıf",
          etiket: [],
          ozet: "Tonnetz eksenindeki altı boyutu adlandırır.",
          metin: ["Tonnetz çıktısının altı satırı beşli, küçük üçlü ve büyük üçlü çemberlerinin x ve y koordinatlarıdır; biçimleyici bunları yazar."],
          neZaman: "`librosa.feature.tonnetz` çıktısını kendiniz çizerken; `y_axis=\"tonnetz\"` bunu kullanır.",
          imza: [],
          parametreler: [],
          doner: "Biçimleyici nesnesi.",
          kod: String.raw`import librosa

fmt = librosa.display.TonnetzFormatter()
print([fmt(i) for i in range(6)])`,
          cikti: "['5$_y$', '5$_x$', 'm3$_y$', 'm3$_x$', 'M3$_y$', 'M3$_x$']",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.feature.tonnetz"],
          ara: "tonnetz ekseni"
        },
        {
          ad: "librosa.display.AdaptiveWaveplot",
          tur: "sınıf",
          etiket: [],
          ozet: "`waveshow`'un zarf ile örnek görünümü arasında geçiş yapmasını sağlayan sınıf.",
          metin: ["Perde arkasındaki görevlidir: eksenin sınırlarını izler, az örnek görünüyorsa ham çizgiyi, çok örnek görünüyorsa zarfı açar."],
          neZaman: "Doğrudan oluşturmanız gerekmez. `waveshow`'un döndürdüğü nesneyi sonradan değiştirmek ya da eksenden ayırmak için kullanırsınız.",
          imza: ["times", "y", "steps", "envelope", "sr=22050", "max_samples=11025", "transpose=False", "label=None", "pre_transform=None", "use_view_limits=True"],
          parametreler: [
            ["times", "ndarray", null, "", "Örneklerin zamanları (saniye)."],
            ["y", "ndarray", null, "", "Mono dalga örnekleri."],
            ["steps", "matplotlib.lines.Line2D", null, "", "Ham örnekleri çizen `Line2D` nesnesi."],
            ["envelope", "matplotlib.collections.PolyCollection", null, "", "Zarfı çizen `PolyCollection` nesnesi."],
            ["sr", "sayı > 0", "22050", "", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["max_samples", "int > 0", "11025", "", "Ham görünümde çizilecek en fazla örnek sayısı."],
            ["transpose", "bool", "False", "", "`True` ise dikey çizim."],
            ["label", "str veya None", "None", "", "Lejant etiketi."],
            ["pre_transform", "matplotlib.transforms.Transform veya None", "None", "", "Veriyi ara koordinatlara çeviren dönüşüm (ör. kutupsal çizim)."],
            ["use_view_limits", "bool", "True", "", "Eksen sınırlarının sinyal koordinatlarına geri çevrilip çevrilmeyeceği."]
          ],
          doner: "Çizimi güncelleyen yönetici nesne.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet", duration=2)
fig, ax = plt.subplots(figsize=(7.2, 2.2))
dalga = librosa.display.waveshow(y, sr=sr, ax=ax)

print(type(dalga).__name__, "| en çok örnek:", dalga.max_samples)
print("zarf görünür mü?", dalga.envelope.get_visible())
dalga.envelope.set_alpha(0.5)          # çizdikten sonra değiştirme
plt.show()`,
          cikti: String.raw`AdaptiveWaveplot | en çok örnek: 11025
zarf görünür mü? True`,
          sekil: [
            {
              ad: "display-AdaptiveWaveplot",
              en: 1080,
              boy: 330
            }
          ],
          notlar: [],
          ileri: [
            ["Canlı şekillerde bellek", "Nesne eksenin sınır değişikliklerini dinler. Aynı eksende uzun süre yeniden çizim yapan uygulamalarda eski çizimleri kaldırmayı unutmayın; aksi halde diziler bellekte kalır."]
          ],
          bkz: ["librosa.display.waveshow"],
          ara: "uyarlanır dalga sınıf"
        },
        {
          ad: "librosa.display.Transformf0",
          tur: "sınıf",
          etiket: ["yeni10"],
          ozet: "Dalga formunu perde eğrisi boyunca kaydıran Matplotlib dönüşümü.",
          metin: ["`wavef0`'ın kalbidir: her zaman noktasında dalgayı o anki perdenin yüksekliğine taşır."],
          neZaman: "Kendi çizimlerinizi (örneğin bir güven aralığını) perde çizgisi boyunca bükmek istediğinizde.",
          imza: ["f0", "*", "sr=22050", "hop_length=512", "bins_per_octave=12", "norm=1", "offset=0", "transpose=False", "is_inverted=False"],
          parametreler: [
            ["f0", "ndarray", null, "", "Kare başına temel frekans (Hz). `NaN` sessiz kare demektir."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["hop_length", "int > 0", "512", "anahtar", "`f0` kareleri arasındaki örnek sayısı."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Perde ekseninin ölçeği."],
            ["norm", "float", "1", "anahtar", "Genlik için normalleştirme çarpanı."],
            ["offset", "float", "0", "anahtar", "Kare zamanlarına eklenecek saniye."],
            ["transpose", "bool", "False", "anahtar", "`True` ise zaman ikinci boyuttur."],
            ["is_inverted", "bool", "False", "anahtar", "`True` ise ters dönüşüm uygulanır."]
          ],
          doner: "Matplotlib dönüşüm nesnesi.",
          kod: String.raw`import librosa
import numpy as np

f0 = np.array([220.0, 220.0, 440.0, 440.0])
donusum = librosa.display.Transformf0(f0, sr=22050, hop_length=512)
t = librosa.times_like(f0, sr=22050)

noktalar = np.column_stack([t, np.zeros(4)])     # sıfır genlik
print(donusum.transform(noktalar).round(3))`,
          cikti: String.raw`[[0.0e+00 2.2e+02]
 [2.3e-02 2.2e+02]
 [4.6e-02 4.4e+02]
 [7.0e-02 4.4e+02]]`,
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.display.wavef0", "librosa.pyin"],
          ara: "dönüşüm f0 bükme"
        }
      ]
    }
  ]
});
