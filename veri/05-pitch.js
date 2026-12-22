/* Modül 5: Perde ve akort */
REHBER.modul({
  no: 5,
  id: "pitch",
  ad: "Perde ve akort",
  en: "Pitch and tuning",
  giris: ["\"Hangi nota çalınıyor?\" ve \"çalgı kaça akortlu?\" sorularına yanıt verir. `pyin` ve `yin` tek sesli kayıtlar içindir; aynı anda birden çok nota duyulan kayıtlarda güvenilir sonuç vermezler."],
  bolumler: [
    {
      id: "pitch",
      ad: "Perde ve akort",
      en: "Pitch and tuning",
      giris: ["Tek sesli kayıtta ilk tercih `pyin` olmalıdır: yavaştır ama sessiz kareleri de tanır."],
      fonksiyonlar: [
        {
          ad: "librosa.pyin",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Tek sesli kaydın perdesini kare kare bulur ve sessiz bölümleri ayırt eder.",
          metin: ["Bir ezgiyi dinlerken yalnız o anki sese değil, bir önceki notaya da bakarız: perde bir anda üç oktav sıçramaz. `pyin` bunu yapar. Önce her an için olası perdeleri sıralar, sonra bütün ezgi boyunca en tutarlı yolu seçer."],
          neZaman: "Şarkı, taksim, solo çalgı ve konuşma ezgisi çıkarırken. Makam ve entonasyon çalışmalarında genellikle ilk adımdır.",
          imza: ["y", "*", "fmin", "fmax", "sr=22050", "frame_length=2048", "hop_length=None", "n_thresholds=100", "beta_parameters=(2, 18)", "boltzmann_parameter=2", "resolution=0.1", "max_transition_rate=35.92", "switch_prob=0.01", "no_trough_prob=0.01", "fill_na=np.nan", "center=True", "pad_mode='constant'", "transition_min_prob=0.0001"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["fmin", "sayı > 0 veya str", null, "anahtar", "Aranacak en pes perde. Hz ya da nota adı; C2 (≈65 Hz) altı önerilmez."],
            ["fmax", "sayı > fmin, <= sr/2 veya str", null, "anahtar", "Aranacak en tiz perde. En çok `sr/2`."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["frame_length", "int > 0", "2048", "anahtar", "Çerçeve uzunluğu (örnek). `fmin`'in en az iki periyodunu içermeli."],
            ["hop_length", "None veya int > 0", "None", "anahtar", "Kareler arası örnek. `None` ise `frame_length // 4`."],
            ["n_thresholds", "int > 0", "100", "anahtar", "Aday üretirken denenen eşik sayısı. Azaltmak hızlandırır."],
            ["beta_parameters", "demet", "(2, 18)", "anahtar", "Eşikler üzerindeki beta önsel dağılımının biçimi."],
            ["boltzmann_parameter", "sayı > 0", "2", "anahtar", "Büyüdükçe kısa periyotlara (tiz adaylara) ağırlık verir."],
            ["resolution", "float, (0, 1)", "0.1", "anahtar", "Perde kutusu çözünürlüğü (yarım ton kesri). 0.1, on senttir."],
            ["max_transition_rate", "float > 0", "35.92", "anahtar", "Perdenin saniyede en çok kaç oktav değişebileceği."],
            ["switch_prob", "float, (0, 1)", "0.01", "anahtar", "Sesli–sessiz geçiş olasılığı."],
            ["no_trough_prob", "float, (0, 1)", "0.01", "anahtar", "Eşik altında aday yoksa genel minimuma verilecek olasılık."],
            ["fill_na", "None, float veya np.nan", "np.nan", "anahtar", "Sessiz karelere yazılacak değer. `None` ise en iyi tahmin yazılır."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str veya fonksiyon", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["transition_min_prob", "None veya float > 0", "0.0001", "anahtar", "Bundan küçük geçişler hesaba katılmaz; hız kazandırır. `None` tam çıkarım yapar."]
          ],
          doner: "`(f0, sesli, olasılık)`; üçü de `(..., kare)`. `f0` Hz, `sesli` mantıksal, `olasılık` 0–1 arasındadır.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
f0, sesli, olasilik = librosa.pyin(y, sr=sr, fmin="C2", fmax="C7")
print(f0.shape, sesli.dtype, "sesli kare:", int(sesli.sum()))
print("ilk notalar:", librosa.hz_to_note(f0[sesli][:40:8]))

fig, ax = plt.subplots()
S = np.abs(librosa.stft(y))
librosa.display.specshow(S, sr=sr, x_axis="time", y_axis="log",
                         vscale="dBFS", ax=ax)
cizgi, = ax.plot(librosa.times_like(f0, sr=sr), f0, lw=2, label="f0")
librosa.display.highlight(artist=cizgi, linewidth=5)
ax.legend()
plt.show()`,
          cikti: String.raw`(230,) bool sesli kare: 188
ilk notalar: ['D♯5' 'D5' 'D5' 'A♯4' 'G♯4']`,
          sekil: [
            {
              ad: "pyin",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["`f0` sessiz karelerde `NaN`'dır. Ortalama için `np.nanmean`, medyan için `np.nanmedian` kullanın."],
          ileri: [
            ["Koma çözünürlüğü", "Holder koması ≈22,6 senttir. Varsayılan `resolution=0.1` (10 sent) kaba histogram için yeter; perde analizi yapacaksanız `resolution=0.02`–`0.05` seçin. Durum sayısı ve hesap süresi buna göre artar."],
            ["Aralığı daraltın", "`fmin` ve `fmax`'ı çalgının gerçek aralığına yaklaştırmak hem oktav hatalarını azaltır hem hesaplamayı hızlandırır. Ney, kemençe ve insan sesi için ayrı aralıklar belirleyin."],
            ["Viterbi'nin bedeli", "Çözüm bütün kayda bakar, bu yüzden gerçek zamanlı kullanılamaz ve çok uzun kayıtlarda belleği zorlar. Kaydı sessizliklerden bölerek işleyin."],
            ["Bağlayıcı `sesli` bayrağı", "`olasılık` ile `sesli` aynı şey değildir; bayrak Viterbi yolundan gelir. Kendi eşiğinizi uygulayacaksanız `fill_na=None` ile bütün kareleri alın."],
            ["Kaynak", "Mauch ve Dixon (2014), *pYIN: A fundamental frequency estimator using probabilistic threshold distributions*."]
          ],
          bkz: ["librosa.yin", "librosa.f0_harmonics", "librosa.display.wavef0", "librosa.hz_to_note"],
          ara: "perde temel frekans f0 melodi ezgi pitch makam"
        },
        {
          ad: "librosa.yin",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Perdeyi YIN algoritmasıyla hızlıca bulur; sessiz kareleri ayırt etmez.",
          metin: ["Sinyali kendi üzerine kaydırır ve farkın en aza indiği kaydırmayı arar. Bu, dalganın bir periyodudur. Her kareyi komşularından bağımsız değerlendirir."],
          neZaman: "Hızın önemli olduğu, sesin sürekli olduğu ya da akış halinde çalıştığınız durumlarda.",
          imza: ["y", "*", "fmin", "fmax", "sr=22050", "frame_length=2048", "hop_length=None", "trough_threshold=0.1", "center=True", "pad_mode='constant'"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["fmin", "sayı > 0 veya str", null, "anahtar", "Aranacak en pes perde."],
            ["fmax", "sayı > fmin, <= sr/2 veya str", null, "anahtar", "Aranacak en tiz perde."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["frame_length", "int > 0", "2048", "anahtar", "Çerçeve uzunluğu (örnek)."],
            ["hop_length", "None veya int > 0", "None", "anahtar", "Kareler arası örnek. `None` ise `frame_length // 4`."],
            ["trough_threshold", "sayı > 0", "0.1", "anahtar", "Çukurun kabul eşiği. Küçük değer daha seçicidir."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str veya fonksiyon", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."]
          ],
          doner: "`(..., kare)` şeklinde Hz cinsinden perde.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet")
f0 = librosa.yin(y, sr=sr, fmin="C3", fmax="C6")
print(f0.shape, f0.dtype)

# YIN her karede bir değer verir; sessizliği RMS ile ayıklıyoruz
rms = librosa.feature.rms(y=y)[0]
temiz = np.where(rms > 0.01, f0, np.nan)
print("güvenilir kare:", int(np.isfinite(temiz).sum()), "/", len(f0))`,
          cikti: String.raw`(230,) float64
güvenilir kare: 127 / 230`,
          sekil: [],
          notlar: ["Sessizlikte ve gürültüde de bir sayı döndürür. Sonucu mutlaka RMS ya da `pyin`'in `sesli` bayrağıyla süzün."],
          ileri: [
            ["`win_length` kaldırıldı", "1.0'da `yin` ve `pyin`'in `win_length` parametresi silindi. Eski kodlarda bu argümanı çıkarın."],
            ["Oktav hataları", "Eşiği çok düşürmek alt oktava, çok yükseltmek üst oktava kaymaya yol açar. Medyan süzgeç (`scipy.ndimage.median_filter`) tek karelik sıçramaları temizler."],
            ["Kaynak", "de Cheveigné ve Kawahara (2002), *YIN, a fundamental frequency estimator for speech and music*."]
          ],
          bkz: ["librosa.pyin", "librosa.feature.rms"],
          ara: "perde f0 hızlı"
        },
        {
          ad: "librosa.estimate_tuning",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Kaydın 440 Hz'e göre ne kadar tiz ya da pes akortlu olduğunu bulur.",
          metin: ["Bütün çalgılar hep birlikte biraz tiz akortlanmış olabilir. Bu fonksiyon güçlü frekansların nota ızgarasından ortalama ne kadar saptığına bakar."],
          neZaman: "Kroma ya da CQT hesaplamadan önce ya da eski kayıtların akort referansını incelerken.",
          imza: ["*", "y=None", "sr=22050", "S=None", "n_fft=2048", "resolution=0.01", "bins_per_octave=12", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(..., d, t)] veya None", "None", "anahtar", "Hazır genlik ya da güç spektrogramı."],
            ["n_fft", "int > 0 veya None", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["resolution", "float, (0, 1)", "0.01", "anahtar", "Çözünürlük (kutu kesri). 0.01, bir senttir."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Oktavdaki kutu sayısı. Sonuç bu kutunun kesri olarak döner."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`librosa.piptrack`'e iletilir (`fmin`, `fmax`, `threshold`)."]
          ],
          doner: "[−0.5, 0.5) aralığında tek sayı, kutu kesri cinsinden.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
sapma = librosa.estimate_tuning(y=y, sr=sr)
print("sapma:", round(float(sapma), 2), "yarım ton")
print("A4 =", round(float(librosa.tuning_to_A4(sapma)), 1), "Hz")

# Bilinen bir örnekle sınama: 435 Hz'e akortlu ses
ton = librosa.tone(435, sr=sr, duration=1.0)
print("435 Hz için:", librosa.estimate_tuning(y=ton, sr=sr).round(2))`,
          cikti: String.raw`sapma: -0.08 yarım ton
A4 = 438.0 Hz
435 Hz için: -0.22`,
          sekil: [],
          notlar: ["Birim Hz ya da sent değildir. 12 kutuda 0.1, 10 sent demektir; `bins_per_octave=36` iken aynı sayı 3,3 senttir."],
          ileri: [
            ["Belirsizlik", "Bir yarım tonun yarısından fazla sapma ayırt edilemez: 60 sent tiz bir kayıt 40 sent pes görünür."],
            ["12 eşit aralık varsayımı", "Kestirim, notaların eşit aralıklı ızgaraya oturduğunu varsayar. Makam müziğinde perdeler ızgara dışına düştüğü için sonuç \"akort\" olarak yorumlanamaz; karar perdesini `pyin` histogramından bulun."]
          ],
          bkz: ["librosa.pitch_tuning", "librosa.tuning_to_A4", "librosa.cqt"],
          ara: "akort 440 432 435 diyapazon referans"
        },
        {
          ad: "librosa.pitch_tuning",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Verdiğiniz frekans listesinin ortak akort sapmasını bulur.",
          metin: ["`estimate_tuning`'in ikinci yarısıdır: frekansları siz bulursunuz, o ortak sapmayı söyler."],
          neZaman: "Frekansları `pyin` gibi başka bir yöntemle zaten çıkardıysanız.",
          imza: ["frequencies", "*", "resolution=0.01", "bins_per_octave=12"],
          parametreler: [
            ["frequencies", "float dizisi", null, "", "Frekans listesi (Hz)."],
            ["resolution", "float, (0, 1)", "0.01", "anahtar", "Çözünürlük (kutu kesri)."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Oktavdaki kutu sayısı."]
          ],
          doner: "[−0.5, 0.5) aralığında tek sayı.",
          kod: String.raw`import librosa
import numpy as np

# 25 sent tiz çalınmış bir dizi
notalar = librosa.note_to_hz(["C4", "D4", "E4", "G4", "A4"])
tiz = notalar * 2 ** (25 / 1200)
print(librosa.pitch_tuning(tiz))`,
          cikti: "0.25",
          sekil: [],
          notlar: ["Listeyi `pyin`'den alıyorsanız önce `NaN` değerleri çıkarın: `f0[sesli]`."],
          ileri: [
            ["Yöntem", "Sapmaların histogramındaki tepe seçilir; ortalama değildir. Bu yüzden birkaç aykırı değer sonucu bozmaz ama iki eşit öbekli dağılımda yalnız biri seçilir."]
          ],
          bkz: ["librosa.estimate_tuning", "librosa.pyin"],
          ara: "akort sapma sent"
        },
        {
          ad: "librosa.piptrack",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Spektrogramdaki tepeleri kesirli kutu hassasiyetiyle bulur.",
          metin: ["Bir karede kaç ses duyuluyorsa hepsinin frekansını listeler. \"Asıl perde hangisi?\" sorusunu yanıtlamaz; adayları sıralar, seçimi size bırakır."],
          neZaman: "Birden çok kısmi sesin tam frekansını isterken ya da akort kestiriminde. Ezgi çıkarmak için `librosa.pyin` daha uygundur.",
          imza: ["*", "y=None", "sr=22050", "S=None", "n_fft=2048", "hop_length=None", "fmin=150.0", "fmax=4000.0", "threshold=0.1", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'", "ref=None"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(..., d, t)] veya None", "None", "anahtar", "Genlik ya da güç spektrogramı."],
            ["n_fft", "int > 0 veya None", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int > 0 veya None", "None", "anahtar", "Kareler arası örnek. `None` ise `win_length // 4`."],
            ["fmin", "float > 0 veya str", "150.0", "anahtar", "Alt sınır."],
            ["fmax", "float > 0 veya str", "4000.0", "anahtar", "Üst sınır."],
            ["threshold", "float, (0, 1)", "0.1", "anahtar", "Bir kutunun tepe sayılması için `ref`'in en az bu kadarı olması gerekir."],
            ["win_length", "int <= n_fft", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["ref", "skaler veya fonksiyon", "None", "anahtar", "Karşılaştırma değeri: sayı ya da fonksiyon. `None` ise sütunun en büyüğü."]
          ],
          doner: "`(perdeler, genlikler)`; ikisi de `(..., 1 + n_fft//2, kare)`. Tepe olmayan yerler 0'dır.",
          kod: String.raw`import librosa
import numpy as np

sr = 22050
akor = sum(librosa.tone(f, sr=sr, duration=1.0) for f in ("C4", "E4", "G4"))
perde, gen = librosa.piptrack(y=akor, sr=sr)
print(perde.shape)

t = perde.shape[1] // 2                          # ortadaki kare
var = gen[:, t] > 0
print("bulunan:", perde[var, t].round(1))
print("beklenen:", librosa.note_to_hz(["C4", "E4", "G4"]).round(1))`,
          cikti: String.raw`(1025, 44)
bulunan: [261.1 330.1 391.5]
beklenen: [261.6 329.6 392. ]`,
          sekil: [],
          notlar: ["Sık yapılan hata: \"en güçlü tepeyi\" perde saymak. En güçlü bileşen çoğu çalgıda 2. ya da 3. armoniktir."],
          ileri: [
            ["Doğruluk", "Parabolik ara değerleme kutu aralığının çok altına inebilir, ama birbirine 4 kutudan yakın iki bileşen aynı lobda birleşir ve ikisi de kayar."]
          ],
          bkz: ["librosa.pyin", "librosa.estimate_tuning", "librosa.reassigned_spectrogram"],
          ara: "tepe kısmi partial çok sesli"
        }
      ]
    }
  ]
});
