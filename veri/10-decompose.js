/* Modül 10: Spektrogram ayrıştırma */
REHBER.modul({
  no: 10,
  id: "decompose",
  ad: "Spektrogram ayrıştırma",
  en: "Spectrogram decomposition",
  giris: ["Bir spektrogramı parçalarına ayırır: sürekli tınlayanlar ve vuruşlar, yinelenen arka plan ve öndeki ses, ya da ayrı ayrı notalar.", "Bu modül spektrogram alır ve spektrogram verir. Doğrudan ses üzerinde çalışan karşılıkları `librosa.effects` içindedir."],
  bolumler: [
    {
      id: "decompose",
      ad: "Ayrıştırma",
      en: "Spectrogram decomposition",
      giris: ["Harmonik–vurmalı ayrımı, komşuluk süzgeci ve matris çarpanlarına ayırma."],
      fonksiyonlar: [
        {
          ad: "librosa.decompose.hpss",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Spektrogramı harmonik (yatay) ve vurmalı (dikey) bölümlere ayırır.",
          metin: ["Spektrogramda uzayan notalar yatay çizgi, davul vuruşları dikey çizgi gibi görünür. Algoritma bir satır boyunca, bir de sütun boyunca yumuşatma yapar. Hangisi güçlü kalırsa o nokta o gruba yazılır."],
          neZaman: "Kroma çıkarmadan önce davulu, vuruş bulmadan önce ezgiyi zayıflatmak için.",
          imza: ["S", "*", "kernel_size=31", "power=2.0", "mask=False", "margin=1.0"],
          parametreler: [
            ["S", "ndarray [shape=(..., d, n)]", null, "", "Spektrogram; gerçel ya da karmaşık."],
            ["kernel_size", "int veya demet (kernel_harmonic, kernel_percussive)", "31", "anahtar", "Medyan süzgeç boyu. Tek sayı ikisi için, `(harmonik, vurmalı)` demeti ayrı ayrı uygulanır."],
            ["power", "float > 0", "2.0", "anahtar", "Yumuşak maskenin üssü. Büyüdükçe ayrım keskinleşir."],
            ["mask", "bool", "False", "anahtar", "`True` ise bileşenler yerine maskeler döner."],
            ["margin", "float veya demet (margin_harmonic, margin_percussive)", "1.0", "anahtar", "Ayrım payı. 1'den büyükse iki yana da ait olmayan bölüm dışarıda kalır; demet olarak ayrı ayrı verilebilir."]
          ],
          doner: "`(H, P)`; `mask=True` ise maskeler.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("choice", duration=5)
D = librosa.stft(y)
H, P = librosa.decompose.hpss(D)
print(H.shape, P.shape, "toplam özgüne eşit mi?", np.allclose(D, H + P))

fig, ax = plt.subplots(1, 2, sharey=True)
for a, X, ad in zip(ax, (H, P), ("harmonik", "vurmalı")):
    librosa.display.specshow(np.abs(X), sr=sr, x_axis="time", y_axis="log",
                             vscale=f"dB[{np.abs(D).max():.3f}]", ax=a)
    a.set(title=ad)
plt.show()`,
          cikti: "(1025, 216) (1025, 216) toplam özgüne eşit mi? True",
          sekil: [
            {
              ad: "decompose-hpss",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["`margin > 1` iken `H + P` özgün sinyale eşit değildir; arada kalan `R = D - (H + P)` ayrı bir bileşendir."],
          ileri: [
            ["Çekirdek boyu fizikseldir", "31 kare ile 31 kutu, `hop_length` ve `n_fft` değişince başka süre ve bant genişliği demektir. Başka ayarlara geçerken süreyi (≈0,7 sn) ve genişliği (≈330 Hz) koruyacak biçimde yeniden hesaplayın."],
            ["Üç parçalı ayrım", "`margin=(1.0, 5.0)` gibi bir ayar, yalnız kesinlikle vurmalı olanı alır; ses ve vibrato gibi arada kalanlar artıkta toplanır (Driedger, Müller ve Disch, 2014)."],
            ["Bellek", "Medyan süzgeç uzun kayıtlarda en ağır adımdır. Parçalara bölüyorsanız sınırlarda en az yarım çekirdek boyu örtüşme bırakın."]
          ],
          bkz: ["librosa.effects.hpss", "librosa.decompose.nn_filter"],
          ara: "harmonik vurmalı ayırma davul"
        },
        {
          ad: "librosa.decompose.nn_filter",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her kareyi, kaydın başka yerlerindeki en benzer karelerin ortalamasıyla değiştirir.",
          metin: ["Aynı nakarat dört kez geçiyorsa ortak olan arka plandır, bir kez olan ise öndeki sestir. Benzer kareleri birleştirince ortak kısım kalır, tekil ayrıntılar silinir."],
          neZaman: "Yinelenen eşlikten vokali ayırırken ya da özellik matrisindeki gürültüyü temizlerken.",
          imza: ["S", "*", "rec=None", "aggregate=None", "axis=-1", "**kwargs"],
          parametreler: [
            ["S", "ndarray", null, "", "Süzülecek veri (spektrogram ya da özellik matrisi)."],
            ["rec", "scipy.sparse array veya ndarray", "None", "anahtar", "Hazır komşuluk matrisi; verilmezse `librosa.segment.recurrence_matrix` ile hesaplanır."],
            ["aggregate", "fonksiyon", "None", "anahtar", "Komşuları birleştirme fonksiyonu. `np.median` aykırıları eler, `np.average` ağırlıkları kullanır."],
            ["axis", "int", "-1", "anahtar", "Süzmenin yapılacağı (zaman) ekseni."],
            ["**kwargs", "", null, "", "`librosa.segment.recurrence_matrix`'e iletilir (`k`, `width`, `metric`)."]
          ],
          doner: "`S` ile aynı şekilde süzülmüş veri.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("fishin", offset=10, duration=20)
S, faz = librosa.magphase(librosa.stft(y))
genislik = int(librosa.time_to_frames(2, sr=sr))    # yakın kareleri sayma

arka = librosa.decompose.nn_filter(S, aggregate=np.median,
                                   metric="cosine", width=genislik)
arka = np.minimum(S, arka)
on = librosa.util.softmask(S - arka, 5 * arka, power=2) * S
print("arka plan:", arka.shape, " ön plan enerjisi:",
      round(float((on**2).sum() / (S**2).sum()), 2))`,
          cikti: "arka plan: (1025, 862)  ön plan enerjisi: 0.08",
          sekil: [],
          notlar: ["`width` vermezseniz en benzer kareler hemen yandaki kareler olur ve süzgeç yalnız bulanıklaştırır."],
          ileri: [
            ["Adları", "Medyanla kullanımı REPET-SIM (Rafii ve Pardo, 2012), ağırlıklı ortalamayla kullanımı yerel olmayan ortalamalar yöntemine karşılık gelir."],
            ["Bugünkü yeri", "Öğretici ve hızlı bir temel yöntemdir; kaynak ayırmada Demucs benzeri modeller belirgin biçimde üstündür. Karşılaştırma tablosunda taban değer olarak kullanışlıdır."]
          ],
          bkz: ["librosa.segment.recurrence_matrix", "librosa.util.softmask", "librosa.decompose.hpss"],
          ara: "vokal ayırma repet gürültü azaltma komşu"
        },
        {
          ad: "librosa.decompose.decompose",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Spektrogramı \"kalıplar\" ve \"bunların ne zaman çaldığı\" diye iki matrise ayırır (NMF).",
          metin: ["Bir yemeğin tadından tarifini çıkarmaya benzer: hangi malzemeler var (bileşenler) ve hangisi ne zaman, ne kadar kullanılmış (etkinleşmeler)?"],
          neZaman: "Birkaç nota ya da vurmalı sesten oluşan kayıtları parçalarına ayırırken; denetimsiz keşif yaparken.",
          imza: ["S", "*", "n_components=None", "transformer=None", "sort=False", "fit=True", "components=None", "activations=None", "**kwargs"],
          parametreler: [
            ["S", "ndarray [shape=(..., n_features, n_samples), dtype=float]", null, "", "Negatif olmayan girdi matrisi."],
            ["n_components", "int > 0 veya None", "None", "anahtar", "Bileşen sayısı. `None` satır sayısı kadar bileşen kullanır; çoğu zaman istemezsiniz."],
            ["transformer", "None veya nesne", "None", "anahtar", "scikit-learn ayrıştırma nesnesi. `None` ise NMF."],
            ["sort", "bool", "False", "anahtar", "`True` ise bileşenler tepe frekansına göre dizilir. Çok kanallı girdide kullanılamaz."],
            ["fit", "bool", "True", "anahtar", "`False` ise bileşenler sabit tutulur, yalnız etkinleşmeler bulunur."],
            ["components", "ndarray", "None", "anahtar", "Hazır ya da başlangıç bileşenleri."],
            ["activations", "ndarray", "None", "anahtar", "Başlangıç etkinleşmeleri."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`sklearn.decomposition.NMF`'e iletilir (`random_state`, `max_iter`, `beta_loss`)."]
          ],
          doner: "`(bileşenler, etkinleşmeler)`: `(d, k)` ve `(k, t)`.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet", duration=3)
S = np.abs(librosa.stft(y))
W, H = librosa.decompose.decompose(S, n_components=8, sort=True,
                                   random_state=0, max_iter=500)
print("bileşen:", W.shape, " etkinleşme:", H.shape)
hata = np.linalg.norm(S - W @ H) / np.linalg.norm(S)
print("göreli hata:", round(float(hata), 3))

fig, ax = plt.subplots(1, 2, width_ratios=[1, 2])
librosa.display.specshow(librosa.amplitude_to_db(W, ref=np.max), sr=sr,
                         y_axis="log", ax=ax[0])
librosa.display.specshow(H, sr=sr, x_axis="time", ax=ax[1])
ax[0].set(title="bileşenler")
ax[1].set(title="etkinleşmeler")
plt.show()`,
          cikti: String.raw`bileşen: (1025, 8)  etkinleşme: (8, 130)
göreli hata: 0.342`,
          sekil: [
            {
              ad: "decompose-decompose",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Sonuç başlangıca bağlıdır; `random_state` verin."],
          ileri: [
            ["Bileşen nota değildir", "NMF'nin bir bileşeni tek bir notaya denk gelmek zorunda değildir: atak ve sönüm ayrı bileşenlere, iki nota tek bileşene düşebilir. Nota karşılığı istiyorsanız `librosa.decompose.pitch_nmf` kullanın."],
            ["Kayıp fonksiyonu", "Seste Kullback-Leibler (`beta_loss=\"kullback-leibler\", solver=\"mu\"`) çoğu zaman Frobenius'tan iyidir, çünkü zayıf harmonikleri tümden göz ardı etmez."],
            ["Eğitim ve uygulama", "Bileşenleri bir kayıtta öğrenip başka kayıtta `fit=False` ile kullanabilirsiniz; bir çalgının kalıplarını miksin içinde aramak için kullanılan yol budur."]
          ],
          bkz: ["librosa.decompose.pitch_nmf", "librosa.decompose.hpss", "librosa.util.nnls"],
          ara: "nmf matris çarpanlarına ayırma bileşen aktivasyon"
        },
        {
          ad: "librosa.decompose.pitch_nmf",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "NMF'yi nota kalıplarıyla başlatır; her bileşen bir notaya karşılık gelir.",
          metin: ["Sıradan NMF'ye boş kâğıt verilir, buna ise her notanın nasıl görünmesi gerektiğini gösteren şablonlar. Şablonlar kayda göre inceltilir. Sonuç, neredeyse piyano rulosudur."],
          neZaman: "Çok sesli kayıtta hangi notaların ne zaman çaldığını kabaca çıkarırken.",
          imza: ["S", "*", "sr=22050", "n_fft=None", "freq_in=None", "n_pitches=84", "fmin=None", "intervals='equal'", "bins_per_octave=12", "tuning=0.0", "window='triangle'", "harmonics=None", "harmonic_weights=None", "offset=0.0001", "n_residual=5", "residual=None", "norm=2", "fit=True", "solver='mu'", "beta_loss='frobenius'", "max_iter=200", "**kwargs"],
          parametreler: [
            ["S", "ndarray [shape=(..., n_features, n_samples)]", null, "", "Genlik spektrogramı."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["n_fft", "int > 0", "None", "anahtar", "FFT uzunluğu. `None` ise satır sayısından bulunur."],
            ["freq_in", "ndarray", "None", "anahtar", "Satır frekansları; STFT dışındaki girdiler için."],
            ["n_pitches", "int > 0", "84", "anahtar", "Nota sayısı. 84, yedi oktavdır."],
            ["fmin", "float > 0, str veya None", "None", "anahtar", "En pes nota. `None` ise C1."],
            ["intervals", "str veya float dizisi", "'equal'", "anahtar", "`\"equal\"`, `\"pythagorean\"`, `\"ji3\"`, `\"ji5\"`, `\"ji7\"` ya da [1, 2) aralığında oranlar."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["tuning", "float", "0.0", "anahtar", "A4=440 Hz akordundan sapma, kutu kesri cinsinden. `None` verilen yerlerde sinyalden kestirilir."],
            ["window", "str veya fonksiyon", "'triangle'", "anahtar", "Şablon tepelerinin biçimi."],
            ["harmonics", "float dizisi", "None", "anahtar", "Şablona katılacak armonikler. `None` Nyquist'e kadar hepsi."],
            ["harmonic_weights", "float dizisi", "None", "anahtar", "Armonik ağırlıkları. `None` ise `1/m`."],
            ["offset", "float >= 0", "0.0001", "anahtar", "Şablonlara eklenen küçük sabit; sıfırda takılmayı önler."],
            ["n_residual", "int >= 0", "5", "anahtar", "Perdesiz sesleri toplayan ek şablon sayısı."],
            ["residual", "ndarray", "None", "anahtar", "Kendi ek şablonlarınız."],
            ["norm", "{None, sayı}", "2", "anahtar", "Şablon sütunlarının normalleştirilmesi."],
            ["fit", "bool", "True", "anahtar", "`False` ise şablonlar değiştirilmez, yalnız etkinleşmeler bulunur."],
            ["solver", "{'mu', 'cd'}", "'mu'", "anahtar", "`\"mu\"` ya da `\"cd\"`."],
            ["beta_loss", "{'frobenius', 'kullback-leibler', 'itakura-saito'} veya float", "'frobenius'", "anahtar", "En aza indirilecek kayıp."],
            ["max_iter", "int", "200", "anahtar", "En fazla yineleme sayısı. `ConvergenceWarning` görürseniz artırın."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "NMF'ye iletilen ek argümanlar."]
          ],
          doner: "`(bileşenler, etkinleşmeler)`. İlk `n_pitches` bileşen notalardır, son `n_residual` tanesi artıktır.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet", duration=3)
S = np.abs(librosa.stft(y, n_fft=4096, hop_length=512))
W, H = librosa.decompose.pitch_nmf(S, sr=sr, fmin="C3", n_pitches=48,
                                   max_iter=1000)
nota = H[:48]                       # kalan satırlar gürültü şablonlarıdır
print(W.shape, H.shape, "->", nota.shape)

fig, ax = plt.subplots()
librosa.display.specshow(nota / nota.max(), sr=sr, fmin="C3",
                         x_axis="time", y_axis="cqt_note", ax=ax)
plt.show()`,
          cikti: "(2049, 53) (53, 130) -> (48, 130)",
          sekil: [
            {
              ad: "decompose-pitch_nmf",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["`H`'nin son 5 satırı nota değildir; `H[:n_pitches]` ile ayırın."],
          ileri: [
            ["Oktav belirsizliği", "Bir notanın harmonikleri üst oktavın şablonuyla örtüşür, bu yüzden üst oktavda hayalet etkinleşmeler görülür. `n_fft` büyütmek ve sonucu eşiklemek yardımcı olur."],
            ["Makam için", "`bins_per_octave=53` ve `intervals=\"equal\"` ile koma çözünürlüklü şablon kurulabilir. Pes bölgede `n_fft` yetersiz kalır; komşu şablonlar neredeyse aynı olur."]
          ],
          bkz: ["librosa.decompose.pitch_basis", "librosa.decompose.decompose", "librosa.feature.pitch_spectrogram"],
          ara: "nota nmf transkripsiyon çok sesli"
        },
        {
          ad: "librosa.decompose.pitch_basis",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "`pitch_nmf`'nin kullandığı nota şablonlarını üretir.",
          metin: ["Her sütun, bir notanın temel frekansı ve giderek zayıflayan armonikleriyle nasıl görüneceğinin çizimidir."],
          neZaman: "Şablonları incelemek, değiştirmek ya da kendi NMF kurgunuzda kullanmak istediğinizde.",
          imza: ["*", "sr=None", "n_fft=None", "freq_in=None", "n_pitches=84", "fmin=None", "intervals='equal'", "bins_per_octave=12", "tuning=0.0", "window='triangle'", "harmonics=None", "harmonic_weights=None", "offset=0.0001", "n_residual=5", "residual=None", "norm=2", "dtype=np.float32"],
          parametreler: [
            ["sr", "sayı > 0", "None", "anahtar", "Örnekleme hızı. `freq_in` verilmediyse gereklidir."],
            ["n_fft", "int > 0", "None", "anahtar", "FFT uzunluğu. `freq_in` verilmediyse gereklidir."],
            ["freq_in", "ndarray [shape=(n_in,)]", "None", "anahtar", "Satır frekansları."],
            ["n_pitches", "int > 0", "84", "anahtar", "Nota sayısı."],
            ["fmin", "float > 0, str veya None", "None", "anahtar", "En pes nota. `None` ise C1."],
            ["intervals", "str veya float dizisi", "'equal'", "anahtar", "`\"equal\"`, `\"pythagorean\"`, `\"ji3\"`, `\"ji5\"`, `\"ji7\"` ya da [1, 2) aralığında oranlar."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["tuning", "float", "0.0", "anahtar", "A4=440 Hz akordundan sapma, kutu kesri cinsinden. `None` verilen yerlerde sinyalden kestirilir."],
            ["window", "str veya fonksiyon", "'triangle'", "anahtar", "Tepe biçimi."],
            ["harmonics", "float dizisi", "None", "anahtar", "Şablona katılacak armonikler."],
            ["harmonic_weights", "float dizisi", "None", "anahtar", "Armonik ağırlıkları."],
            ["offset", "float >= 0", "0.0001", "anahtar", "Eklenen küçük sabit."],
            ["n_residual", "int >= 0", "5", "anahtar", "Ek (perdesiz) şablon sayısı."],
            ["residual", "ndarray [shape=(n_in, n_residual)]", "None", "anahtar", "Kendi ek şablonlarınız."],
            ["norm", "{None, sayı}", "2", "anahtar", "Sütun normalleştirmesi."],
            ["dtype", "np.dtype", "np.float32", "anahtar", "Çıktı dizisinin veri türü."]
          ],
          doner: "`(satır, n_pitches + n_residual)` şeklinde taban matrisi.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

W = librosa.decompose.pitch_basis(sr=22050, n_fft=4096, fmin="C3",
                                  n_pitches=36)
print(W.shape, W.dtype, "(36 nota + 5 artık)")

fig, ax = plt.subplots(figsize=(7.2, 2.6))
f = librosa.fft_frequencies(sr=22050, n_fft=4096)
ax.plot(f, W[:, 9], label="A3 şablonu")
ax.set(xlim=[0, 2500], xlabel="Hz")
ax.legend()
plt.show()`,
          cikti: "(2049, 41) float32 (36 nota + 5 artık)",
          sekil: [
            {
              ad: "decompose-pitch_basis",
              en: 1080,
              boy: 390
            }
          ],
          notlar: [],
          ileri: [
            ["Tınıya uydurmak", "Klarnet gibi tek armonikleri baskın çalgılarda `harmonics=[1, 3, 5, 7]` gerçeğe daha yakın şablon verir."]
          ],
          bkz: ["librosa.decompose.pitch_nmf", "librosa.util.nnls"],
          ara: "şablon taban nota"
        }
      ]
    }
  ]
});
