/* Modül 12: Yapı ve bölütleme */
REHBER.modul({
  no: 12,
  id: "segment",
  ad: "Yapı ve bölütleme",
  en: "Structure and segmentation",
  giris: ["Bir eserin iç yapısını arar: nakarat nerede yineleniyor, yeni bölüm nerede başlıyor? Temel araç, kaydın her anını diğer her anıyla karşılaştıran bir kare matristir.", "Önerilen yol: özellik çıkar → `librosa.util.sync` ile vuruşa eşle → `recurrence_matrix` → sınır ya da yinelenme bul. Vuruşa eşlemeden çalışmak matrisi yüzlerce kat büyütür."],
  bolumler: [
    {
      id: "segment",
      ad: "Yapı ve bölütleme",
      en: "Structure and segmentation",
      giris: ["Benzerlik matrisleri, bunları temizleyen süzgeçler ve bölüm sınırı bulan fonksiyonlar."],
      fonksiyonlar: [
        {
          ad: "librosa.segment.cross_similarity",
          tur: "fonksiyon",
          etiket: [],
          ozet: "İki kaydın hangi anlarının birbirine benzediğini gösteren matris çıkarır.",
          metin: ["Bir eserin iki farklı yorumunu yan yana koyup \"senin 10. saniyen benim 12. saniyeme benziyor\" dersiniz. Benzer anlar matriste çapraz çizgiler oluşturur."],
          neZaman: "Cover şarkı bulma, aynı eserin iki icrasını karşılaştırma ve kısa bir kesiti uzun kayıtta arama işlerinde.",
          imza: ["data", "data_ref", "*", "k=None", "metric='euclidean'", "mutual=False", "sparse=False", "mode='connectivity'", "bandwidth=None", "full=False"],
          parametreler: [
            ["data", "ndarray [shape=(..., d, n)]", null, "", "Karşılaştırılan dizi, `(..., d, n)`. Matrisin sütunları olur."],
            ["data_ref", "ndarray [shape=(..., d, n_ref)]", null, "", "Başvuru dizisi, `(..., d, n_ref)`. Matrisin satırları olur."],
            ["k", "int > 0, (int > 0 veya None, int > 0 veya None) demeti veya None", "None", "anahtar", "Her kare için tutulacak en yakın komşu sayısı. `None` uzunluğa göre seçer. `mutual=True` iken `(k_data, k_ref)` demeti de olabilir."],
            ["metric", "str", "'euclidean'", "anahtar", "Uzaklık ölçüsü: `\"euclidean\"`, `\"cosine\"` ve diğer SciPy/scikit-learn adları."],
            ["mutual", "bool", "False", "anahtar", "`True` ise yalnız karşılıklı en yakın olanlar bağlanır; gürültüyü azaltır."],
            ["sparse", "bool", "False", "anahtar", "`True` ise SciPy seyrek dizi döner."],
            ["mode", "str, {'connectivity', 'distance', 'affinity'}", "'connectivity'", "anahtar", "`\"connectivity\"` 0/1, `\"distance\"` uzaklık, `\"affinity\"` benzerlik."],
            ["bandwidth", "None, float > 0, ndarray veya str", "None", "anahtar", "Benzerlik çekirdeğinin genişliği; sayı, dizi ya da yöntem adı."],
            ["full", "bool", "False", "anahtar", "`True` ise komşuluk sınırı olmadan tam matris hesaplanır."]
          ],
          doner: "`(n_ref, n)` şeklinde matris.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y1, sr = librosa.loadx("brahms", offset=0, duration=15)
y2, _ = librosa.loadx("brahms", offset=10, duration=15)
k1 = librosa.feature.chroma_cens(y=y1, sr=sr)
k2 = librosa.feature.chroma_cens(y=y2, sr=sr)

X = librosa.segment.cross_similarity(k1, k2, metric="cosine",
                                     mode="affinity")
print(X.shape, "= (başvuru karesi, karşılaştırılan kare)")

fig, ax = plt.subplots(figsize=(4.6, 4))
librosa.display.specshow(X, sr=sr, x_axis="s", y_axis="s", ax=ax)
ax.set(xlabel="1. kesit (sn)", ylabel="2. kesit (sn)")
plt.show()`,
          cikti: "(646, 646) = (başvuru karesi, karşılaştırılan kare)",
          sekil: [
            {
              ad: "segment-cross_similarity",
              en: 690,
              boy: 600
            }
          ],
          notlar: ["Sütun `data`, satır `data_ref`'tir; sırayı karıştırmak matrisi devrik gösterir."],
          ileri: [
            ["Transpozisyon", "Farklı tonda çalınmış yorumlarda kromayı 12 yönde döndürüp (`np.roll(k, i, axis=0)`) en yüksek benzerliği vereni seçin."],
            ["Sonraki adım", "Çizgileri puana çevirmek için `librosa.sequence.rqa`, tam hizalama için `librosa.sequence.dtw` kullanın."]
          ],
          bkz: ["librosa.segment.recurrence_matrix", "librosa.sequence.rqa", "librosa.sequence.dtw", "librosa.feature.chroma_cens"],
          ara: "çapraz benzerlik cover karşılaştırma"
        },
        {
          ad: "librosa.segment.recurrence_matrix",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bir kaydın her anını kendi diğer anlarıyla karşılaştırır.",
          metin: ["Nakarat ikinci kez geldiğinde, ilk gelişiyle aynı satır ve sütunda çapraz bir çizgi belirir. Matrise bakmak, eserin yapısına kuş bakışı bakmaktır."],
          neZaman: "Yinelenen bölümleri bulurken, bölüm sınırı ararken ve yapı görselleştirirken.",
          imza: ["data", "*", "k=None", "width=1", "metric='euclidean'", "mutual=False", "sparse=False", "mode='connectivity'", "bandwidth=None", "self=False", "axis=-1", "full=False"],
          parametreler: [
            ["data", "ndarray [shape=(..., d, n)]", null, "", "Özellik matrisi, `(..., d, t)`."],
            ["k", "int > 0, (int > 0 veya None, int > 0 veya None) demeti veya None", "None", "anahtar", "Kare başına komşu sayısı. `None` uzunluğun kareköküne göre seçer."],
            ["width", "int >= 1", "1", "anahtar", "Birbirine bu kadardan yakın kareler bağlanmaz; ana köşegen çevresini boş bırakır."],
            ["metric", "str", "'euclidean'", "anahtar", "Uzaklık ölçüsü: `\"euclidean\"`, `\"cosine\"` ve diğer SciPy/scikit-learn adları."],
            ["mutual", "bool", "False", "anahtar", "`True` ise yalnız karşılıklı komşular bağlanır."],
            ["sparse", "bool", "False", "anahtar", "`True` ise SciPy seyrek dizi döner."],
            ["mode", "str, {'connectivity', 'distance', 'affinity'}", "'connectivity'", "anahtar", "`\"connectivity\"`, `\"distance\"` ya da `\"affinity\"`."],
            ["bandwidth", "None, float > 0, ndarray veya str", "None", "anahtar", "Benzerlik çekirdeğinin genişliği."],
            ["self", "bool", "False", "anahtar", "`True` ise ana köşegen doldurulur. `path_enhance`'ten önce gereklidir."],
            ["axis", "int", "-1", "anahtar", "Zaman ekseni."],
            ["full", "bool", "False", "anahtar", "`True` ise komşuluk sınırı olmadan tam matris."],
            ["sym", "bool", null, "eski anahtar", "`mutual`'ın eski adı; 2.0'da kaldırılacak."]
          ],
          doner: "`(t, t)` şeklinde matris ya da seyrek dizi.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("nutcracker")
kroma = librosa.feature.chroma_cqt(y=y, sr=sr)
_, vurus = librosa.beat.beat_track(y=y, sr=sr)
Kv = librosa.util.sync(kroma, vurus, aggregate=np.median)     # vuruşa eşle
Kv = librosa.feature.stack_memory(Kv, n_steps=8, mode="edge")
print(kroma.shape, "->", Kv.shape)

ikili = librosa.segment.recurrence_matrix(Kv, width=3, mutual=True)
benzer = librosa.segment.recurrence_matrix(Kv, width=3, mode="affinity",
                                           metric="cosine", full=True)
print(ikili.shape, ikili.dtype)

fig, ax = plt.subplots(1, 2, figsize=(7.2, 3.6))
librosa.display.specshow(ikili, ax=ax[0])
librosa.display.specshow(benzer, ax=ax[1])
ax[0].set(title="bağlantı")
ax[1].set(title="benzerlik")
plt.show()`,
          cikti: String.raw`(12, 5163) -> (96, 213)
(213, 213) bool`,
          sekil: [
            {
              ad: "segment-recurrence_matrix",
              en: 1080,
              boy: 540
            }
          ],
          notlar: ["1.1'de `sym` parametresinin adı `mutual` oldu. Eski ad uyarı verir.", "Kare düzeyinde çalışmayın: 2 dakikalık kayıt 5000 × 5000'den büyük matris üretir."],
          ileri: [
            ["`mutual=False` bakışımlı değildir", "Belgeler özellikle uyarır: tek `k` ile bile matris bakışımlı olmak zorunda değildir. Spektral kümeleme gibi bakışım isteyen yöntemlerde `mutual=True` kullanın ya da `0.5 * (R + R.T)` alın."],
            ["`stack_memory` neden gerekli?", "Tek vuruşluk benzerlik rastlantıya açıktır. Birkaç vuruşu üst üste koymak \"aynı akor\"u değil \"aynı ilerleyişi\" arar; çizgiler belirginleşir, dağınık noktalar kaybolur."],
            ["`k` seçimi", "Bağlantı yoğunluğu doğrudan `k`'ye bağlıdır. Farklı uzunluktaki eserleri karşılaştırıyorsanız varsayılan `k` uzunlukla değiştiği için yoğunluğu raporlayın."]
          ],
          bkz: ["librosa.segment.cross_similarity", "librosa.segment.path_enhance", "librosa.segment.recurrence_novelty", "librosa.util.sync", "librosa.feature.stack_memory"],
          ara: "yinelenme matrisi öz benzerlik ssm yapı nakarat"
        },
        {
          ad: "librosa.segment.recurrence_to_lag",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Yinelenme matrisini \"zaman × gecikme\" düzenine çevirir.",
          metin: ["Yinelenme matrisinde yinelemeler çapraz çizgidir; çapraz çizgilerle işlem yapmak zordur. Bu dönüşüm matrisi yana yatırır ve çizgileri yatay hale getirir."],
          neZaman: "Yinelemeleri yatay süzgeçlerle temizlemek ya da yapı özelliği çıkarmak istediğinizde.",
          imza: ["rec", "*", "pad=True", "axis=-1"],
          parametreler: [
            ["rec", "ndarray veya scipy.sparse array [shape=(n, n)]", null, "", "Yinelenme matrisi, `(n, n)`."],
            ["pad", "bool", "True", "anahtar", "`True` ise gecikme ekseni sıfırla iki katına çıkarılır; başa sarma önlenir."],
            ["axis", "int", "-1", "anahtar", "Zaman ekseni."]
          ],
          doner: "`(gecikme, zaman)` düzeninde matris. `pad=True` iken gecikme ekseni `2n`'dir.",
          kod: String.raw`import librosa
import numpy as np

# 6 karelik kayıt; ikinci yarı birinciyi yineliyor
R = np.zeros((6, 6), dtype=int)
R[3, 0] = R[4, 1] = R[5, 2] = 1
L = librosa.segment.recurrence_to_lag(R, pad=False)
print(R)
print(L)`,
          cikti: String.raw`[[0 0 0 0 0 0]
 [0 0 0 0 0 0]
 [0 0 0 0 0 0]
 [1 0 0 0 0 0]
 [0 1 0 0 0 0]
 [0 0 1 0 0 0]]
[[0 0 0 0 0 0]
 [0 0 0 0 0 0]
 [0 0 0 0 0 0]
 [1 1 1 0 0 0]
 [0 0 0 0 0 0]
 [0 0 0 0 0 0]]`,
          sekil: [],
          notlar: ["`pad=False` seçerseniz kaydın sonu başına bağlı sayılır ve gerçekte olmayan yinelemeler görünebilir."],
          ileri: [],
          bkz: ["librosa.segment.lag_to_recurrence", "librosa.segment.timelag_filter"],
          ara: "gecikme matrisi lag"
        },
        {
          ad: "librosa.segment.lag_to_recurrence",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Gecikme matrisini yeniden yinelenme matrisine çevirir.",
          metin: ["`recurrence_to_lag`'ın tersidir."],
          neZaman: "Gecikme düzeninde süzdükten sonra özgün düzene dönerken.",
          imza: ["lag", "*", "axis=-1"],
          parametreler: [
            ["lag", "ndarray veya scipy.sparse array", null, "", "Gecikme matrisi."],
            ["axis", "int", "-1", "anahtar", "Zaman ekseni."]
          ],
          doner: "`(n, n)` şeklinde yinelenme matrisi.",
          kod: String.raw`import librosa
import numpy as np

R = np.eye(5, k=2, dtype=int) + np.eye(5, k=-2, dtype=int)
L = librosa.segment.recurrence_to_lag(R)
R2 = librosa.segment.lag_to_recurrence(L)
print(R.shape, "->", L.shape, "->", R2.shape, "aynı mı?", np.array_equal(R, R2))`,
          cikti: "(5, 5) -> (10, 5) -> (5, 5) aynı mı? True",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.segment.recurrence_to_lag", "librosa.segment.timelag_filter"],
          ara: "gecikme ters"
        },
        {
          ad: "librosa.segment.timelag_filter",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sıradan bir görüntü süzgecini gecikme düzeninde çalışır hale getirir.",
          metin: ["Süzgeci sarmalar: önce matrisi yatırır, süzgeci uygular, sonra geri kaldırır. Böylece çapraz çizgileri yatay süzgeçle temizleyebilirsiniz."],
          neZaman: "Yinelenme matrisindeki dağınık noktaları silip uzun yinelemeleri bırakırken.",
          imza: ["function", "pad=True", "index=0"],
          parametreler: [
            ["function", "fonksiyon", null, "", "Sarmalanacak süzgeç (ör. `scipy.ndimage.median_filter`)."],
            ["pad", "bool", "True", "", "`True` ise gecikme ekseni sıfırla genişletilir."],
            ["index", "int >= 0", "0", "", "Süzgecin veriyi kaçıncı konum argümanı olarak aldığı."]
          ],
          doner: "Yeni bir fonksiyon. Özgün süzgeçle aynı ek argümanları alır.",
          kod: String.raw`import librosa
import numpy as np
from scipy.ndimage import median_filter

y, sr = librosa.loadx("nutcracker")
kroma = librosa.feature.chroma_cqt(y=y, sr=sr)
_, vurus = librosa.beat.beat_track(y=y, sr=sr)
R = librosa.segment.recurrence_matrix(
    librosa.util.sync(kroma, vurus, aggregate=np.median),
    width=3, mutual=True)

capraz_medyan = librosa.segment.timelag_filter(median_filter)
Rt = capraz_medyan(R, size=(1, 7))
print("bağlantı:", int(R.sum()), "->", int(Rt.sum()))`,
          cikti: "bağlantı: 4640 -> 962",
          sekil: [],
          notlar: ["Sonuç bir fonksiyondur, matris değil; önce sarmalayın, sonra çağırın."],
          ileri: [],
          bkz: ["librosa.segment.recurrence_to_lag", "librosa.segment.path_enhance"],
          ara: "süzgeç sarmalayıcı medyan"
        },
        {
          ad: "librosa.segment.path_enhance",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Benzerlik matrisindeki çapraz çizgileri, tempo farklarına da izin vererek güçlendirir.",
          metin: ["Kopuk kopuk görünen bir çizgiyi, birkaç farklı eğimde fırçayla geçerek belirginleştirir. Eğimlerin değişmesi, yinelemenin biraz hızlı ya da yavaş çalınmış olmasını karşılar."],
          neZaman: "Nakaratın ikinci kez farklı tempoda geldiği eserlerde yineleme ararken.",
          imza: ["R", "n", "*", "window='hann'", "max_ratio=2.0", "min_ratio=None", "n_filters=7", "zero_mean=False", "clip=True", "**kwargs"],
          parametreler: [
            ["R", "ndarray", null, "", "Benzerlik matrisi; seyrek dizi kabul edilmez."],
            ["n", "int > 0", null, "", "Yumuşatma süzgecinin uzunluğu (kare)."],
            ["window", "pencere tanımı", "'hann'", "anahtar", "Süzgeç penceresi."],
            ["max_ratio", "float > 0", "2.0", "anahtar", "Desteklenen en büyük tempo oranı."],
            ["min_ratio", "float > 0", "None", "anahtar", "Desteklenen en küçük oran. `None` ise `1/max_ratio`."],
            ["n_filters", "int >= 1", "7", "anahtar", "Denenecek eğim sayısı. Tek sayı seçin; böylece 1:1 eğim de yer alır."],
            ["zero_mean", "bool", "False", "anahtar", "`True` ise blok yapıları bastırır, çizgileri öne çıkarır."],
            ["clip", "bool", "True", "anahtar", "`True` ise negatif değerler sıfırlanır."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`scipy.ndimage.convolve`'a iletilir."]
          ],
          doner: "`R` ile aynı şekilde yumuşatılmış matris.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("nutcracker", duration=60)
kroma = librosa.feature.chroma_cqt(y=y, sr=sr, hop_length=2048)
kroma = librosa.feature.stack_memory(kroma, n_steps=5, delay=2, mode="edge")
R = librosa.segment.recurrence_matrix(kroma, mode="affinity", self=True)
G = librosa.segment.path_enhance(R, 31, window="hann", n_filters=7)
print(R.shape, G.shape)

fig, ax = plt.subplots(1, 2, figsize=(7.2, 3.6))
librosa.display.specshow(R, ax=ax[0])
librosa.display.specshow(G, ax=ax[1])
ax[0].set(title="önce")
ax[1].set(title="sonra")
plt.show()`,
          cikti: "(646, 646) (646, 646)",
          sekil: [
            {
              ad: "segment-path_enhance",
              en: 1080,
              boy: 540
            }
          ],
          notlar: ["`recurrence_matrix`'i `self=True` ile hesaplayın; boş köşegen süzgecin yanıtını bozar."],
          ileri: [],
          bkz: ["librosa.segment.recurrence_matrix", "librosa.segment.timelag_filter"],
          ara: "çizgi güçlendirme yumuşatma müller"
        },
        {
          ad: "librosa.segment.diagonal_convolve",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Matrisi yalnız köşegeni boyunca, küçük bir çekirdekle evriştirir.",
          metin: ["Bütün matrise süzgeç uygulayıp sonra yalnız köşegeni almak israftır; bu fonksiyon yalnız köşegeni hesaplar."],
          neZaman: "Kendi yenilik (novelty) çekirdeğinizi denerken ya da çok büyük matrislerde bellekten kazanmak için.",
          imza: ["data", "kernel", "*", "k=0", "mode='same'", "boundary='fill'", "fillvalue=0.0"],
          parametreler: [
            ["data", "ndarray [shape=(..., n_rows, n_cols)]", null, "", "Girdi matrisi, `(..., satır, sütun)`; seyrek dizi kabul edilmez."],
            ["kernel", "ndarray [shape=(m, m)] veya ndarray demeti [shape=((m1,), (m2,))]", null, "", "Kare matris, tek boyutlu dizi (`v @ v.T` sayılır) ya da `(u, v)` demeti."],
            ["k", "int", "0", "anahtar", "Hangi köşegen: 0 ana köşegen, pozitif üst, negatif alt."],
            ["mode", "{'same', 'valid', 'full'}", "'same'", "anahtar", "`\"same\"`, `\"valid\"` ya da `\"full\"`."],
            ["boundary", "str", "'fill'", "anahtar", "Sınır davranışı: `\"fill\"`, `\"symm\"`, `\"wrap\"` ya da bir `np.pad` modu."],
            ["fillvalue", "float", "0.0", "anahtar", "`\"fill\"` için dolgu değeri."]
          ],
          doner: "Köşegen boyunca tek boyutlu yanıt.",
          kod: String.raw`import librosa
import numpy as np

# İki farklı bölümden oluşan yapay benzerlik matrisi
R = np.zeros((20, 20))
R[:10, :10] = R[10:, 10:] = 1

isaret = np.sign(np.arange(-3.5, 4))         # 8'lik dama tahtası çekirdeği
egri = librosa.segment.diagonal_convolve(R, isaret)
print(egri.round(0))
print("en güçlü yer:", int(np.argmax(egri)))`,
          cikti: String.raw`[16.  9.  4.  1.  0.  0.  0.  2.  8. 18. 32. 18.  8.  2.  0.  0.  0.  1.
  4.  9.]
en güçlü yer: 10`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Ayrılabilir çekirdek", "Çekirdeği tek boyutlu dizi ya da demet olarak vermek hesabı belirgin biçimde ucuzlatır; dama tahtası çekirdeği böyle yazılabilir."]
          ],
          bkz: ["librosa.segment.recurrence_novelty", "librosa.segment.recurrence_matrix"],
          ara: "evrişim köşegen çekirdek"
        },
        {
          ad: "librosa.segment.recurrence_novelty",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Bölüm değişimlerinde tepe yapan yenilik eğrisini çıkarır (Foote yöntemi).",
          metin: ["Benzerlik matrisinde her bölüm köşegen üzerinde bir kare blok gibi durur. Dama tahtası desenli bir pencere köşegen boyunca kayar; iki bloğun birleştiği yerde desen tam oturur ve eğri tepe yapar."],
          neZaman: "Giriş, kıta, nakarat gibi bölümlerin sınırlarını bulurken.",
          imza: ["rec", "*", "n=33", "window=None", "var=0.5", "norm=1", "kernel=None", "clip=True", "exclude=False", "mode='same'", "boundary='fill'", "fillvalue=0.0"],
          parametreler: [
            ["rec", "ndarray [shape=(..., n_frames, n_frames)]", null, "", "Benzerlik matrisi, `(..., t, t)`; seyrek dizi kabul edilmez."],
            ["n", "int > 0", "33", "anahtar", "Dama tahtası çekirdeğinin boyu (kare). Büyüdükçe daha uzun bölümler aranır."],
            ["window", "pencere tanımı veya None", "None", "anahtar", "Çekirdeğin sönümlenmesi, ör. `\"gaussian\"`. `None` ise düz çekirdek."],
            ["var", "float > 0", "0.5", "anahtar", "`\"gaussian\"` için genişlik."],
            ["norm", "bool, float veya None", "1", "anahtar", "Çekirdek normalleştirmesi."],
            ["kernel", "ndarray veya demet", "None", "anahtar", "Hazır çekirdek. Verilirse `n`, `window`, `var` ve `norm` yok sayılır."],
            ["clip", "bool", "True", "anahtar", "`True` ise negatif değerler sıfırlanır."],
            ["exclude", "bool", "False", "anahtar", "`True` ise baştaki ve sondaki `n // 2` değer sıfırlanır."],
            ["mode", "{'same', 'valid', 'full'}", "'same'", "anahtar", "Evrişim kipi."],
            ["boundary", "str", "'fill'", "anahtar", "Sınır davranışı."],
            ["fillvalue", "float", "0.0", "anahtar", "Dolgu değeri."]
          ],
          doner: "`(..., t)` şeklinde yenilik eğrisi.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("nutcracker")
mfcc = librosa.feature.mfcc(y=y, sr=sr, hop_length=4096)
mfcc = librosa.util.normalize(mfcc[1:], axis=1)
R = librosa.segment.recurrence_matrix(mfcc, mode="affinity", self=True,
                                      full=True)
yeni = librosa.segment.recurrence_novelty(R, n=65, window="gaussian",
                                          exclude=True)
print(R.shape, yeni.shape)

fig, ax = plt.subplots(figsize=(7.2, 2.6))
t = librosa.times_like(yeni, sr=sr, hop_length=4096)
ax.plot(t, yeni)
tepe = librosa.util.peak_pick(yeni, pre_max=15, post_max=15, pre_avg=30,
                              post_avg=30, delta=0.02, wait=15)
ax.plot(t[tepe], yeni[tepe], "o")
ax.set(xlabel="saniye", ylabel="yenilik")
print("sınır adayları (sn):", t[tepe].round(1))
plt.show()`,
          cikti: String.raw`(646, 646) (646,)
sınır adayları (sn): [10.8 35.7 48.3 52.4 61.1 70.  81.4 90.8]`,
          sekil: [
            {
              ad: "segment-recurrence_novelty",
              en: 1080,
              boy: 390
            }
          ],
          notlar: ["Uzaklık matrisi değil **benzerlik** matrisi verin (`mode=\"affinity\"`); yoksa tepeler çukur olur."],
          ileri: [
            ["Ölçek seçimi", "`n`, aradığınız bölümün yarısı kadar süreye denk gelmeli: 0,19 saniyelik karelerle `n=65` yaklaşık 12 saniyelik bir penceredir. Birkaç ölçeği birlikte denemek alt bölüm ve ana bölümleri ayırt etmeyi sağlar."],
            ["Ne bulur, ne bulmaz", "Tını ya da armoni değişimini bulur. Art arda gelen iki özdeş kıtanın sınırını bulamaz, çünkü ikisi de aynı bloktadır; bunun için yineleme temelli yöntemler gerekir."],
            ["Kaynak", "Foote (2000), *Automatic audio segmentation using a measure of audio novelty*."]
          ],
          bkz: ["librosa.segment.recurrence_matrix", "librosa.segment.diagonal_convolve", "librosa.segment.agglomerative", "librosa.util.peak_pick"],
          ara: "yenilik foote bölüm sınırı novelty dama tahtası"
        },
        {
          ad: "librosa.segment.agglomerative",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Kaydı, içi birbirine benzeyen k ardışık bölüme ayırır.",
          metin: ["Başta her kare ayrı bir bölümdür. Birbirine en çok benzeyen iki komşu adım adım birleştirilir; istediğiniz sayıya inince durur."],
          neZaman: "Bölüm sayısını aşağı yukarı biliyorsanız ya da hızlı bir ilk bölütleme istiyorsanız.",
          imza: ["data", "k", "*", "clusterer=None", "axis=-1"],
          parametreler: [
            ["data", "ndarray", null, "", "Özellik matrisi."],
            ["k", "int > 0", null, "", "Üretilecek bölüm sayısı."],
            ["clusterer", "sklearn.cluster.AgglomerativeClustering", "None", "anahtar", "Kendi `AgglomerativeClustering` nesneniz."],
            ["axis", "int", "-1", "anahtar", "Zaman ekseni."]
          ],
          doner: "`(k,)` şeklinde sol sınırlar (kare numarası); ilki her zaman 0'dır.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("nutcracker")
kroma = librosa.feature.chroma_cqt(y=y, sr=sr, hop_length=2048)
sinir = librosa.segment.agglomerative(kroma, 8)
zaman = librosa.frames_to_time(sinir, sr=sr, hop_length=2048)
print("sınırlar (sn):", zaman.round(1))

fig, ax = plt.subplots()
librosa.display.specshow(kroma, sr=sr, hop_length=2048, x_axis="time",
                         y_axis="chroma", ax=ax)
ax.vlines(zaman, -0.5, 11.5, color="w", lw=2)
plt.show()`,
          cikti: "sınırlar (sn): [ 0.  16.1 41.9 61.1 69.7 81.5 94.3 97.6]",
          sekil: [
            {
              ad: "segment-agglomerative",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Sonuç kare numarasıdır; `frames_to_time`'a aynı `hop_length`'i verin."],
          ileri: [
            ["Ölçekleme", "Ward yöntemi Öklid uzaklığı kullanır: MFCC'nin ilk katsayısı gibi büyük değerli satırlar sonucu tek başına belirler. Satırları önce standartlaştırın."],
            ["`k`'yi bilmiyorsanız", "Birkaç `k` için bölüm içi değişintiyi hesaplayıp dirsek arayın ya da `recurrence_novelty` ile sınır sayısını veriye bırakın."]
          ],
          bkz: ["librosa.segment.subsegment", "librosa.segment.recurrence_novelty", "librosa.util.sync"],
          ara: "bölütleme kümeleme bölüm"
        },
        {
          ad: "librosa.segment.subsegment",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Var olan her bölümü kendi içinde daha küçük parçalara böler.",
          metin: ["Bir kitabı önce bölümlere, sonra her bölümü alt başlıklara ayırmak gibidir. Vuruşlarla kullanırsanız her vuruşu alt parçalara böler."],
          neZaman: "Vuruştan daha ince ama kareden daha anlamlı bir zaman ızgarası gerektiğinde.",
          imza: ["data", "frames", "*", "n_segments=4", "axis=-1"],
          parametreler: [
            ["data", "ndarray", null, "", "Kümelemede kullanılacak özellik matrisi."],
            ["frames", "ndarray [shape=(n_boundaries,)], dtype=int, negatif olmayan]", null, "", "Var olan sınırlar (kare)."],
            ["n_segments", "int > 0", "4", "anahtar", "Aralık başına en fazla parça sayısı."],
            ["axis", "int", "-1", "anahtar", "Zaman ekseni."]
          ],
          doner: "Alt bölüm sınırları (kare numarası).",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
kroma = librosa.feature.chroma_cqt(y=y, sr=sr)
_, vurus = librosa.beat.beat_track(y=y, sr=sr)
alt = librosa.segment.subsegment(kroma, vurus, n_segments=2)
print("vuruş:", vurus[:5])
print("alt  :", alt[:9])`,
          cikti: String.raw`vuruş: [18 33 48 61 74]
alt  : [ 0  9 18 24 33 38 48 59 61]`,
          sekil: [],
          notlar: ["Kare sayısı `n_segments`'ten az olan aralıklarda her kare ayrı bir parça olur."],
          ileri: [],
          bkz: ["librosa.segment.agglomerative", "librosa.beat.beat_track"],
          ara: "alt bölüm ince ızgara"
        }
      ]
    }
  ]
});
