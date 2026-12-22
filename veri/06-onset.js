/* Modül 6: Onset bulma */
REHBER.modul({
  no: 6,
  id: "onset",
  ad: "Onset bulma",
  en: "Onset detection",
  giris: ["Onset, bir notanın ya da vuruşun başladığı andır. Önce \"ne kadar yeni bir şey oldu?\" sorusunu yanıtlayan bir eğri çıkarılır, sonra bu eğrinin tepeleri seçilir."],
  bolumler: [
    {
      id: "onset",
      ad: "Onset bulma",
      en: "Onset detection",
      giris: ["Doğrudan sonuç için `onset_detect`; süreci kendiniz ayarlamak için `onset_strength` ile başlayın."],
      fonksiyonlar: [
        {
          ad: "librosa.onset.onset_detect",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Notaların ve vuruşların başladığı anları bulur.",
          metin: ["Bir kayda bakıp \"burada yeni bir ses girdi\" dediğiniz yerleri işaretler. Arka planda onset zarfını hesaplar ve tepelerini seçer."],
          neZaman: "Kaydı notalara bölerken, ritim çıkarırken ya da örnek (sample) kesmek için kesim noktası ararken.",
          imza: ["*", "y=None", "sr=22050", "onset_envelope=None", "hop_length=512", "backtrack=False", "energy=None", "units='frames'", "normalize=True", "sparse=True", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["onset_envelope", "ndarray [shape=(..., m)]", "None", "anahtar", "Önceden hesaplanmış onset zarfı (`librosa.onset.onset_strength` çıktısı). Verilirse `y` gerekmez."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["backtrack", "bool", "False", "anahtar", "`True` ise her onset, enerjinin yükselmeye başladığı önceki çukura çekilir. Kesim için uygundur."],
            ["energy", "ndarray [shape=(m,)]", "None", "anahtar", "Geri çekmede kullanılacak enerji eğrisi. `None` ise onset zarfı."],
            ["units", "{'frames', 'samples', 'time'}", "'frames'", "anahtar", "Sonucun birimi: `\"frames\"`, `\"samples\"` ya da `\"time\"`."],
            ["normalize", "bool", "True", "anahtar", "`True` ise zarf 0–1 arasına ölçeklenir."],
            ["sparse", "bool", "True", "anahtar", "`True` konum listesi, `False` kare başına mantıksal dizi verir. Çok kanallı girdi yalnız `False` ile çalışır."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`librosa.util.peak_pick`'e iletilir (`delta`, `wait`, `pre_max`, ...)."]
          ],
          doner: "`sparse=True` iken `(n_onset,)`, seçilen birimde.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
zarf = librosa.onset.onset_strength(y=y, sr=sr)
anlar = librosa.onset.onset_detect(onset_envelope=zarf, sr=sr, units="time")
print(len(anlar), "onset:", anlar.round(2)[:6])

fig, ax = plt.subplots()
ax.plot(librosa.times_like(zarf, sr=sr), zarf, label="onset gücü")
ax.vlines(anlar, 0, zarf.max(), color="tab:orange", ls="--", label="onsetler")
ax.set(xlabel="saniye")
ax.legend()
plt.show()`,
          cikti: "16 onset: [0.07 0.23 0.39 0.6  0.74 0.93]",
          sekil: [
            {
              ad: "onset-onset_detect",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Varsayılan birim **karedir**. Saniye istiyorsanız `units=\"time\"` yazın."],
          ileri: [
            ["Hassasiyeti ayarlamak", "Çok fazla onset çıkıyorsa `delta`'yı artırın (varsayılan 0,07), birbirine çok yakın çıkanları elemek için `wait`'i yükseltin. `normalize=True` iken bu değerler zarfın 0–1 ölçeğine göre yorumlanır."],
            ["Değerlendirme", "MIREX geleneğinde ±50 ms pencere kullanılır; varsayılan 23 ms'lik kare buna yeter. İcra zamanlaması incelemesinde `hop_length=128` gibi daha küçük bir değer seçin ve bütün zinciri aynı değerle hesaplayın."],
            ["Yumuşak ataklar", "Yaylı, ney ve insan sesinde enerji artışı yavaştır; spektral akı kaçırabilir. `onset_strength` içinde `lag=2, max_size=3` (SuperFlux) ya da `mode=\"complex\"` deneyin."]
          ],
          bkz: ["librosa.onset.onset_strength", "librosa.onset.onset_backtrack", "librosa.util.peak_pick", "librosa.clicks"],
          ara: "onset nota başlangıcı atak vuruş bulma"
        },
        {
          ad: "librosa.onset.onset_strength",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her an için \"ne kadar yeni ses girdi\" ölçüsünü çıkarır.",
          metin: ["Spektrogramı bir önceki kareyle karşılaştırır ve yalnız artışları toplar. Uzayan bir nota değişmediği için sıfıra yakın, yeni giren nota yüksek değer verir."],
          neZaman: "Onset, tempo ve vuruş hesaplarının ortak girdisi olarak. Bir kez hesaplayıp hepsine vermek zaman kazandırır.",
          imza: ["*", "y=None", "sr=22050", "S=None", "lag=1", "max_size=1", "S_ref=None", "detrend=False", "center=True", "feature=None", "aggregate=None", "top_db=80.0", "mode=None", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(..., d, m)]", "None", "anahtar", "Hazır spektrogram: `\"flux\"` için log-güç mel, `\"complex\"` için karmaşık STFT."],
            ["lag", "int > 0", "1", "anahtar", "Kaç kare öncesiyle karşılaştırılacağı."],
            ["max_size", "int > 0", "1", "anahtar", "Frekans yönünde azami süzgeç boyu. 1 kapalıdır; 3, vibratonun yalancı onset üretmesini azaltır."],
            ["S_ref", "None veya ndarray [shape=(..., d, m)]", "None", "anahtar", "Hazır referans spektrumu."],
            ["detrend", "bool", "False", "anahtar", "`True` ise zarfın sabit bileşeni süzülür."],
            ["center", "bool", "True", "anahtar", "`True` ise zarf karelerin merkezine hizalanır."],
            ["feature", "fonksiyon", "None", "anahtar", "Spektrogramı hesaplayan fonksiyon (ör. `librosa.cqt`)."],
            ["aggregate", "fonksiyon", "None", "anahtar", "Frekans bantlarının birleştirilmesi. `None` ortalama alır; `np.median` aykırı bantlara dayanıklıdır."],
            ["top_db", "float veya None", "80.0", "anahtar", "Akı kipinde dB kesme sınırı."],
            ["mode", "{\"flux\", \"complex\"} veya None", "None", "anahtar", "`\"flux\"` (enerji artışı), `\"complex\"` (enerji ve faz sürekliliği) ya da `None` (otomatik)."],
            ["ref", "None veya ndarray [shape=(..., d, m)]", null, "eski anahtar", "`S_ref`'in eski adı; 1.2'de kaldırılacak."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`feature` fonksiyonuna iletilir (`n_mels`, `fmax`, `hop_length`, ...)."]
          ],
          doner: "`(..., kare)` şeklinde onset zarfı; negatif değer içermez (`detrend=False` iken).",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet", duration=3)
aki = librosa.onset.onset_strength(y=y, sr=sr)
karmasik = librosa.onset.onset_strength(y=y, sr=sr, mode="complex")
print(aki.shape, aki.dtype, "|", karmasik.shape)

fig, ax = plt.subplots()
t = librosa.times_like(aki, sr=sr)
ax.plot(t, aki / aki.max(), label="spektral akı")
ax.plot(t, karmasik / karmasik.max() + 1.1, label="karmaşık alan")
ax.set(xlabel="saniye", yticks=[])
ax.legend(loc="upper right")
plt.show()`,
          cikti: "(130,) float32 | (130,)",
          sekil: [
            {
              ad: "onset-onset_strength",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Ham mel spektrogramı vermeyin; `librosa.power_to_db` uygulanmış halini verin."],
          ileri: [
            ["SuperFlux", "Böck ve Widmer (2013) ayarlarına yaklaşmak için: `n_fft=1024`, `hop_length=int(sr/200)`, 138 mel bandı, `fmin=27.5`, `fmax=16000`, `lag=2`, `max_size=3`. `sr` en az 32000 olmalı."],
            ["Akışta tutarlılık", "`top_db=80` sonucu bütün kaydın tepesine bağlar. Blok blok işlerken `top_db=None` verin."],
            ["Karmaşık kip", "1.1 ile geldi. Enerjisi değişmeyen ama perdesi değişen legato geçişlerde akıdan daha duyarlıdır; gürültüye karşı daha kırılgandır. `max_size` ve `S_ref` ile birlikte kullanılamaz."]
          ],
          bkz: ["librosa.onset.onset_detect", "librosa.onset.onset_strength_multi", "librosa.beat.beat_track"],
          ara: "spektral akı novelty yenilik superflux"
        },
        {
          ad: "librosa.onset.onset_strength_multi",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Onset gücünü frekans bölgelerine ayırarak hesaplar.",
          metin: ["Tek eğri yerine her bölge için ayrı eğri verir: pesler (bas davul), ortalar (trampet), tizler (zil)."],
          neZaman: "Davul seslerini kabaca ayırırken ya da çok kanallı ritim özelliği üretirken.",
          imza: ["*", "y=None", "sr=22050", "S=None", "n_fft=2048", "hop_length=512", "lag=1", "max_size=1", "S_ref=None", "detrend=False", "center=True", "feature=None", "aggregate=None", "channels=None", "top_db=80.0", "mode=None", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(..., n,)]", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(..., d, m)]", "None", "anahtar", "Hazır spektrogram."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["lag", "int > 0", "1", "anahtar", "Kaç kare öncesiyle karşılaştırılacağı."],
            ["max_size", "int > 0", "1", "anahtar", "Frekans yönünde azami süzgeç boyu."],
            ["S_ref", "None veya ndarray [shape=(..., d, m)]", "None", "anahtar", "Hazır referans spektrumu."],
            ["detrend", "bool", "False", "anahtar", "`True` ise sabit bileşen süzülür."],
            ["center", "bool", "True", "anahtar", "`True` ise kare merkezine hizalanır."],
            ["feature", "fonksiyon", "None", "anahtar", "Spektrogram fonksiyonu."],
            ["aggregate", "fonksiyon veya False", "None", "anahtar", "Bant içi birleştirme. `False` birleştirmeyi kapatır."],
            ["channels", "list veya None", "None", "anahtar", "Bölge sınırları ya da dilimler. `None` tek bölge kullanır."],
            ["top_db", "float veya None", "80.0", "anahtar", "Akı kipinde dB kesme sınırı."],
            ["mode", "{\"flux\", \"complex\"} veya None", "None", "anahtar", "`\"flux\"`, `\"complex\"` ya da `None`."],
            ["ref", "None veya ndarray [shape=(..., d, m)]", null, "eski anahtar", "`S_ref`'in eski adı; 1.2'de kaldırılacak."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`feature` fonksiyonuna iletilir."]
          ],
          doner: "`(..., bölge, kare)`.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("choice", duration=6)
Z = librosa.onset.onset_strength_multi(y=y, sr=sr, n_mels=128,
                                       channels=[0, 32, 64, 96, 128])
print(Z.shape)

fig, ax = plt.subplots()
librosa.display.specshow(Z, sr=sr, x_axis="time", ax=ax)
ax.set_yticks(range(4), labels=["pes", "orta-pes", "orta-tiz", "tiz"])
plt.show()`,
          cikti: "(4, 259)",
          sekil: [
            {
              ad: "onset-onset_strength_multi",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["`channels` sınırları Hz değil, spektrogram satır numarasıdır. Beş sınır dört bölge üretir."],
          ileri: [
            ["Bölge sınırı seçmek", "`librosa.mel_frequencies(128)` ile satır–Hz eşlemesine bakıp sınırları bilinçli seçin: örneğin 150 Hz altı bas davul için iyi bir ilk bölgedir."]
          ],
          bkz: ["librosa.onset.onset_strength", "librosa.feature.tempogram"],
          ara: "çok bantlı davul bas tiz ayırma"
        },
        {
          ad: "librosa.onset.onset_backtrack",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bulunan onsetleri, enerjinin yükselmeye başladığı ana geri çeker.",
          metin: ["Onset tepesi sesin en güçlü değiştiği andır; ses ise biraz önce başlamıştır. Tam tepeden keserseniz atağın başı gider. Bu fonksiyon kesim noktasını hemen önceki çukura taşır."],
          neZaman: "Kaydı nota nota dilimleyip örnek kitaplığı oluştururken.",
          imza: ["events", "energy"],
          parametreler: [
            ["events", "ndarray, dtype=int", null, "", "Onset kare numaraları."],
            ["energy", "ndarray, shape=(m,)", null, "", "Çukurların aranacağı enerji eğrisi; onsetlerle aynı kare ızgarasında olmalı."]
          ],
          doner: "Geri çekilmiş kare numaraları; `events` ile aynı şekilde.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
zarf = librosa.onset.onset_strength(y=y, sr=sr)
tepe = librosa.onset.onset_detect(onset_envelope=zarf, sr=sr)
rms = librosa.feature.rms(y=y)[0]

print("tepe        :", tepe[:6])
print("zarfa göre  :", librosa.onset.onset_backtrack(tepe, zarf)[:6])
print("RMS'e göre  :", librosa.onset.onset_backtrack(tepe, rms)[:6])`,
          cikti: String.raw`tepe        : [ 3 10 17 26 32 40]
zarfa göre  : [ 2  7 13 25 29 36]
RMS'e göre  : [ 0  7 17 23 32 36]`,
          sekil: [],
          notlar: ["Girdi **kare** numarasıdır. `units=\"time\"` ile alınmış onsetleri vermeyin."],
          ileri: [
            ["Hangi enerji?", "Onset zarfı daha yakın, RMS daha uzak çukurlara götürür. Dilimleme için RMS genellikle daha temiz kesim verir. İşi tek adımda yapmak için `onset_detect(..., backtrack=True, energy=rms)` yeterlidir."]
          ],
          bkz: ["librosa.onset.onset_detect", "librosa.feature.rms", "librosa.effects.split"],
          ara: "geri çekme dilimleme kesme sample"
        }
      ]
    }
  ]
});
