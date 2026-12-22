/* Modül 14: Yardımcı araçlar */
REHBER.modul({
  no: 14,
  id: "util",
  ad: "Yardımcı araçlar",
  en: "Utilities",
  giris: ["Kütüphanenin iç aletleri. Günlük işte en çok `normalize`, `sync`, `frame`, `fix_length` ve `find_files` gerekir; kalanlar kendi algoritmanızı yazarken işe yarar.", "Bu modüldeki fonksiyonlar `librosa.util` altındadır."],
  bolumler: [
    {
      id: "numeric",
      ad: "Sayısal işlemler",
      en: "Numerical operations",
      giris: ["Normalleştirme, tepe bulma, maskeleme ve veri türü yardımcıları."],
      fonksiyonlar: [
        {
          ad: "librosa.util.align_samples",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Bir örnek sayısının başka bir hızda tam sayıya denk gelip gelmediğini denetler.",
          metin: ["512 örnek 44100 Hz'te kaç örnek eder? 22050 Hz'te tam 256. Peki 48000 → 22050? 235,2; tam değil. Akışta böyle bir küsurat her blokta birikerek kaymaya yol açar."],
          neZaman: "`librosa.stream` için blok boyu seçerken ya da kendi akış kodunuzu yazarken.",
          imza: ["n_samples", "*", "orig_sr", "target_sr=None", "error=False"],
          parametreler: [
            ["n_samples", "int > 0", null, "", "`orig_sr` hızındaki örnek sayısı."],
            ["orig_sr", "float > 0", null, "anahtar", "Kaynak hız."],
            ["target_sr", "float > 0", "None", "anahtar", "Hedef hız. `None` ise `orig_sr`."],
            ["error", "bool", "False", "anahtar", "`True` ise tam sayı çıkmadığında hata verir."]
          ],
          doner: "Karşılık gelen örnek sayısı ya da `None`.",
          kod: String.raw`import librosa

print(librosa.util.align_samples(512, orig_sr=44100, target_sr=22050))
print(librosa.util.align_samples(512, orig_sr=48000, target_sr=22050))
print(librosa.util.align_samples(320, orig_sr=48000, target_sr=22050))`,
          cikti: String.raw`256
None
147`,
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.stream", "librosa.resample"],
          ara: "akış blok hız tam sayı"
        },
        {
          ad: "librosa.util.localmax",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Dizideki yerel tepeleri işaretler.",
          metin: ["Bir dağ silsilesinde, iki yanından yüksek olan her noktaya bayrak diker."],
          neZaman: "Bir eğrinin bütün tepelerini süzmeden görmek istediğinizde; `plp` nabzından vuruş çıkarırken.",
          imza: ["x", "*", "axis=0"],
          parametreler: [
            ["x", "ndarray [shape=(d1,d2,...)]", null, "", "Girdi dizisi."],
            ["axis", "int", "0", "anahtar", "Tepelerin aranacağı eksen; varsayılan **0**'dır."]
          ],
          doner: "`x` ile aynı şekilde mantıksal dizi.",
          kod: String.raw`import librosa
import numpy as np

x = np.array([1, 0, 1, 2, -1, 0, -2, 1])
print(librosa.util.localmax(x))
print(np.flatnonzero(librosa.util.localmax(x)))`,
          cikti: String.raw`[False False False  True False  True False  True]
[3 5 7]`,
          sekil: [],
          notlar: ["Spektrogramda varsayılan eksen frekanstır. Zaman yönünde tepe için `axis=-1` yazın."],
          ileri: [
            ["Kenarlar ve düzlükler", "İlk eleman hiçbir zaman tepe sayılmaz, son eleman sayılabilir. Eşit değerli bir düzlükte yalnız ilk eleman işaretlenir."]
          ],
          bkz: ["librosa.util.localmin", "librosa.util.peak_pick", "librosa.beat.plp"],
          ara: "tepe yerel maksimum"
        },
        {
          ad: "librosa.util.localmin",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Dizideki yerel çukurları işaretler.",
          metin: ["`localmax`'ın tersidir: iki yanından alçak olan noktaları bulur."],
          neZaman: "Kesim için sessiz anları ararken; `onset_backtrack` bunu kullanır.",
          imza: ["x", "*", "axis=0"],
          parametreler: [
            ["x", "ndarray [shape=(d1,d2,...)]", null, "", "Girdi dizisi."],
            ["axis", "int", "0", "anahtar", "Çukurların aranacağı eksen; varsayılan **0**'dır."]
          ],
          doner: "`x` ile aynı şekilde mantıksal dizi.",
          kod: String.raw`import librosa
import numpy as np

x = np.array([1, 0, 1, 2, -1, 0, -2, 1])
print(np.flatnonzero(librosa.util.localmin(x)))`,
          cikti: "[1 4 6]",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.util.localmax", "librosa.onset.onset_backtrack"],
          ara: "çukur yerel minimum"
        },
        {
          ad: "librosa.util.peak_pick",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bir eğride \"gerçek\" tepeleri seçer; küçük kıpırtıları eler.",
          metin: ["Her tümsek dağ değildir. Bir noktanın tepe sayılması için üç koşul aranır: çevresinin en yükseği olmalı, çevre ortalamasını belli bir payla aşmalı ve bir önceki tepeye çok yakın olmamalı."],
          neZaman: "Onset, yenilik ya da kendi ürettiğiniz bir eğriden olay seçerken.",
          imza: ["x", "*", "pre_max", "post_max", "pre_avg", "post_avg", "delta", "wait", "sparse=True", "method='greedy'", "axis=-1"],
          parametreler: [
            ["x", "ndarray", null, "", "Girdi eğrisi."],
            ["pre_max", "int >= 0", null, "anahtar", "En büyük değerin aranacağı, öncedeki örnek sayısı."],
            ["post_max", "int >= 1", null, "anahtar", "En büyük değerin aranacağı, sonraki örnek sayısı (en az 1)."],
            ["pre_avg", "int >= 0", null, "anahtar", "Ortalamanın alınacağı, öncedeki örnek sayısı."],
            ["post_avg", "int >= 1", null, "anahtar", "Ortalamanın alınacağı, sonraki örnek sayısı (en az 1)."],
            ["delta", "float >= 0", null, "anahtar", "Ortalamanın ne kadar üstünde olması gerektiği."],
            ["wait", "int >= 0", null, "anahtar", "Bir tepeden sonra beklenecek örnek sayısı."],
            ["sparse", "bool", "True", "anahtar", "`True` konumlar, `False` mantıksal dizi."],
            ["method", "{'greedy', 'dp_count', 'dp_value'}", "'greedy'", "anahtar", "`\"greedy\"` ilk uygun tepeyi alır; `\"dp_count\"` tepe sayısını, `\"dp_value\"` tepe değerleri toplamını en büyükler."],
            ["axis", "int", "-1", "anahtar", "İşlemin uygulanacağı eksen."]
          ],
          doner: "Tepe konumları ya da mantıksal dizi.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
zarf = librosa.onset.onset_strength(y=y, sr=sr)
ayar = dict(pre_max=3, post_max=3, pre_avg=3, post_avg=5, delta=0.5, wait=10)
print("açgözlü:", librosa.util.peak_pick(zarf, **ayar)[:8])
print("dinamik:", librosa.util.peak_pick(zarf, method="dp_value", **ayar)[:8])`,
          cikti: String.raw`açgözlü: [  3  17  32  45  61  72  88 102]
dinamik: [ 11  26  48  61  72  88 102 130]`,
          sekil: [],
          notlar: ["Bütün pencere parametreleri zorunludur ve **kare** cinsindendir. `hop_length` değişince yeniden ayarlayın."],
          ileri: [
            ["`delta` ölçeğe bağlıdır", "Normalleştirilmemiş eğride aynı `delta` farklı kayıtlarda farklı davranır. Önce `librosa.util.normalize` uygulayın."],
            ["Dinamik programlama", "1.0'da eklendi. Açgözlü yöntem erken gelen zayıf bir tepeyi seçip hemen ardından gelen güçlüyü `wait` yüzünden kaçırabilir; `\"dp_value\"` bunu önler."]
          ],
          bkz: ["librosa.onset.onset_detect", "librosa.util.localmax", "librosa.util.normalize"],
          ara: "tepe seçme peak picking eşik"
        },
        {
          ad: "librosa.util.softmask",
          tur: "fonksiyon",
          etiket: [],
          ozet: "İki dizinin gücünü karşılaştırıp 0 ile 1 arasında yumuşak maske üretir.",
          metin: ["\"Bu nokta vokale mi, eşliğe mi ait?\" sorusuna evet/hayır yerine \"%80 vokal\" gibi bir yanıt verir. Keskin kesim yerine yumuşak geçiş, sesteki cızırtıyı azaltır."],
          neZaman: "Kaynak ayırma ve gürültü azaltmada spektrogramı maskelemek için.",
          imza: ["X", "X_ref", "*", "power=1", "split_zeros=False"],
          parametreler: [
            ["X", "ndarray", null, "", "Hedef bileşenin büyüklüğü; negatif olmayan."],
            ["X_ref", "ndarray", null, "", "Karşılaştırılan bileşen; aynı şekilde."],
            ["power", "sayı > 0 veya np.inf", "1", "anahtar", "Keskinlik. 2 Wiener süzgecine karşılık gelir, `np.inf` 0/1 maske verir."],
            ["split_zeros", "bool", "False", "anahtar", "`True` ise ikisi de sıfırsa 0.5, değilse 0 yazılır."]
          ],
          doner: "`X` ile aynı şekilde 0–1 arası maske.",
          kod: String.raw`import librosa
import numpy as np

hedef = np.array([4.0, 2.0, 1.0, 0.0])
diger = np.array([1.0, 2.0, 4.0, 0.0])
print("güç 1   :", librosa.util.softmask(hedef, diger))
print("güç 2   :", librosa.util.softmask(hedef, diger, power=2).round(3))
print("sert    :", librosa.util.softmask(hedef, diger, power=np.inf))`,
          cikti: String.raw`güç 1   : [0.8 0.5 0.2 0. ]
güç 2   : [0.941 0.5   0.059 0.   ]
sert    : [ True False False False]`,
          sekil: [],
          notlar: ["Maskeyi karmaşık STFT ile çarpın (`maske * D`); yalnız genlikle çarparsanız fazı kaybedersiniz."],
          ileri: [
            ["Tamamlayıcı maskeler", "`softmask(A, B) + softmask(B, A)` 1 eder, ama ikisinin de sıfır olduğu yerlerde 0 eder. Toplamın 1 kalması için iki çağrıda da `split_zeros=True` verin."]
          ],
          bkz: ["librosa.decompose.hpss", "librosa.decompose.nn_filter", "librosa.istft"],
          ara: "maske wiener kaynak ayırma"
        },
        {
          ad: "librosa.util.count_unique",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her satırda (ya da sütunda) kaç farklı değer olduğunu sayar.",
          metin: ["`np.unique` bütün diziye bakar; bu, eksen boyunca ayrı ayrı sayar."],
          neZaman: "Küme etiketlerinin çeşitliliğini ya da niceleme sonrası kaç basamak kullanıldığını denetlerken.",
          imza: ["data", "*", "axis=-1"],
          parametreler: [
            ["data", "ndarray", null, "", "Girdi dizisi."],
            ["axis", "int", "-1", "anahtar", "İşlemin uygulanacağı eksen."]
          ],
          doner: "Girdiden bir boyut eksik tamsayı dizi.",
          kod: String.raw`import librosa
import numpy as np

x = np.array([[1, 1, 2, 3],
              [5, 5, 5, 5]])
print(librosa.util.count_unique(x, axis=1))`,
          cikti: "[3 1]",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.util.is_unique"],
          ara: "benzersiz sayma"
        },
        {
          ad: "librosa.util.is_unique",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her satırdaki (ya da sütundaki) değerlerin hepsi farklı mı, denetler.",
          metin: ["Yinelenen eleman varsa `False` verir."],
          neZaman: "Eşleşme listesinde aynı hedefin iki kez seçilip seçilmediğini denetlerken.",
          imza: ["data", "*", "axis=-1"],
          parametreler: [
            ["data", "ndarray", null, "", "Girdi dizisi."],
            ["axis", "int", "-1", "anahtar", "İşlemin uygulanacağı eksen."]
          ],
          doner: "Girdiden bir boyut eksik mantıksal dizi.",
          kod: String.raw`import librosa
import numpy as np

x = np.array([[1, 2, 3, 4],
              [1, 2, 2, 4]])
print(librosa.util.is_unique(x, axis=1))`,
          cikti: "[ True False]",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.util.count_unique", "librosa.util.match_events"],
          ara: "benzersiz denetim"
        },
        {
          ad: "librosa.util.nnls",
          tur: "fonksiyon",
          etiket: [],
          ozet: "`A @ X ≈ B` denklemini, X'te negatif değere izin vermeden çözer.",
          metin: ["Elinizde kalıplar (A) ve karışım (B) var; \"hangi kalıptan ne kadar?\" diye soruyorsunuz. Enerji negatif olamayacağı için yanıtın da negatif olmaması istenir."],
          neZaman: "Hazır şablonlarla etkinleşme bulurken; `mel_to_stft` bunu kullanır.",
          imza: ["A", "B", "**kwargs"],
          parametreler: [
            ["A", "ndarray [shape=(m, n)]", null, "", "Taban (kalıp) matrisi, `(m, n)`."],
            ["B", "ndarray [shape=(..., m, N)]", null, "", "Hedef, `(..., m, N)`."],
            ["**kwargs", "", null, "", "`scipy.optimize.fmin_l_bfgs_b`'ye iletilir."]
          ],
          doner: "`(..., n, N)` şeklinde negatif olmayan çözüm.",
          kod: String.raw`import librosa
import numpy as np

A = np.array([[1.0, 0.5], [0.0, 1.0], [1.0, 0.0]])
X = np.array([[2.0, 0.0, 1.0], [0.0, 3.0, 1.0]])
B = A @ X
print(librosa.util.nnls(A, B).round(3))`,
          cikti: String.raw`[[2. 0. 1.]
 [0. 3. 1.]]`,
          sekil: [],
          notlar: [],
          ileri: [
            ["SciPy'den farkı", "`scipy.optimize.nnls` tek sütun çözer; bu, bütün sütunları birlikte yaklaşık olarak çözer ve büyük spektrogramlarda çok daha hızlıdır. Kesin aktif küme çözümü değil, yinelemeli bir yaklaşımdır."]
          ],
          bkz: ["librosa.feature.inverse.mel_to_stft", "librosa.decompose.decompose"],
          ara: "negatif olmayan en küçük kareler"
        },
        {
          ad: "librosa.util.cyclic_gradient",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Başı sonuna bağlı (döngüsel) bir dizinin türevini alır.",
          metin: ["Saat kadranında 23 ile 0 komşudur. Sıradan türev bunu bilmez ve uçlarda hata yapar; bu fonksiyon uçları birbirine bağlar."],
          neZaman: "Faz ya da kroma gibi çember üzerinde tanımlı verilerde.",
          imza: ["data", "*", "edge_order=1", "axis=-1"],
          parametreler: [
            ["data", "ndarray", null, "", "Girdi dizisi."],
            ["edge_order", "{1, 2}", "1", "anahtar", "Uç farkının derecesi (1 ya da 2)."],
            ["axis", "int", "-1", "anahtar", "İşlemin uygulanacağı eksen."]
          ],
          doner: "Girdiyle aynı şekilde türev.",
          kod: String.raw`import librosa
import numpy as np

x = np.linspace(0, 2 * np.pi, 8, endpoint=False)
print("döngüsel :", librosa.util.cyclic_gradient(np.sin(x)).round(2))
print("np.gradient:", np.gradient(np.sin(x)).round(2))`,
          cikti: String.raw`döngüsel : [ 0.71  0.5   0.   -0.5  -0.71 -0.5  -0.    0.5 ]
np.gradient: [ 0.71  0.5   0.   -0.5  -0.71 -0.5  -0.    0.29]`,
          sekil: [],
          notlar: ["Sonuç örnek başına değişimdir; fiziksel birim için adım aralığına bölün."],
          ileri: [],
          bkz: ["librosa.feature.delta"],
          ara: "türev döngüsel periyodik"
        },
        {
          ad: "librosa.util.dtype_c2r",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Karmaşık veri türünün gerçel karşılığını verir.",
          metin: ["`complex64` → `float32`. Duyarlığı ve bellek kullanımını korumak için gereklidir."],
          neZaman: "Karmaşık veriden gerçel dizi ayırırken.",
          imza: ["d", "*", "default=np.float32"],
          parametreler: [
            ["d", "np.dtype", null, "", "Karmaşık veri türü. Zaten gerçelse aynen döner."],
            ["default", "np.dtype", "np.float32", "anahtar", "Tür tanınmazsa dönecek değer."]
          ],
          doner: "NumPy veri türü.",
          kod: String.raw`import librosa
import numpy as np

print(librosa.util.dtype_c2r(np.complex64), librosa.util.dtype_c2r(np.complex128))`,
          cikti: "float32 float64",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.util.dtype_r2c"],
          ara: "veri türü karmaşık gerçel"
        },
        {
          ad: "librosa.util.dtype_r2c",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Gerçel veri türünün karmaşık karşılığını verir.",
          metin: ["`float32` → `complex64`."],
          neZaman: "Kendi dönüşümünüzde çıktı dizisini önceden ayırırken; `stft(out=...)` için tür seçerken.",
          imza: ["d", "*", "default=np.complex64"],
          parametreler: [
            ["d", "np.dtype", null, "", "Gerçel veri türü. Zaten karmaşıksa aynen döner."],
            ["default", "np.dtype", "np.complex64", "anahtar", "Tür tanınmazsa dönecek değer."]
          ],
          doner: "NumPy veri türü.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet")
tur = librosa.util.dtype_r2c(y.dtype)
cikti = np.empty((1025, 230), dtype=tur, order="F")
D = librosa.stft(y, out=cikti)
print(tur, np.shares_memory(D, cikti))`,
          cikti: "complex64 True",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.util.dtype_c2r", "librosa.stft"],
          ara: "veri türü karmaşık"
        },
        {
          ad: "librosa.util.buf_to_float",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Tamsayı ses verisini −1 ile 1 arasındaki kayan noktalı sayılara çevirir.",
          metin: ["WAV dosyası sesi −32768 ile 32767 arasında tamsayı olarak saklar; librosa ise −1 ile 1 arasını bekler."],
          neZaman: "`scipy.io.wavfile` ya da mikrofon kitaplığından ham `int16` veri aldığınızda.",
          imza: ["x", "*", "n_bytes=2", "dtype=np.float32"],
          parametreler: [
            ["x", "ndarray [dtype=int]", null, "", "Tamsayı veri."],
            ["n_bytes", "int [1, 2, 4]", "2", "anahtar", "Örnek başına bayt: `int16` için 2, `int32` için 4."],
            ["dtype", "sayısal tür", "np.float32", "anahtar", "Çıktı veri türü."]
          ],
          doner: "[−1, 1) aralığında kayan noktalı dizi.",
          kod: String.raw`import librosa
import numpy as np

ham = np.array([0, 16384, 32767, -32768], dtype=np.int16)
x = librosa.util.buf_to_float(ham, n_bytes=2)
print(x, x.dtype)`,
          cikti: "[ 0.         0.5        0.9999695 -1.       ] float32",
          sekil: [],
          notlar: ["`n_bytes` verinin gerçek türüyle eşleşmeli; `int32` veriye 2 yazarsanız değerler 65536 kat büyük çıkar."],
          ileri: [
            ["Eksen düzeni", "`scipy.io.wavfile` stereo veriyi `(n, 2)` verir. Librosa'ya vermeden önce devriğini (`x.T`) alın."]
          ],
          bkz: ["librosa.util.valid_audio", "librosa.load"],
          ara: "int16 pcm wav dönüştürme"
        },
        {
          ad: "librosa.util.tiny",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Verinin türünde kullanılabilir en küçük pozitif sayıyı verir.",
          metin: ["Sıfıra bölmemek için paydaya eklenecek \"neredeyse sıfır\"dır."],
          neZaman: "Kendi normalleştirme kodunuzda payda koruması için.",
          imza: ["x"],
          parametreler: [
            ["x", "sayı (gerçel veya karmaşık) veya ndarray", null, "", "Yalnız veri türüne bakılacak sayı ya da dizi."]
          ],
          doner: "En küçük pozitif normal sayı. Tamsayı girdide `float32`'ninki döner.",
          kod: String.raw`import librosa
import numpy as np

print(librosa.util.tiny(np.float32(1)), librosa.util.tiny(np.float64(1)))`,
          cikti: "1.1754944e-38 2.2250738585072014e-308",
          sekil: [],
          notlar: [],
          ileri: [
            ["`np.finfo.eps` değildir", "`eps` 1 ile bir sonraki sayı arasındaki farktır (≈1e-7), `tiny` ise taşmadan yazılabilen en küçük değerdir (≈1e-38). Logaritma öncesi `tiny` eklemek −380 dB'lik tabanlar üretir; orada `amin` gibi daha büyük bir eşik gerekir."]
          ],
          bkz: ["librosa.util.normalize"],
          ara: "epsilon alt sınır"
        },
        {
          ad: "librosa.util.abs2",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Mutlak değerin karesini hızlıca hesaplar.",
          metin: ["Karmaşık sayının büyüklüğünü bulmak için kök alınır, sonra karesi istenirse o kök boşa gider. `abs2` kökü hiç almaz."],
          neZaman: "STFT'den güç spektrogramı üretirken.",
          imza: ["x", "dtype=None"],
          parametreler: [
            ["x", "ndarray veya skaler (gerçel veya karmaşık)", null, "", "Gerçel ya da karmaşık girdi."],
            ["dtype", "np.dtype", "None", "", "İstenirse çıktı türü."]
          ],
          doner: "Gerçel güç değerleri; `x` ile aynı şekilde.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet")
D = librosa.stft(y)
P = librosa.util.abs2(D)
print(P.shape, P.dtype, np.allclose(P, np.abs(D) ** 2))`,
          cikti: "(1025, 230) float32 True",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.stft", "librosa.power_to_db", "librosa.util.phasor"],
          ara: "güç kare genlik"
        },
        {
          ad: "librosa.util.phasor",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Açılardan birim karmaşık sayılar üretir.",
          metin: ["Saatin akrebini düşünün: açıyı verirsiniz, ucunun koordinatını alırsınız."],
          neZaman: "Genlik ve fazı ayrı işledikten sonra karmaşık STFT'yi yeniden kurarken.",
          imza: ["angles", "*", "mag=None"],
          parametreler: [
            ["angles", "ndarray veya skaler (gerçel)", null, "", "Açılar (radyan)."],
            ["mag", "ndarray veya skaler", "None", "anahtar", "İsteğe bağlı büyüklükler."]
          ],
          doner: "Karmaşık sayı ya da dizi.",
          kod: String.raw`import librosa
import numpy as np

print(librosa.util.phasor(np.array([0, np.pi / 2, np.pi])).round(3))

y, sr = librosa.loadx("trumpet")
D = librosa.stft(y)
D2 = librosa.util.phasor(np.angle(D), mag=np.abs(D))
print(np.allclose(D, D2, atol=1e-4))`,
          cikti: String.raw`[ 1.+0.j  0.+1.j -1.+0.j]
True`,
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.magphase", "librosa.util.abs2"],
          ara: "faz karmaşık euler"
        },
        {
          ad: "librosa.util.sync",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Özellik matrisini verdiğiniz sınırlar arasında özetler (vuruşa eşleme).",
          metin: ["Saniyede 43 kare yerine vuruş başına tek sütun elde edersiniz. Hem tempo farkından kurtulursunuz hem veri küçülür hem de sonuç müzikal olarak anlamlı olur."],
          neZaman: "Yapı analizi, akor tanıma ve cover eşleştirmeden önce.",
          imza: ["data", "idx", "*", "aggregate=None", "pad=True", "axis=-1"],
          parametreler: [
            ["data", "ndarray", null, "", "Özellik matrisi."],
            ["idx", "int ya da slice dizisi", null, "", "Artan sınır numaraları ya da dilim listesi."],
            ["aggregate", "fonksiyon", "None", "anahtar", "Özetleme fonksiyonu. `np.median` geçici gürültüye dayanıklıdır."],
            ["pad", "bool", "True", "anahtar", "`True` ise baştan ilk sınıra ve son sınırdan sona kadar olan bölümler de eklenir."],
            ["axis", "int", "-1", "anahtar", "Özetlemenin yapılacağı eksen."]
          ],
          doner: "Seçilen ekseni aralık sayısına inmiş dizi.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("choice", duration=12)
kroma = librosa.feature.chroma_cqt(y=y, sr=sr)
_, vurus = librosa.beat.beat_track(y=y, sr=sr)
Kv = librosa.util.sync(kroma, vurus, aggregate=np.median)
print(kroma.shape, "->", Kv.shape, "|", len(vurus), "vuruş")

sinir = librosa.util.fix_frames(vurus)       # başa 0 ekler: sütun sayısı tutar
zaman = librosa.frames_to_time(sinir, sr=sr)
fig, ax = plt.subplots(2, 1, sharex=True, figsize=(7.2, 4.4))
librosa.display.specshow(kroma, sr=sr, y_axis="chroma", x_axis="time", ax=ax[0])
librosa.display.specshow(Kv, y_axis="chroma", x_axis="time",
                         x_coords=zaman, ax=ax[1])
ax[0].label_outer()
plt.show()`,
          cikti: "(12, 517) -> (12, 14) | 13 vuruş",
          sekil: [
            {
              ad: "util-sync",
              en: 1080,
              boy: 660
            }
          ],
          notlar: ["`pad=True` iken sütun sayısı vuruş sayısından bir fazladır. Zaman eksenini `librosa.util.fix_frames(vurus)` ile kurun; başa 0 eklenince boylar tutar.", "Vuruşlar ile özellik aynı `hop_length`'i kullanmalı."],
          ileri: [
            ["Normalleştirme sırası", "Sütunları normalleştirilmiş kromanın ortalaması normalleştirilmiş değildir. Kosinüs uzaklığı kullanacaksanız eşlemeden sonra yeniden normalleştirin."]
          ],
          bkz: ["librosa.util.fix_frames", "librosa.beat.beat_track", "librosa.segment.recurrence_matrix"],
          ara: "vuruşa eşleme senkron beat sync özetleme"
        },
        {
          ad: "librosa.util.interp_broadcast",
          tur: "fonksiyon",
          etiket: ["yeni10"],
          ozet: "Farklı ızgaralardaki iki diziyi ortak ızgaraya taşıyıp birleştirir.",
          metin: ["Biri 100, 200, 300 Hz'te, öteki 150, 250 Hz'te örneklenmiş iki eğriyi çarpmadan önce aynı noktalarda okumanız gerekir."],
          neZaman: "Fourier ve otokorelasyon tempogramlarını birleştirirken; `hybrid_tempogram` benzeri özel temsiller üretirken.",
          imza: ["*", "x1", "x1_pos", "x2", "x2_pos", "interp_pos=None", "op=np.multiply", "kind='linear'", "fill_value=0", "axis=-2"],
          parametreler: [
            ["x1", "ndarray", null, "anahtar", "Birinci dizi."],
            ["x1_pos", "ndarray", null, "anahtar", "Birinci dizinin konumları."],
            ["x2", "ndarray", null, "anahtar", "İkinci dizi."],
            ["x2_pos", "ndarray", null, "anahtar", "İkinci dizinin konumları."],
            ["interp_pos", "ndarray", "None", "anahtar", "Ortak ızgara. `None` ise `x1_pos`."],
            ["op", "fonksiyon", "np.multiply", "anahtar", "Birleştirme işlemi. `None` ise iki dizi ayrı ayrı döner."],
            ["kind", "str", "'linear'", "anahtar", "Ara değerleme türü."],
            ["fill_value", "float", "0", "anahtar", "Aralık dışı değer."],
            ["axis", "int", "-2", "anahtar", "Ara değerlemenin yapılacağı eksen."]
          ],
          doner: "Birleşik dizi ya da `op=None` ise `(y1, y2)`.",
          kod: String.raw`import librosa
import numpy as np

a = np.array([1.0, 2.0, 3.0, 4.0])
b = np.array([10.0, 30.0])
print(librosa.util.interp_broadcast(x1=a, x1_pos=np.arange(4),
                                    x2=b, x2_pos=np.array([0, 3]), axis=0))`,
          cikti: "[ 10.          33.33333333  70.         120.        ]",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.feature.hybrid_tempogram", "librosa.interp_frequency"],
          ara: "ara değer birleştirme"
        },
        {
          ad: "librosa.util.axis_sort",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Satırları ya da sütunları tepe değerlerinin yerine göre sıralar.",
          metin: ["NMF bileşenleri rastgele sırada çıkar; pesten tize dizmek onları okunur yapar."],
          neZaman: "Bileşen matrisini çizmeden önce düzenlerken.",
          imza: ["S", "*", "axis=-1", "index=False", "value=None"],
          parametreler: [
            ["S", "ndarray [shape=(d, n)]", null, "", "İki boyutlu dizi."],
            ["axis", "int", "-1", "anahtar", "`-1` sütunları, `0` satırları sıralar."],
            ["index", "bool", "False", "anahtar", "`True` ise sıralama dizini de döner."],
            ["value", "fonksiyon", "None", "anahtar", "Sıralama ölçütü. `None` ise `np.argmax`."]
          ],
          doner: "Sıralı dizi; `index=True` ise `(dizi, sıra)`.",
          kod: String.raw`import librosa
import numpy as np

W = np.array([[0, 5, 1],
              [1, 0, 7],
              [9, 1, 0]])
sirali, sira = librosa.util.axis_sort(W, index=True)
print(sirali)
print("yeni sıra:", sira)`,
          cikti: String.raw`[[5 1 0]
 [0 7 1]
 [1 0 9]]
yeni sıra: [1 2 0]`,
          sekil: [],
          notlar: ["NMF'de aynı sırayı etkinleşmelere de uygulayın: `H[sira]`."],
          ileri: [],
          bkz: ["librosa.decompose.decompose"],
          ara: "sıralama bileşen düzenleme"
        },
        {
          ad: "librosa.util.normalize",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sütunları (ya da satırları) aynı büyüklüğe getirir.",
          metin: ["Fısıltı ile bağırışı aynı ses düzeyine getirip yalnız *biçimlerini* karşılaştırmak gibidir."],
          neZaman: "Uzaklık hesaplamadan önce, kroma sütunlarında ya da sesi tepe değerine göre ölçeklerken.",
          imza: ["S", "*", "norm=np.inf", "axis=0", "threshold=None", "fill=None"],
          parametreler: [
            ["S", "ndarray", null, "", "Girdi dizisi."],
            ["norm", "{np.inf, -np.inf, 0, float > 0, None}", "np.inf", "anahtar", "`np.inf` tepe değeri, `1` toplam, `2` Öklid boyu, `0` sıfır olmayan sayısı, `None` işlem yapmaz."],
            ["axis", "int", "0", "anahtar", "Normalleştirmenin yapılacağı eksen; varsayılan **0** (her sütun ayrı)."],
            ["threshold", "sayı > 0", "None", "anahtar", "Boyu bundan küçük sütunlar normalleştirilmez."],
            ["fill", "None veya bool", "None", "anahtar", "Küçük sütunlar için: `None` olduğu gibi bırakır, `False` sıfırlar, `True` düz doldurur."]
          ],
          doner: "Girdiyle aynı şekilde dizi.",
          kod: String.raw`import librosa
import numpy as np

S = np.array([[3.0, 0.0], [4.0, 0.0]])
print("tepe :", librosa.util.normalize(S)[:, 0])
print("L2   :", librosa.util.normalize(S, norm=2)[:, 0])
print("boş sütun, fill=True:", librosa.util.normalize(S, norm=2, fill=True)[:, 1])

y, sr = librosa.loadx("trumpet")
print("ses tepe:", np.abs(librosa.util.normalize(y)).max())`,
          cikti: String.raw`tepe : [0.75 1.  ]
L2   : [0.6 0.8]
boş sütun, fill=True: [0.70710678 0.70710678]
ses tepe: 1.0`,
          sekil: [],
          notlar: ["Çok kanallı sesi `(2, n)` normalleştirirken varsayılan eksen kanalları kendi aralarında ölçekler ve sesi bozar. `axis=-1` yazın."],
          ileri: [
            ["`NaN` hata verir", "Sonlu olmayan değer içeren dizi reddedilir. `pyin` çıktısını normalleştirecekseniz önce `NaN`'ları doldurun."],
            ["Z-puanı değildir", "Ortalama çıkarmaz. Makine öğrenmesi için standartlaştırma gerekiyorsa `sklearn.preprocessing.StandardScaler` kullanın ve yalnız eğitim kümesinde uydurun."]
          ],
          bkz: ["librosa.util.sync", "librosa.util.softmask", "librosa.util.tiny"],
          ara: "normalleştirme ölçekleme norm"
        },
        {
          ad: "librosa.util.sparsify_rows",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her satırdaki en önemsiz değerleri atıp seyrek matris üretir.",
          metin: ["Satırdaki toplam büyüklüğün yalnız yüzde birini oluşturan küçük sayıları silmek, sonucu neredeyse hiç değiştirmeden işlemi hızlandırır."],
          neZaman: "Kendi filtre bankanızı büyük spektrogramlarla çarparken; CQT içeride bunu kullanır.",
          imza: ["x", "*", "quantile=0.01", "dtype=None"],
          parametreler: [
            ["x", "ndarray [ndim <= 2]", null, "", "En çok iki boyutlu dizi."],
            ["quantile", "float, [0, 1.0)", "0.01", "anahtar", "Satır başına atılacak büyüklük oranı."],
            ["dtype", "np.dtype", "None", "anahtar", "Çıktı veri türü. `None` ise `x`'inki."]
          ],
          doner: "`scipy.sparse.csr_array`.",
          kod: String.raw`import librosa
import numpy as np

x = np.hanning(64)[None, :]
s = librosa.util.sparsify_rows(x, quantile=0.05)
print(type(s).__name__, s.shape, "dolu:", s.nnz, "/", x.size)`,
          cikti: "csr_array (1, 64) dolu: 44 / 64",
          sekil: [],
          notlar: ["Seyrek dizilerde matris çarpımı `@` iledir; `*` eleman eleman çarpar."],
          ileri: [],
          bkz: ["librosa.cqt"],
          ara: "seyrek sparse hız"
        }
      ]
    },
    {
      id: "array",
      ad: "Dizi şekli",
      en: "Array shape manipulation",
      giris: ["Çerçeveleme, doldurma, kesme ve boyut ekleme."],
      fonksiyonlar: [
        {
          ad: "librosa.util.frame",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Diziyi örtüşen çerçevelere böler; kopya oluşturmaz.",
          metin: ["Uzun bir şerit üzerinde pencereyi kaydırıp her durakta gördüğünüzü yan yana dizersiniz. Kısa süreli bütün analizlerin temelinde bu işlem vardır."],
          neZaman: "Kendi kare kare özelliğinizi yazarken.",
          imza: ["x", "*", "frame_length", "hop_length", "axis=-1", "writeable=False", "subok=False"],
          parametreler: [
            ["x", "ndarray", null, "", "Girdi dizisi."],
            ["frame_length", "int > 0", null, "anahtar", "Çerçeve uzunluğu (örnek)."],
            ["hop_length", "int > 0", null, "anahtar", "Çerçeveler arası adım."],
            ["axis", "int", "-1", "anahtar", "Çerçevelenecek eksen. `-1` ile çerçeveler sütun, `0` ile satır olur."],
            ["writeable", "bool", "False", "anahtar", "`True` ise görünüme yazılabilir ve özgün dizi de değişir."],
            ["subok", "bool", "False", "anahtar", "`True` ise alt sınıflar korunur."]
          ],
          doner: "`(..., frame_length, kare)` şeklinde **görünüm** (kopya değil).",
          kod: String.raw`import librosa
import numpy as np

x = np.arange(7)
print(librosa.util.frame(x, frame_length=3, hop_length=2))

# Kendi özelliğiniz: kare başına tepe değeri
y, sr = librosa.loadx("trumpet")
kareler = librosa.util.frame(y, frame_length=2048, hop_length=512)
print(kareler.shape, np.abs(kareler).max(axis=0).shape)`,
          cikti: String.raw`[[0 2 4]
 [1 3 5]
 [2 4 6]]
(2048, 226) (226,)`,
          sekil: [],
          notlar: ["Sinyal kısaysa `ParameterShapeError` alırsınız. Sondaki eksik çerçeve sessizce atılır."],
          ileri: [
            ["`stft` ile hizalama", "`frame` ortalama yapmaz. `center=True` özelliklerle kare kare eşleşmesi için önce `np.pad(y, 2048 // 2)` uygulayın."],
            ["Belleğin birden dolması", "Görünüm bedavadır ama üzerinde `kareler * pencere` gibi bir işlem yaptığınız anda örtüşme oranı kadar (burada 4 kat) büyük yeni dizi oluşur."]
          ],
          bkz: ["librosa.util.fix_length", "librosa.stft"],
          ara: "çerçeve pencere kare bölme"
        },
        {
          ad: "librosa.util.pad_center",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Diziyi ortalayarak istenen uzunluğa doldurur.",
          metin: ["`str.center` gibidir: metni ortaya alır, iki yanını boşlukla doldurur."],
          neZaman: "Kısa bir pencereyi `n_fft` uzunluğuna getirirken.",
          imza: ["data", "*", "size", "axis=-1", "**kwargs"],
          parametreler: [
            ["data", "ndarray", null, "", "Girdi dizisi."],
            ["size", "int >= len(data)", null, "anahtar", "Hedef uzunluk; veriden kısa olamaz."],
            ["axis", "int", "-1", "anahtar", "İşlemin uygulanacağı eksen."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`np.pad`'e iletilir (`mode`, `constant_values`)."]
          ],
          doner: "Doldurulmuş dizi.",
          kod: String.raw`import librosa
import numpy as np

print(librosa.util.pad_center(np.ones(3), size=8))
print(librosa.util.pad_center(np.arange(1, 4), size=7, mode="reflect"))`,
          cikti: String.raw`[0. 0. 1. 1. 1. 0. 0. 0.]
[3 2 1 2 3 2 1]`,
          sekil: [],
          notlar: ["Kısaltmaz: hedef uzunluk veriden küçükse hata verir."],
          ileri: [],
          bkz: ["librosa.util.fix_length", "librosa.stft"],
          ara: "doldurma ortalama padding"
        },
        {
          ad: "librosa.util.expand_to",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Diziye, yayın (broadcast) için uzunluğu 1 olan boyutlar ekler.",
          metin: ["Üç satırlık bir ağırlık listesini `(kanal, 3, kare)` matrisiyle çarpabilmek için ona yer tutucu boyutlar gerekir."],
          neZaman: "Çok kanallı spektrogramlarda satır ağırlığı uygularken.",
          imza: ["x", "*", "ndim", "axes"],
          parametreler: [
            ["x", "ndarray", null, "", "Girdi dizisi."],
            ["ndim", "int", null, "anahtar", "Hedef boyut sayısı."],
            ["axes", "int veya slice", null, "anahtar", "`x`'in eksenlerinin hedefte nereye konacağı."]
          ],
          doner: "`ndim` boyutlu görünüm.",
          kod: String.raw`import librosa
import numpy as np

agirlik = np.array([1.0, 0.5, 0.25])
S = np.ones((2, 3, 4))                       # (kanal, frekans, kare)
w = librosa.util.expand_to(agirlik, ndim=3, axes=-2)
print(w.shape, (S * w).shape)`,
          cikti: "(1, 3, 1) (2, 3, 4)",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.util.stack"],
          ara: "boyut ekleme broadcast"
        },
        {
          ad: "librosa.util.fix_length",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Diziyi tam istediğiniz uzunluğa getirir: uzunsa keser, kısaysa sıfırla doldurur.",
          metin: ["Boyları birkaç örnek farklı iki sinyali toplamaya çalışıp hata aldıysanız çözüm budur."],
          neZaman: "Derin öğrenmede sabit boylu girdi hazırlarken ya da sinyal boylarını eşitlerken.",
          imza: ["data", "*", "size", "axis=-1", "**kwargs"],
          parametreler: [
            ["data", "ndarray", null, "", "Girdi dizisi."],
            ["size", "int >= 0", null, "anahtar", "Hedef uzunluk."],
            ["axis", "int, <= data.ndim", "-1", "anahtar", "İşlemin uygulanacağı eksen."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`np.pad`'e iletilir."]
          ],
          doner: "Hedef uzunlukta dizi.",
          kod: String.raw`import librosa
import numpy as np

x = np.arange(5)
print(librosa.util.fix_length(x, size=8))
print(librosa.util.fix_length(x, size=3))
print(librosa.util.fix_length(x, size=8, mode="edge"))`,
          cikti: String.raw`[0 1 2 3 4 0 0 0]
[0 1 2]
[0 1 2 3 4 4 4 4]`,
          sekil: [],
          notlar: ["`size` yalnız adıyla verilir: `fix_length(x, 8)` hata verir. 0.10 öncesi kodlarda bu yazım yaygındır."],
          ileri: [
            ["Modele sıfır öğretmek", "Çok sıfır doldurulan örneklerde model \"sessizlik uzunluğu\"nu ipucu olarak öğrenebilir. Yineleyerek doldurma (`mode=\"wrap\"`) ya da maske kullanmayı düşünün."]
          ],
          bkz: ["librosa.util.pad_center", "librosa.util.fix_frames", "librosa.istft"],
          ara: "uzunluk eşitleme kesme doldurma sabit boy"
        },
        {
          ad: "librosa.util.fix_frames",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Kare listesini belirli sınırlar içine alır ve isteğe göre uçları ekler.",
          metin: ["Vuruş listesi 0'dan başlamaz ve sonda bitmez. Bu fonksiyon başı ve sonu ekleyip listeyi eksiksiz hale getirir."],
          neZaman: "`librosa.util.sync` çıktısının zaman eksenini kurarken.",
          imza: ["frames", "*", "x_min=0", "x_max=None", "pad=True"],
          parametreler: [
            ["frames", "ndarray [shape=(n_frames,)]", null, "", "Negatif olmayan kare numaraları."],
            ["x_min", "int >= 0 veya None", "0", "anahtar", "En küçük kare. `None` alt sınırı kaldırır."],
            ["x_max", "int >= 0 veya None", "None", "anahtar", "En büyük kare. `None` üst sınırı kaldırır."],
            ["pad", "bool", "True", "anahtar", "`True` ise `x_min` ve `x_max` listeye eklenir."]
          ],
          doner: "Sıralı tamsayı dizi.",
          kod: String.raw`import librosa
import numpy as np

vurus = np.array([5, 20, 35, 50])
print(librosa.util.fix_frames(vurus, x_min=0, x_max=60))
print(librosa.util.fix_frames(vurus, x_min=10, x_max=40, pad=False))`,
          cikti: String.raw`[ 0  5 20 35 50 60]
[20 35]`,
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.util.sync", "librosa.beat.beat_track"],
          ara: "sınır kare ekleme"
        },
        {
          ad: "librosa.util.index_to_slice",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sınır listesini Python dilimlerine çevirir.",
          metin: ["`[10, 20, 30]` sınırlarını `10:20` ve `20:30` dilimleri yapar."],
          neZaman: "Bölümler üzerinde döngü kurarken.",
          imza: ["idx", "*", "idx_min=None", "idx_max=None", "step=None", "pad=True"],
          parametreler: [
            ["idx", "liste benzeri", null, "", "Sınır numaraları listesi."],
            ["idx_min", "None veya int", "None", "anahtar", "En küçük sınır."],
            ["idx_max", "None veya int", "None", "anahtar", "En büyük sınır."],
            ["step", "None veya int", "None", "anahtar", "Dilim adımı."],
            ["pad", "bool", "True", "anahtar", "`True` ise `idx_min` ve `idx_max` uçlara eklenir."]
          ],
          doner: "`slice` nesnelerinden oluşan liste.",
          kod: String.raw`import librosa

for d in librosa.util.index_to_slice([10, 20, 30], idx_min=0, idx_max=40):
    print(d)`,
          cikti: String.raw`slice(np.int64(0), np.int64(10), None)
slice(np.int64(10), np.int64(20), None)
slice(np.int64(20), np.int64(30), None)
slice(np.int64(30), np.int64(40), None)`,
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.util.sync", "librosa.util.fix_frames"],
          ara: "dilim slice sınır"
        },
        {
          ad: "librosa.util.stack",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Dizileri yeni bir eksende üst üste koyar ve belleği bitişik tutar.",
          metin: ["`np.stack` gibidir. Farkı, mono sesleri çok kanallı yaparken her kanalın bellekte librosa'nın sevdiği düzende durmasıdır."],
          neZaman: "Birkaç mono sesi elle `(kanal, n)` yaparken.",
          imza: ["arrays", "*", "axis=0"],
          parametreler: [
            ["arrays", "list", null, "", "Aynı şekildeki dizilerin listesi."],
            ["axis", "int", "0", "anahtar", "Yeni eksenin yeri."]
          ],
          doner: "Üst üste konmuş dizi.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
iki = librosa.util.stack([y, 0.5 * y], axis=0)
print(iki.shape, "F-bitişik:", iki.flags["F_CONTIGUOUS"])`,
          cikti: "(2, 117601) F-bitişik: True",
          sekil: [],
          notlar: ["Boylar aynı olmalı. Farklı boylar için `librosa.to_multi` kullanın."],
          ileri: [],
          bkz: ["librosa.to_multi", "librosa.util.fix_length"],
          ara: "yığma birleştirme kanal"
        },
        {
          ad: "librosa.util.shear",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Matrisin sütunlarını giderek artan miktarda kaydırır.",
          metin: ["Bir deste kâğıdı masada yana doğru itmek gibidir; dik kenar eğik olur. Çapraz çizgiyi yataya, yatayı çapraza çevirir."],
          neZaman: "Yinelenme ve gecikme matrisleri arasında kendi dönüşümünüzü yazarken.",
          imza: ["X", "*", "factor=1", "axis=-1"],
          parametreler: [
            ["X", "ndarray [ndim=2] veya scipy.sparse dizi", null, "", "İki boyutlu dizi ya da SciPy seyrek dizi."],
            ["factor", "int", "1", "anahtar", "Kaydırma katsayısı; `n`. sütun `factor * n` kadar kayar."],
            ["axis", "int", "-1", "anahtar", "Kaydırmanın ilerlediği eksen."]
          ],
          doner: "`X` ile aynı türde dizi.",
          kod: String.raw`import librosa
import numpy as np

print(librosa.util.shear(np.eye(4, dtype=int), factor=-1))`,
          cikti: String.raw`[[1 1 1 1]
 [0 0 0 0]
 [0 0 0 0]
 [0 0 0 0]]`,
          sekil: [],
          notlar: ["`scipy.sparse` matrisleri (`csr_matrix`) 1.1'de kullanımdan kaldırıldı; `csr_array` kullanın."],
          ileri: [],
          bkz: ["librosa.segment.recurrence_to_lag"],
          ara: "kaydırma eğme"
        }
      ]
    },
    {
      id: "matching",
      ad: "Eşleştirme",
      en: "Matching",
      giris: ["Zaman aralıklarını ve olayları birbirine bağlar."],
      fonksiyonlar: [
        {
          ad: "librosa.util.match_intervals",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bir aralık kümesindeki her aralık için ötekinde en çok örtüşeni bulur.",
          metin: ["Vuruşları bölümlere dağıtmak gibidir: \"bu vuruş hangi bölümün içinde?\""],
          neZaman: "Etiketleri başka bir zaman ızgarasına aktarırken.",
          imza: ["intervals_from", "intervals_to", "strict=True"],
          parametreler: [
            ["intervals_from", "ndarray [shape=(n, 2)]", null, "", "`(n, 2)` kaynak aralıklar."],
            ["intervals_to", "ndarray [shape=(m, 2)]", null, "", "`(m, 2)` hedef aralıklar."],
            ["strict", "bool", "True", "", "`True` ise örtüşme bulunmadığında hata verir; `False` ise en yakın aralığı seçer."]
          ],
          doner: "`(n,)` hedef aralık numaraları.",
          kod: String.raw`import librosa
import numpy as np

vuruslar = np.array([[0, 2], [2, 4], [4, 6], [6, 8]])
bolumler = np.array([[0, 3.5], [3.5, 8]])
adlar = np.array(["giriş", "nakarat"])
eslesme = librosa.util.match_intervals(vuruslar, bolumler)
print(eslesme, adlar[eslesme])`,
          cikti: "[0 0 1 1] ['giriş' 'giriş' 'nakarat' 'nakarat']",
          sekil: [],
          notlar: ["Ölçüt süre değil **Jaccard oranı**dır: kısa kaynak aralık, tümüyle içinde kaldığı uzun aralık yerine kısmen örtüştüğü kısa aralıkla eşleşebilir."],
          ileri: [
            ["1.1 düzeltmesi", "`strict=False` kipinde boşluğa düşen aralıkların en yakın hedefi atlayabildiği bir hata 1.1.0'da giderildi. Eski sürümle üretilmiş eşleşmeleri yeniden hesaplayın."]
          ],
          bkz: ["librosa.util.match_events", "librosa.util.valid_intervals"],
          ara: "aralık eşleme etiket jaccard"
        },
        {
          ad: "librosa.util.match_events",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her olayı en yakın hedef olayla eşler.",
          metin: ["Her vuruş için \"en yakın onset hangisi?\" sorusunu yanıtlar."],
          neZaman: "Vuruşları onsetlere, etiketleri kestirimlere bağlarken.",
          imza: ["events_from", "events_to", "left=True", "right=True"],
          parametreler: [
            ["events_from", "ndarray [shape=(n,)]", null, "", "Kaynak olaylar."],
            ["events_to", "ndarray [shape=(m,)]", null, "", "Hedef olaylar."],
            ["left", "bool", "True", "", "`False` ise solda (daha önce) kalan hedefler kullanılmaz."],
            ["right", "bool", "True", "", "`False` ise sağda (daha sonra) kalan hedefler kullanılmaz."]
          ],
          doner: "`(n,)` hedef olay numaraları.",
          kod: String.raw`import librosa
import numpy as np

vurus = np.array([1.0, 2.0, 3.0])
onset = np.array([0.95, 1.6, 2.3, 3.02])
m = librosa.util.match_events(vurus, onset)
print("en yakın    :", m, onset[m], "fark:", (onset[m] - vurus).round(2))
m = librosa.util.match_events(vurus, onset, right=False)
print("yalnız önceki:", m, onset[m])`,
          cikti: String.raw`en yakın    : [0 2 3] [0.95 2.3  3.02] fark: [-0.05  0.3   0.02]
yalnız önceki: [0 1 2] [0.95 1.6  2.3 ]`,
          sekil: [],
          notlar: ["Aynı hedef birden çok kaynağa atanabilir ve uzaklık sınırı yoktur. Değerlendirme yapacaksanız `mir_eval` kullanın."],
          ileri: [],
          bkz: ["librosa.util.match_intervals", "librosa.onset.onset_detect"],
          ara: "olay eşleme en yakın"
        }
      ]
    },
    {
      id: "validation",
      ad: "Veri doğrulama",
      en: "Data validation",
      giris: ["Girdinin beklenen türde olup olmadığını denetler. Librosa bunları her çağrıda kendisi kullanır; kendi fonksiyonlarınızda da aynısını yapabilirsiniz."],
      fonksiyonlar: [
        {
          ad: "librosa.util.valid_audio",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Dizinin geçerli bir ses sinyali olup olmadığını denetler.",
          metin: ["Dört şeye bakar: NumPy dizisi mi, kayan noktalı mı, en az bir boyutu var mı, içinde `NaN` ya da sonsuz var mı?"],
          neZaman: "\"Audio buffer is not finite\" ya da \"must be floating-point\" hatasının nedenini ararken.",
          imza: ["y"],
          parametreler: [
            ["y", "ndarray", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."]
          ],
          doner: "Geçerliyse `True`; değilse `False` dönmez, **hata verir**.",
          kod: String.raw`import librosa
import numpy as np

print(librosa.util.valid_audio(np.zeros(10, dtype=np.float32)))
for kotu in (np.zeros(10, dtype=np.int16), np.array([0.0, np.nan]), [0.0, 1.0]):
    try:
        librosa.util.valid_audio(kotu)
    except librosa.ParameterError as h:
        print(f"{type(h).__name__}: {h}")`,
          cikti: String.raw`True
ParameterTypeError: Audio data must be floating-point
ParameterValueError: Audio buffer is not finite everywhere
ParameterTypeError: Audio data must be of type numpy.ndarray`,
          sekil: [],
          notlar: ["`if librosa.util.valid_audio(y):` yazmak yetmez; `try/except` kullanın."],
          ileri: [],
          bkz: ["librosa.util.buf_to_float", "librosa.exceptions.ParameterError"],
          ara: "doğrulama nan geçersiz ses hata"
        },
        {
          ad: "librosa.util.valid_int",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sayıyı güvenli biçimde tam sayıya çevirir.",
          metin: ["Varsayılan olarak aşağı yuvarlar."],
          neZaman: "Hesaplanmış bir değeri dizin olarak kullanmadan önce.",
          imza: ["x", "*", "cast=None"],
          parametreler: [
            ["x", "sayı", null, "", "Çevrilecek sayı."],
            ["cast", "fonksiyon", "None", "anahtar", "Önce uygulanacak yuvarlama fonksiyonu. `None` ise `np.floor`."]
          ],
          doner: "`int`.",
          kod: String.raw`import librosa
import numpy as np

print(librosa.util.valid_int(3.7), librosa.util.valid_int(3.2, cast=np.ceil))`,
          cikti: "3 4",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.util.is_positive_int"],
          ara: "tam sayı yuvarlama"
        },
        {
          ad: "librosa.util.valid_intervals",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Dizinin geçerli bir aralık listesi olup olmadığını denetler.",
          metin: ["Her satırda iki sayı olmalı ve başlangıç bitişten büyük olmamalıdır."],
          neZaman: "Etiket dosyasından okuduğunuz aralıkları kullanmadan önce.",
          imza: ["intervals"],
          parametreler: [
            ["intervals", "ndarray [shape=(n, 2)]", null, "", "`(n, 2)` şeklinde aralıklar."]
          ],
          doner: "Geçerliyse `True`; değilse hata verir.",
          kod: String.raw`import librosa
import numpy as np

print(librosa.util.valid_intervals(np.array([[0, 1], [1, 2.5]])))
try:
    librosa.util.valid_intervals(np.array([[3, 1]]))
except librosa.ParameterError as h:
    print(f"{type(h).__name__}: {h}")`,
          cikti: String.raw`True
ParameterValueError: intervals=[[3 1]] must have non-negative durations`,
          sekil: [],
          notlar: ["Aralıkların sıralı olduğunu ya da örtüşmediğini denetlemez."],
          ileri: [],
          bkz: ["librosa.util.match_intervals"],
          ara: "aralık doğrulama"
        },
        {
          ad: "librosa.util.is_positive_int",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Değerin pozitif bir tam sayı olup olmadığını söyler.",
          metin: ["Öteki doğrulayıcıların aksine hata vermez; doğrudan `True` ya da `False` döner."],
          neZaman: "`hop_length` gibi parametreleri kendi fonksiyonunuzda denetlerken.",
          imza: ["x"],
          parametreler: [
            ["x", "sayı", null, "", "Denetlenecek değer."]
          ],
          doner: "`bool`.",
          kod: String.raw`import librosa

for x in (512, 0, -1, 512.0):
    print(x, librosa.util.is_positive_int(x))`,
          cikti: String.raw`512 True
0 False
-1 False
512.0 False`,
          sekil: [],
          notlar: ["`512.0` tam sayı sayılmaz. `sr / 100` gibi bölmelerin sonucu kayan noktalıdır; `sr // 100` ya da `int(...)` kullanın."],
          ileri: [],
          bkz: ["librosa.util.valid_int"],
          ara: "pozitif tam sayı denetim"
        }
      ]
    },
    {
      id: "files",
      ad: "Dosyalar ve veri",
      en: "Files and data",
      giris: ["Örnek kayıtlar, dosya arama ve kaynak gösterme."],
      fonksiyonlar: [
        {
          ad: "librosa.util.example",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Örnek kaydın bilgisayarınızdaki yolunu verir; gerekiyorsa önce indirir.",
          metin: ["Kısa adı `librosa.ex`'tir. Ses değil, dosya **yolu** döndürür."],
          neZaman: "Dosya yolu isteyen fonksiyonları (`stream`, `get_samplerate`) denerken.",
          imza: ["key", "*", "hq=False", "url=False"],
          parametreler: [
            ["key", "str", null, "", "Kaydın kısa adı."],
            ["hq", "bool", "False", "anahtar", "`True` ise yüksek kaliteli sürüm."],
            ["url", "bool", "False", "anahtar", "`True` ise yerel yol yerine internet adresi döner."]
          ],
          doner: "Dosya yolu ya da adresi (`str`).",
          kod: String.raw`import librosa
from pathlib import Path

yol = librosa.util.example("trumpet")
print(Path(yol).name)
print(librosa.util.example is librosa.ex)`,
          cikti: String.raw`sorohanro_-_solo-trumpet-06.ogg
True`,
          sekil: [],
          notlar: [],
          ileri: [
            ["İnternetsiz sınıf", "`LIBROSA_DATA_DIR` ortam değişkenini, önceden doldurulmuş bir klasöre `import librosa`'dan **önce** ayarlayın."]
          ],
          bkz: ["librosa.loadx", "librosa.util.example_info", "librosa.util.list_examples"],
          ara: "örnek dosya ex indirme"
        },
        {
          ad: "librosa.util.example_info",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Örnek kaydın adını, sahibini ve lisansını yazar.",
          metin: ["Kaydı sunumda ya da makalede kullanacaksanız kime atıf yapacağınızı söyler."],
          neZaman: "Örnek kayıtları yayımlayacağınız bir işte kullanmadan önce.",
          imza: ["key", "*", "html=False"],
          parametreler: [
            ["key", "str", null, "", "Kaydın kısa adı."],
            ["html", "bool", "False", "anahtar", "`True` ise yazdırmak yerine HTML metni döner."]
          ],
          doner: "`html=False` iken bir şey döndürmez, ekrana yazar.",
          kod: String.raw`import librosa

librosa.util.example_info("trumpet")`,
          cikti: String.raw`solo trumpet 06
===============
Attribution: Mihai Sorohan
License:     CC-BY-4.0
Source:      https://freesound.org/s/77711/

Part of "Jazz Trumpet Loops Pack in F 90 bpm" by Mihai Sorohan
All parts in this pack are in F, mostly Blues and Dorian scale and all are in stereo acidized .wav format, 16 bit, 44.1 khz sample rate, 90 bpm.

Gear used:
- trumpet Bb Amati ATR213
- microphone Oktava MK 319
- preamp Art Tube MP Project Series
- soundcard M-Audio Delta Audiophile 192`,
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.util.example", "librosa.util.list_examples"],
          ara: "lisans atıf telif"
        },
        {
          ad: "librosa.util.list_examples",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Kullanılabilir örnek kayıtların listesini ekrana yazar.",
          metin: ["İlk sütun `loadx`'e vereceğiniz kısa ad, ikinci sütun açıklamasıdır."],
          neZaman: "Hangi örnek kayıtların bulunduğunu öğrenmek için.",
          imza: [],
          parametreler: [],
          doner: "Değer döndürmez, ekrana yazar.",
          kod: String.raw`import librosa

librosa.util.list_examples()`,
          cikti: String.raw`AVAILABLE EXAMPLES
--------------------------------------------------------------------
brahms    	Brahms - Hungarian Dance #5
choice    	Admiral Bob - Choice (drum+bass)
drese     	Multi-track recording of five instruments playing in unison
drese2    	Alternate recording of "drese" example on trumpet with tempo variation
fishin    	Karissa Hobbs - Let's Go Fishin'
humpback  	Glacier Bay 60-second clip humpback whale song November 2020
libri1    	The Ashiel Mystery: A Detective Story, chapter XVI. / Read by Garth Comira
libri2    	The Age of Chivalry, chapter IX: The Adventure of the Cart / Read by Anders Lankford
libri3    	Sense and Sensibility / Chapter 18 / Jane Austen / Read by Heather Barnett
nutcracker	Tchaikovsky - Dance of the Sugar Plum Fairy
pistachio 	The Piano Lady - Pistachio Ice Cream Ragtime
robin     	Bird Whistling, Robin, Single, 13.wav / InspectorJ
snare     	An accelerating beat on a snare drum
sweetwaltz	Setuniman - Sweet Waltz
trumpet   	Mihai Sorohan - Trumpet loop
vibeace   	Kevin MacLeod - Vibe Ace`,
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.loadx", "librosa.util.example"],
          ara: "örnek liste"
        },
        {
          ad: "librosa.util.find_files",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bir klasördeki ses dosyalarını alt klasörlerle birlikte listeler.",
          metin: ["Veri kümesi üzerinde çalışmanın ilk satırıdır: klasörü verirsiniz, sıralı dosya listesi alırsınız."],
          neZaman: "Klasördeki bütün kayıtlar için özellik çıkarırken.",
          imza: ["directory", "*", "ext=None", "recurse=True", "case_sensitive=False", "limit=None", "offset=0"],
          parametreler: [
            ["directory", "str", null, "", "Aranacak klasör."],
            ["ext", "str veya str dizisi", "None", "anahtar", "Uzantı ya da uzantı listesi (noktasız). `None` ise yaygın ses uzantıları."],
            ["recurse", "bool", "True", "anahtar", "`True` ise alt klasörlere de bakılır."],
            ["case_sensitive", "bool", "False", "anahtar", "`False` ise `.WAV` de bulunur."],
            ["limit", "int > 0 veya None", "None", "anahtar", "En fazla dosya sayısı."],
            ["offset", "int", "0", "anahtar", "Listenin kaçıncı dosyasından başlanacağı."]
          ],
          doner: "Sıralı tam yol listesi (`str`).",
          kod: String.raw`import librosa
import tempfile
from pathlib import Path

with tempfile.TemporaryDirectory() as d:
    for ad in ("b.wav", "a.mp3", "alt/c.WAV", "not.txt"):
        p = Path(d, ad)
        p.parent.mkdir(exist_ok=True)
        p.touch()
    dosyalar = librosa.util.find_files(d)
    print([Path(f).name for f in dosyalar])
    print(len(librosa.util.find_files(d, ext="wav", recurse=False)))`,
          cikti: String.raw`['a.mp3', 'c.WAV', 'b.wav']
1`,
          sekil: [],
          notlar: ["`m4a` ve `aac` listeye girer ama `librosa.load` bunları açamayabilir; döngüde hatayı yakalayın."],
          ileri: [],
          bkz: ["librosa.load"],
          ara: "klasör dosya arama veri kümesi dataset"
        },
        {
          ad: "librosa.util.cite",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Kullandığınız librosa sürümü için kaynak bilgisini verir.",
          metin: ["Tezde \"librosa kullanıldı\" yazmak yetmez; sürüm ve DOI gerekir, çünkü varsayılanlar sürümden sürüme değişir."],
          neZaman: "Tez, makale ve raporların kaynakça bölümünü hazırlarken.",
          imza: ["version=None", "*", "bib=False"],
          parametreler: [
            ["version", "str veya None", "None", "", "Sürüm numarası. `None` ise kurulu sürüm."],
            ["bib", "bool", "False", "anahtar", "`True` ise BibTeX kaydı, `False` ise DOI."]
          ],
          doner: "DOI ya da BibTeX metni (`str`).",
          kod: String.raw`import librosa

print(librosa.__version__, "->", librosa.util.cite())
print(librosa.util.cite(bib=True)[:110], "...")`,
          cikti: String.raw`1.1.0 -> https://doi.org/10.5281/zenodo.25199889
@misc{https://doi.org/10.5281/zenodo.25199889,
  doi = {10.5281/ZENODO.25199889},
  url = {https://zenodo.org/ ...`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Tezde ne yazmalı?", "Sürüm numarası, DOI ve özgün makale (McFee ve ark., 2015, *librosa: Audio and music signal analysis in Python*, SciPy) birlikte verilir. Özellik çıkarımında kullandığınız `sr`, `n_fft`, `hop_length` ve pencere değerlerini de yöntem bölümüne yazın."]
          ],
          bkz: ["librosa.util.example_info"],
          ara: "atıf kaynakça doi bibtex tez makale"
        }
      ]
    }
  ]
});
