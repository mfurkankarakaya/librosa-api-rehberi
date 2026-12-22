/* Modül 4: Öznitelik çıkarımı */
REHBER.modul({
  no: 4,
  id: "feature",
  ad: "Öznitelik çıkarımı",
  en: "Feature extraction",
  giris: ["Binlerce örnekten oluşan sinyali, müzikal ya da akustik bir anlamı olan daha az sayıdaki sayıya indirger. Sınıflandırma, benzerlik ve öneri sistemlerinin girdisi çoğunlukla bu fonksiyonlardan gelir.", "Ortak düzen: hemen hepsi ya `y=` ile sinyali ya da `S=` ile hazır spektrogramı alır ve `(..., özellik, kare)` şeklinde dizi döndürür. Aynı kayıttan birkaç özellik çıkaracaksanız STFT'yi bir kez hesaplayıp `S=` ile verin."],
  bolumler: [
    {
      id: "spectral",
      ad: "Spektral öznitelikler",
      en: "Spectral features",
      giris: ["Bir andaki sesin rengini, parlaklığını ve perde içeriğini betimler."],
      fonksiyonlar: [
        {
          ad: "librosa.feature.chroma_stft",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her karedeki enerjiyi 12 notaya (do, do♯, re, …) dağıtır; STFT tabanlıdır.",
          metin: ["Piyanodaki bütün do'ları tek kutuya, bütün re'leri başka kutuya koyduğunuzu düşünün. Oktav bilgisi gider, geriye \"hangi notalar duyuluyor?\" kalır. Akorları tanımak için gereken de çoğunlukla budur."],
          neZaman: "Akor, tonalite ve eser eşleştirme işlerine hızlı bir giriş yaparken.",
          imza: ["*", "y=None", "sr=22050", "S=None", "norm=np.inf", "n_fft=2048", "hop_length=512", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'", "tuning=None", "n_chroma=12", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(..., d, t)] veya None", "None", "anahtar", "**Güç** spektrogramı (`np.abs(D)**2`)."],
            ["norm", "float > 0 veya np.inf", "np.inf", "anahtar", "Her sütunun normalleştirilmesi. Varsayılan tepe değerini 1 yapar."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int <= n_fft", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["tuning", "float veya None", "None", "anahtar", "Akort sapması. `None` ise sinyalden kestirilir."],
            ["n_chroma", "int > 0", "12", "anahtar", "Kroma kutusu sayısı. 24 seçerek çeyrek tonlara bakabilirsiniz."],
            ["**kwargs", "", null, "", "`librosa.filters.chroma`'ya iletilir (`ctroct`, `octwidth`, `base_c`)."]
          ],
          doner: "`(..., n_chroma, kare)`; satır 0 do'dur.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("nutcracker", duration=15)
kroma = librosa.feature.chroma_stft(y=y, sr=sr)
print(kroma.shape, "sütun tepe değeri:", kroma.max(axis=0)[-1])

fig, ax = plt.subplots()
img = librosa.display.specshow(kroma, sr=sr, x_axis="time",
                               y_axis="chroma", ax=ax)
fig.colorbar(img, ax=ax)
plt.show()`,
          cikti: "(12, 646) sütun tepe değeri: 1.0",
          sekil: [
            {
              ad: "feature-chroma_stft",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Sessiz karelerde normalleştirme gürültüyü 1'e büyütür. Sessizliği önce kırpın ya da `norm=None` kullanın."],
          ileri: [
            ["Pes bölge zayıflığı", "STFT kutuları pes notaları ayıramaz: `n_fft=2048`'de aralık 10,8 Hz, C2 ile C♯2 arası ise yalnız 3,9 Hz'tir. `n_fft=8192` ya da `chroma_cqt` daha sağlam sonuç verir."],
            ["Harmonik sızması", "Tek bir do sesi, 3. armoniği yüzünden sol satırını, 5. armoniği yüzünden mi satırını da doldurur. Akor tanımada bu, majör lehine yanlılık yaratır; önce `librosa.effects.harmonic` ile vurmalıları ayıklamak yardımcı olur ama sızmayı tam gidermez."],
            ["`S` için tuzak", "Genlik verirseniz hata almazsınız, yalnız güçlü ve zayıf notalar arasındaki fark azalır. Belgelerde güç istendiğini unutmayın."]
          ],
          bkz: ["librosa.feature.chroma_cqt", "librosa.feature.chroma_cens", "librosa.feature.tonnetz", "librosa.display.specshow"],
          ara: "kroma chroma akor tonalite pitch class"
        },
        {
          ad: "librosa.feature.chroma_cqt",
          tur: "fonksiyon",
          etiket: [],
          ozet: "12 notaya dağıtılmış enerjiyi CQT üzerinden hesaplar.",
          metin: ["`chroma_stft` ile aynı soruyu yanıtlar ama notalara göre aralıklanmış filtreler kullanır; pes notaları birbirinden daha iyi ayırır."],
          neZaman: "Akor ve tonalite çalışmalarında kaliteyi hıza tercih ettiğinizde.",
          imza: ["*", "y=None", "sr=22050", "C=None", "hop_length=512", "fmin=None", "norm=np.inf", "threshold=0.0", "tuning=None", "n_chroma=12", "n_octaves=7", "window=None", "bins_per_octave=36", "cqt_mode='full'"],
          parametreler: [
            ["y", "ndarray [shape=(..., n,)]", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["C", "ndarray [shape=(..., d, t)]", "None", "anahtar", "Önceden hesaplanmış CQT genliği."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["fmin", "float > 0 veya str", "None", "anahtar", "En düşük frekans. Hz ya da `\"C2\"` gibi nota adı."],
            ["norm", "int > 0, +-np.inf veya None", "np.inf", "anahtar", "Sütun normalleştirmesi."],
            ["threshold", "float", "0.0", "anahtar", "Normalleştirmeden önce bu değerin altındaki enerjiler sıfırlanır."],
            ["tuning", "float veya None", "None", "anahtar", "Akort sapması. `None` ise kestirilir."],
            ["n_chroma", "int > 0", "12", "anahtar", "Kroma kutusu sayısı."],
            ["n_octaves", "int > 0", "7", "anahtar", "`fmin`'den başlayarak incelenecek oktav sayısı."],
            ["window", "None veya ndarray", "None", "anahtar", "`librosa.filters.pitch_to_chroma` için isteğe bağlı pencere."],
            ["bins_per_octave", "int > 0", "36", "anahtar", "CQT'nin oktav başına kutu sayısı; `n_chroma`'nın katı olmalı."],
            ["cqt_mode", "['full', 'hybrid']", "'full'", "anahtar", "`\"full\"` ya da `\"hybrid\"`. İkincisi kullanımdan kalkan `hybrid_cqt`'ye dayanır."]
          ],
          doner: "`(..., n_chroma, kare)`.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("nutcracker", duration=15)
kroma = librosa.feature.chroma_cqt(y=y, sr=sr)
print(kroma.shape)

ortalama = kroma.mean(axis=1)
sira = np.argsort(ortalama)[::-1][:3]
print("en baskın notalar:", [librosa.midi_to_note(i, octave=False) for i in sira])`,
          cikti: String.raw`(12, 646)
en baskın notalar: ['E', 'C', 'C♯']`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Başlangıç notası", "Satır 0 her zaman do'dur; `fmin=\"E1\"` verseniz bile satırlar yeniden sıralanır."],
            ["Hazır `C` verirken", "`bins_per_octave` değerini `C`'yi hesaplarken kullandığınızla aynı yazın. Varsayılan burada 36, `librosa.cqt`'de 12'dir; en sık yapılan hata budur."]
          ],
          bkz: ["librosa.feature.chroma_stft", "librosa.feature.chroma_cens", "librosa.cqt"],
          ara: "kroma cqt akor"
        },
        {
          ad: "librosa.feature.chroma_cens",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Dinamik ve tını farklarına dayanıklı, yumuşatılmış kroma (CENS).",
          metin: ["Aynı eseri iki orkestra farklı yükseklik ve ifadeyle çaldığında kroma da biraz değişir. CENS bu farkları törpüler: enerjiyi birkaç basamağa yuvarlar ve zaman içinde yumuşatır."],
          neZaman: "Cover şarkı bulma, aynı eserin farklı yorumlarını hizalama gibi eşleştirme işlerinde.",
          imza: ["*", "y=None", "sr=22050", "C=None", "hop_length=512", "fmin=None", "tuning=None", "n_chroma=12", "n_octaves=7", "bins_per_octave=36", "cqt_mode='full'", "window=None", "norm=2", "win_len_smooth=41", "smoothing_window='hann'"],
          parametreler: [
            ["y", "ndarray [shape=(..., n,)]", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["C", "ndarray [shape=(d, t)]", "None", "anahtar", "Önceden hesaplanmış CQT genliği."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["fmin", "float > 0 veya str", "None", "anahtar", "En düşük frekans. Hz ya da `\"C2\"` gibi nota adı."],
            ["tuning", "float veya None", "None", "anahtar", "Akort sapması. `None` ise kestirilir."],
            ["n_chroma", "int > 0", "12", "anahtar", "Kroma kutusu sayısı."],
            ["n_octaves", "int > 0", "7", "anahtar", "İncelenecek oktav sayısı."],
            ["bins_per_octave", "int > 0", "36", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["cqt_mode", "['full', 'hybrid']", "'full'", "anahtar", "`\"full\"` ya da `\"hybrid\"`."],
            ["window", "None veya ndarray", "None", "anahtar", "`librosa.filters.pitch_to_chroma` penceresi."],
            ["norm", "int > 0, +-np.inf veya None", "2", "anahtar", "Son normalleştirme; CENS için 2 alışılmıştır."],
            ["win_len_smooth", "int > 0 veya None", "41", "anahtar", "Yumuşatma penceresi (kare). `None` yumuşatmayı kapatır."],
            ["smoothing_window", "str, float veya demet", "'hann'", "anahtar", "Yumuşatma penceresinin türü."]
          ],
          doner: "`(..., n_chroma, kare)`.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("nutcracker", duration=15)
cens = librosa.feature.chroma_cens(y=y, sr=sr)
cq = librosa.feature.chroma_cqt(y=y, sr=sr)
print(cens.shape)

fig, ax = plt.subplots(2, 1, sharex=True, figsize=(7.2, 4.4))
librosa.display.specshow(cq, sr=sr, y_axis="chroma", x_axis="time", ax=ax[0])
librosa.display.specshow(cens, sr=sr, y_axis="chroma", x_axis="time", ax=ax[1])
ax[0].set(title="chroma_cqt")
ax[0].label_outer()
ax[1].set(title="chroma_cens")
plt.show()`,
          cikti: "(12, 646)",
          sekil: [
            {
              ad: "feature-chroma_cens",
              en: 1080,
              boy: 660
            }
          ],
          notlar: ["Tanımdaki seyreltme adımı uygulanmaz. Hizalamada hız için `cens[:, ::10]` gibi bir seyreltmeyi siz yapın."],
          ileri: [
            ["Zaman çözünürlüğü", "41 karelik pencere varsayılan ayarlarda yaklaşık 1 saniyedir. Akor değişim anlarını bulmak için değil, uzun bölümleri eşlemek için uygundur."],
            ["Kaynak", "Müller ve Ewert (2011), *Chroma Toolbox: MATLAB implementations for extracting variants of chroma-based audio features*."]
          ],
          bkz: ["librosa.feature.chroma_cqt", "librosa.sequence.dtw", "librosa.segment.cross_similarity"],
          ara: "cens cover eşleştirme yorum"
        },
        {
          ad: "librosa.feature.chroma_vqt",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Eşit olmayan aralıklı akort sistemleri için kroma.",
          metin: ["Standart kroma oktavı 12 eşit parçaya böler. Bu sürümde bölünmeyi siz belirlersiniz: Pisagor, tam (just) ya da kendi oranlarınız."],
          neZaman: "Makam, Hint ya da ortaçağ müziği gibi 12 eşit aralık dışındaki sistemleri incelerken.",
          imza: ["*", "y=None", "sr=22050", "V=None", "hop_length=512", "fmin=None", "intervals", "norm=np.inf", "threshold=0.0", "n_octaves=7", "bins_per_octave=12", "gamma=0"],
          parametreler: [
            ["y", "ndarray [shape=(..., n,)]", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["V", "ndarray [shape=(..., d, t)]", "None", "anahtar", "Önceden hesaplanmış VQT genliği."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["fmin", "float > 0 veya str", "None", "anahtar", "En pes frekans; birinci satırın (oran 1) notasıdır."],
            ["intervals", "str veya [1, 2) aralığında float dizisi", null, "anahtar", "Zorunlu. `\"equal\"`, `\"pythagorean\"`, `\"ji3\"`, `\"ji5\"`, `\"ji7\"` ya da [1, 2) aralığında oranlar."],
            ["norm", "int > 0, +-np.inf veya None", "np.inf", "anahtar", "Sütun normalleştirmesi."],
            ["threshold", "float", "0.0", "anahtar", "Bu değerin altındaki enerjiler sıfırlanır."],
            ["n_octaves", "int > 0", "7", "anahtar", "İncelenecek oktav sayısı."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["gamma", "sayı > 0", "0", "anahtar", "VQT bant genişliği kayması. 0, sabit Q demektir."]
          ],
          doner: "`(..., bins_per_octave, kare)`.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
pisagor = librosa.feature.chroma_vqt(y=y, sr=sr, intervals="pythagorean")

oranlar = [1, 9/8, 32/27, 4/3, 3/2, 27/16, 16/9]
yedi = librosa.feature.chroma_vqt(y=y, sr=sr, fmin="F2", n_octaves=4,
                                  intervals=oranlar, bins_per_octave=7)
print(pisagor.shape, yedi.shape)`,
          cikti: "(12, 230) (7, 230)",
          sekil: [],
          notlar: ["Satır 0, do değil `fmin`'in notasıdır. Toniği `fmin` ile seçin."],
          ileri: [
            ["Komşu bantlar toplanmaz", "CQT ve STFT kromasının aksine, enerji yalnız tam o oranlardaki bantlardan alınır. Akordu biraz kaymış kayıtlarda enerji kaybolabilir; `fmin`'i gerçek karar perdesine göre ayarlayın."]
          ],
          bkz: ["librosa.vqt", "librosa.interval_frequencies", "librosa.feature.chroma_cqt"],
          ara: "makam kroma pisagor koma oran"
        },
        {
          ad: "librosa.feature.tonnetz",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Kromayı, armonik yakınlığı uzaklık olarak gösteren 6 boyutlu bir uzaya taşır.",
          metin: ["Do ile sol armonik olarak yakındır ama kromada yedi satır ayrıdır. Tonnetz notaları beşli ve üçlü çemberlerine yerleştirir; böylece armonik olarak yakın sesler sayısal olarak da yakın düşer."],
          neZaman: "Akor değişimlerini ve armonik hareketi izlerken.",
          imza: ["*", "y=None", "sr=22050", "chroma=None", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(..., n,)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["chroma", "ndarray [shape=(n_chroma, t)] veya None", "None", "anahtar", "Hazır kroma. Verilmezse `chroma_cqt` hesaplanır."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`chroma_cqt`'ye iletilir."]
          ],
          doner: "`(..., 6, kare)`: sırayla beşli, küçük üçlü ve büyük üçlü çemberlerinin x ve y koordinatları.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("nutcracker", duration=15)
y_h = librosa.effects.harmonic(y)
T = librosa.feature.tonnetz(y=y_h, sr=sr)
print(T.shape, T.min().round(2), "...", T.max().round(2))

fig, ax = plt.subplots()
img = librosa.display.specshow(T, sr=sr, x_axis="time", y_axis="tonnetz", ax=ax)
fig.colorbar(img, ax=ax)
plt.show()`,
          cikti: "(6, 646) -0.33 ... 0.68",
          sekil: [
            {
              ad: "feature-tonnetz",
              en: 1080,
              boy: 465
            }
          ],
          notlar: [],
          ileri: [
            ["Uzaklık ölçüsü", "Ardışık sütunlar arasındaki Öklid uzaklığı \"armonik değişim\" ölçüsü olarak kullanılır (Harte, Sandler ve Gasser, 2006). Akor sınırı bulmada iyi bir başlangıçtır."]
          ],
          bkz: ["librosa.feature.chroma_cqt", "librosa.effects.harmonic"],
          ara: "tonal merkez armoni üçlü beşli"
        },
        {
          ad: "librosa.feature.melspectrogram",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Frekans eksenini insan kulağının ölçeğine (mel) göre yeniden düzenler.",
          metin: ["100 Hz ile 200 Hz arasındaki farkı hemen duyarız, 8000 ile 8100 arasındakini neredeyse hiç. Mel ölçeği bunu yansıtır: pes bölgede sık, tiz bölgede seyrek bantlar kullanır. 1025 satır 128 satıra iner ve işe yarar bilgi büyük ölçüde korunur."],
          neZaman: "Derin öğrenme modellerine ses verirken en yaygın girdidir; tür, çalgı ve konuşma tanımada kullanılır.",
          imza: ["*", "y=None", "sr=22050", "S=None", "n_fft=2048", "hop_length=512", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'", "power=2.0", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(..., d, t)]", "None", "anahtar", "Hazır spektrogram; `power` uygulanmadan doğrudan kullanılır."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int <= n_fft", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["power", "float > 0", "2.0", "anahtar", "Genliğin üssü. 2 güç (varsayılan), 1 genlik."],
            ["**kwargs", "", null, "", "`librosa.filters.mel`'e iletilir: `n_mels`, `fmin`, `fmax`, `htk`, `norm`."]
          ],
          doner: "`(..., n_mels, kare)`; varsayılanda **güç** ölçeğinde.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
M = librosa.feature.melspectrogram(y=y, sr=sr, n_mels=128)
M_db = librosa.power_to_db(M, ref=np.max)
print(M.shape, M.dtype)

fig, ax = plt.subplots()
img = librosa.display.specshow(M_db, sr=sr, x_axis="time", y_axis="mel", ax=ax)
librosa.display.colorbar_db(img)
plt.show()`,
          cikti: "(128, 230) float32",
          sekil: [
            {
              ad: "feature-melspectrogram",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Çıktı güçtür: dB için `librosa.power_to_db` kullanın, `amplitude_to_db` değil."],
          ileri: [
            ["torchaudio ile fark", "Librosa varsayılanı Slaney mel formülü ve `norm=\"slaney\"`, torchaudio varsayılanı ise HTK formülü ve normalleştirmesiz filtredir. Önceden eğitilmiş bir modeli kullanırken `htk`, `norm`, `power`, `fmin`, `fmax` ve `hop_length` değerlerinin hepsini eşleştirin; tek bir uyuşmazlık başarımı sessizce düşürür."],
            ["Boş filtreler", "Küçük `n_fft` ile çok sayıda mel bandı isterseniz pes filtreler hiçbir FFT kutusuna denk gelmez ve satırlar sıfır kalır. \"Empty filters detected\" uyarısı görürseniz `n_mels`'i azaltın ya da `n_fft`'yi büyütün."],
            ["Hazır `S` verirken", "`S`'nin genlik mi güç mü olduğunu fonksiyon bilemez. Varsayılan davranışla aynı sonuç için `S=np.abs(D)**2` verin."]
          ],
          bkz: ["librosa.power_to_db", "librosa.feature.mfcc", "librosa.feature.inverse.mel_to_audio", "librosa.pcen"],
          ara: "mel spektrogram log-mel derin öğrenme cnn girdi"
        },
        {
          ad: "librosa.feature.logfrequency_spectrogram",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "STFT'yi, oktavları eşit bölen logaritmik bantlara toplar.",
          metin: ["CQT'ye benzeyen ama ondan çok daha hızlı hesaplanan bir görünümdür. Her satır, örneğin bir yarım ton genişliğindeki üçgen filtredir."],
          neZaman: "Onset bulma gibi hız isteyen işlerde ya da STFT'den nota düzenine hızlı geçişte.",
          imza: ["*", "y=None", "sr=22050", "S=None", "n_fft=2048", "hop_length=512", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'", "power=2.0", "n_bins=None", "bins_per_octave=12", "fmin=None", "tuning=0.0", "filter_window='triangle'", "norm='slaney'", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(..., d, t)]", "None", "anahtar", "Hazır spektrogram."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int <= n_fft", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["power", "float > 0", "2.0", "anahtar", "Genliğin üssü: 1 genlik, 2 güç."],
            ["n_bins", "int > 0", "None", "anahtar", "Bant sayısı. `None` ise Nyquist'e kadar gider."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "12 yarım ton, 24 çeyrek ton çözünürlüğüdür."],
            ["fmin", "float > 0, str veya None", "None", "anahtar", "En düşük frekans. Hz ya da `\"C2\"` gibi nota adı."],
            ["tuning", "float veya None", "0.0", "anahtar", "Akort sapması. `None` ise kestirilir."],
            ["filter_window", "str veya fonksiyon", "'triangle'", "anahtar", "Filtre biçimi: `\"triangle\"`, `\"boxcar\"`, `\"hann\"`, `\"gaussian\"`."],
            ["norm", "{None, 'slaney' veya sayı}", "'slaney'", "anahtar", "Filtre normalleştirmesi: `\"slaney\"`, sayı ya da `None`."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`librosa.filters.logfrequency`'ye iletilir."]
          ],
          doner: "`(..., n_bins, kare)`; varsayılanda güç ölçeğinde.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
L = librosa.feature.logfrequency_spectrogram(y=y, sr=sr, fmin="C2",
                                             bins_per_octave=24)
print(L.shape, L.dtype)

fig, ax = plt.subplots()
librosa.display.specshow(L, sr=sr, fmin="C2", bins_per_octave=24,
                         x_axis="time", y_axis="logfreq_note",
                         vscale="dBFS[power]", ax=ax)
plt.show()`,
          cikti: "(178, 230) float32",
          sekil: [
            {
              ad: "feature-logfrequency_spectrogram",
              en: 1080,
              boy: 465
            }
          ],
          notlar: [],
          ileri: [
            ["CQT'nin yerini tutmaz", "Pes bölgede gerçek çözünürlük hâlâ `n_fft` ile sınırlıdır. Birkaç pes bant aynı FFT kutusunu paylaşır; görüntüdeki basamaklı yapı bundan gelir."]
          ],
          bkz: ["librosa.cqt", "librosa.feature.pitch_spectrogram", "librosa.feature.inverse.logfrequency_to_stft"],
          ara: "log frekans superflux çeyrek ton"
        },
        {
          ad: "librosa.feature.pitch_spectrogram",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Enerjiyi MIDI notalarına göre toplar: her satır bir nota.",
          metin: ["Sonuç, piyano rulosunun ses enerjisiyle doldurulmuş halidir. Varsayılanda 128 satır vardır ve satır numarası doğrudan MIDI numarasıdır."],
          neZaman: "Kaydı MIDI ile karşılaştırırken ya da kromaya geçmeden önce oktav bilgisini korumak istediğinizde.",
          imza: ["*", "y=None", "sr=22050", "S=None", "n_fft=2048", "hop_length=512", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'", "power=2.0", "tuning=0.0", "n_pitches=128", "fmin=None", "intervals='equal'", "bins_per_octave=12", "filter_window=None", "norm=None", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(..., d, t)]", "None", "anahtar", "Hazır spektrogram."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int <= n_fft", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["power", "float > 0", "2.0", "anahtar", "Genliğin üssü: 1 genlik, 2 güç."],
            ["tuning", "float veya None", "0.0", "anahtar", "Akort sapması. `None` ve `intervals=\"equal\"` iken kestirilir."],
            ["n_pitches", "int > 0", "128", "anahtar", "Nota bandı sayısı. 128 bütün MIDI aralığını kapsar."],
            ["fmin", "float > 0, str veya None", "None", "anahtar", "En pes bandın merkezi. `None` ve 128 bantta MIDI 0'dır (≈8,18 Hz)."],
            ["intervals", "str veya float dizisi", "'equal'", "anahtar", "Aralık sistemi; `\"equal\"`, `\"pythagorean\"`, `\"ji3\"`, `\"ji5\"`, `\"ji7\"` ya da oranlar."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["filter_window", "str, fonksiyon veya None", "None", "anahtar", "Bant biçimi. `None` yarım ton sınırları içinde düz toplama yapar."],
            ["norm", "{None, 'slaney' veya sayı}", "None", "anahtar", "Filtre normalleştirmesi. Varsayılan yoktur."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`librosa.filters.pitch_filterbank`'e iletilir."]
          ],
          doner: "`(..., n_pitches, kare)`.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet")
P = librosa.feature.pitch_spectrogram(y=y, sr=sr, n_fft=4096)
print(P.shape)

en_guclu = int(np.argmax(P.sum(axis=1)))
print("en güçlü satır:", en_guclu, "=", librosa.midi_to_note(en_guclu))`,
          cikti: String.raw`(128, 230)
en güçlü satır: 89 = F6`,
          sekil: [],
          notlar: ["En pes satırların çoğu boştur; 2048'lik FFT'de iki oktav altındaki notalar tek kutuya bile düşmez."],
          ileri: [
            ["Kroma ile ilişki", "Satırları 12'ye göre katlayıp toplarsanız kaba bir kroma elde edersiniz: `P.reshape`'ten önce satır sayısını 12'nin katına tamamlamanız gerekir (128 = 10 × 12 + 8)."]
          ],
          bkz: ["librosa.feature.logfrequency_spectrogram", "librosa.iirt", "librosa.decompose.pitch_nmf"],
          ara: "piyano rulosu midi piano roll"
        },
        {
          ad: "librosa.feature.mfcc",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sesin tınısını az sayıda katsayıyla özetler.",
          metin: ["Mel spektrogramının dikey biçimini kabaca tarif eder: ilk katsayı genel yükseklik, ikincisi pes–tiz dengesi, sonrakiler giderek daha ince kıvrımlar. \"Hangi nota?\" yerine \"nasıl bir ses?\" sorusuna yanıt verir."],
          neZaman: "Konuşma tanıma, konuşmacı ayırma, çalgı ve tür sınıflandırmada; özellikle az veriyle çalışan klasik yöntemlerde.",
          imza: ["*", "y=None", "sr=22050", "S=None", "n_mfcc=20", "dct_type=2", "norm='ortho'", "lifter=0", "mel_norm='slaney'", "ref=1.0", "top_db=80.0", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(..., n,)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(..., d, t)] veya None", "None", "anahtar", "Hazır **log-güç** mel spektrogramı (dB)."],
            ["n_mfcc", "int > 0", "20", "anahtar", "Döndürülecek katsayı sayısı. Konuşmada 13, müzikte 20 yaygındır."],
            ["dct_type", "{1, 2, 3}", "2", "anahtar", "Ayrık kosinüs dönüşümünün türü."],
            ["norm", "None veya 'ortho'", "'ortho'", "anahtar", "`\"ortho\"` dikgen DCT tabanı verir."],
            ["lifter", "sayı >= 0", "0", "anahtar", "0'dan büyükse yüksek katsayılar güçlendirilir."],
            ["mel_norm", "float, 'slaney' veya None", "'slaney'", "anahtar", "Mel filtrelerinin normalleştirilmesi."],
            ["ref", "float veya fonksiyon", "1.0", "anahtar", "dB referansı. Yalnız `y` verildiğinde kullanılır."],
            ["top_db", "float veya None", "80.0", "anahtar", "Mel spektrogramının dB kesme sınırı. `None` kareleri birbirinden bağımsız kılar."],
            ["**kwargs", "", null, "", "`librosa.feature.melspectrogram`'a iletilir (`n_mels`, `fmax`, `hop_length`, ...)."]
          ],
          doner: "`(..., n_mfcc, kare)`.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("libri1", duration=5)
mfcc = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=13)
d1 = librosa.feature.delta(mfcc)
d2 = librosa.feature.delta(mfcc, order=2)
X = np.vstack([mfcc, d1, d2])
print(mfcc.shape, "->", X.shape)

fig, ax = plt.subplots()
img = librosa.display.specshow(mfcc[1:], sr=sr, x_axis="time", ax=ax)
ax.set(ylabel="MFCC 1-12")
fig.colorbar(img, ax=ax)
plt.show()`,
          cikti: "(13, 216) -> (39, 216)",
          sekil: [
            {
              ad: "feature-mfcc",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["`S` için ham mel spektrogramı değil, `librosa.power_to_db` uygulanmış halini verin.", "İlk katsayı ses yüksekliğini taşır ve diğerlerinden çok büyüktür; çizerken ve uzaklık hesaplarken çoğunlukla dışarıda bırakılır."],
          ileri: [
            ["Akış ve çıkarım tutarlılığı", "`top_db=80` her karenin değerini bütün dosyanın tepesine bağlar. Canlı sistemde kısa parçalarla çalışacaksanız eğitimde de `top_db=None` kullanın; yoksa eğitim ile kullanım arasında fark oluşur. `ref` ve `top_db` 1.0.1'den beri doğrudan verilebilir."],
            ["Başka kitaplıklarla fark", "HTK, Kaldi ve python_speech_features farklı mel formülü, pencere, ön vurgu ve log tabanı kullanır; katsayılar sayısal olarak karşılaştırılamaz. Makalede kitaplık ve sürüm belirtin."],
            ["Müzikte sınırı", "MFCC perdeyi bastırmak için tasarlanmıştır; tonalite ve akor bilgisi taşımaz. Müzikal içerik gerekiyorsa kroma ile birlikte kullanın."]
          ],
          bkz: ["librosa.feature.melspectrogram", "librosa.feature.delta", "librosa.feature.inverse.mfcc_to_audio"],
          ara: "mfcc kepstrum tını konuşma sınıflandırma"
        },
        {
          ad: "librosa.feature.spectral_centroid",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Spektrumun \"ağırlık merkezini\" bulur: sesin parlaklığı.",
          metin: ["Frekansları bir cetvelin üzerine, güçleri kadar ağırlıkla dizdiğinizi düşünün; cetvelin dengede durduğu nokta spektral merkezdir. Zil sesinde yüksek, kontrbasta düşük çıkar."],
          neZaman: "Tını parlaklığını izlerken ya da basit bir çalgı/tür ayrımında.",
          imza: ["*", "y=None", "sr=22050", "S=None", "n_fft=2048", "hop_length=512", "freq=None", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'"],
          parametreler: [
            ["y", "ndarray [shape=(..., n,)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(..., d, t)] veya None", "None", "anahtar", "Genlik spektrogramı."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["freq", "None veya ndarray [shape=(d,) veya shape=(d, t)]", "None", "anahtar", "Satırların merkez frekansları. `None` ise FFT frekansları kullanılır; `librosa.reassigned_spectrogram` frekansları da verilebilir."],
            ["win_length", "int <= n_fft", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."]
          ],
          doner: "`(..., 1, kare)`, Hz cinsinden. Çizerken `c[0]` alın.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet", duration=3)
S = np.abs(librosa.stft(y))
c = librosa.feature.spectral_centroid(S=S, sr=sr)
print(c.shape, "ortalama:", round(float(c.mean())), "Hz")

fig, ax = plt.subplots()
librosa.display.specshow(S, sr=sr, x_axis="time", y_axis="log",
                         vscale="dBFS", ax=ax)
cizgi, = ax.plot(librosa.times_like(c, sr=sr), c[0], label="merkez")
librosa.display.highlight(artist=cizgi, linewidth=4)
ax.legend()
plt.show()`,
          cikti: "(1, 130) ortalama: 1652 Hz",
          sekil: [
            {
              ad: "feature-spectral_centroid",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Sessiz karelerde merkez, gürültünün merkezine kayar ve yanıltıcı biçimde yüksek görünür. RMS ile maskeleyin."],
          ileri: [
            ["Perdeyle karışma", "Merkez perdeyle birlikte yükselir. Tınıyı perdeden bağımsız karşılaştırmak için merkezi `f0`'a bölün ya da `librosa.f0_harmonics` çıktısı üzerinde hesaplayın."]
          ],
          bkz: ["librosa.feature.spectral_bandwidth", "librosa.feature.spectral_rolloff"],
          ara: "parlaklık merkez brightness"
        },
        {
          ad: "librosa.feature.spectral_bandwidth",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Spektrumun merkez çevresinde ne kadar yayıldığını ölçer.",
          metin: ["Merkez \"nerede?\" sorusunu, bant genişliği \"ne kadar dağınık?\" sorusunu yanıtlar. Flüt dar, zil geniştir."],
          neZaman: "Tınının zenginliğini ya da gürültülülüğünü özetlerken.",
          imza: ["*", "y=None", "sr=22050", "S=None", "n_fft=2048", "hop_length=512", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'", "freq=None", "centroid=None", "norm=True", "p=2"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(..., d, t)] veya None", "None", "anahtar", "Genlik spektrogramı."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int <= n_fft", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["freq", "None veya ndarray [shape=(d,) veya shape=(..., d, t)]", "None", "anahtar", "Satırların merkez frekansları. `None` ise FFT frekansları kullanılır; `librosa.reassigned_spectrogram` frekansları da verilebilir."],
            ["centroid", "None veya ndarray [shape=(..., 1, t)]", "None", "anahtar", "Önceden hesaplanmış merkez; yeniden hesabı önler."],
            ["norm", "bool", "True", "anahtar", "`True` ise her kare toplamı 1 olacak şekilde normalleştirilir."],
            ["p", "float > 0", "2", "anahtar", "Sapmanın üssü. 2, ağırlıklı standart sapmaya karşılık gelir."]
          ],
          doner: "`(..., 1, kare)`, Hz cinsinden.",
          kod: String.raw`import librosa
import numpy as np

sr = 22050
saf = librosa.tone(1000, sr=sr, duration=1.0)
gurultu = np.random.default_rng(0).normal(size=sr)
for ad, x in (("saf ses", saf), ("beyaz gürültü", gurultu)):
    b = librosa.feature.spectral_bandwidth(y=x, sr=sr)
    print(f"{ad:14s} {b.shape}  {np.median(b):7.1f} Hz")`,
          cikti: String.raw`saf ses        (1, 44)     11.4 Hz
beyaz gürültü  (1, 44)   3197.1 Hz`,
          sekil: [],
          notlar: [],
          ileri: [
            ["`norm=False`", "Sonuç sinyalin yüksekliğine bağlı olur ve kayıtlar arasında karşılaştırılamaz. Varsayılanı değiştirmek için özel bir neden gerekir."]
          ],
          bkz: ["librosa.feature.spectral_centroid", "librosa.feature.spectral_flatness"],
          ara: "yayılma bant genişliği"
        },
        {
          ad: "librosa.feature.spectral_contrast",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her oktav bandında tepeler ile çukurlar arasındaki farkı ölçer.",
          metin: ["Net notalar içeren müzikte tepeler ile araları arasında büyük fark vardır; gürültüde ise düz bir hat görülür. Bu fark, oktav oktav hesaplanır."],
          neZaman: "Müzik türü sınıflandırmasında MFCC'ye ek olarak.",
          imza: ["*", "y=None", "sr=22050", "S=None", "n_fft=2048", "hop_length=512", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'", "freq=None", "fmin=200.0", "n_bands=6", "quantile=0.02", "ref=1.0", "top_db=80.0", "linear=False"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(..., d, t)] veya None", "None", "anahtar", "Genlik spektrogramı."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int <= n_fft", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["freq", "None veya ndarray [shape=(d,)]", "None", "anahtar", "Satırların merkez frekansları. `None` ise FFT frekansları kullanılır; `librosa.reassigned_spectrogram` frekansları da verilebilir."],
            ["fmin", "float > 0 veya str", "200.0", "anahtar", "İlk bandın üst sınırı. Sonraki bantlar bunun iki katı aralıklarla ilerler."],
            ["n_bands", "int > 1", "6", "anahtar", "Oktav bandı sayısı."],
            ["quantile", "float, (0, 1)", "0.02", "anahtar", "Tepe ve çukurların belirlendiği yüzdelik."],
            ["ref", "float veya fonksiyon", "1.0", "anahtar", "dB dönüşümünün referansı."],
            ["top_db", "float veya None", "80.0", "anahtar", "dB kesme sınırı."],
            ["linear", "bool", "False", "anahtar", "`True` ise dB yerine doğrusal fark döner."]
          ],
          doner: "`(..., n_bands + 1, kare)`.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
K = librosa.feature.spectral_contrast(y=y, sr=sr)
print(K.shape)

fig, ax = plt.subplots()
img = librosa.display.specshow(K, sr=sr, x_axis="time", ax=ax)
ax.set(ylabel="bant")
fig.colorbar(img, ax=ax, label="dB")
plt.show()`,
          cikti: "(7, 230)",
          sekil: [
            {
              ad: "feature-spectral_contrast",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["`fmin * 2**(n_bands-1)` Nyquist'in altında kalmalı. `sr=8000` gibi düşük hızlarda `n_bands`'i azaltın."],
          ileri: [
            ["Kaynak", "Jiang ve ark. (2002), *Music type classification by spectral contrast feature*. Özgün çalışma bunun üzerine PCA uygular; librosa ham değerleri verir."]
          ],
          bkz: ["librosa.feature.mfcc", "librosa.feature.spectral_flatness"],
          ara: "kontrast tepe çukur tür"
        },
        {
          ad: "librosa.feature.spectral_flatness",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sesin ne kadar gürültüye benzediğini 0 ile 1 arasında verir.",
          metin: ["0'a yakın değer, enerjinin birkaç frekansta toplandığı tonlu sesi; 1'e yakın değer, her yere eşit dağıldığı gürültüyü gösterir."],
          neZaman: "Tonlu ve gürültülü bölümleri ayırırken, nefes ya da \"s\" sesi ararken.",
          imza: ["*", "y=None", "S=None", "n_fft=2048", "hop_length=512", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'", "amin=1e-10", "power=2.0"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["S", "ndarray [shape=(..., d, t)] veya None", "None", "anahtar", "Genlik spektrogramı."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int <= n_fft", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["amin", "float > 0", "1e-10", "anahtar", "Sayısal kararlılık için alt sınır."],
            ["power", "float > 0", "2.0", "anahtar", "Hesaptan önce genliğe uygulanan üs."]
          ],
          doner: "`(..., 1, kare)`, 0–1 arasında.",
          kod: String.raw`import librosa
import numpy as np

sr = 22050
saf = librosa.tone(1000, sr=sr, duration=1.0)
gurultu = np.random.default_rng(0).normal(size=sr)
for ad, x in (("saf ses", saf), ("beyaz gürültü", gurultu)):
    f = librosa.feature.spectral_flatness(y=x)
    print(f"{ad:14s} {np.median(f):.2e}")`,
          cikti: String.raw`saf ses        1.90e-12
beyaz gürültü  5.61e-01`,
          sekil: [],
          notlar: ["`sr` parametresi yoktur; hesap frekans birimine bağlı değildir."],
          ileri: [
            ["Beyaz gürültü neden 1 değil?", "Düzlük, geometrik ortalamanın aritmetik ortalamaya oranıdır. Tek bir karedeki rastgele spektrum dalgalı olduğundan beklenen değer 0,56 civarındadır; 1 ancak kusursuz düz spektrumda görülür."],
            ["Tam sessizlik", "Bütün kutular `amin`'e yükseltildiği için dijital sessizlikte sonuç 1 çıkar. Sessizliği gürültü sanmamak için RMS ile birlikte değerlendirin."]
          ],
          bkz: ["librosa.feature.spectral_bandwidth", "librosa.feature.zero_crossing_rate"],
          ara: "düzlük tonluluk gürültü wiener entropy"
        },
        {
          ad: "librosa.feature.spectral_rolloff",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Enerjinin belli bir yüzdesinin (varsayılan %85) altında kaldığı frekansı bulur.",
          metin: ["\"Sesin neredeyse tamamı hangi frekansın altında?\" sorusunun yanıtıdır."],
          neZaman: "Kaydın üst frekans sınırını, telefon ya da düşük kaliteli MP3 izini ararken; konuşma/müzik ayrımında.",
          imza: ["*", "y=None", "sr=22050", "S=None", "n_fft=2048", "hop_length=512", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'", "freq=None", "roll_percent=0.85"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(d, t)] veya None", "None", "anahtar", "Genlik spektrogramı."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int <= n_fft", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["freq", "None veya ndarray [shape=(d,) veya shape=(..., d, t)]", "None", "anahtar", "Satır frekansları; artan sırada olmalıdır."],
            ["roll_percent", "float [0 < roll_percent < 1]", "0.85", "anahtar", "0 ile 1 arasında enerji oranı."]
          ],
          doner: "`(..., 1, kare)`, Hz cinsinden.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet", duration=3)
for oran in (0.1, 0.85, 0.99):
    r = librosa.feature.spectral_rolloff(y=y, sr=sr, roll_percent=oran)
    print(f"%{oran * 100:.0f}: {np.median(r):7.0f} Hz")`,
          cikti: String.raw`%10:     528 Hz
%85:    2487 Hz
%99:    5416 Hz`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Genlik mi, güç mü?", "Verilen `S` olduğu gibi toplanır; varsayılan yolda genlik kullanılır. Güç spektrogramı verirseniz güçlü pes bileşenler ağırlık kazanır ve değer düşer. Yayında hangisini kullandığınızı belirtin."]
          ],
          bkz: ["librosa.feature.spectral_centroid", "librosa.feature.spectral_bandwidth"],
          ara: "rolloff üst frekans kesim"
        },
        {
          ad: "librosa.feature.poly_features",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her karenin spektrumuna bir doğru ya da eğri uydurur, katsayılarını verir.",
          metin: ["Birinci derecede sonuç, spektrumun genel eğimidir: enerji tize gidildikçe ne hızla azalıyor?"],
          neZaman: "Spektral eğimi (tilt) tek sayıyla özetlerken.",
          imza: ["*", "y=None", "sr=22050", "S=None", "n_fft=2048", "hop_length=512", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'", "order=1", "freq=None"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(..., d, t)] veya None", "None", "anahtar", "Genlik spektrogramı."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int <= n_fft", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["order", "int >= 0", "1", "anahtar", "Polinomun derecesi."],
            ["freq", "None veya ndarray [shape=(d,) veya shape=(..., d, t)]", "None", "anahtar", "Satırların merkez frekansları. `None` ise FFT frekansları kullanılır; `librosa.reassigned_spectrogram` frekansları da verilebilir."]
          ],
          doner: "`(..., order + 1, kare)`; ilk satır en yüksek dereceli katsayıdır.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet", duration=3)
S = np.abs(librosa.stft(y))
p0 = librosa.feature.poly_features(S=S, sr=sr, order=0)
p1 = librosa.feature.poly_features(S=S, sr=sr, order=1)
print(p0.shape, p1.shape)
print("eğim (medyan):", float(np.median(p1[0])))`,
          cikti: String.raw`(1, 130) (2, 130)
eğim (medyan): -0.00017961065168492496`,
          sekil: [],
          notlar: ["Eğim katsayısı çok küçüktür çünkü frekans Hz cinsindendir. Modele vermeden önce özellikleri ölçekleyin."],
          ileri: [
            ["dB üzerinde uydurmak", "Akustikte spektral eğim genellikle dB/oktav olarak verilir. Bunun için `S` yerine dB spektrogramını, `freq` yerine `np.log2` alınmış frekansları vermeniz gerekir (0 Hz'i dışarıda bırakarak)."]
          ],
          bkz: ["librosa.feature.spectral_centroid"],
          ara: "polinom eğim tilt"
        },
        {
          ad: "librosa.feature.rms",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her karenin ortalama enerjisini (RMS) hesaplar; ses yüksekliğinin kaba ölçüsüdür.",
          metin: ["Dalga hem artı hem eksi değerler aldığı için düz ortalama sıfıra yakın çıkar. RMS önce karesini alır, ortalar, sonra kökünü alır; böylece \"ne kadar güçlü?\" sorusuna tek sayıyla yanıt verir."],
          neZaman: "Sessizlik bulma, dinamik eğrisi çizme ve diğer özellikleri maskeleme işlerinde.",
          imza: ["*", "y=None", "S=None", "frame_length=2048", "hop_length=512", "center=True", "pad_mode='constant'", "dtype=np.float32"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["S", "ndarray [shape=(..., d, t)] veya None", "None", "anahtar", "Genlik spektrogramı. Pencerelendiği için zamanda daha doğru sonuç verir."],
            ["frame_length", "int > 0", "2048", "anahtar", "Enerjinin hesaplandığı kare uzunluğu. `S` verirken onun `n_fft`'siyle aynı olmalı."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["dtype", "np.dtype", "np.float32", "anahtar", "Çıktı dizisinin veri türü."]
          ],
          doner: "`(..., 1, kare)`.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
r = librosa.feature.rms(y=y)
print(r.shape, r.dtype)

fig, ax = plt.subplots()
t = librosa.times_like(r, sr=sr)
ax.plot(t, librosa.amplitude_to_db(r[0], ref=np.max))
ax.set(xlabel="saniye", ylabel="dB (tepeye göre)")
plt.show()`,
          cikti: "(1, 230) float32",
          sekil: [
            {
              ad: "feature-rms",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Çok kanallı sesi doğrudan verirseniz her kanal ayrı hesaplanır; ortak eğri için önce `librosa.to_mono` kullanın."],
          ileri: [
            ["Algılanan yükseklik değildir", "RMS kulağın frekans duyarlılığını hesaba katmaz. Yaklaşık bir düzeltme için `S`'yi A ağırlığıyla çarpın; standart ölçü gerekiyorsa LUFS hesaplayan bir araç kullanın."],
            ["Kare sayısı", "Aynı `hop_length` ile hesaplanan diğer özelliklerle kare kare eşleşir; bu yüzden maske olarak kullanmaya elverişlidir."]
          ],
          bkz: ["librosa.envelope", "librosa.effects.split", "librosa.feature.zero_crossing_rate"],
          ara: "enerji ses yüksekliği dinamik loudness"
        },
        {
          ad: "librosa.feature.zero_crossing_rate",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her karede sinyalin sıfırı ne oranda kestiğini verir.",
          metin: ["Tıslama ve ziller gibi tiz, gürültülü seslerde yüksek; pes ve tonlu seslerde düşüktür. Hesabı çok ucuzdur, FFT gerektirmez."],
          neZaman: "Konuşmada ünlü/ünsüz ayrımı ya da vurmalı ses sınıflandırması için hızlı bir ipucu gerektiğinde.",
          imza: ["y", "*", "frame_length=2048", "hop_length=512", "center=True", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["frame_length", "int > 0", "2048", "anahtar", "Oranın hesaplandığı kare uzunluğu."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["**kwargs", "", null, "", "`librosa.zero_crossings`'e iletilir (`threshold`, `ref_magnitude`, `zero_pos`)."]
          ],
          doner: "`(..., 1, kare)`; kesişimlerin örnek sayısına oranı.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet")
z = librosa.feature.zero_crossing_rate(y)
print(z.shape)

ton = librosa.tone(440, sr=sr, duration=1.0)
oran = float(np.median(librosa.feature.zero_crossing_rate(ton)))
print("440 Hz için oran:", round(oran, 4), "->", round(oran * sr / 2), "Hz")`,
          cikti: String.raw`(1, 230)
440 Hz için oran: 0.04 -> 441 Hz`,
          sekil: [],
          notlar: ["`y` burada istisna olarak konumla verilir; öteki özelliklerde `y=` yazmak zorunludur."],
          ileri: [
            ["Sessizlikte güvenilmez", "Çok düşük genlikli gürültü yüksek oran üretir. `threshold` verin ya da RMS ile maskeleyin."]
          ],
          bkz: ["librosa.zero_crossings", "librosa.feature.spectral_flatness", "librosa.feature.rms"],
          ara: "zcr sıfır geçiş oranı"
        }
      ]
    },
    {
      id: "rhythm",
      ad: "Ritim öznitelikleri",
      en: "Rhythm features",
      giris: ["Tempoyu ve vuruşların hangi aralıklarla yinelendiğini betimler."],
      fonksiyonlar: [
        {
          ad: "librosa.feature.tempo",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Kaydın temposunu vuruş/dakika (BPM) olarak kestirir.",
          metin: ["Ayağınızla tempo tutmaya benzer: önce sesin nerelerde \"atıldığına\" bakar, sonra bu atakların hangi aralıkla yinelendiğini bulur."],
          neZaman: "Tek bir tempo değeri yettiğinde. Vuruşların yerlerini de istiyorsanız `librosa.beat.beat_track` kullanın.",
          imza: ["*", "y=None", "sr=22050", "onset_envelope=None", "tg=None", "hop_length=512", "start_bpm=120", "std_bpm=1.0", "ac_size=8.0", "max_tempo=320.0", "aggregate=np.mean", "prior=None"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["onset_envelope", "ndarray [shape=(..., n)]", "None", "anahtar", "Önceden hesaplanmış onset zarfı (`librosa.onset.onset_strength` çıktısı). Verilirse `y` gerekmez."],
            ["tg", "ndarray", "None", "anahtar", "Hazır tempogram. Verilirse `y` ve `onset_envelope` yok sayılır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["start_bpm", "float", "120", "anahtar", "Başlangıç tahmini. Sonuç bu değerin yakınına çekilir."],
            ["std_bpm", "float > 0", "1.0", "anahtar", "Dağılımın genişliği (oktav cinsinden); büyüdükçe başlangıç tahmininin etkisi azalır."],
            ["ac_size", "float > 0", "8.0", "anahtar", "Otokorelasyon penceresi (saniye)."],
            ["max_tempo", "float > 0", "320.0", "anahtar", "Bunun üstündeki tempolar göz ardı edilir."],
            ["aggregate", "fonksiyon", "np.mean", "anahtar", "Zaman boyunca birleştirme. `None` her kare için ayrı tempo verir."],
            ["prior", "scipy.stats.rv_continuous", "None", "anahtar", "Kendi tempo önsel dağılımınız (SciPy). Verilirse `start_bpm` ve `std_bpm` yok sayılır."]
          ],
          doner: "Dizi: tek kanalda `(1,)`. Tek sayı için `tempo[0]` yazın.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("choice", duration=20)
zarf = librosa.onset.onset_strength(y=y, sr=sr)
print("genel tempo:", librosa.feature.tempo(onset_envelope=zarf, sr=sr))

# Zaman içinde değişen tempo
dinamik = librosa.feature.tempo(onset_envelope=zarf, sr=sr, aggregate=None)
print("kare kare  :", dinamik.shape, np.unique(dinamik.round(1))[:5])`,
          cikti: String.raw`genel tempo: [135.99917763]
kare kare  : (862,) [ 68.   89.1 136.  143.6]`,
          sekil: [],
          notlar: ["Sonuç bir dizidir, sayı değil. `float(tempo)` yerine `tempo[0]` ya da `tempo.item()` kullanın."],
          ileri: [
            ["Oktav hatası", "70 yerine 140 (ya da tersi) bulunması olağandır, çünkü iki yorum da ritimle uyumludur. Türe uygun bir `start_bpm` verin. Değerlendirmede hem \"Accuracy1\" hem oktav hatalarını hoş gören \"Accuracy2\" raporlanır."],
            ["Ayrık değerler", "Olası tempolar gecikme ızgarasına bağlıdır: `60 * sr / (hop_length * gecikme)`. Varsayılan ayarlarda 120 civarında adımlar yaklaşık 5–6 BPM'dir. Daha ince sonuç için onset zarfını daha küçük `hop_length` ile hesaplayın."],
            ["Aksak usuller", "Önsel dağılım eşit aralıklı vuruş varsayar. 7/8 ya da 9/8'de bulunan değer çoğu zaman sekizlik ya da ölçü düzeyindedir."]
          ],
          bkz: ["librosa.beat.beat_track", "librosa.feature.tempogram", "librosa.onset.onset_strength"],
          ara: "bpm hız tempo ritim"
        },
        {
          ad: "librosa.feature.tempogram",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Hangi tempoların ne zaman belirgin olduğunu gösteren harita çıkarır.",
          metin: ["Spektrogram \"hangi frekanslar?\" sorusunu yanıtlar, tempogram \"hangi tempolar?\" sorusunu. Tempo değişen bir eserde parlak çizginin kaydığını görürsünüz."],
          neZaman: "Hızlanma, yavaşlama ve tempo belirsizliğini incelerken.",
          imza: ["*", "y=None", "sr=22050", "onset_envelope=None", "hop_length=512", "win_length=384", "center=True", "window='hann'", "norm=np.inf"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["onset_envelope", "ndarray [shape=(..., n) veya (..., m, n)] veya None", "None", "anahtar", "Önceden hesaplanmış onset zarfı (`librosa.onset.onset_strength` çıktısı). Verilirse `y` gerekmez."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int > 0", "384", "anahtar", "Otokorelasyon penceresi (kare). 384 kare varsayılanda ≈8,9 saniyedir."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["window", "str, fonksiyon, sayı, demet veya ndarray [shape=(win_length,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["norm", "{np.inf, -np.inf, 0, float > 0, None}", "np.inf", "anahtar", "Sütun normalleştirmesi."]
          ],
          doner: "`(..., win_length, kare)`; satırlar gecikmedir (kare cinsinden).",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("nutcracker", duration=60)
zarf = librosa.onset.onset_strength(y=y, sr=sr)
T = librosa.feature.tempogram(onset_envelope=zarf, sr=sr)
bpm = librosa.feature.tempo(tg=T, sr=sr)[0]
print(T.shape, "tempo:", round(bpm, 1))

fig, ax = plt.subplots()
librosa.display.specshow(T, sr=sr, x_axis="time", y_axis="tempo",
                         cmap="magma", ax=ax)
ax.axhline(bpm, ls="--", color="w", label=f"{bpm:.0f} BPM")
ax.legend(loc="upper right")
plt.show()`,
          cikti: "(384, 2584) tempo: 112.3",
          sekil: [
            {
              ad: "feature-tempogram",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Yuvarlama yüzünden matriste sıfırın çok az altında değerler bulunabilir; `specshow` bunu görünce iki uçlu (mavi-kırmızı) renk haritası seçer. Örnekteki gibi `cmap=\"magma\"` yazın.", "Satır 0 sıfır gecikmedir, yani \"sonsuz tempo\". Frekansları `librosa.tempo_frequencies` ile alın."],
          ileri: [
            ["Alt katlar", "Otokorelasyon tempo alt katlarını da (yarısı, üçte biri) güçlü gösterir; Fourier tempogramı ise üst katları gösterir. İkisini birleştirmek için `librosa.feature.hybrid_tempogram` kullanın."]
          ],
          bkz: ["librosa.feature.fourier_tempogram", "librosa.feature.hybrid_tempogram", "librosa.tempo_frequencies"],
          ara: "tempo haritası otokorelasyon"
        },
        {
          ad: "librosa.feature.fourier_tempogram",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Tempo haritasını onset zarfının Fourier dönüşümüyle hesaplar.",
          metin: ["Onset zarfını bir ses gibi düşünüp onun STFT'sini alır. Bu \"sesin\" frekansları çok pestir: saniyede birkaç vuruş."],
          neZaman: "Tempo fazı gerektiğinde ya da tempo katlarını üst harmonik olarak görmek istediğinizde.",
          imza: ["*", "y=None", "sr=22050", "onset_envelope=None", "hop_length=512", "win_length=384", "center=True", "window='hann'"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["onset_envelope", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Önceden hesaplanmış onset zarfı (`librosa.onset.onset_strength` çıktısı). Verilirse `y` gerekmez."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int > 0", "384", "anahtar", "Pencere uzunluğu (kare)."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["window", "str, fonksiyon, sayı, demet veya ndarray [shape=(win_length,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."]
          ],
          doner: "`(..., win_length//2 + 1, kare)` şeklinde **karmaşık** dizi.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("nutcracker", duration=60)
zarf = librosa.onset.onset_strength(y=y, sr=sr)
F = librosa.feature.fourier_tempogram(onset_envelope=zarf, sr=sr)
bpm = librosa.fourier_tempo_frequencies(sr=sr)
print(F.shape, F.dtype, bpm.shape)

ort = np.abs(F).mean(axis=1)
sec = (bpm > 40) & (bpm < 240)
print("en güçlü:", round(float(bpm[sec][np.argmax(ort[sec])]), 1), "BPM")`,
          cikti: String.raw`(193, 2585) complex64 (193,)
en güçlü: 222.1 BPM`,
          sekil: [],
          notlar: ["Çizmeden önce `np.abs` alın ve `y_axis=\"fourier_tempo\"` kullanın; `\"tempo\"` ekseni burada yanlış etiket yazar."],
          ileri: [
            ["Çözünürlük", "Tempo kutuları eşit aralıklıdır: `60 * sr / (hop_length * win_length)` ≈ 6,7 BPM. Pencereyi uzatmak ayrıntıyı artırır, tempo değişimini bulandırır."]
          ],
          bkz: ["librosa.feature.tempogram", "librosa.feature.hybrid_tempogram", "librosa.beat.plp", "librosa.fourier_tempo_frequencies"],
          ara: "fourier tempo haritası"
        },
        {
          ad: "librosa.feature.hybrid_tempogram",
          tur: "fonksiyon",
          etiket: ["yeni10"],
          ozet: "Otokorelasyon ve Fourier tempogramlarını tek haritada birleştirir.",
          metin: ["Birinin yanılgısı ötekinde görünmez: biri tempo yarılarını, öteki katlarını fazladan gösterir. İkisinin çarpımında yalnız ortak olan, yani gerçek tempo güçlü kalır."],
          neZaman: "Oktav hatasının sorun olduğu tempo kestirimlerinde.",
          imza: ["*", "y=None", "sr=22050", "onset_envelope=None", "hop_length=512", "win_length=384", "center=True", "window='hann'", "kind='linear'", "fill_value=0.0", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "float > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["onset_envelope", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Önceden hesaplanmış onset zarfı (`librosa.onset.onset_strength` çıktısı). Verilirse `y` gerekmez."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int > 0", "384", "anahtar", "Pencere uzunluğu (kare)."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(win_length,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["kind", "str", "'linear'", "anahtar", "Gecikmeleri tempo ızgarasına taşırken kullanılan ara değerleme."],
            ["fill_value", "float, float demeti veya 'extrapolate'", "0.0", "anahtar", "Aralık dışı değer."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "Ek SciPy argümanları. 1.1'de kullanımdan kaldırıldı; `kind` ve `fill_value` kullanın."]
          ],
          doner: "`(..., win_length//2 + 1, kare)`; satırlar Fourier tempo frekanslarıdır.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("nutcracker", duration=60)
zarf = librosa.onset.onset_strength(y=y, sr=sr)
H = librosa.feature.hybrid_tempogram(onset_envelope=zarf, sr=sr)
bpm = librosa.fourier_tempo_frequencies(sr=sr)
print(H.shape)

ort = H.mean(axis=1)
print("en güçlü:", round(float(bpm[np.argmax(ort)]), 1), "BPM")`,
          cikti: String.raw`(193, 2584)
en güçlü: 107.7 BPM`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Birleştirme", "İki harita geometrik ortalamayla birleştirilir (Peeters, 2005). Geometrik ortalama nedeniyle birinde sıfır olan tempo sonuçta da sıfırdır."]
          ],
          bkz: ["librosa.feature.tempogram", "librosa.feature.fourier_tempogram"],
          ara: "hibrit tempo haritası"
        },
        {
          ad: "librosa.feature.tempogram_ratio",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Tempoya göre sekizlik, üçleme, ikilik gibi alt bölünmelerin gücünü verir.",
          metin: ["Temponun kendisini değil, ritmin iç yapısını betimler: \"bu parçada sekizlikler mi baskın, üçlemeler mi?\" Tempo farklı olsa da aynı ritim kalıbı benzer değerler üretir."],
          neZaman: "Swing, vals ve düz ritimleri birbirinden ayırırken; dans türü sınıflandırmasında.",
          imza: ["*", "y=None", "sr=22050", "onset_envelope=None", "tg=None", "bpm=None", "hop_length=512", "win_length=384", "start_bpm=120", "std_bpm=1.0", "max_tempo=320.0", "freqs=None", "factors=None", "aggregate=None", "prior=None", "center=True", "window='hann'", "kind='linear'", "fill_value=0", "norm=np.inf"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["onset_envelope", "ndarray [shape=(..., n)]", "None", "anahtar", "Önceden hesaplanmış onset zarfı (`librosa.onset.onset_strength` çıktısı). Verilirse `y` gerekmez."],
            ["tg", "ndarray", "None", "anahtar", "Hazır tempogram."],
            ["bpm", "ndarray", "None", "anahtar", "Kare başına hazır tempo kestirimi."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int > 0", "384", "anahtar", "Tempogram penceresi (kare)."],
            ["start_bpm", "float", "120", "anahtar", "`bpm` verilmediğinde başlangıç tahmini."],
            ["std_bpm", "float > 0", "1.0", "anahtar", "Tempo dağılımının genişliği."],
            ["max_tempo", "float > 0", "320.0", "anahtar", "En yüksek tempo."],
            ["freqs", "ndarray", "None", "anahtar", "Tempogram satırlarının BPM değerleri."],
            ["factors", "ndarray", "None", "anahtar", "İncelenecek tempo katları. `None` 13 standart bölünmeyi kullanır."],
            ["aggregate", "fonksiyon", "None", "anahtar", "Zaman boyunca birleştirme. `None` ise kare kare sonuç döner."],
            ["prior", "scipy.stats.rv_continuous", "None", "anahtar", "Tempo önsel dağılımı."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["window", "str, fonksiyon, sayı, demet veya ndarray [shape=(win_length,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["kind", "str", "'linear'", "anahtar", "Ara değerleme türü."],
            ["fill_value", "float", "0", "anahtar", "Aralık dışı değer."],
            ["norm", "{np.inf, -np.inf, 0, float > 0, None}", "np.inf", "anahtar", "Normalleştirme türü: `np.inf` (tepe değeri 1), `1`, `2` ya da `None` (uygulanmaz)."]
          ],
          doner: "`(..., 13, kare)`; `aggregate` verilirse zaman ekseni kalkar.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("sweetwaltz")
R = librosa.feature.tempogram_ratio(y=y, sr=sr, aggregate=np.mean)
adlar = ["16'lık", "noktalı 16'lık", "8'lik üçleme", "8'lik", "noktalı 8'lik",
         "4'lük üçleme", "4'lük", "noktalı 4'lük", "2'lik üçleme", "2'lik",
         "noktalı 2'lik", "1'lik üçleme", "1'lik"]
for i in np.argsort(R)[::-1][:4]:
    print(f"{adlar[i]:16s} {R[i]:.2f}")`,
          cikti: String.raw`4'lük            0.89
2'lik            0.75
noktalı 2'lik    0.60
1'lik            0.42`,
          sekil: [],
          notlar: ["Değerler tempo kestirimine göre hesaplanır; tempo iki kat yanlışsa bütün etiketler bir basamak kayar."],
          ileri: [
            ["Etiketlerin anlamı", "Adlar, bulunan temponun dörtlüğe karşılık geldiği varsayımına dayanır. 6/8'lik ölçüde vuruş noktalı dörtlük olduğundan tabloyu buna göre yorumlayın."]
          ],
          bkz: ["librosa.feature.tempogram", "librosa.feature.metrogram", "librosa.f0_harmonics"],
          ara: "ritim kalıbı bölünme üçleme swing"
        },
        {
          ad: "librosa.feature.metrogram",
          tur: "fonksiyon",
          etiket: ["yeni10"],
          ozet: "Ölçü sayısını (3/4, 4/4, 5/4, 7/4) ele veren oranları tempogramda arar.",
          metin: ["Vuruş 90 BPM, ölçü başları 30 BPM ise aradaki oran 1/3'tür ve parça büyük olasılıkla üç zamanlıdır. Metrogram bu tür oranların ne kadar güçlü olduğunu ölçer."],
          neZaman: "Ölçü (zaman işareti) kestirimi için ilk ipucunu ararken.",
          imza: ["*", "tg", "freqs", "factors=None", "aggregate=np.sum", "kind='linear'", "fill_value=0"],
          parametreler: [
            ["tg", "ndarray", null, "anahtar", "Tempogram. Zorunludur."],
            ["freqs", "ndarray", null, "anahtar", "Tempogram satırlarının BPM değerleri. Zorunludur."],
            ["factors", "ndarray", "None", "anahtar", "Sınanacak oranlar. `None` ise 1/3, 1/4, 1/5, 1/7."],
            ["aggregate", "fonksiyon", "np.sum", "anahtar", "Tempo ekseninde birleştirme. `None` bütün tempo satırlarını ayrı verir."],
            ["kind", "str", "'linear'", "anahtar", "Ara değerleme türü."],
            ["fill_value", "float", "0", "anahtar", "Aralık dışı değer."]
          ],
          doner: "`(..., 4, kare)`; satırlar oranlardır.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("sweetwaltz")
T = librosa.feature.tempogram(y=y, sr=sr)
bpm = librosa.tempo_frequencies(T.shape[0], sr=sr)

M = librosa.feature.metrogram(tg=T, freqs=bpm)
print(M.shape)
for ad, v in zip(("3/4", "4/4", "5/4", "7/4"), M.mean(axis=1)):
    print(ad, round(float(v), 2))`,
          cikti: String.raw`(4, 2119)
3/4 3.77
4/4 2.96
5/4 2.47
7/4 1.98`,
          sekil: [],
          notlar: ["`freqs` ile `tg` aynı türden olmalı: `tempogram` için `librosa.tempo_frequencies`, Fourier ve hibrit için `librosa.fourier_tempo_frequencies`."],
          ileri: [
            ["Kesin karar değildir", "Değerler görelidir ve 3/4 ile 6/8 gibi ortak oranlı ölçüleri tek başına ayıramaz. `factors=[1/9, 1/10]` gibi değerlerle Türk usullerini de deneyebilirsiniz; ancak aksak gruplanışı (2+2+2+3) bu özellik göstermez."]
          ],
          bkz: ["librosa.feature.tempogram", "librosa.feature.tempogram_ratio"],
          ara: "ölçü zaman işareti usul time signature"
        }
      ]
    },
    {
      id: "manipulation",
      ad: "Öznitelik işleme",
      en: "Feature manipulation",
      giris: ["Hazır özelliklere zaman bağlamı ekler."],
      fonksiyonlar: [
        {
          ad: "librosa.feature.delta",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Özelliklerin zaman içindeki değişim hızını hesaplar.",
          metin: ["Aracın yalnız konumunu değil hızını da bilmek gibidir. MFCC \"şu an nasıl bir ses?\" der, delta \"nereye doğru değişiyor?\" der."],
          neZaman: "MFCC, kroma ya da RMS'e dinamik bilgi eklerken.",
          imza: ["data", "*", "width=9", "order=1", "axis=-1", "mode='interp'", "**kwargs"],
          parametreler: [
            ["data", "ndarray", null, "", "Girdi matrisi."],
            ["width", "int > 0, tek", "9", "anahtar", "Türevin hesaplandığı kare sayısı; pozitif ve tek olmalı."],
            ["order", "int > 0", "1", "anahtar", "Türevin derecesi: 1 hız, 2 ivme."],
            ["axis", "int", "-1", "anahtar", "Türevin alınacağı eksen."],
            ["mode", "str, {'interp', 'nearest', 'mirror', 'constant', 'wrap'}", "'interp'", "anahtar", "Uçlardaki dolgu biçimi."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`scipy.signal.savgol_filter`'a iletilir."]
          ],
          doner: "Girdiyle aynı şekilde dizi.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("libri1", duration=5)
mfcc = librosa.feature.mfcc(y=y, sr=sr)
d1 = librosa.feature.delta(mfcc)
d2 = librosa.feature.delta(mfcc, order=2)
print(mfcc.shape, d1.shape, d2.shape)`,
          cikti: "(20, 216) (20, 216) (20, 216)",
          sekil: [],
          notlar: ["`mode=\"interp\"` iken kare sayısı `width`'ten az olamaz. Çok kısa kesitlerde `mode=\"nearest\"` kullanın."],
          ileri: [
            ["İkinci delta", "`delta(delta(x))` ile `delta(x, order=2)` aynı değildir: ikincisi tek bir Savitzky-Golay uydurmasının ikinci türevidir ve daha az yumuşatır. Eski HTK tarifleriyle karşılaştırırken bu farkı hesaba katın."]
          ],
          bkz: ["librosa.feature.mfcc", "librosa.feature.stack_memory"],
          ara: "türev delta ivme dinamik"
        },
        {
          ad: "librosa.feature.stack_memory",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her kareye önceki karelerin değerlerini de ekler.",
          metin: ["Tek fotoğrafa bakarak hareketi anlayamazsınız; son birkaç fotoğrafı yan yana koyunca anlarsınız. Bu fonksiyon her sütunun altına geçmiş sütunları yığar."],
          neZaman: "Bağlam isteyen klasik modellerde ve yinelenme matrisini gürültüye karşı güçlendirirken.",
          imza: ["data", "*", "n_steps=2", "delay=1", "**kwargs"],
          parametreler: [
            ["data", "ndarray [shape=(..., d, t)]", null, "", "Girdi, `(..., d, t)`. Tek boyutlu dizi tek satır sayılır."],
            ["n_steps", "int > 0", "2", "anahtar", "Toplam kaç adım yığılacağı (şimdiki kare dahil)."],
            ["delay", "int != 0", "1", "anahtar", "Adımlar arası kare sayısı. Negatif değer gelecek kareleri ekler."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`np.pad`'e iletilir (ör. `mode=\"edge\"`)."]
          ],
          doner: "`(..., n_steps * d, t)`.",
          kod: String.raw`import librosa
import numpy as np

x = np.arange(6)
print(librosa.feature.stack_memory(x, n_steps=3, delay=1))

y, sr = librosa.loadx("trumpet")
kroma = librosa.feature.chroma_cqt(y=y, sr=sr)
print(kroma.shape, "->", librosa.feature.stack_memory(kroma, n_steps=4,
                                                      delay=3).shape)`,
          cikti: String.raw`[[0 1 2 3 4 5]
 [0 0 1 2 3 4]
 [0 0 0 1 2 3]]
(12, 230) -> (48, 230)`,
          sekil: [],
          notlar: ["İlk sütunlardaki geçmiş sıfırla doldurulur. Benzerlik matrislerinde yapay köşe oluşmaması için `mode=\"edge\"` verin."],
          ileri: [
            ["Bellek", "Boyut `n_steps` katına çıkar. Uzun kayıtta önce `librosa.util.sync` ile vuruşa eşlemek hem hız hem anlam kazandırır."]
          ],
          bkz: ["librosa.segment.recurrence_matrix", "librosa.feature.delta"],
          ara: "bağlam geçmiş gömme embedding"
        }
      ]
    },
    {
      id: "inversion",
      ad: "Öznitelikten sese dönüş",
      en: "Feature inversion",
      giris: ["Özellikten sese ya da STFT'ye yaklaşık dönüş yapar. Bilginin bir bölümü özelliği çıkarırken kaybolduğu için sonuç hiçbir zaman özgün ses değildir; asıl değeri, özelliğin neyi koruduğunu *duyurmasıdır*."],
      fonksiyonlar: [
        {
          ad: "librosa.feature.inverse.mel_to_stft",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Mel spektrogramından yaklaşık STFT genliği üretir.",
          metin: ["128 bantlık özetten 1025 satırlık ayrıntıya dönmeye çalışır. Yanıtı tek olmayan bu soruda negatif olmayan en uygun çözümü arar."],
          neZaman: "Mel çıktısını kendi faz yönteminizle sese çevirmek istediğinizde.",
          imza: ["M", "*", "sr=22050", "n_fft=2048", "power=2.0", "**kwargs"],
          parametreler: [
            ["M", "ndarray [shape=(..., n_mels, n), negatif olmayan]", null, "", "Mel spektrogramı; doğrusal ölçekte (dB değil)."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["n_fft", "int > 0", "2048", "anahtar", "Üretilecek STFT'nin FFT uzunluğu."],
            ["power", "float > 0", "2.0", "anahtar", "Mel spektrogramını üretirken kullanılan üs."],
            ["**kwargs", "", null, "", "Mel filtre ayarları (`fmin`, `fmax`, `htk`, `norm`)."]
          ],
          doner: "`(..., 1 + n_fft//2, kare)` şeklinde genlik.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet", duration=3)
S = np.abs(librosa.stft(y))
M = librosa.feature.melspectrogram(S=S**2, sr=sr, n_mels=128)
S2 = librosa.feature.inverse.mel_to_stft(M, sr=sr)
print(M.shape, "->", S2.shape)
print("göreli hata:", round(float(np.linalg.norm(S - S2) / np.linalg.norm(S)), 3))`,
          cikti: String.raw`(128, 130) -> (1025, 130)
göreli hata: 0.425`,
          sekil: [],
          notlar: ["Log-mel verirseniz sonuç anlamsız olur; önce `librosa.db_to_power` uygulayın."],
          ileri: [
            ["Yöntem", "Her kare için negatif olmayan en küçük kareler (`librosa.util.nnls`) çözülür. Yüksek frekanslarda geniş mel bantları yüzünden ince ayrıntı geri gelmez."]
          ],
          bkz: ["librosa.feature.inverse.mel_to_audio", "librosa.feature.melspectrogram", "librosa.util.nnls"],
          ara: "ters mel"
        },
        {
          ad: "librosa.feature.inverse.mel_to_audio",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Mel spektrogramından doğrudan ses üretir.",
          metin: ["`mel_to_stft` ve `librosa.griffinlim` adımlarını tek çağrıda birleştirir."],
          neZaman: "Mel üreten bir modelin çıktısını hızla dinlerken.",
          imza: ["M", "*", "sr=22050", "n_fft=2048", "hop_length=None", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'", "power=2.0", "n_iter=32", "length=None", "dtype=np.float32", "rng=None", "**kwargs"],
          parametreler: [
            ["M", "ndarray [shape=(..., n_mels, n), negatif olmayan]", null, "", "Mel spektrogramı; doğrusal ölçekte."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "None veya int > 0", "None", "anahtar", "Mel hesaplanırken kullanılan atlama. `None` ise `n_fft // 4`."],
            ["win_length", "None veya int > 0", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["power", "float > 0", "2.0", "anahtar", "Mel spektrogramının üssü."],
            ["n_iter", "int > 0", "32", "anahtar", "Griffin-Lim yineleme sayısı."],
            ["length", "None veya int > 0", "None", "anahtar", "Çıktı uzunluğu."],
            ["dtype", "np.dtype", "np.float32", "anahtar", "Çıktı dizisinin veri türü."],
            ["rng", "None, int, int dizisi, np.random.Generator veya np.random.RandomState", "None", "anahtar", "Rastgelelik kaynağı: tohum sayısı ya da `np.random.Generator`. Yinelenebilir sonuç için verin."],
            ["**kwargs", "", null, "", "Mel filtre ayarları."]
          ],
          doner: "`(..., n)` şeklinde ses.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("libri1", duration=3)
M = librosa.feature.melspectrogram(y=y, sr=sr, n_mels=128)
y2 = librosa.feature.inverse.mel_to_audio(M, sr=sr, length=len(y), rng=0)
print(M.shape, "->", y2.shape, y2.dtype)
# Kaydetmek için: import soundfile as sf; sf.write("geri.wav", y2, sr)`,
          cikti: "(128, 130) -> (66150,) float32",
          sekil: [],
          notlar: ["`hop_length`, `fmin`, `fmax` ve `power` değerlerini ileri dönüşümle aynı verin; yoksa ses hızlanır, yavaşlar ya da boğuklaşır."],
          ileri: [
            ["Yinelenebilirlik", "`rng` parametresi 1.1'de eklendi; artık Griffin-Lim'in başlangıç fazını buradan sabitleyebilirsiniz."]
          ],
          bkz: ["librosa.feature.inverse.mel_to_stft", "librosa.griffinlim"],
          ara: "mel sese çevirme vokoder"
        },
        {
          ad: "librosa.feature.inverse.logfrequency_to_stft",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Logaritmik frekans spektrogramından yaklaşık STFT genliği üretir.",
          metin: ["`mel_to_stft` ile aynı işi `logfrequency_spectrogram` çıktısı için yapar."],
          neZaman: "Log-frekans ekseninde yaptığınız düzenlemeyi STFT'ye geri taşırken.",
          imza: ["L", "*", "sr=22050", "n_fft=2048", "power=2.0", "n_bins=None", "bins_per_octave=12", "fmin=None", "tuning=0.0", "filter_window='triangle'", "norm='slaney'", "**kwargs"],
          parametreler: [
            ["L", "ndarray [shape=(..., n_bins, t), negatif olmayan]", null, "", "`logfrequency_spectrogram` çıktısı."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["n_fft", "int > 0", "2048", "anahtar", "Üretilecek STFT'nin FFT uzunluğu."],
            ["power", "float > 0", "2.0", "anahtar", "Spektrogramın üssü."],
            ["n_bins", "int > 0", "None", "anahtar", "Bant sayısı. `None` ise `L`'nin satır sayısı."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["fmin", "float > 0, str veya None", "None", "anahtar", "En düşük frekans. Hz ya da `\"C2\"` gibi nota adı."],
            ["tuning", "float", "0.0", "anahtar", "Akort sapması; ileri dönüşümdeki değer."],
            ["filter_window", "str veya fonksiyon", "'triangle'", "anahtar", "Filtre biçimi; ileri dönüşümdeki değer."],
            ["norm", "{None, 'slaney' veya sayı}", "'slaney'", "anahtar", "Filtre normalleştirmesi; ileri dönüşümdeki değer."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`librosa.filters.logfrequency`'ye iletilir."]
          ],
          doner: "`(..., 1 + n_fft//2, kare)` şeklinde genlik.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet", duration=2)
ayar = dict(sr=sr, fmin="C2", bins_per_octave=24)
L = librosa.feature.logfrequency_spectrogram(y=y, **ayar)
S = librosa.feature.inverse.logfrequency_to_stft(L, **ayar)
print(L.shape, "->", S.shape)`,
          cikti: "(178, 87) -> (1025, 87)",
          sekil: [],
          notlar: ["`fmin` altındaki frekanslar geri gelmez."],
          ileri: [],
          bkz: ["librosa.feature.logfrequency_spectrogram", "librosa.feature.inverse.logfrequency_to_audio"],
          ara: "ters log frekans"
        },
        {
          ad: "librosa.feature.inverse.logfrequency_to_audio",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Logaritmik frekans spektrogramından ses üretir.",
          metin: ["STFT'ye dönüş ve Griffin-Lim adımlarını birleştirir."],
          neZaman: "Log-frekans temsilinin neyi koruduğunu kulakla denetlerken.",
          imza: ["L", "*", "sr=22050", "n_fft=2048", "hop_length=None", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'", "power=2.0", "n_iter=32", "length=None", "dtype=np.float32", "rng=None", "n_bins=None", "bins_per_octave=12", "fmin=None", "tuning=0.0", "filter_window='triangle'", "norm='slaney'", "**kwargs"],
          parametreler: [
            ["L", "ndarray [shape=(..., n_bins, t), negatif olmayan]", null, "", "`logfrequency_spectrogram` çıktısı."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "None veya int > 0", "None", "anahtar", "İleri dönüşümdeki atlama. `None` ise `n_fft // 4`."],
            ["win_length", "None veya int > 0", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["power", "float > 0", "2.0", "anahtar", "Spektrogramın üssü."],
            ["n_iter", "int > 0", "32", "anahtar", "Griffin-Lim yineleme sayısı."],
            ["length", "None veya int > 0", "None", "anahtar", "Çıktı uzunluğu."],
            ["dtype", "np.dtype", "np.float32", "anahtar", "Çıktı dizisinin veri türü."],
            ["rng", "None, int, int dizisi, np.random.Generator veya np.random.RandomState", "None", "anahtar", "Rastgelelik kaynağı: tohum sayısı ya da `np.random.Generator`. Yinelenebilir sonuç için verin."],
            ["n_bins", "int > 0", "None", "anahtar", "Bant sayısı. `None` ise `L`'nin satır sayısı."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["fmin", "float > 0, str veya None", "None", "anahtar", "En düşük frekans. Hz ya da `\"C2\"` gibi nota adı."],
            ["tuning", "float", "0.0", "anahtar", "Akort sapması."],
            ["filter_window", "str veya fonksiyon", "'triangle'", "anahtar", "Filtre biçimi."],
            ["norm", "{None, 'slaney' veya sayı}", "'slaney'", "anahtar", "Filtre normalleştirmesi."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`librosa.filters.logfrequency`'ye iletilir."]
          ],
          doner: "`(..., n)` şeklinde ses.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet", duration=2)
ayar = dict(sr=sr, fmin="C2", bins_per_octave=24)
L = librosa.feature.logfrequency_spectrogram(y=y, **ayar)
y2 = librosa.feature.inverse.logfrequency_to_audio(L, length=len(y), rng=0,
                                                   **ayar)
print(L.shape, "->", y2.shape)`,
          cikti: "(178, 87) -> (44100,)",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.feature.inverse.logfrequency_to_stft", "librosa.griffinlim"],
          ara: "log frekans sese çevirme"
        },
        {
          ad: "librosa.feature.inverse.pitch_to_stft",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Nota spektrogramından yaklaşık STFT genliği üretir.",
          metin: ["Her notanın enerjisini, o notanın kapladığı FFT kutularına geri dağıtır."],
          neZaman: "Nota düzeninde maske uygulayıp (bir notayı susturmak gibi) STFT'ye dönerken.",
          imza: ["P", "*", "sr=22050", "n_fft=2048", "power=2.0", "n_pitches=None", "fmin=None", "intervals='equal'", "bins_per_octave=12", "tuning=0.0", "filter_window=None", "norm=None", "**kwargs"],
          parametreler: [
            ["P", "ndarray [shape=(..., n_pitches, t), negatif olmayan]", null, "", "`pitch_spectrogram` çıktısı."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["n_fft", "int > 0", "2048", "anahtar", "Üretilecek STFT'nin FFT uzunluğu."],
            ["power", "float > 0", "2.0", "anahtar", "Spektrogramın üssü."],
            ["n_pitches", "int > 0", "None", "anahtar", "Bant sayısı. `None` ise `P`'nin satır sayısı."],
            ["fmin", "float > 0, str veya None", "None", "anahtar", "En pes bandın merkezi. 128 bantta `None`, MIDI 0'dır."],
            ["intervals", "str veya float dizisi", "'equal'", "anahtar", "Aralık sistemi; ileri dönüşümdeki değer."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["tuning", "float", "0.0", "anahtar", "Akort sapması."],
            ["filter_window", "str, fonksiyon veya None", "None", "anahtar", "Bant biçimi."],
            ["norm", "{None, 'slaney' veya sayı}", "None", "anahtar", "Filtre normalleştirmesi."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`librosa.filters.pitch_filterbank`'e iletilir."]
          ],
          doner: "`(..., 1 + n_fft//2, kare)` şeklinde genlik.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet", duration=2)
P = librosa.feature.pitch_spectrogram(y=y, sr=sr)
S = librosa.feature.inverse.pitch_to_stft(P, sr=sr)
print(P.shape, "->", S.shape)`,
          cikti: "(128, 87) -> (1025, 87)",
          sekil: [],
          notlar: ["Bir yarım ton içindeki sapmalar (vibrato, koma) kaybolur; enerji banda düz yayılır."],
          ileri: [],
          bkz: ["librosa.feature.pitch_spectrogram", "librosa.feature.inverse.pitch_to_audio"],
          ara: "nota ters dönüşüm"
        },
        {
          ad: "librosa.feature.inverse.pitch_to_audio",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Nota spektrogramından ses üretir.",
          metin: ["Notalara indirgenmiş temsili dinlenebilir hale getirir; perde bantları geniş olduğu için tını özgün kayda göre belirgin biçimde bulanıklaşır."],
          neZaman: "Nota düzeyindeki bir temsilin yeterince bilgi taşıyıp taşımadığını dinleyerek sınarken.",
          imza: ["P", "*", "sr=22050", "n_fft=2048", "hop_length=None", "win_length=None", "window='hann'", "center=True", "pad_mode='constant'", "power=2.0", "n_iter=32", "length=None", "dtype=np.float32", "n_pitches=None", "fmin=None", "intervals='equal'", "bins_per_octave=12", "tuning=0.0", "filter_window=None", "norm=None", "**kwargs"],
          parametreler: [
            ["P", "ndarray [shape=(..., n_pitches, t), negatif olmayan]", null, "", "`pitch_spectrogram` çıktısı."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["hop_length", "None veya int > 0", "None", "anahtar", "İleri dönüşümdeki atlama. `None` ise `n_fft // 4`."],
            ["win_length", "None veya int > 0", "None", "anahtar", "Pencere fonksiyonunun uzunluğu. `None` ise `n_fft` kullanılır; kısa verilirse pencere `n_fft` uzunluğuna sıfırla doldurulur."],
            ["window", "str, demet, sayı, fonksiyon veya ndarray [shape=(n_fft,)]", "'hann'", "anahtar", "Pencere fonksiyonu: ad (`\"hann\"`), `(ad, parametre)` demeti, `n_fft` uzunluğunda dizi ya da fonksiyon."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["pad_mode", "str", "'constant'", "anahtar", "`center=True` iken uçların nasıl doldurulacağı (`np.pad` modu)."],
            ["power", "float > 0", "2.0", "anahtar", "Spektrogramın üssü."],
            ["n_iter", "int > 0", "32", "anahtar", "Griffin-Lim yineleme sayısı."],
            ["length", "None veya int > 0", "None", "anahtar", "Çıktı uzunluğu."],
            ["dtype", "np.dtype", "np.float32", "anahtar", "Çıktı dizisinin veri türü."],
            ["n_pitches", "int > 0", "None", "anahtar", "Bant sayısı."],
            ["fmin", "float > 0, str veya None", "None", "anahtar", "En pes bandın merkezi."],
            ["intervals", "str veya float dizisi", "'equal'", "anahtar", "Aralık sistemi."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["tuning", "float", "0.0", "anahtar", "Akort sapması."],
            ["filter_window", "str, fonksiyon veya None", "None", "anahtar", "Bant biçimi."],
            ["norm", "{None, 'slaney' veya sayı}", "None", "anahtar", "Filtre normalleştirmesi."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`librosa.filters.pitch_filterbank`'e iletilir."]
          ],
          doner: "`(..., n)` şeklinde ses.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet", duration=2)
P = librosa.feature.pitch_spectrogram(y=y, sr=sr)
y2 = librosa.feature.inverse.pitch_to_audio(P, sr=sr, length=len(y))
print(P.shape, "->", y2.shape)`,
          cikti: "(128, 87) -> (44100,)",
          sekil: [],
          notlar: ["Kardeşlerinden farklı olarak 1.1.0'da `rng` parametresi yoktur; `rng=0` yazarsanız `TypeError` alırsınız. Yinelenebilir sonuç için `pitch_to_stft` çıktısını `librosa.griffinlim(S, rng=0)`'a verin."],
          ileri: [],
          bkz: ["librosa.feature.inverse.pitch_to_stft", "librosa.griffinlim"],
          ara: "nota sese çevirme"
        },
        {
          ad: "librosa.feature.inverse.mfcc_to_mel",
          tur: "fonksiyon",
          etiket: [],
          ozet: "MFCC'den yaklaşık mel spektrogramına döner.",
          metin: ["MFCC'yi üretirken atılan ince kıvrımlar geri gelmez; bulanık bir mel spektrogramı elde edersiniz."],
          neZaman: "MFCC'nin hangi ayrıntıları koruduğunu görselleştirirken.",
          imza: ["mfcc", "*", "n_mels=128", "dct_type=2", "norm='ortho'", "ref=1.0", "lifter=0"],
          parametreler: [
            ["mfcc", "ndarray [shape=(..., n_mfcc, n)]", null, "", "MFCC matrisi."],
            ["n_mels", "int > 0", "128", "anahtar", "Üretilecek mel bandı sayısı."],
            ["dct_type", "{1, 2, 3}", "2", "anahtar", "`mfcc`'de kullanılan DCT türü."],
            ["norm", "None veya 'ortho'", "'ortho'", "anahtar", "`mfcc`'de kullanılan DCT normalleştirmesi."],
            ["ref", "float", "1.0", "anahtar", "dB'den güce dönüşte kullanılacak referans."],
            ["lifter", "sayı >= 0", "0", "anahtar", "`mfcc`'de kullanılan lifter değeri."]
          ],
          doner: "`(..., n_mels, kare)` şeklinde güç ölçeğinde mel spektrogramı.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("libri1", duration=3)
M_db = librosa.power_to_db(librosa.feature.melspectrogram(y=y, sr=sr))
for n in (13, 40, 128):
    geri = librosa.feature.inverse.mfcc_to_mel(
        librosa.feature.mfcc(S=M_db, n_mfcc=n))
    fark = np.abs(M_db - librosa.power_to_db(geri)).mean()
    print(f"n_mfcc={n:3d}  ortalama fark: {fark:.2f} dB")`,
          cikti: String.raw`n_mfcc= 13  ortalama fark: 2.96 dB
n_mfcc= 40  ortalama fark: 1.64 dB
n_mfcc=128  ortalama fark: 0.00 dB`,
          sekil: [],
          notlar: ["`lifter` ve `dct_type` değerlerini `mfcc` çağrısıyla aynı verin."],
          ileri: [],
          bkz: ["librosa.feature.mfcc", "librosa.feature.inverse.mfcc_to_audio"],
          ara: "ters mfcc"
        },
        {
          ad: "librosa.feature.inverse.mfcc_to_audio",
          tur: "fonksiyon",
          etiket: [],
          ozet: "MFCC'den doğrudan ses üretir.",
          metin: ["MFCC → mel → STFT → ses zincirini tek adımda çalıştırır. Sonuç fısıltıya benzer: ünlüler anlaşılır, perde kaybolmuştur."],
          neZaman: "Öğrencilere ya da kendinize \"MFCC neyi duyar, neyi duymaz?\" sorusunu dinleterek yanıtlarken.",
          imza: ["mfcc", "*", "n_mels=128", "dct_type=2", "norm='ortho'", "ref=1.0", "lifter=0", "rng=None", "**kwargs"],
          parametreler: [
            ["mfcc", "ndarray [shape=(..., n_mfcc, n)]", null, "", "MFCC matrisi."],
            ["n_mels", "int > 0", "128", "anahtar", "Ara adımdaki mel bandı sayısı."],
            ["dct_type", "{1, 2, 3}", "2", "anahtar", "`mfcc`'deki DCT türü."],
            ["norm", "None veya 'ortho'", "'ortho'", "anahtar", "`mfcc`'deki DCT normalleştirmesi."],
            ["ref", "float", "1.0", "anahtar", "dB referansı."],
            ["lifter", "sayı >= 0", "0", "anahtar", "`mfcc`'deki lifter değeri."],
            ["rng", "None, int, int dizisi, np.random.Generator veya np.random.RandomState", "None", "anahtar", "Rastgelelik kaynağı: tohum sayısı ya da `np.random.Generator`. Yinelenebilir sonuç için verin."],
            ["**kwargs", "", null, "", "`mel_to_audio`'ya iletilir (`sr`, `n_fft`, `hop_length`, `n_iter`, `length`)."]
          ],
          doner: "`(..., n)` şeklinde ses.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("libri1", duration=3)
mfcc = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=20)
y2 = librosa.feature.inverse.mfcc_to_audio(mfcc, sr=sr, length=len(y), rng=0)
print(mfcc.shape, "->", y2.shape)`,
          cikti: "(20, 130) -> (66150,)",
          sekil: [],
          notlar: ["Örnekleme hızını `sr=` ile vermeyi unutmayın; bu argüman `mel_to_audio`'ya iletilir ve varsayılanı 22050'dir."],
          ileri: [],
          bkz: ["librosa.feature.inverse.mfcc_to_mel", "librosa.feature.inverse.mel_to_audio"],
          ara: "mfcc sese çevirme"
        }
      ]
    }
  ]
});
