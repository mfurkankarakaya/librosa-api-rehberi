/* Modül 11: Efektler */
REHBER.modul({
  no: 11,
  id: "effects",
  ad: "Efektler",
  en: "Effects",
  giris: ["Ses alır, ses verir. Zaman esnetme, perde kaydırma, sessizlik kırpma ve ayırma gibi doğrudan dinlenebilir işlemler buradadır."],
  bolumler: [
    {
      id: "effects",
      ad: "Efektler",
      en: "Effects",
      giris: ["STFT ayarları (`n_fft`, `hop_length`, ...) çoğunda isteğe bağlıdır; varsayılanlar müzik için uygundur."],
      fonksiyonlar: [
        {
          ad: "librosa.effects.hpss",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sesi harmonik ve vurmalı olarak iki sese ayırır.",
          metin: ["Bir kanaldan ezgi ve eşlik, ötekinden davul gelir. İçeride STFT alır, `librosa.decompose.hpss` uygular ve iki parçayı yeniden sese çevirir."],
          neZaman: "Ezgi ve ritim analizini ayrı ayrı yürütürken; tek çağrıda ikisini de istediğinizde.",
          imza: ["y", "*", "kernel_size=31", "power=2.0", "mask=False", "margin=1.0", "n_fft=2048", "hop_length=None", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["kernel_size", "int veya demet (kernel_harmonic, kernel_percussive)", "31", "anahtar", "Medyan süzgeç boyu. Tek sayı ikisi için, `(harmonik, vurmalı)` demeti ayrı ayrı uygulanır."],
            ["power", "float > 0", "2.0", "anahtar", "Maske üssü. Büyüdükçe ayrım keskinleşir."],
            ["mask", "bool", "False", "anahtar", "`True` ise bileşenler yerine maskeler döner."],
            ["margin", "float veya demet (margin_harmonic, margin_percussive)", "1.0", "anahtar", "Ayrım payı. 1'den büyükse iki yana da ait olmayan bölüm dışarıda kalır; demet olarak ayrı ayrı verilebilir."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int veya None", "None", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int veya None", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."]
          ],
          doner: "`(y_harmonik, y_vurmalı)`; ikisi de `y` ile aynı uzunluktadır.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("choice", duration=5)
y_h, y_p = librosa.effects.hpss(y)
print(y.shape, y_h.shape, y_p.shape)

librosa.display.multiplot("waveshow", y_h, y_p, sr=sr,
                          titles=["harmonik", "vurmalı"])
plt.show()`,
          cikti: "(110250,) (110250,) (110250,)",
          sekil: [
            {
              ad: "effects-hpss",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Bu bir kaynak ayırma değildir: ünsüzler vurmalıya, bas davulun uğultusu harmoniğe gider."],
          ileri: [],
          bkz: ["librosa.effects.harmonic", "librosa.effects.percussive", "librosa.decompose.hpss"],
          ara: "harmonik vurmalı davul ayırma"
        },
        {
          ad: "librosa.effects.harmonic",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Yalnız harmonik (uzayan, perdeli) bölümü verir.",
          metin: ["`hpss`'in ilk çıktısıdır."],
          neZaman: "Kroma, tonnetz ve akort hesabından önce davulu zayıflatmak için.",
          imza: ["y", "*", "kernel_size=31", "power=2.0", "mask=False", "margin=1.0", "n_fft=2048", "hop_length=None", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["kernel_size", "int veya demet (kernel_harmonic, kernel_percussive)", "31", "anahtar", "Medyan süzgeç boyu. Tek sayı ikisi için, `(harmonik, vurmalı)` demeti ayrı ayrı uygulanır."],
            ["power", "float > 0", "2.0", "anahtar", "Maske üssü."],
            ["mask", "bool", "False", "anahtar", "Bu fonksiyonda varsayılan değerde (`False`) bırakın; maske gerekiyorsa `librosa.decompose.hpss` kullanın."],
            ["margin", "float veya demet (margin_harmonic, margin_percussive)", "1.0", "anahtar", "Ayrım payı. 1'den büyükse iki yana da ait olmayan bölüm dışarıda kalır; demet olarak ayrı ayrı verilebilir."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int veya None", "None", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int veya None", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."]
          ],
          doner: "`(..., n)` şeklinde ses.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("choice", duration=5)
y_h = librosa.effects.harmonic(y, margin=4)
kroma = librosa.feature.chroma_cqt(y=y_h, sr=sr)
print(y_h.shape, kroma.shape)`,
          cikti: "(110250,) (12, 216)",
          sekil: [],
          notlar: [],
          ileri: [
            ["`margin`", "1'den büyük değer daha temiz ama daha ince bir ses verir. Kroma için 3–8 arası denenebilir; dinlemek için 1 daha doğaldır."]
          ],
          bkz: ["librosa.decompose.hpss", "librosa.effects.percussive", "librosa.feature.chroma_cqt"],
          ara: "harmonik ezgi"
        },
        {
          ad: "librosa.effects.percussive",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Yalnız vurmalı (kısa, geniş bantlı) bölümü verir.",
          metin: ["`hpss`'in ikinci çıktısıdır."],
          neZaman: "Onset ve vuruş bulmadan önce uzayan sesleri zayıflatmak için.",
          imza: ["y", "*", "kernel_size=31", "power=2.0", "mask=False", "margin=1.0", "n_fft=2048", "hop_length=None", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["kernel_size", "int veya demet (kernel_harmonic, kernel_percussive)", "31", "anahtar", "Medyan süzgeç boyu. Tek sayı ikisi için, `(harmonik, vurmalı)` demeti ayrı ayrı uygulanır."],
            ["power", "float > 0", "2.0", "anahtar", "Maske üssü."],
            ["mask", "bool", "False", "anahtar", "Bu fonksiyonda varsayılan değerde (`False`) bırakın; maske gerekiyorsa `librosa.decompose.hpss` kullanın."],
            ["margin", "float veya demet (margin_harmonic, margin_percussive)", "1.0", "anahtar", "Ayrım payı. 1'den büyükse iki yana da ait olmayan bölüm dışarıda kalır; demet olarak ayrı ayrı verilebilir."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int veya None", "None", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int veya None", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."]
          ],
          doner: "`(..., n)` şeklinde ses.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("choice", duration=10)
y_p = librosa.effects.percussive(y, margin=3)
tempo, vurus = librosa.beat.beat_track(y=y_p, sr=sr)
print(y_p.shape, "tempo:", tempo[0].round(1))`,
          cikti: "(220500,) tempo: 68.0",
          sekil: [],
          notlar: ["Bu kayıtta tempo 68 BPM çıkar; ses süzülmeden hesaplandığında 136'dır. İkisi de aynı ritmin farklı düzeyidir. Süzgeç eklemek sonucu her zaman iyileştirmez; ikisini de deneyin."],
          ileri: [],
          bkz: ["librosa.decompose.hpss", "librosa.effects.harmonic", "librosa.beat.beat_track"],
          ara: "vurmalı davul ritim"
        },
        {
          ad: "librosa.effects.time_stretch",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Perdeyi değiştirmeden sesi hızlandırır ya da yavaşlatır.",
          metin: ["Kaseti yavaş çalarsanız ses pesleşir. `time_stretch` bunu önler: şarkı yavaşlar ama tonu aynı kalır."],
          neZaman: "Zor bir pasajı yavaş dinlerken, çalışma parçası hazırlarken ya da veri çoğaltırken (data augmentation).",
          imza: ["y", "*", "rate", "n_fft=2048", "hop_length=None", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["rate", "float > 0", null, "anahtar", "Hız çarpanı. 2.0 yarı süre, 0.5 iki kat süre demektir."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int veya None", "None", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int veya None", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."]
          ],
          doner: "`(..., round(n / rate))` şeklinde ses.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
hizli = librosa.effects.time_stretch(y, rate=1.25)
yavas = librosa.effects.time_stretch(y, rate=0.5)
for ad, x in (("özgün", y), ("rate=1.25", hizli), ("rate=0.5", yavas)):
    print(f"{ad:10s} {librosa.get_duration(y=x, sr=sr):.2f} sn")`,
          cikti: String.raw`özgün      5.33 sn
rate=1.25  4.27 sn
rate=0.5   10.67 sn`,
          sekil: [],
          notlar: ["`rate` süre değil **hız** çarpanıdır: yavaşlatmak için 1'den küçük verin."],
          ileri: [
            ["Kalite", "Faz vokoder ataklarda yayılma yaratır; 0,8–1,25 dışında duyulur hale gelir. Dinlemeye yönelik işlerde `pyrubberband` tercih edin. Veri çoğaltmada bu izlerin modele \"ipucu\" olmaması için özgün örnekleri de `rate=1.0` ile aynı işlemden geçirmeyi düşünün."],
            ["Etiketleri de esnetin", "Veri çoğaltmada onset ve vuruş zamanlarını `rate`'e bölmeyi unutmayın."]
          ],
          bkz: ["librosa.phase_vocoder", "librosa.effects.pitch_shift"],
          ara: "yavaşlatma hızlandırma tempo değiştirme augmentation"
        },
        {
          ad: "librosa.effects.pitch_shift",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Süreyi değiştirmeden sesi tizleştirir ya da pesleştirir.",
          metin: ["Karaokedeki \"ton değiştir\" düğmesidir. 2 yazarsanız ses iki yarım ton, yani bir tam ses tizleşir."],
          neZaman: "Şarkıyı öğrencilerin ses aralığına uydururken, transpoze ederken ya da veri çoğaltırken.",
          imza: ["y", "*", "sr", "n_steps", "bins_per_octave=12", "res_type='soxr_hq'", "scale=False", "n_fft=2048", "hop_length=None", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", null, "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["n_steps", "float", null, "anahtar", "Kaydırma miktarı; kesirli ve negatif olabilir."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir adımın büyüklüğü. 12 yarım ton, 24 çeyrek ton, 53 koma."],
            ["res_type", "str", "'soxr_hq'", "anahtar", "Yeniden örnekleme yöntemi."],
            ["scale", "bool", "False", "anahtar", "`True` ise toplam enerji korunur."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int veya None", "None", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int veya None", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."]
          ],
          doner: "`(..., n)`; uzunluk değişmez.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet", duration=2)
y3 = librosa.effects.pitch_shift(y, sr=sr, n_steps=3)
koma = librosa.effects.pitch_shift(y, sr=sr, n_steps=-4, bins_per_octave=53)
for ad, x in (("özgün", y), ("+3 yarım ton", y3), ("-4 koma", koma)):
    f0 = np.nanmedian(librosa.pyin(x, sr=sr, fmin="C3", fmax="C7")[0])
    print(f"{ad:13s} {x.shape} {f0:.0f} Hz")`,
          cikti: String.raw`özgün         (44100,) 472 Hz
+3 yarım ton  (44100,) 559 Hz
-4 koma       (44100,) 446 Hz`,
          sekil: [],
          notlar: ["`sr` zorunludur ve adıyla verilir."],
          ileri: [
            ["Formantlar da kayar", "Tını zarfı perdeyle birlikte taşındığı için insan sesi büyük kaydırmalarda \"çizgi film\" gibi duyulur. ±3 yarım tondan fazlasında formant koruyan bir araç (Rubber Band `--formant`) kullanın."]
          ],
          bkz: ["librosa.effects.time_stretch", "librosa.resample"],
          ara: "transpoze ton değiştirme perde kaydırma karaoke"
        },
        {
          ad: "librosa.effects.remix",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sesin parçalarını istediğiniz sırayla yeniden dizer.",
          metin: ["Bir şeridi vuruş yerlerinden kesip parçaları başka sırayla yapıştırmaktır. Kesim noktalarını sıfır geçişine kaydırdığı için tık sesi oluşmaz."],
          neZaman: "Vuruşları ters sırada çalmak, bir bölümü döngüye almak ya da parçayı kısaltmak için.",
          imza: ["y", "intervals", "*", "align_zeros=True"],
          parametreler: [
            ["y", "ndarray [shape=(..., t)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["intervals", "(başlangıç, bitiş) demetleri", null, "", "`(başlangıç, bitiş)` çiftleri; **örnek** cinsinden."],
            ["align_zeros", "bool", "True", "anahtar", "`True` ise sınırlar en yakın sıfır geçişine kaydırılır."]
          ],
          doner: "`(..., d)` şeklinde yeniden dizilmiş ses.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("choice", duration=10)
_, vurus = librosa.beat.beat_track(y=y, sr=sr, units="samples")
araliklar = librosa.util.frame(vurus, frame_length=2, hop_length=1).T
print(araliklar[:3])

ters = librosa.effects.remix(y, araliklar[::-1])
print(y.shape, "->", ters.shape)`,
          cikti: String.raw`[[ 1536 10752]
 [10752 20480]
 [20480 30208]]
(220500,) -> (209907,)`,
          sekil: [],
          notlar: ["Aralıklar örnek cinsindendir. Kare numarası verirseniz hata almazsınız, yalnız anlamsız kısalıkta parçalar duyarsınız."],
          ileri: [],
          bkz: ["librosa.effects.split", "librosa.zero_crossings", "librosa.beat.beat_track"],
          ara: "yeniden dizme kesme döngü remiks"
        },
        {
          ad: "librosa.effects.trim",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Baştaki ve sondaki sessizliği atar.",
          metin: ["Fotoğrafın kenarlarındaki boşluğu kırpmak gibidir. Ortadaki sessizliğe dokunmaz."],
          neZaman: "Kayıt düğmesine erken basılmış dosyalarda ve veri kümesi temizliğinde.",
          imza: ["y", "*", "top_db=60", "ref=np.max", "frame_length=2048", "hop_length=512", "aggregate=np.max"],
          parametreler: [
            ["y", "ndarray, shape=(..., n)", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["top_db", "sayı", "60", "anahtar", "Referansın kaç dB altının sessizlik sayılacağı. Küçüldükçe daha çok kırpar."],
            ["ref", "sayı veya fonksiyon", "np.max", "anahtar", "Referans seviye. Varsayılan sinyalin tepe RMS değeridir."],
            ["frame_length", "int > 0", "2048", "anahtar", "Çerçeve uzunluğu (örnek)."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["aggregate", "fonksiyon", "np.max", "anahtar", "Çok kanallı sinyalde kanalları birleştirme fonksiyonu."]
          ],
          doner: "`(kırpılmış_ses, [başlangıç, bitiş])`; sınırlar örnek cinsindendir.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
for esik in (60, 30, 20):
    kirpik, sinir = librosa.effects.trim(y, top_db=esik)
    print(f"top_db={esik}: {len(y) / sr:.2f} -> {len(kirpik) / sr:.2f} sn", sinir)`,
          cikti: String.raw`top_db=60: 5.33 -> 3.81 sn [    0 83968]
top_db=30: 5.33 -> 3.07 sn [    0 67584]
top_db=20: 5.33 -> 3.04 sn [    0 67072]`,
          sekil: [],
          notlar: ["Varsayılan 60 dB gürültülü ev kayıtlarında hemen hiçbir şey kırpmaz; 20–35 arasını deneyin."],
          ileri: [
            ["Tümüyle sessiz dosya", "Referans sinyalin kendisi olduğu için sessiz dosya \"tepesine göre\" gürültülü sayılır ve hiç kırpılmaz. Bu durumu yakalamak için `ref` yerine sabit sayı verin."],
            ["Etiketli veri", "Kırpma, zaman etiketlerini kaydırır. `sinir[0] / sr` değerini bütün etiketlerden çıkarın."]
          ],
          bkz: ["librosa.effects.split", "librosa.feature.rms"],
          ara: "sessizlik kırpma temizleme"
        },
        {
          ad: "librosa.effects.split",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sesi sessizliklerden böler ve sesli bölümlerin sınırlarını verir.",
          metin: ["Konuşma kaydını cümlelere ayırmak gibidir. Sesi kesmez, nerelerden kesmeniz gerektiğini söyler."],
          neZaman: "Uzun kaydı parçalara ayırırken, sessiz kısımları atarken ya da tek tek notaları çıkarırken.",
          imza: ["y", "*", "top_db=60", "ref=np.max", "frame_length=2048", "hop_length=512", "aggregate=np.max"],
          parametreler: [
            ["y", "ndarray, shape=(..., n)", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["top_db", "sayı > 0", "60", "anahtar", "Referansın kaç dB altının sessizlik sayılacağı."],
            ["ref", "sayı veya fonksiyon", "np.max", "anahtar", "Referans seviye."],
            ["frame_length", "int > 0", "2048", "anahtar", "Çerçeve uzunluğu (örnek)."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["aggregate", "fonksiyon", "np.max", "anahtar", "Çok kanallı sinyalde kanalları birleştirme fonksiyonu."]
          ],
          doner: "`(m, 2)` şeklinde tamsayı dizi: `(başlangıç, bitiş)`, örnek cinsinden.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("libri1")
aralik = librosa.effects.split(y, top_db=30)
print(aralik.shape, "ilk üç:", (aralik[:3] / sr).round(2).tolist())

yalniz_ses = np.concatenate([y[b:s] for b, s in aralik])
print(f"{len(y) / sr:.1f} sn -> {len(yalniz_ses) / sr:.1f} sn")`,
          cikti: String.raw`(6, 2) ilk üç: [[0.3, 2.93], [3.37, 4.55], [4.76, 6.64]]
14.8 sn -> 13.0 sn`,
          sekil: [],
          notlar: ["Çok kısa boşluklarda da böler. Birbirine 200 ms'den yakın aralıkları sonradan siz birleştirin."],
          ileri: [
            ["Bir enerji eşiğidir", "Konuşma etkinliği algılayıcı (VAD) değildir; fan gürültüsünü ses, fısıltıyı sessizlik sayabilir. Konuşma için `silero-vad` gibi öğrenilmiş bir araç daha güvenilirdir."]
          ],
          bkz: ["librosa.effects.trim", "librosa.onset.onset_detect", "librosa.samples_to_time"],
          ara: "sessizlik bölme parçalama segment"
        },
        {
          ad: "librosa.effects.preemphasis",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Tiz frekansları yükseltir (ön vurgu süzgeci).",
          metin: ["Konuşmada pesler tizlerden çok daha güçlüdür. Ön vurgu bu dengesizliği azaltır, ünsüzlerin ayrıntısı öne çıkar."],
          neZaman: "Konuşma tanıma ve LPC/formant analizinden önce.",
          imza: ["y", "*", "coef=0.97", "zi=None", "return_zf=False"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["coef", "sayı > 0", "0.97", "anahtar", "Süzgeç katsayısı: `y[n] - coef * y[n-1]`. 0 etkisizdir, 1 düz farktır."],
            ["zi", "sayı veya ndarray [shape=(..., 1)]", "None", "anahtar", "Süzgecin başlangıç durumu; blok işlerken önceki bloktan gelir."],
            ["return_zf", "bool", "False", "anahtar", "`True` ise son durum da döner."]
          ],
          doner: "`y_out`; `return_zf=True` ise `(y_out, zf)`.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("libri1", duration=5)
yp = librosa.effects.preemphasis(y)
for ad, x in (("özgün", y), ("ön vurgulu", yp)):
    c = librosa.feature.spectral_centroid(y=x, sr=sr)
    print(f"{ad:11s} spektral merkez: {np.median(c):.0f} Hz")`,
          cikti: String.raw`özgün       spektral merkez: 964 Hz
ön vurgulu  spektral merkez: 2533 Hz`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Hıza bağlılık", "0.97 katsayısı 16 kHz konuşma geleneğinden gelir. 44100 Hz'te aynı katsayı çok daha yüksek frekansta etkili olur; farklı hızlı verileri karıştırırken önce yeniden örnekleyin."],
            ["Blok işleme", "`zf` değerini sonraki blokta `zi` olarak verin; aksi halde her blok başında küçük bir sıçrama oluşur."]
          ],
          bkz: ["librosa.effects.deemphasis", "librosa.lpc", "librosa.feature.mfcc"],
          ara: "ön vurgu tiz yükseltme süzgeç"
        },
        {
          ad: "librosa.effects.deemphasis",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Ön vurguyu geri alır.",
          metin: ["`preemphasis`'in tersidir; tizleri özgün düzeyine indirir."],
          neZaman: "Ön vurgulu veriyle eğitilmiş bir modelin ses çıktısını dinlemeden önce.",
          imza: ["y", "*", "coef=0.97", "zi=None", "return_zf=False"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["coef", "sayı > 0", "0.97", "anahtar", "`preemphasis`'te kullanılan katsayı."],
            ["zi", "sayı", "None", "anahtar", "Süzgecin başlangıç durumu. `preemphasis`'e verdiyseniz aynısını yazın."],
            ["return_zf", "bool", "False", "anahtar", "`True` ise son durum da döner."]
          ],
          doner: "`y_out`; `return_zf=True` ise `(y_out, zf)`.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet")
geri = librosa.effects.deemphasis(librosa.effects.preemphasis(y))
print("en büyük hata:", float(np.abs(y - geri).max()))`,
          cikti: "en büyük hata: 6.705522537231445e-08",
          sekil: [],
          notlar: ["Katsayı iki yönde de aynı olmalı."],
          ileri: [],
          bkz: ["librosa.effects.preemphasis"],
          ara: "ön vurgu geri alma"
        },
        {
          ad: "librosa.effects.vibrato",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Perdeyi düzenli olarak titretir.",
          metin: ["Kemancının parmağını tel üzerinde sallamasıdır: perde biraz tizleşir, biraz pesleşir."],
          neZaman: "Ses tasarımında ve perde bulma algoritmalarının vibratoya dayanıklılığını sınarken.",
          imza: ["y", "*", "sr", "rate=5.0", "depth=0.5", "mode='sine'", "phase=0.0", "kind='linear'", "n_fft=2048", "hop_length=None", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", null, "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["rate", "float > 0", "5.0", "anahtar", "Titreşim hızı (Hz)."],
            ["depth", "float > 0", "0.5", "anahtar", "Sapma (yarım ton). 0.5, artı eksi 50 sent demektir."],
            ["mode", "{'sine', 'triangle'}", "'sine'", "anahtar", "Titreşim biçimi: `\"sine\"` ya da `\"triangle\"`."],
            ["phase", "float", "0.0", "anahtar", "Başlangıç fazı (radyan)."],
            ["kind", "str", "'linear'", "anahtar", "Ara değerleme türü."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int veya None", "None", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int veya None", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."]
          ],
          doner: "`(..., n)` şeklinde ses.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

sr = 22050
duz = librosa.tone("A4", sr=sr, duration=2.0)
titrek = librosa.effects.vibrato(duz, sr=sr, rate=5.5, depth=0.5)
f0 = librosa.yin(titrek, sr=sr, fmin=300, fmax=700)
print("perde aralığı:", f0[5:-5].min().round(), "-", f0[5:-5].max().round(), "Hz")

fig, ax = plt.subplots(figsize=(7.2, 2.4))
ax.plot(librosa.times_like(f0, sr=sr)[5:-5], f0[5:-5])
ax.set(xlabel="saniye", ylabel="Hz")
plt.show()`,
          cikti: "perde aralığı: 432.0 - 449.0 Hz",
          sekil: [
            {
              ad: "effects-vibrato",
              en: 1080,
              boy: 360
            }
          ],
          notlar: ["Örnekte ölçülen aralık, kuramsal 427–453 Hz'ten dardır; `yin` penceresi (≈93 ms) hızlı titreşimi yumuşatır. Vibrato ölçerken `frame_length`'i küçültün."],
          ileri: [
            ["Gerçek değerler", "Klasik şan ve yaylılarda vibrato hızı çoğunlukla 5–7 Hz arasındadır; sapma genellikle artı eksi bir yarım tonu aşmaz."]
          ],
          bkz: ["librosa.effects.tremolo", "librosa.yin"],
          ara: "vibrato titreşim perde"
        },
        {
          ad: "librosa.effects.tremolo",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Ses yüksekliğini düzenli olarak titretir.",
          metin: ["Vibratoda perde oynar, tremoloda ise ses düğmesi hızla açılıp kapanır."],
          neZaman: "Ses tasarımında ve vibrato ile tremolo farkını duyurarak anlatırken.",
          imza: ["y", "*", "sr", "rate=5.0", "depth=0.5", "mode='sine'", "phase=0.0"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", null, "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["rate", "float > 0", "5.0", "anahtar", "Titreşim hızı (Hz)."],
            ["depth", "float, [0.0, 1.0]", "0.5", "anahtar", "0 etkisiz, 1 tam sessizliğe kadar iner."],
            ["mode", "{'sine', 'triangle', 'square'}", "'sine'", "anahtar", "`\"sine\"`, `\"triangle\"` ya da `\"square\"`."],
            ["phase", "float", "0.0", "anahtar", "Başlangıç fazı (radyan)."]
          ],
          doner: "`(..., n)` şeklinde ses.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

sr = 22050
duz = librosa.tone("A4", sr=sr, duration=2.0)
fig, ax = plt.subplots(3, 1, sharex=True, figsize=(7.2, 3.8))
for a, kip in zip(ax, ("sine", "triangle", "square")):
    x = librosa.effects.tremolo(duz, sr=sr, rate=4, depth=0.8, mode=kip)
    librosa.display.waveshow(x, sr=sr, ax=a)
    a.set(title=kip)
    a.label_outer()
print(x.shape)
plt.show()`,
          cikti: "(44100,)",
          sekil: [
            {
              ad: "effects-tremolo",
              en: 1080,
              boy: 570
            }
          ],
          notlar: [],
          ileri: [
            ["Yan bantlar", "Genlik modülasyonu taşıyıcının iki yanına `rate` uzaklığında bileşenler ekler. `rate` 20 Hz'i aştığında titreşim değil tını değişikliği duyulur (halka modülasyonu etkisi)."]
          ],
          bkz: ["librosa.effects.vibrato", "librosa.envelope"],
          ara: "tremolo genlik modülasyonu"
        }
      ]
    }
  ]
});
