/* Modül 2: Sinyal dönüşümleri */
REHBER.modul({
  no: 2,
  id: "spectral",
  ad: "Sinyal dönüşümleri",
  en: "Signal transformations",
  giris: ["Ses sinyali yalnız \"ne zaman, ne kadar\" bilgisini açıkça gösterir. Buradaki dönüşümler \"hangi frekanslar, ne zaman\" sorusunu yanıtlayan iki boyutlu temsiller üretir; bazıları da bu temsilden sese geri döner.", "Bütün çıktılarda düzen aynıdır: satırlar frekans, sütunlar zaman (`(..., frekans, kare)`)."],
  bolumler: [
    {
      id: "tf",
      ad: "Zaman–frekans temsilleri",
      en: "Time and frequency representations",
      giris: ["Hangisini seçmeli? Genel analiz ve sese geri dönüş için `stft`, nota ve akor işleri için `cqt`, pes bölgede daha iyi zaman çözünürlüğü için `vqt`."],
      fonksiyonlar: [
        {
          ad: "librosa.stft",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sesi kısa pencerelere bölüp her pencerenin frekans içeriğini hesaplar.",
          metin: ["Müziği saniyede onlarca fotoğraf çekerek izlediğinizi düşünün. Her fotoğraf o anda hangi frekansların ne kadar güçlü olduğunu gösterir; yan yana dizdiğinizde spektrogram ortaya çıkar.", "Fotoğrafın pozlama süresi `n_fft`'tir. Uzun pozlama notaları birbirinden iyi ayırır ama hızlı olayları bulandırır, kısa pozlama tersini yapar. İkisi aynı anda en iyi olamaz."],
          neZaman: "Hemen her analizin başlangıcında. Konuşmada `n_fft=512`, müzikte `n_fft=2048` iyi bir başlangıç noktasıdır.",
          imza: ["y", "*", "n_fft=2048", "hop_length=None", "win_length=None", "window='hann'", "center=True", "dtype=None", "pad_mode='constant'", "out=None"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] (gerçel)", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int > 0", "None", "anahtar", "Kareler arası örnek sayısı. `None` ise `win_length // 4`."],
            ["win_length", "int <= n_fft", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["dtype", "np.dtype", "None", "anahtar", "Karmaşık çıktı türü. `None` ise girdinin duyarlığına uyar: `float32` → `complex64`."],
            ["pad_mode", "str veya fonksiyon", "'constant'", "anahtar", "Uç dolgusu; varsayılan sıfırdır. `wrap`, `mean`, `maximum`, `median`, `minimum` desteklenmez."],
            ["out", "ndarray veya None", "None", "anahtar", "Önceden ayrılmış karmaşık dizi; gerekenden büyükse ön dilimi kullanılır."]
          ],
          doner: "`(..., 1 + n_fft//2, kare)` şeklinde karmaşık dizi. `center=True` iken kare sayısı `1 + n // hop_length`'tir.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
D = librosa.stft(y, n_fft=2048, hop_length=512)
print("y:", y.shape)
print("D:", D.shape, D.dtype)      # (1 + n_fft/2, 1 + n // hop)

S_db = librosa.amplitude_to_db(np.abs(D), ref=np.max)
fig, ax = plt.subplots()
img = librosa.display.specshow(S_db, sr=sr, hop_length=512,
                               x_axis="time", y_axis="log", ax=ax)
fig.colorbar(img, ax=ax, format="%+2.0f dB")
plt.show()`,
          cikti: String.raw`y: (117601,)
D: (1025, 230) complex64`,
          sekil: [
            {
              ad: "stft",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Çıktı karmaşıktır. Çizmeden ya da özellik hesaplamadan önce `np.abs(D)` alın.", "`hop_length`'i değiştirdiyseniz sonraki **her** fonksiyona da aynı değeri verin; unutmak zaman eksenini sessizce bozar."],
          ileri: [
            ["Çözünürlük hesabı", "Kutu aralığı `sr / n_fft`, kare aralığı `hop_length / sr`'dir. 22050 Hz ve 2048'de 10,8 Hz ile 23 ms eder. Hann penceresinin ana lobu 4 kutu genişliğindedir; birbirinden ayırabildiğiniz en yakın iki eş güçlü sinüs bu yüzden kutu aralığından daha geniştir."],
            ["`win_length < n_fft`", "Pencereyi kısaltıp FFT'yi uzun tutmak spektrumu yalnız daha sık örnekler, gerçek çözünürlüğü artırmaz. Gerçek çözünürlüğü pencere uzunluğu belirler."],
            ["Uç etkileri", "`center=True` ilk ve son karelere yarı yarıya sıfır katar; bu karelerde genlik düşük, spektrum yayvandır. Kısa kesitlerle eğitim yaparken bu kareleri atmayı ya da `center=False` kullanmayı düşünün."],
            ["Bellek", "10 dakikalık mono ses, varsayılan ayarlarla yaklaşık 1025 × 25 840 `complex64`, yani 200 MB'tan fazla yer tutar. Yalnız genlik gerekiyorsa `np.abs` sonrası `D`'yi silin ya da `librosa.stream` kullanın."]
          ],
          bkz: ["librosa.istft", "librosa.amplitude_to_db", "librosa.display.specshow", "librosa.magphase"],
          ara: "kısa zamanlı fourier dönüşümü spektrogram fft"
        },
        {
          ad: "librosa.istft",
          tur: "fonksiyon",
          etiket: [],
          ozet: "STFT'den sesi geri üretir.",
          metin: ["`stft` sesi parçalara ayırmıştı; `istft` bu parçaları üst üste ekleyerek yeniden birleştirir. Hiçbir şeyi değiştirmediyseniz elde ettiğiniz ses özgününün aynısıdır."],
          neZaman: "Spektrogram üzerinde maske uygulayıp (gürültü azaltma, kaynak ayırma) sonucu dinlemek istediğinizde.",
          imza: ["stft_matrix", "*", "hop_length=None", "win_length=None", "n_fft=None", "window='hann'", "center=True", "dtype=None", "length=None", "out=None"],
          parametreler: [
            ["stft_matrix", "ndarray [shape=(..., 1 + n_fft//2, t)]", null, "", "`librosa.stft` çıktısı (karmaşık)."],
            ["hop_length", "int > 0", "None", "anahtar", "`stft`'te kullandığınız değer. `None` ise `win_length // 4`."],
            ["win_length", "int <= n_fft", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["n_fft", "int > 0 veya None", "None", "anahtar", "Yalnız tek sayı `n_fft` kullandıysanız verin; aksi halde satır sayısından bulunur."],
            ["window", "str, demet, sayı, fonksiyon, ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`stft`'teki değerle aynı olmalı."],
            ["dtype", "sayısal tür", "None", "anahtar", "Gerçel çıktı türü."],
            ["length", "int > 0", "None", "anahtar", "Çıktıyı tam bu örnek sayısına getirir."],
            ["out", "ndarray veya None", "None", "anahtar", "Sonucun yazılacağı, önceden ayrılmış dizi. Döngülerde yeni bellek ayırmayı önler."]
          ],
          doner: "`(..., n)` şeklinde ses sinyali.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet")
D = librosa.stft(y)

y2 = librosa.istft(D)
y3 = librosa.istft(D, length=len(y))
print("özgün:", y.shape, " length'siz:", y2.shape, " length'li:", y3.shape)
print("en büyük fark:", float(np.abs(y - y3).max()))`,
          cikti: String.raw`özgün: (117601,)  length'siz: (117248,)  length'li: (117601,)
en büyük fark: 1.1920928955078125e-07`,
          sekil: [],
          notlar: ["`length=len(y)` vermezseniz sonuç birkaç yüz örnek kısa çıkar ve özgün sinyalden çıkarılamaz."],
          ileri: [
            ["Genlik vermek yetmez", "`np.abs(D)` verirseniz bütün fazlar sıfır kabul edilir ve metalik, bozuk bir ses çıkar. Faz yoksa `librosa.griffinlim` kullanın."],
            ["Kusursuz geri dönüş koşulu", "Pencere ile atlama uzunluğu NOLA koşulunu (kaydırılmış pencere karelerinin toplamı hiçbir yerde sıfır olmamalı) sağlamalıdır. Hann ve `hop = n_fft/4` bunu sağlar. Değiştirilmiş bir STFT ise genellikle hiçbir gerçek sinyalin STFT'si değildir; `istft` en küçük kareler anlamında en yakın sinyali verir."]
          ],
          bkz: ["librosa.stft", "librosa.griffinlim"],
          ara: "ters fourier geri dönüşüm sese çevirme"
        },
        {
          ad: "librosa.reassigned_spectrogram",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her spektrogram noktasını gerçekte ait olduğu zamana ve frekansa taşır.",
          metin: ["Normal spektrogram bulanık bir fotoğraf gibidir: enerji, pencerenin ızgarasına yayılır. Yeniden atama her noktaya \"aslında nereden geliyorsun?\" diye sorar ve onu oraya koyar; ince ve keskin çizgiler ortaya çıkar."],
          neZaman: "Vibrato, kayma ya da çok yakın perdeler gibi ince ayrıntıları incelerken ve yayın kalitesinde görsel hazırlarken.",
          imza: ["y", "*", "sr=22050", "S=None", "n_fft=2048", "hop_length=None", "win_length=None", "window='hann'", "center=True", "reassign_frequencies=True", "reassign_times=True", "ref_power=1e-06", "fill_nan=False", "clip=True", "dtype=None", "pad_mode='constant'"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] (gerçel)", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(..., d, t)] veya None", "None", "anahtar", "Aynı ayarlarla hesaplanmış karmaşık STFT (isteğe bağlı)."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int > 0", "None", "anahtar", "Kareler arası örnek. `None` ise `win_length // 4`."],
            ["win_length", "int > 0, <= n_fft", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["reassign_frequencies", "bool", "True", "anahtar", "`False` ise frekanslar düz FFT frekansları olarak kalır."],
            ["reassign_times", "bool", "True", "anahtar", "`False` ise zamanlar düz kare zamanları olarak kalır."],
            ["ref_power", "float >= 0 veya fonksiyon", "1e-06", "anahtar", "Bu gücün altındaki noktalar güvenilmez sayılıp `NaN` yapılır."],
            ["fill_nan", "bool", "False", "anahtar", "`True` ise `NaN` yerine kutunun merkez frekansı ve kare zamanı yazılır."],
            ["clip", "bool", "True", "anahtar", "`True` ise aralık dışına düşen kestirimler sınırlara çekilir."],
            ["dtype", "sayısal tür", "None", "anahtar", "Çıktı dizisinin veri türü."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."]
          ],
          doner: "`(frekanslar, zamanlar, genlikler)`; üçü de `(..., 1 + n_fft//2, kare)`.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet", duration=3)
frek, zaman, gen = librosa.reassigned_spectrogram(y, sr=sr, n_fft=1024,
                                                  ref_power=1e-2)
print(frek.shape, zaman.shape, gen.shape)
print("NaN oranı:", round(float(np.isnan(frek).mean()), 2))

fig, ax = plt.subplots()
db = librosa.amplitude_to_db(gen, ref=np.max)
ax.scatter(zaman, frek, c=db, s=0.4, cmap="magma", alpha=0.6)
ax.set(ylim=[200, 4000], xlabel="saniye", ylabel="Hz")
plt.show()`,
          cikti: String.raw`(513, 259) (513, 259) (513, 259)
NaN oranı: 0.79`,
          sekil: [
            {
              ad: "reassigned_spectrogram",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Sonuç düzgün bir ızgara değildir; `specshow` yerine `scatter` ile çizilir."],
          ileri: [
            ["Ne işe yaramaz?", "Yeniden atama, tek bileşenin bulunduğu bölgede kesinleştirir; aynı pencere lobuna düşen iki yakın sinüsü birbirinden ayırmaz. Çözünürlük değil, konum doğruluğu artar."],
            ["Yerinde kullanım", "`frek` çıktısını `freqs=` olarak `librosa.interp_harmonics` ya da `librosa.salience`'a verebilirsiniz; ikisi de zamanla değişen frekans ızgarasını kabul eder."]
          ],
          bkz: ["librosa.stft", "librosa.interp_frequency", "librosa.salience"],
          ara: "yeniden atama keskin spektrogram anlık frekans"
        },
        {
          ad: "librosa.cqt",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Müzik notalarına göre aralıklanmış frekanslarla zaman–frekans dönüşümü yapar.",
          metin: ["STFT'de satırlar eşit Hz aralıklıdır; piyanonun pes tuşları birbirine karışır, tizde ise gereksiz ayrıntı olur. CQT'de her satır bir yarım tona karşılık gelir: piyano tuşlarını dikey dizmişsiniz gibi. Ezgiyi bir ton yukarı taşırsanız resim yalnızca iki satır yukarı kayar."],
          neZaman: "Nota, akor, tonalite ve transpozisyondan bağımsız eşleştirme işlerinde. Kroma hesabının da iyi bir temelidir.",
          imza: ["y", "*", "sr=22050", "hop_length=512", "fmin=None", "n_bins=84", "bins_per_octave=12", "tuning=0.0", "filter_scale=1", "norm=1", "sparsity=0.01", "window='hann'", "scale=True", "pad_mode='constant'", "res_type='soxr_hq'", "dtype=None"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["fmin", "float > 0, str veya None", "None", "anahtar", "En pes satır. `None` ise C1 (≈32,7 Hz)."],
            ["n_bins", "int > 0 veya None", "84", "anahtar", "Satır sayısı. `None` verilirse Nyquist altına sığan en büyük sayı seçilir."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["tuning", "None veya float", "0.0", "anahtar", "Akort sapması (kutu kesri). Varsayılan 0'dır; `None` verirseniz sinyalden kestirilir."],
            ["filter_scale", "float > 0", "1", "anahtar", "Filtre uzunluğu çarpanı. 1'den küçük değerler zaman çözünürlüğünü iyileştirir, frekans çözünürlüğünü düşürür."],
            ["norm", "{inf, -inf, 0, float > 0}", "1", "anahtar", "Normalleştirme türü: `np.inf` (tepe değeri 1), `1`, `2` ya da `None` (uygulanmaz)."],
            ["sparsity", "float, [0, 1)", "0.01", "anahtar", "CQT tabanından atılacak enerji oranı. 0 seyreltmeyi kapatır; büyük değerler hızlandırır ama hatayı artırır."],
            ["window", "str, demet, sayı veya fonksiyon", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["scale", "bool", "True", "anahtar", "`True` ise yanıt filtre uzunluğunun kareköküyle ölçeklenir."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["res_type", "str", "'soxr_hq'", "anahtar", "Yeniden örnekleme yöntemi. Seçenekler için `librosa.resample` maddesine bakın."],
            ["dtype", "np.dtype", "None", "anahtar", "Karmaşık çıktı türü."]
          ],
          doner: "`(..., n_bins, kare)` şeklinde karmaşık dizi.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
C = librosa.cqt(y, sr=sr, fmin="C2", n_bins=72)      # 6 oktav x 12
print(C.shape, C.dtype)

fig, ax = plt.subplots()
db = librosa.amplitude_to_db(np.abs(C), ref=np.max)
librosa.display.specshow(db, sr=sr, fmin=librosa.note_to_hz("C2"),
                         x_axis="time", y_axis="cqt_note", ax=ax)
plt.show()`,
          cikti: "(72, 230) complex64",
          sekil: [
            {
              ad: "cqt",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["En tiz satır Nyquist'i aşarsa `ParameterValueError` alırsınız. `n_bins=None` güvenli üst sınırı kendisi bulur."],
          ileri: [
            ["Pes bölgede zaman bulanıklığı", "Sabit Q demek pes filtrelerin çok uzun olması demektir: C1 filtresi yarım saniyeden uzundur. Pes satırlardaki onsetler geniş görünür. `filter_scale=0.5` ya da `librosa.vqt` bunu hafifletir."],
            ["12 kutu yeterli mi?", "Yarım ton başına tek kutu, akordu kaymış kayıtlarda enerjiyi iki satıra böler. `bins_per_octave=36` ve `tuning=None` daha dayanıklıdır. Makam müziğinde 53'ün katlarını (Holder koması) seçmek perdeleri satırlara oturtur."],
            ["Faz davranışı", "CQT'nin fazı STFT'nin fazı gibi yorumlanmaz ve dönüşüm tam tersinir değildir. Fazı işleyecekseniz tersine çevirme hatasını önce ölçün."],
            ["Hız", "`sparsity` ve `res_type` doğruluk karşılığında hız verir. 1.1'de `hybrid_cqt` ve `pseudo_cqt` kullanımdan kaldırıldığı için tek önerilen yol budur."]
          ],
          bkz: ["librosa.icqt", "librosa.vqt", "librosa.feature.chroma_cqt", "librosa.cqt_frequencies"],
          ara: "sabit q dönüşümü nota piyano"
        },
        {
          ad: "librosa.icqt",
          tur: "fonksiyon",
          etiket: [],
          ozet: "CQT'den yaklaşık olarak sese döner.",
          metin: ["`cqt`'nin tersidir ama kusursuz değildir. CQT'nin baktığı aralığın dışında kalan frekanslar (en pes ve en tiz uçlar) geri gelmez."],
          neZaman: "CQT üzerinde yaptığınız değişikliği (bir notayı susturmak gibi) kabaca dinlemek istediğinizde.",
          imza: ["C", "*", "sr=22050", "hop_length=512", "fmin=None", "bins_per_octave=12", "tuning=0.0", "filter_scale=1", "norm=1", "sparsity=0.01", "window='hann'", "scale=True", "length=None", "res_type='soxr_hq'", "dtype=None"],
          parametreler: [
            ["C", "ndarray, [shape=(..., n_bins, n_frames)]", null, "", "`librosa.cqt` çıktısı."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["fmin", "float > 0, str veya None", "None", "anahtar", "`cqt`'de kullanılan en pes frekans."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["tuning", "float", "0.0", "anahtar", "`cqt`'de kullanılan akort sapması."],
            ["filter_scale", "float > 0", "1", "anahtar", "Filtre uzunluğu çarpanı. 1'den küçük değerler zaman çözünürlüğünü iyileştirir, frekans çözünürlüğünü düşürür."],
            ["norm", "{inf, -inf, 0, float > 0}", "1", "anahtar", "Normalleştirme türü: `np.inf` (tepe değeri 1), `1`, `2` ya da `None` (uygulanmaz)."],
            ["sparsity", "float, [0, 1)", "0.01", "anahtar", "CQT tabanından atılacak enerji oranı. 0 seyreltmeyi kapatır; büyük değerler hızlandırır ama hatayı artırır."],
            ["window", "str, demet, sayı veya fonksiyon", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["scale", "bool", "True", "anahtar", "`True` ise yanıt filtre uzunluğunun kareköküyle ölçeklenir."],
            ["length", "int > 0", "None", "anahtar", "Çıktıyı tam bu uzunluğa getirir."],
            ["res_type", "str", "'soxr_hq'", "anahtar", "Yeniden örnekleme yöntemi. Seçenekler için `librosa.resample` maddesine bakın."],
            ["dtype", "sayısal tür", "None", "anahtar", "Gerçel çıktı türü."]
          ],
          doner: "`(..., n)` şeklinde yaklaşık ses sinyali.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet")
ayar = dict(sr=sr, hop_length=128, fmin="C2", bins_per_octave=36)
C = librosa.cqt(y, n_bins=36 * 7, **ayar)
y2 = librosa.icqt(C, length=len(y), **ayar)

hata = y - y2
snr = 10 * np.log10(np.sum(y**2) / np.sum(hata**2))
print(C.shape, "->", y2.shape, " SNR:", round(float(snr), 1), "dB")`,
          cikti: "(252, 919) -> (117601,)  SNR: 26.6 dB",
          sekil: [],
          notlar: ["`cqt`'ye verdiğiniz bütün ayarları aynen tekrarlayın; biri bile farklıysa sonuç bozulur. Ayarları örnekteki gibi tek sözlükte tutmak hatayı önler."],
          ileri: [
            ["Kaliteyi artırmak", "Hata `hop_length` küçüldükçe ve `bins_per_octave` büyüdükçe azalır. Varsayılan 512 örnek ve 12 kutuyla sonuç yalnız kabaca benzer. Kaliteli ses gerekiyorsa işlemi STFT üzerinde yapın."]
          ],
          bkz: ["librosa.cqt", "librosa.griffinlim_cqt"],
          ara: "ters cqt sese dönüş"
        },
        {
          ad: "librosa.hybrid_cqt",
          tur: "fonksiyon",
          etiket: ["eski"],
          ozet: "CQT'nin tizlerde yaklaşık, peslerde tam hesaplanan hızlı sürümü. Kullanımdan kaldırıldı.",
          metin: ["Tizlerde kısa yoldan, peslerde uzun yoldan giderdi. Çıktısı yalnız genliktir, faz içermez. Yeni kod yazıyorsanız doğrudan `librosa.cqt` kullanın."],
          neZaman: "Yalnız eski bir çalışmayı aynen yinelemeniz gerekiyorsa. 2.0.0'da silinecek.",
          imza: ["y", "*", "sr=22050", "hop_length=512", "fmin=None", "n_bins=84", "bins_per_octave=12", "tuning=0.0", "filter_scale=1", "norm=1", "sparsity=0.01", "window='hann'", "scale=True", "pad_mode='constant'", "res_type='soxr_hq'", "dtype=None"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["fmin", "float > 0, str veya None", "None", "anahtar", "En pes satır. `None` ise C1."],
            ["n_bins", "int > 0 veya None", "84", "anahtar", "Satır sayısı."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["tuning", "None veya float", "0.0", "anahtar", "Akort sapması (kutu kesri)."],
            ["filter_scale", "float > 0", "1", "anahtar", "Filtre uzunluğu çarpanı. 1'den küçük değerler zaman çözünürlüğünü iyileştirir, frekans çözünürlüğünü düşürür."],
            ["norm", "{inf, -inf, 0, float > 0}", "1", "anahtar", "Normalleştirme türü: `np.inf` (tepe değeri 1), `1`, `2` ya da `None` (uygulanmaz)."],
            ["sparsity", "float, [0, 1)", "0.01", "anahtar", "CQT tabanından atılacak enerji oranı. 0 seyreltmeyi kapatır; büyük değerler hızlandırır ama hatayı artırır."],
            ["window", "str, demet, sayı veya fonksiyon", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["scale", "bool", "True", "anahtar", "`True` ise yanıt filtre uzunluğunun kareköküyle ölçeklenir."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["res_type", "str", "'soxr_hq'", "anahtar", "Yeniden örnekleme yöntemi. Seçenekler için `librosa.resample` maddesine bakın."],
            ["dtype", "np.dtype", "None", "anahtar", "Hesapta kullanılacak karmaşık tür."]
          ],
          doner: "`(..., n_bins, kare)` şeklinde **gerçel** genlik.",
          kod: String.raw`import librosa
import numpy as np
import warnings

warnings.simplefilter("ignore", FutureWarning)
y, sr = librosa.loadx("trumpet")

eski = librosa.hybrid_cqt(y, sr=sr)
yeni = np.abs(librosa.cqt(y, sr=sr))          # önerilen karşılığı
print(eski.shape, eski.dtype, "|", yeni.shape, yeni.dtype)
print("benzerlik:", round(float(np.corrcoef(eski.ravel(), yeni.ravel())[0, 1]), 3))`,
          cikti: String.raw`(84, 230) float32 | (84, 230) float32
benzerlik: 0.956`,
          sekil: [],
          notlar: ["1.1.0'da kullanımdan kaldırıldı, 2.0.0'da silinecek."],
          ileri: [
            ["Taşıma", "`np.abs(librosa.cqt(...))` aynı şekli verir. Sayılar birebir aynı olmadığından eğitilmiş bir modeliniz varsa özellikleri yeniden üretip modeli yeniden değerlendirin."]
          ],
          bkz: ["librosa.cqt", "librosa.pseudo_cqt"],
          ara: "hibrit cqt eski"
        },
        {
          ad: "librosa.pseudo_cqt",
          tur: "fonksiyon",
          etiket: ["eski"],
          ozet: "Tek bir FFT boyuyla hesaplanan yaklaşık CQT. Kullanımdan kaldırıldı.",
          metin: ["Bir kez STFT alıp satırları CQT düzenine toplar. Hızlıdır ama pes bölgede kabadır; çıktısı yalnız genliktir."],
          neZaman: "Yalnız eski sonuçları yinelerken.",
          imza: ["y", "*", "sr=22050", "hop_length=512", "fmin=None", "n_bins=84", "bins_per_octave=12", "tuning=0.0", "filter_scale=1", "norm=1", "sparsity=0.01", "window='hann'", "scale=True", "pad_mode='constant'", "dtype=None"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["fmin", "float > 0, str veya None", "None", "anahtar", "En pes satır. `None` ise C1."],
            ["n_bins", "int > 0 veya None", "84", "anahtar", "Satır sayısı."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["tuning", "None veya float", "0.0", "anahtar", "Akort sapması (kutu kesri)."],
            ["filter_scale", "float > 0", "1", "anahtar", "Filtre uzunluğu çarpanı. 1'den küçük değerler zaman çözünürlüğünü iyileştirir, frekans çözünürlüğünü düşürür."],
            ["norm", "{inf, -inf, 0, float > 0}", "1", "anahtar", "Normalleştirme türü: `np.inf` (tepe değeri 1), `1`, `2` ya da `None` (uygulanmaz)."],
            ["sparsity", "float, [0, 1)", "0.01", "anahtar", "CQT tabanından atılacak enerji oranı. 0 seyreltmeyi kapatır; büyük değerler hızlandırır ama hatayı artırır."],
            ["window", "str, demet, sayı veya fonksiyon", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["scale", "bool", "True", "anahtar", "`True` ise yanıt filtre uzunluğunun kareköküyle ölçeklenir."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["dtype", "np.dtype", "None", "anahtar", "Hesapta kullanılacak karmaşık tür."]
          ],
          doner: "`(..., n_bins, kare)` şeklinde gerçel genlik.",
          kod: String.raw`import librosa
import warnings

warnings.simplefilter("ignore", FutureWarning)
y, sr = librosa.loadx("trumpet")
P = librosa.pseudo_cqt(y, sr=sr)
print(P.shape, P.dtype)`,
          cikti: "(84, 230) float32",
          sekil: [],
          notlar: ["1.1.0'da kullanımdan kaldırıldı, 2.0.0'da silinecek. Yerine `librosa.cqt` kullanın."],
          ileri: [],
          bkz: ["librosa.cqt", "librosa.hybrid_cqt"],
          ara: "sözde cqt eski"
        },
        {
          ad: "librosa.vqt",
          tur: "fonksiyon",
          etiket: [],
          ozet: "CQT'nin pes bölgede zaman çözünürlüğünü koruyan ve özel akort sistemlerini destekleyen genellemesi.",
          metin: ["CQT'de pes filtreler çok uzundur. VQT bu filtreleri kulağın bant genişliklerini taklit ederek kısaltır. İkinci özelliği daha da ilginçtir: satırları eşit yarım tonlar yerine Pisagor ya da tam (just) aralıklara yerleştirebilir."],
          neZaman: "Bas ve vurmalı içeriğin zamanlaması önemli olduğunda ya da 12 eşit aralıklı sistemin dışındaki müziklerle çalışırken.",
          imza: ["y", "*", "sr=22050", "hop_length=512", "fmin=None", "n_bins=84", "intervals='equal'", "gamma=None", "bins_per_octave=12", "tuning=0.0", "filter_scale=1", "norm=1", "sparsity=0.01", "window='hann'", "scale=True", "pad_mode='constant'", "res_type='soxr_hq'", "dtype=None"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["fmin", "float > 0, str veya None", "None", "anahtar", "En pes satır. `None` ise C1."],
            ["n_bins", "int > 0 veya None", "84", "anahtar", "Satır sayısı. `None` sığan en büyüğü seçer."],
            ["intervals", "str veya [1, 2) aralığında float dizisi", "'equal'", "anahtar", "`\"equal\"`, `\"pythagorean\"`, `\"ji3\"`, `\"ji5\"`, `\"ji7\"` ya da [1, 2) aralığında oran dizisi."],
            ["gamma", "sayı > 0", "None", "anahtar", "Bant genişliği kayması. 0 verirseniz sonuç CQT olur; `None` kulağın ERB ölçeğine göre hesaplar."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["tuning", "None veya float", "0.0", "anahtar", "Akort sapması; yalnız `intervals=\"equal\"` iken anlamlıdır."],
            ["filter_scale", "float > 0", "1", "anahtar", "Filtre uzunluğu çarpanı. 1'den küçük değerler zaman çözünürlüğünü iyileştirir, frekans çözünürlüğünü düşürür."],
            ["norm", "{inf, -inf, 0, float > 0}", "1", "anahtar", "Normalleştirme türü: `np.inf` (tepe değeri 1), `1`, `2` ya da `None` (uygulanmaz)."],
            ["sparsity", "float, [0, 1)", "0.01", "anahtar", "CQT tabanından atılacak enerji oranı. 0 seyreltmeyi kapatır; büyük değerler hızlandırır ama hatayı artırır."],
            ["window", "str, demet, sayı veya fonksiyon", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["scale", "bool", "True", "anahtar", "`True` ise yanıt filtre uzunluğunun kareköküyle ölçeklenir."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["res_type", "str", "'soxr_hq'", "anahtar", "Yeniden örnekleme yöntemi. Seçenekler için `librosa.resample` maddesine bakın."],
            ["dtype", "np.dtype", "None", "anahtar", "Karmaşık çıktı türü."]
          ],
          doner: "`(..., n_bins, kare)` şeklinde karmaşık dizi.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet")
V = librosa.vqt(y, sr=sr)
pisagor = librosa.vqt(y, sr=sr, intervals="pythagorean")

# Kendi oktav bölünmeniz: 1 ile 2 arasında oranlar
oranlar = [1, 9/8, 32/27, 4/3, 3/2, 27/16, 16/9]
ozel = librosa.vqt(y, sr=sr, fmin="C2", n_bins=7 * 5,
                   bins_per_octave=7, intervals=oranlar)
print(V.shape, pisagor.shape, ozel.shape)`,
          cikti: "(84, 230) (84, 230) (35, 230)",
          sekil: [],
          notlar: ["`intervals` için dizi verirken `bins_per_octave` değerini dizinin uzunluğuna eşitleyin."],
          ileri: [
            ["`gamma` ne yapar?", "Bant genişliği `B = α·f + γ`'dır. γ > 0 pes filtreleri genişletir, yani kısaltır: zaman çözünürlüğü artar, komşu pes notalar daha çok karışır."],
            ["Çizim", "Özel aralıklarla çizerken `librosa.display.specshow`'a aynı `intervals` ve `bins_per_octave` değerlerini verin, `y_axis=\"vqt_hz\"` ya da `\"vqt_fjs\"` kullanın; yoksa eksen etiketleri 12 eşit aralığa göre yazılır."]
          ],
          bkz: ["librosa.cqt", "librosa.interval_frequencies", "librosa.feature.chroma_vqt"],
          ara: "değişken q pisagor makam akort just intonation"
        },
        {
          ad: "librosa.iirt",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her yarım ton için ayrı bir filtre kullanarak zaman–frekans temsili çıkarır.",
          metin: ["Kalabalık bir jüri düşünün: her üye yalnız kendi notasını dinler ve ne kadar duyduğunu yazar. Buradaki jüri 85 filtreden oluşur ve MIDI 24 ile 108 arasını kapsar."],
          neZaman: "Müller'in kroma çalışmalarını yinelerken ya da pes notaları birbirinden net ayırmak istediğinizde.",
          imza: ["y", "*", "sr=22050", "win_length=2048", "hop_length=None", "center=True", "tuning=0.0", "pad_mode='constant'", "flayout='sos'", "res_type='soxr_hq'", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["win_length", "int > 0", "2048", "anahtar", "Her karede enerjisi toplanan örnek sayısı."],
            ["hop_length", "int > 0", "None", "anahtar", "Kareler arası örnek. `None` ise `win_length // 4`."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["tuning", "float", "0.0", "anahtar", "A440'tan sapma (kutu kesri)."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["flayout", "str", "'sos'", "anahtar", "Filtre düzeni. `\"sos\"` kararlıdır; `\"ba\"` 1.1'de kullanımdan kaldırıldı."],
            ["res_type", "str", "'soxr_hq'", "anahtar", "Yeniden örnekleme yöntemi. Seçenekler için `librosa.resample` maddesine bakın."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`librosa.filters.semitone_filterbank`'e iletilir (ör. `center_freqs`, `sample_rates`)."]
          ],
          doner: "`(..., 85, kare)` şeklinde kısa süreli ortalama güç; gerçel.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet", duration=5)
P = librosa.iirt(y, sr=sr)
print(P.shape, P.dtype)

satir = int(np.argmax(P.mean(axis=1)))
print("en güçlü bant:", librosa.midi_to_note(24 + satir))`,
          cikti: String.raw`(85, 216) float32
en güçlü bant: F6`,
          sekil: [],
          notlar: ["Çıktı güçtür. dB'ye çevirmek için `librosa.power_to_db` kullanın."],
          ileri: [
            ["Maliyet", "Sinyal birkaç kez yeniden örneklenir ve her filtre ileri–geri uygulanır (`sosfiltfilt`, sıfır faz). STFT ve CQT'den belirgin biçimde yavaştır."]
          ],
          bkz: ["librosa.cqt", "librosa.feature.pitch_spectrogram"],
          ara: "iir filtre bankası yarım ton müller"
        },
        {
          ad: "librosa.fmt",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Hızlı Mellin dönüşümü: zamanda esnetmeye duyarsız bir imza çıkarır.",
          metin: ["Fourier dönüşümünün genliği sinyali *kaydırdığınızda* değişmez. Mellin dönüşümünün genliği ise sinyali *esnettiğinizde* (hızlandırıp yavaşlattığınızda) hemen hemen aynı kalır."],
          neZaman: "Aynı ritim kalıbının farklı tempolardaki çalınışlarını eşleştirirken.",
          imza: ["y", "*", "t_min=0.5", "n_fmt=None", "kind='cubic'", "beta=0.5", "over_sample=1", "axis=-1"],
          parametreler: [
            ["y", "ndarray (gerçel)", null, "", "Gerçel girdi; hedef eksende en az 3 örnek bulunmalıdır."],
            ["t_min", "float > 0", "0.5", "anahtar", "En küçük zaman aralığı (örnek). Bilgi kaybetmemek için 1'den küçük tutun."],
            ["n_fmt", "int > 2 veya None", "None", "anahtar", "Dönüşümdeki kutu sayısı. `None` ise uzunluktan hesaplanır."],
            ["kind", "str", "'cubic'", "anahtar", "Ara değerleme türü. `\"cubic\"` doğru, `\"linear\"` hızlıdır."],
            ["beta", "float", "0.5", "anahtar", "Mellin parametresi. 0.5 ölçek dönüşümünü verir."],
            ["over_sample", "float >= 1", "1", "anahtar", "Üstel örneklemede fazladan örnekleme oranı."],
            ["axis", "int", "-1", "anahtar", "İşlemin uygulanacağı eksen."]
          ],
          doner: "`(..., 1 + n_fmt//2)` şeklinde karmaşık dizi.",
          kod: String.raw`import librosa
import numpy as np

# Aynı zarfın normal ve 1.5 kat uzatılmış hali
n = np.arange(256)
zarf = np.exp(-0.5 * ((n - 60) / 12) ** 2)
uzun = np.exp(-0.5 * ((np.arange(384) / 1.5 - 60) / 12) ** 2)

a = np.abs(librosa.fmt(librosa.util.normalize(zarf, norm=2), n_fmt=512))
b = np.abs(librosa.fmt(librosa.util.normalize(uzun, norm=2), n_fmt=512))
print(a.shape)
print("ilk değerler a:", a[:4].round(3))
print("ilk değerler b:", b[:4].round(3))`,
          cikti: String.raw`(257,)
ilk değerler a: [0.137 0.134 0.125 0.111]
ilk değerler b: [0.129 0.126 0.118 0.107]`,
          sekil: [],
          notlar: ["Karşılaştıracağınız sinyallerde aynı `n_fmt` değerini kullanın; yoksa kutular birbirini tutmaz."],
          ileri: [
            ["Önce normalleştirin", "Ölçek değişmezliği enerji normalleştirmesine bağlıdır; girdileri `norm=2` ile ölçekleyin. Ritim işlerinde genellikle onset zarfının otokorelasyonuna uygulanır; böylece hem başlangıç kaymasına hem tempoya dayanıklı olur."]
          ],
          bkz: ["librosa.autocorrelate", "librosa.feature.tempogram"],
          ara: "mellin ölçek dönüşümü tempo değişmezliği"
        },
        {
          ad: "librosa.lpc",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sinyali öngören doğrusal süzgecin katsayılarını Burg yöntemiyle bulur.",
          metin: ["İnsan sesini iki parça olarak düşünün: ses tellerinin vızıltısı ve ağız boşluğunun ona verdiği biçim. LPC ikinci parçayı, yani biçimi kestirir. O biçimin tepeleri ünlüleri birbirinden ayıran formantlardır."],
          neZaman: "Konuşmada formant analizi, ses sentezi ve tını zarfı çıkarırken.",
          imza: ["y", "*", "order", "axis=-1"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Zaman serisi; kısa ve kararlı bir bölüm (20–50 ms) seçin."],
            ["order", "int > 0", null, "anahtar", "Süzgecin derecesi."],
            ["axis", "int", "-1", "anahtar", "Katsayıların hesaplanacağı eksen."]
          ],
          doner: "`(..., order + 1)` katsayı. İlki her zaman 1'dir; bunlar tüm kutuplu süzgecin paydasıdır.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("libri1", offset=1.0, duration=0.05)
a = librosa.lpc(y, order=16)
print(a.shape, "ilk katsayı =", a[0])

# Köklerin açılarından rezonans frekansları
kok = np.roots(a)
kok = kok[np.imag(kok) > 0]
frek = np.sort(np.angle(kok) * sr / (2 * np.pi))
print("rezonanslar (Hz):", frek[:4].round())`,
          cikti: String.raw`(17,) ilk katsayı = 1.0
rezonanslar (Hz): [1709. 2474. 2665. 4797.]`,
          sekil: [],
          notlar: ["Sessiz ya da sabit bir bölüm verirseniz `FloatingPointError` alabilirsiniz."],
          ileri: [
            ["Derece seçimi", "Yaygın kural `2 + sr/1000`'dir; 22050 Hz için yaklaşık 24 eder. Düşük derece formantları birleştirir, yüksek derece harmonikleri modellemeye başlar."],
            ["Ön vurgu", "Formant kestiriminden önce `librosa.effects.preemphasis` uygulamak ve pencerelemek alışılmıştır. Bant genişliği çok büyük (örneğin 400 Hz üstü) kökler formant sayılmaz."]
          ],
          bkz: ["librosa.effects.preemphasis"],
          ara: "doğrusal öngörü formant konuşma burg"
        },
        {
          ad: "librosa.phase_vocoder",
          tur: "fonksiyon",
          etiket: [],
          ozet: "STFT üzerinde zamanı esnetir: ses hızlanır ya da yavaşlar, perde değişmez.",
          metin: ["Kareleri daha sık ya da daha seyrek okur ve dalgaların birbirine düzgün eklenmesi için fazı yeniden hesaplar. `librosa.effects.time_stretch` arka planda bunu kullanır."],
          neZaman: "Elinizde zaten STFT varsa ya da hızı zaman içinde değiştirmek istiyorsanız. Yalnız sesi yavaşlatmak için `librosa.effects.time_stretch` daha kısadır.",
          imza: ["D", "*", "rate=None", "t_out=None", "kind='linear'"],
          parametreler: [
            ["D", "ndarray [shape=(..., n_bins, n_frames), dtype=complex]", null, "", "Karmaşık STFT."],
            ["rate", "float > 0", "None", "anahtar", "Hız çarpanı. 1'den büyükse hızlanır, küçükse yavaşlar."],
            ["t_out", "ndarray [shape=(n_output,)]", "None", "anahtar", "Her çıktı karesinin karşılık geldiği (kesirli) girdi karesi. Verilirse `rate` boş bırakılmalıdır."],
            ["kind", "str", "'linear'", "anahtar", "Genlik ara değerleme türü."]
          ],
          doner: "Zamanda esnetilmiş karmaşık STFT.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet")
D = librosa.stft(y)

yavas = librosa.phase_vocoder(D, rate=0.5)       # iki kat uzun
print(D.shape, "->", yavas.shape)

# Değişken hız: normalden başlayıp giderek yavaşlayan okuma
u = np.linspace(0, 1, 400)
t_out = (D.shape[1] - 1) * (1 - (1 - u) ** 1.7)
print("değişken:", librosa.phase_vocoder(D, t_out=t_out).shape)`,
          cikti: String.raw`(1025, 230) -> (1025, 460)
değişken: (1025, 400)`,
          sekil: [],
          notlar: ["`hop_length` ve `n_fft` parametreleri 1.1'de kaldırıldı; eski kodda bunları silin."],
          ileri: [
            ["Kalite sınırı", "Belgelere göre bu, öğretim amaçlı sade bir uygulamadır: vurmalı sesler yayılır, tını \"fazlı\" duyulur. Üretim kalitesi için Rubber Band kütüphanesi (`pyrubberband`) önerilir."],
            ["Vurmalıları korumak", "`librosa.effects.hpss` ile ayırıp yalnız harmonik bölümü esnetmek, vuruşları kaydırarak yeniden yerleştirmek sık kullanılan bir çözümdür."]
          ],
          bkz: ["librosa.effects.time_stretch", "librosa.stft", "librosa.istft"],
          ara: "faz vokoder zaman esnetme hızlandırma yavaşlatma"
        }
      ]
    },
    {
      id: "phase",
      ad: "Faz kurtarma",
      en: "Phase recovery",
      giris: ["Genlik spektrogramında faz yoktur; sese dönmek için tahmin edilmesi gerekir. Aşağıdaki iki fonksiyon bunu yineleyerek yapar."],
      fonksiyonlar: [
        {
          ad: "librosa.griffinlim",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Yalnız genlik spektrogramından ses üretir (Griffin-Lim).",
          metin: ["Elinizde bir resmin yalnız parlaklığı kalmış, renkleri kaybolmuş gibi düşünün. Algoritma rastgele fazlarla başlar, sese çevirir, yeniden spektrogramını alır ve genlikler tutana kadar düzeltir."],
          neZaman: "Spektrogram üreten bir modelin çıktısını dinlerken ya da fazı bozulmuş bir spektrogramdan sese dönerken.",
          imza: ["S", "*", "n_iter=32", "hop_length=None", "win_length=None", "n_fft=None", "window='hann'", "center=True", "dtype=None", "length=None", "pad_mode='constant'", "momentum=0.99", "init='random'", "rng=None"],
          parametreler: [
            ["S", "ndarray [shape=(..., n_fft // 2 + 1, t), negatif olmayan]", null, "", "Genlik spektrogramı (dB değil, güç değil)."],
            ["n_iter", "int > 0", "32", "anahtar", "Yineleme sayısı."],
            ["hop_length", "None veya int > 0", "None", "anahtar", "Spektrogramın atlama uzunluğu. `None` ise `n_fft // 4`."],
            ["win_length", "None veya int > 0", "None", "anahtar", "Pencere uzunluğu. `None` ise `n_fft`."],
            ["n_fft", "None veya int > 0", "None", "anahtar", "Satır sayısından bulunur; yalnız tek sayıysa verin."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["dtype", "np.dtype", "None", "anahtar", "Gerçel çıktı türü."],
            ["length", "None veya int > 0", "None", "anahtar", "Çıktıyı tam bu uzunluğa getirir."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["momentum", "sayı >= 0", "0.99", "anahtar", "Hızlandırma katsayısı. 0 özgün yöntemi verir; 1'in üstünde yakınsamayabilir."],
            ["init", "None veya 'random'", "'random'", "anahtar", "`\"random\"` rastgele fazla, `None` ise `S`'nin kendi fazıyla başlar."],
            ["rng", "None, int, int dizisi, np.random.Generator veya np.random.RandomState", "None", "anahtar", "Rastgelelik kaynağı: tohum sayısı ya da `np.random.Generator`. Yinelenebilir sonuç için verin."],
            ["random_state", "None, int, np.random.RandomState veya np.random.Generator", null, "eski anahtar", "`rng`'nin eski adı; 1.2'de kaldırılacak."]
          ],
          doner: "`(..., n)` şeklinde ses sinyali.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet", duration=3)
S = np.abs(librosa.stft(y))

for tur in (8, 32, 128):
    y2 = librosa.griffinlim(S, n_iter=tur, length=len(y), rng=0)
    fark = np.linalg.norm(S - np.abs(librosa.stft(y2))) / np.linalg.norm(S)
    print(f"{tur:>4} yineleme  göreli hata: {fark:.3f}")`,
          cikti: String.raw`   8 yineleme  göreli hata: 0.157
  32 yineleme  göreli hata: 0.042
 128 yineleme  göreli hata: 0.011`,
          sekil: [],
          notlar: ["Sonuç rastgele başlangıca bağlıdır. Yinelenebilirlik için `rng=0` gibi bir tohum verin."],
          ileri: [
            ["Güç spektrogramı verirseniz", "Genlik yerine `S**2` vermek hata üretmez ama dinamiği abartılmış bir ses çıkarır. Mel gibi güç ölçekli kaynaklarda önce karekök alın."],
            ["Sinirsel vokoderler", "Griffin-Lim hızlı bir temel ölçüdür ama metalik bir iz bırakır. Konuşma sentezinde HiFi-GAN benzeri vokoderler belirgin biçimde daha doğal sonuç verir; makalede hangi vokoderi kullandığınızı belirtin."]
          ],
          bkz: ["librosa.istft", "librosa.griffinlim_cqt", "librosa.feature.inverse.mel_to_audio"],
          ara: "faz tahmini genlikten ses vokoder"
        },
        {
          ad: "librosa.griffinlim_cqt",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Yalnız CQT genliğinden ses üretir.",
          metin: ["`griffinlim`'in CQT için uyarlanmışıdır. CQT tam tersinir olmadığından sonuç STFT sürümünden daha kaba olur."],
          neZaman: "CQT üzerinde çalışan bir model ya da düzenlemenin sonucunu dinlemek istediğinizde.",
          imza: ["C", "*", "n_iter=32", "sr=22050", "hop_length=512", "fmin=None", "bins_per_octave=12", "tuning=0.0", "filter_scale=1", "norm=1", "sparsity=0.01", "window='hann'", "scale=True", "pad_mode='constant'", "res_type='soxr_hq'", "dtype=None", "length=None", "momentum=0.99", "init='random'", "rng=None"],
          parametreler: [
            ["C", "ndarray [shape=(..., n_bins, n_frames)]", null, "", "CQT genliği."],
            ["n_iter", "int > 0", "32", "anahtar", "Yineleme sayısı."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["fmin", "sayı > 0, str veya None", "None", "anahtar", "`cqt`'de kullanılan en pes frekans."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["tuning", "float", "0.0", "anahtar", "`cqt`'de kullanılan akort sapması."],
            ["filter_scale", "float > 0", "1", "anahtar", "Filtre uzunluğu çarpanı. 1'den küçük değerler zaman çözünürlüğünü iyileştirir, frekans çözünürlüğünü düşürür."],
            ["norm", "{inf, -inf, 0, float > 0}", "1", "anahtar", "Normalleştirme türü: `np.inf` (tepe değeri 1), `1`, `2` ya da `None` (uygulanmaz)."],
            ["sparsity", "float, [0, 1)", "0.01", "anahtar", "CQT tabanından atılacak enerji oranı. 0 seyreltmeyi kapatır; büyük değerler hızlandırır ama hatayı artırır."],
            ["window", "str, demet veya fonksiyon", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["scale", "bool", "True", "anahtar", "`True` ise yanıt filtre uzunluğunun kareköküyle ölçeklenir."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["res_type", "str", "'soxr_hq'", "anahtar", "Yeniden örnekleme yöntemi. Seçenekler için `librosa.resample` maddesine bakın."],
            ["dtype", "sayısal tür", "None", "anahtar", "Gerçel çıktı türü."],
            ["length", "int > 0", "None", "anahtar", "Çıktıyı tam bu uzunluğa getirir."],
            ["momentum", "float > 0", "0.99", "anahtar", "Hızlandırma katsayısı."],
            ["init", "None veya 'random'", "'random'", "anahtar", "`\"random\"` ya da `None` (`C`'nin kendi fazı)."],
            ["rng", "None, int, int dizisi, np.random.Generator veya np.random.RandomState", "None", "anahtar", "Rastgelelik kaynağı: tohum sayısı ya da `np.random.Generator`. Yinelenebilir sonuç için verin."],
            ["random_state", "None, int, np.random.RandomState veya np.random.Generator", null, "eski anahtar", "`rng`'nin eski adı; 1.2'de kaldırılacak."]
          ],
          doner: "`(..., n)` şeklinde ses sinyali.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet", duration=3)
ayar = dict(sr=sr, hop_length=256, fmin="C2", bins_per_octave=36)
C = np.abs(librosa.cqt(y, n_bins=36 * 7, **ayar))

y2 = librosa.griffinlim_cqt(C, n_iter=16, length=len(y), rng=0, **ayar)
C2 = np.abs(librosa.cqt(y2, n_bins=36 * 7, **ayar))
print(y2.shape)
print("göreli hata:", round(float(np.linalg.norm(C - C2) / np.linalg.norm(C)), 3))`,
          cikti: String.raw`(66150,)
göreli hata: 0.163`,
          sekil: [],
          notlar: ["`cqt` ile aynı ayarları verin."],
          ileri: [
            ["Süre", "Her yineleme bir CQT ve bir ters CQT hesaplar; STFT sürümünden kat kat yavaştır. Önce kısa bir kesitte deneyin."]
          ],
          bkz: ["librosa.icqt", "librosa.griffinlim", "librosa.cqt"],
          ara: "cqt faz tahmini"
        }
      ]
    }
  ]
});
