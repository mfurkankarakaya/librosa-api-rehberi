/* Modül 13: Dizi modelleme */
REHBER.modul({
  no: 13,
  id: "sequence",
  ad: "Dizi modelleme",
  en: "Sequential modeling",
  giris: ["Zaman içinde sıralı verilerle çalışır: iki icrayı hizalamak, ortak bölümleri bulmak ve gürültülü tahminleri tutarlı bir diziye dönüştürmek.", "İki ana araç vardır. `dtw` iki diziyi eşler; `viterbi` ailesi tek bir dizideki en olası durumları bulur."],
  bolumler: [
    {
      id: "sequence",
      ad: "Dizi modelleme",
      en: "Sequential modeling",
      giris: ["Hizalama, puanlama, durum çözme ve geçiş matrisi üretimi."],
      fonksiyonlar: [
        {
          ad: "librosa.sequence.dtw",
          tur: "fonksiyon",
          etiket: [],
          ozet: "İki diziyi, birini esneterek öteki ile eşler (dinamik zaman bükme).",
          metin: ["Aynı eseri iki piyanist farklı hızda çalar; birinin 40. saniyesi ötekinin 47. saniyesidir. DTW, iki icrayı nota nota eşleyen en ucuz yolu bulur."],
          neZaman: "İki icrayı ya da ses ile MIDI'yi hizalarken; melodik benzerlik ölçerken.",
          imza: ["X=None", "Y=None", "*", "C=None", "metric='euclidean'", "step_sizes_sigma=None", "weights_add=None", "weights_mul=None", "subseq=False", "backtrack=True", "global_constraints=False", "band_rad=0.25", "return_steps=False"],
          parametreler: [
            ["X", "ndarray [shape=(..., K, N)]", "None", "", "Birinci özellik matrisi, `(..., K, N)`."],
            ["Y", "ndarray [shape=(..., K, M)]", "None", "", "İkinci özellik matrisi, `(..., K, M)`."],
            ["C", "ndarray [shape=(N, M)]", "None", "anahtar", "Hazır maliyet matrisi. Verilirse `X` ve `Y` verilmez."],
            ["metric", "str", "'euclidean'", "anahtar", "Uzaklık ölçüsü: `\"euclidean\"`, `\"cosine\"` ve diğer SciPy/scikit-learn adları."],
            ["step_sizes_sigma", "ndarray [shape=[n, 2]]", "None", "anahtar", "İzin verilen adımlar. Varsayılan (1,1), (0,1), (1,0)."],
            ["weights_add", "ndarray [shape=[n, ]]", "None", "anahtar", "Adımlara eklenen cezalar."],
            ["weights_mul", "ndarray [shape=[n, ]]", "None", "anahtar", "Adımların çarpımsal cezaları."],
            ["subseq", "bool", "False", "anahtar", "`True` ise kısa diziyi uzun dizinin içinde arar."],
            ["backtrack", "bool", "True", "anahtar", "`False` ise yalnız maliyet matrisi hesaplanır."],
            ["global_constraints", "bool", "False", "anahtar", "`True` ise köşegen çevresindeki bir şeritle sınırlanır (Sakoe-Chiba)."],
            ["band_rad", "float", "0.25", "anahtar", "Şeridin yarıçapı (oran)."],
            ["return_steps", "bool", "False", "anahtar", "`True` ise adım matrisi de döner; `dtw_backtracking` için gereklidir."]
          ],
          doner: "`(D, wp)`: `(N, M)` birikimli maliyet ve `(L, 2)` hizalama yolu. Son maliyet `D[-1, -1]`'dir.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("brahms", offset=10, duration=15)
yavas = librosa.effects.time_stretch(y, rate=0.8)
X = librosa.feature.chroma_cens(y=y, sr=sr)
Y = librosa.feature.chroma_cens(y=yavas, sr=sr)

D, yol = librosa.sequence.dtw(X, Y, metric="cosine")
print("maliyet:", D.shape, " yol:", yol.shape)
yol = yol[::-1]                               # baştan sona sırala
egim = np.polyfit(yol[:, 0], yol[:, 1], 1)[0]
print("ortalama eğim:", round(float(egim), 2), "(1 / 0.8 = 1.25 beklenir)")

fig, ax = plt.subplots(figsize=(4.8, 4))
librosa.display.specshow(D, sr=sr, x_axis="time", y_axis="time", ax=ax)
t = librosa.frames_to_time(yol, sr=sr)
ax.plot(t[:, 1], t[:, 0], color="w", lw=2)
ax.set(xlabel="yavaş sürüm", ylabel="özgün")
plt.show()`,
          cikti: String.raw`maliyet: (646, 808)  yol: (808, 2)
ortalama eğim: 1.25 (1 / 0.8 = 1.25 beklenir)`,
          sekil: [
            {
              ad: "sequence-dtw",
              en: 720,
              boy: 600
            }
          ],
          notlar: ["Yol **sondan başa** doğru sıralıdır. Kullanmadan önce `wp[::-1]` ile çevirin.", "Kosinüs uzaklığında tümü sıfır olan bir kare `NaN` üretir ve hata verir. Sessiz karelere küçük bir sayı ekleyin ya da `metric=\"euclidean\"` kullanın."],
          ileri: [
            ["Bellek N × M'dir", "23 ms'lik karelerle iki 5 dakikalık kayıt ≈13 000 × 13 000 `float64`, yani 1 GB'ı aşar. Özelliği saniyede 5–10 kareye seyreltin, sonra gerekiyorsa yerel olarak inceltin."],
            ["Patolojik eşleşme", "Varsayılan adımlar bir karenin yüzlerce kareye eşlenmesine izin verir. `step_sizes_sigma=np.array([[1, 1], [1, 2], [2, 1]])` eğimi 0,5–2 arasında tutar."],
            ["Uzaklığı karşılaştırmak", "`D[-1, -1]` dizi uzunluğuyla büyür. Eserler arası sıralamada yol uzunluğuna bölün: `D[-1, -1] / len(wp)`."],
            ["Alt dizi araması", "`subseq=True` iken bitiş noktası `np.argmin(D[-1])`'dir; başlangıç, yolun son elemanından okunur."],
            ["Kaynak", "Müller (2015), *Fundamentals of Music Processing*, 3. bölüm."]
          ],
          bkz: ["librosa.sequence.path_to_steps", "librosa.sequence.rqa", "librosa.segment.cross_similarity", "librosa.feature.chroma_cens"],
          ara: "hizalama zaman bükme senkron icra karşılaştırma"
        },
        {
          ad: "librosa.sequence.rqa",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Benzerlik matrisinde en uzun ortak yolu puanlayarak bulur.",
          metin: ["DTW iki diziyi baştan sona eşlemeye zorlar. RQA ise \"ortak olan en uzun parça hangisi?\" diye sorar; başı ve sonu serbesttir, aradaki küçük boşluklara da izin verir."],
          neZaman: "Cover şarkı tespitinde ya da iki kayıtta ortak bölüm ararken.",
          imza: ["sim", "*", "gap_onset=1", "gap_extend=1", "knight_moves=True", "backtrack=True"],
          parametreler: [
            ["sim", "ndarray [shape=(N, M), negatif olmayan]", null, "", "Benzerlik matrisi; negatif olmayan."],
            ["gap_onset", "float > 0", "1", "anahtar", "Yola boşluk açmanın cezası."],
            ["gap_extend", "float > 0", "1", "anahtar", "Boşluğu uzatmanın cezası."],
            ["knight_moves", "bool", "True", "anahtar", "`True` ise satrançtaki at hamlesine benzer adımlara (küçük tempo farklarına) izin verir."],
            ["backtrack", "bool", "True", "anahtar", "`False` ise yalnız puan matrisi döner."]
          ],
          doner: "`(puan, yol)`: `(N, M)` puan matrisi ve `(k, 2)` eşleşme çiftleri.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("brahms", offset=0, duration=20)
y2, _ = librosa.loadx("brahms", offset=8, duration=20)
k1 = librosa.feature.chroma_cens(y=y, sr=sr, hop_length=2048)
k2 = librosa.feature.chroma_cens(y=y2, sr=sr, hop_length=2048)
S = librosa.segment.cross_similarity(k1, k2, mutual=True)

puan, yol = librosa.sequence.rqa(S.astype(float))   # bool verme!
print("en yüksek puan:", puan.max())
bas = librosa.frames_to_time(yol[0], sr=sr, hop_length=2048)
son = librosa.frames_to_time(yol[-1], sr=sr, hop_length=2048)
print("2. kayıt", bas[0].round(1), "-", son[0].round(1),
      " 1. kayıt", bas[1].round(1), "-", son[1].round(1))`,
          cikti: String.raw`en yüksek puan: 131.0
2. kayıt 0.0 - 12.1  1. kayıt 7.9 - 20.0`,
          sekil: [],
          notlar: ["Girdi **benzerlik** olmalıdır; DTW'nin aksine puan en büyüklenir.", "`cross_similarity` ve `recurrence_matrix` varsayılan olarak `bool` döner; `rqa` girdinin türünü koruduğu için puanlar da `True`'da takılır. Önce `S.astype(float)` yazın."],
          ileri: [
            ["Üç ölçü", "Ceza değerleri `np.inf` verilirse boşluksuz S ölçüsü, ayrıca `knight_moves=False` ile yalnız çapraz L ölçüsü elde edilir. Varsayılan Q ölçüsüdür (Serrà, Serra ve Andrzejak, 2009)."]
          ],
          bkz: ["librosa.sequence.dtw", "librosa.segment.cross_similarity", "librosa.segment.recurrence_matrix"],
          ara: "cover ortak bölüm qmax"
        },
        {
          ad: "librosa.sequence.path_to_steps",
          tur: "fonksiyon",
          etiket: ["yeni10"],
          ozet: "DTW yolunu, düzgün bir zaman ızgarasına çevirir.",
          metin: ["DTW yolu basamaklıdır: bazen yalnız bir taraf ilerler. Bu fonksiyon ikinci dizinin her karesi için birincide nereye bakılacağını hesaplar; sonuç kesirli olabilir."],
          neZaman: "Hizalamadan sonra bir kaydı ötekinin zamanlamasına göre yeniden çaldırırken.",
          imza: ["path", "*", "inverse=False"],
          parametreler: [
            ["path", "ndarray [shape=(k, 2)]", null, "", "`(k, 2)` şeklinde eşleşme çiftleri."],
            ["inverse", "bool", "False", "anahtar", "`False` birinci diziyi ikincinin zamanına, `True` ikinciyi birincinin zamanına taşır."]
          ],
          doner: "Kesirli kare konumlarından oluşan dizi.",
          kod: String.raw`import librosa
import numpy as np

yol = np.array([[0, 0], [1, 1], [1, 2], [2, 3], [3, 3], [4, 4]])
print("1. diziyi 2.nin zamanına:", librosa.sequence.path_to_steps(yol))
print("2. diziyi 1.nin zamanına:",
      librosa.sequence.path_to_steps(yol, inverse=True))`,
          cikti: String.raw`1. diziyi 2.nin zamanına: [0. 1. 1. 3. 4.]
2. diziyi 1.nin zamanına: [0. 2. 3. 3. 4.]`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Bir kaydı ötekine uydurmak", "Çıktıyı `librosa.phase_vocoder(D, t_out=adimlar)`'a verip `librosa.istft` uygulayın. `D` burada birinci kaydın STFT'sidir. Yönün doğru olduğunu uzunluktan anlarsınız: adım sayısı *hedef* kaydın kare sayısına eşit olmalıdır."]
          ],
          bkz: ["librosa.sequence.dtw", "librosa.phase_vocoder"],
          ara: "dtw yol ızgara senkron"
        },
        {
          ad: "librosa.sequence.viterbi",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Gürültülü gözlemlerden en olası durum dizisini bulur.",
          metin: ["Komşu odada biri akor çalıyor, siz duvarın arkasından zar zor duyuyorsunuz. Tek tek anlara bakarsanız çok yanılırsınız. \"Akorlar her saniyede on kez değişmez\" bilgisini de katarsanız mantıklı bir dizi ortaya çıkar."],
          neZaman: "Üretici modellerden gelen olabilirlikleri (HMM gözlem olasılığı) çözerken.",
          imza: ["prob", "transition", "*", "p_init=None", "return_logp=False", "transition_min_prob=None"],
          parametreler: [
            ["prob", "ndarray [shape=(..., n_states, n_steps), negatif olmayan]", null, "", "`(..., durum, zaman)`; durum verildiğinde gözlemin olasılığı, `P(gözlem | durum)`."],
            ["transition", "ndarray [shape=(n_states, n_states), negatif olmayan]", null, "", "Geçiş matrisi. Her satırın toplamı 1 olmalı."],
            ["p_init", "ndarray [shape=(n_states,)]", "None", "anahtar", "Başlangıç durumu dağılımı. `None` düz dağılım varsayar."],
            ["return_logp", "bool", "False", "anahtar", "`True` ise yolun log olasılığı da döner."],
            ["transition_min_prob", "float, >=0", "None", "anahtar", "Bundan küçük geçişler hesaba katılmaz; hız kazandırır."]
          ],
          doner: "`(..., zaman)` şeklinde durum dizisi; `return_logp=True` ise `(durumlar, logp)`.",
          kod: String.raw`import librosa
import numpy as np

# Durumlar: 0 = sağlıklı, 1 = ateşli.  Gözlemler: normal, üşüme, baş dönmesi
gozlem = np.array([[0.5, 0.4, 0.1],
                   [0.1, 0.3, 0.6]])
gecis = np.array([[0.7, 0.3],
                  [0.4, 0.6]])
ilk = np.array([0.6, 0.4])                    # liste değil, dizi olmalı
durum, logp = librosa.sequence.viterbi(gozlem, gecis, p_init=ilk,
                                       return_logp=True)
print(durum, np.exp(logp).round(5))`,
          cikti: "[0 0 1] [0.01512]",
          sekil: [],
          notlar: ["Sinir ağı çıktıları `P(durum | gözlem)` türündedir; onlar için `viterbi_discriminative` kullanın."],
          ileri: [
            ["Satır toplamı", "Geçiş matrisinin **satırları** 1 etmelidir (`transition[i, j]`: i'den j'ye). Devriğini vermek en sık yapılan hatadır."],
            ["Karmaşıklık", "Süre O(T·K²)'dir. Çok durumlu yerel geçişlerde `transition_min_prob` vererek seyrekliği kullanabilirsiniz."]
          ],
          bkz: ["librosa.sequence.viterbi_discriminative", "librosa.sequence.transition_loop", "librosa.pyin"],
          ara: "hmm gizli markov durum çözme"
        },
        {
          ad: "librosa.sequence.viterbi_discriminative",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sınıflandırıcı çıktısını, zaman tutarlılığını da gözeterek etiket dizisine çevirir.",
          metin: ["Akor tanıyan modeliniz her kare için olasılık verir ama arada saçmalar: do, do, fa♯, do. Bu fonksiyon tek karelik sıçramaları düzeltir."],
          neZaman: "Sinir ağı ya da scikit-learn sınıflandırıcısının kare kare tahminlerini yumuşatırken (akor, bölüm, makam).",
          imza: ["prob", "transition", "*", "p_state=None", "p_init=None", "return_logp=False", "transition_min_prob=None"],
          parametreler: [
            ["prob", "ndarray [shape=(..., n_states, n_steps), negatif olmayan]", null, "", "`(..., durum, zaman)`; `P(durum | gözlem)`. Her sütunun toplamı 1 olmalı."],
            ["transition", "ndarray [shape=(n_states, n_states), negatif olmayan]", null, "", "Geçiş matrisi. Her satırın toplamı 1 olmalı."],
            ["p_state", "ndarray [shape=(n_states,)]", "None", "anahtar", "Durumların genel sıklığı. Eğitim verisindeki sınıf oranlarını verin."],
            ["p_init", "ndarray [shape=(n_states,)]", "None", "anahtar", "Başlangıç durumu dağılımı. `None` düz dağılım varsayar."],
            ["return_logp", "bool", "False", "anahtar", "`True` ise yolun log olasılığı da döner."],
            ["transition_min_prob", "float, >= 0", "None", "anahtar", "Bundan küçük geçişler hesaba katılmaz; hız kazandırır."]
          ],
          doner: "`(..., zaman)` şeklinde etiket dizisi; `return_logp=True` ise `(durumlar, logp)`.",
          kod: String.raw`import librosa
import numpy as np

rng = np.random.default_rng(0)
gercek = np.repeat([0, 1, 2, 0], 25)
p = np.full((3, 100), 0.25)
p[gercek, np.arange(100)] = 0.5
p = rng.dirichlet(np.ones(3), size=100).T * 0.6 + p * 0.4
p /= p.sum(axis=0)

gecis = librosa.sequence.transition_loop(3, 0.95)
ham = p.argmax(axis=0)
duzgun = librosa.sequence.viterbi_discriminative(p, gecis)
print("doğruluk ham    :", (ham == gercek).mean())
print("doğruluk viterbi:", (duzgun == gercek).mean())`,
          cikti: String.raw`doğruluk ham    : 0.49
doğruluk viterbi: 0.98`,
          sekil: [],
          notlar: ["`logp` normalleştirilmemiştir; olasılık olarak yorumlamayın."],
          ileri: [
            ["`p_state` önemlidir", "Verilmezse sınıfların eşit sıklıkta olduğu varsayılır. Dengesiz veride (örneğin \"akor yok\" sınıfı çok baskınsa) eğitim oranlarını vermek sonucu değiştirir."],
            ["Geçiş olasılığını ayarlamak", "`transition_loop` için `p = 1 - 1/ortalama_süre(kare)` iyi bir başlangıçtır; sonra doğrulama kümesinde ince ayar yapın."]
          ],
          bkz: ["librosa.sequence.viterbi", "librosa.sequence.viterbi_binary", "librosa.sequence.transition_loop"],
          ara: "akor tanıma yumuşatma etiket sınıflandırıcı"
        },
        {
          ad: "librosa.sequence.viterbi_binary",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Birbirinden bağımsız etiketleri (aynı anda birden çoğu etkin olabilen) ayrı ayrı çözer.",
          metin: ["Çalgı tanımada piyano ile keman aynı anda çalabilir; \"hangisi?\" değil, her biri için \"var mı, yok mu?\" diye sorulur. Fonksiyon her etiketi ayrı bir açık/kapalı problemi olarak çözer."],
          neZaman: "Çalgı etkinliği, ses var/yok, çoklu etiket tahminlerini düzeltirken.",
          imza: ["prob", "transition", "*", "p_state=None", "p_init=None", "return_logp=False", "transition_min_prob=None"],
          parametreler: [
            ["prob", "ndarray [shape=(..., n_steps,) veya (..., n_states, n_steps)], negatif olmayan", null, "", "`(zaman,)` ya da `(..., etiket, zaman)`; etiketin etkin olma olasılığı."],
            ["transition", "ndarray [shape=(2, 2) veya (n_states, 2, 2)], negatif olmayan", null, "", "`(2, 2)` ya da etiket başına `(etiket, 2, 2)`. Satır 0 kapalıdan, satır 1 açıktan geçişlerdir."],
            ["p_state", "ndarray [shape=(n_states,)]", "None", "anahtar", "Her etiketin genel etkinlik oranı. `None` ise 0.5."],
            ["p_init", "ndarray [shape=(n_states,)]", "None", "anahtar", "Başlangıç durumu dağılımı. `None` düz dağılım varsayar."],
            ["return_logp", "bool", "False", "anahtar", "`True` ise yolun log olasılığı da döner."],
            ["transition_min_prob", "float, >= 0", "None", "anahtar", "Bundan küçük geçişler hesaba katılmaz; hız kazandırır."]
          ],
          doner: "`(..., etiket, zaman)` şeklinde 0/1 matris.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet")
rms = librosa.feature.rms(y=y)[0]
p = rms / (rms + 0.02)                        # 0-1 arası "ses var" olasılığı

gecis = np.array([[0.9, 0.1],
                  [0.1, 0.9]])
durum = librosa.sequence.viterbi_binary(p, gecis)
print(durum.shape)
print("geçiş sayısı ham:", int(np.abs(np.diff(p > 0.5)).sum()),
      " viterbi:", int(np.abs(np.diff(durum[0])).sum()))`,
          cikti: String.raw`(1, 230)
geçiş sayısı ham: 5  viterbi: 1`,
          sekil: [],
          notlar: ["Tek boyutlu girdide bile sonuç `(1, zaman)`'dır."],
          ileri: [
            ["Bağımsızlık varsayımı", "Etiketler arası ilişki (piyano varsa keman da olur) kullanılmaz. Sütun toplamının 1 olması gerekmez."]
          ],
          bkz: ["librosa.sequence.viterbi_discriminative", "librosa.sequence.transition_loop"],
          ara: "çoklu etiket ikili açık kapalı vad"
        },
        {
          ad: "librosa.sequence.transition_uniform",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her durumdan her duruma eşit olasılıkla geçilen matris üretir.",
          metin: ["\"Geçmiş hiçbir şey söylemiyor\" demektir."],
          neZaman: "Zaman bilgisinin katkısını ölçmek için karşılaştırma ölçütü olarak.",
          imza: ["n_states"],
          parametreler: [
            ["n_states", "int > 0", null, "", "Durum sayısı."]
          ],
          doner: "`(n_states, n_states)`; her hücre `1/n_states`.",
          kod: String.raw`import librosa

print(librosa.sequence.transition_uniform(3).round(3))`,
          cikti: String.raw`[[0.333 0.333 0.333]
 [0.333 0.333 0.333]
 [0.333 0.333 0.333]]`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Etkisi", "Bu matrisle Viterbi, kare kare en olası durumu seçmekle aynı sonucu verir."]
          ],
          bkz: ["librosa.sequence.transition_loop", "librosa.sequence.viterbi"],
          ara: "geçiş matrisi düz"
        },
        {
          ad: "librosa.sequence.transition_loop",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bulunduğu durumda kalmayı yeğleyen geçiş matrisi üretir.",
          metin: ["Akorlar, bölümler, çalgılar çoğu zaman bir süre aynı kalır. `prob=0.9`, \"bir sonraki karede de %90 aynı durumdayız\" der."],
          neZaman: "Kare kare tahminleri yumuşatırken en çok kullanacağınız matris budur.",
          imza: ["n_states", "prob"],
          parametreler: [
            ["n_states", "int > 1", null, "", "Durum sayısı."],
            ["prob", "float, [0, 1] veya dizi, uzunluk=n_states", null, "", "Aynı durumda kalma olasılığı; tek sayı ya da durum başına değer."]
          ],
          doner: "`(n_states, n_states)` şeklinde matris.",
          kod: String.raw`import librosa

print(librosa.sequence.transition_loop(3, 0.9))
print(librosa.sequence.transition_loop(3, [0.9, 0.5, 0.8]).round(2))`,
          cikti: String.raw`[[0.9  0.05 0.05]
 [0.05 0.9  0.05]
 [0.05 0.05 0.9 ]]
[[0.9  0.05 0.05]
 [0.25 0.5  0.25]
 [0.1  0.1  0.8 ]]`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Kare hızına bağlıdır", "Ortalama kalış süresi `1/(1-p)` karedir. `hop_length`'i yarıya indirirseniz aynı süre için `p`'yi de yükseltmeniz gerekir: 0,9 → 0,95."]
          ],
          bkz: ["librosa.sequence.viterbi_discriminative", "librosa.sequence.transition_cycle"],
          ara: "geçiş matrisi kendi kendine yumuşatma"
        },
        {
          ad: "librosa.sequence.transition_cycle",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Durumları sırayla dolaşan döngüsel geçiş matrisi üretir.",
          metin: ["Dört zamanlı ölçü gibi: 1'den sonra ya 1'de kalırsınız ya 2'ye geçersiniz, 4'ten sonra yeniden 1 gelir."],
          neZaman: "Ölçü içi vuruş konumu ya da döngüsel kalıp modellerken.",
          imza: ["n_states", "prob"],
          parametreler: [
            ["n_states", "int > 1", null, "", "Durum sayısı."],
            ["prob", "float, [0, 1] veya dizi, uzunluk=n_states", null, "", "Aynı durumda kalma olasılığı; tek sayı ya da durum başına değer."]
          ],
          doner: "`(n_states, n_states)` şeklinde matris.",
          kod: String.raw`import librosa

print(librosa.sequence.transition_cycle(4, 0.9).round(2))`,
          cikti: String.raw`[[0.9 0.1 0.  0. ]
 [0.  0.9 0.1 0. ]
 [0.  0.  0.9 0.1]
 [0.1 0.  0.  0.9]]`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Usul için", "9 durumlu bir döngü 9 zamanlı usulü temsil edebilir. `prob` için dizi vererek uzun (3'lü) vuruşun kalış süresini ayrıca ayarlayabilirsiniz."]
          ],
          bkz: ["librosa.sequence.transition_loop", "librosa.beat.beat_track"],
          ara: "döngü ölçü usul geçiş"
        },
        {
          ad: "librosa.sequence.transition_local",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Yalnız yakın durumlara geçişe izin veren matris üretir.",
          metin: ["Perde gibi sürekli bir büyüklükte bir anda uzağa sıçramak olağan değildir; yakın değerlere geçiş olasıdır."],
          neZaman: "Kendi perde ya da tempo izleyicinizi yazarken.",
          imza: ["n_states", "width", "*", "window='triangle'", "wrap=False"],
          parametreler: [
            ["n_states", "int > 1", null, "", "Durum sayısı."],
            ["width", "int >= 1 veya dizi", null, "", "Yerel sayılacak durum sayısı; tek sayı ya da durum başına değer."],
            ["window", "str, fonksiyon veya pencere tanımı", "'triangle'", "anahtar", "Komşulara verilen ağırlığın biçimi."],
            ["wrap", "bool", "False", "anahtar", "`True` ise ilk ve son durum komşu sayılır (ör. perde sınıfları)."]
          ],
          doner: "`(n_states, n_states)` şeklinde matris.",
          kod: String.raw`import librosa

print(librosa.sequence.transition_local(5, 3).round(2))
print(librosa.sequence.transition_local(5, 3, wrap=True)[0].round(2))`,
          cikti: String.raw`[[0.67 0.33 0.   0.   0.  ]
 [0.25 0.5  0.25 0.   0.  ]
 [0.   0.25 0.5  0.25 0.  ]
 [0.   0.   0.25 0.5  0.25]
 [0.   0.   0.   0.33 0.67]]
[0.5  0.25 0.   0.   0.25]`,
          sekil: [],
          notlar: [],
          ileri: [
            ["`pyin` ile ilişki", "`librosa.pyin` bu tür bir matrisi sesli/sessiz durumlarla birleştirerek kullanır; genişlik `max_transition_rate`'ten hesaplanır."]
          ],
          bkz: ["librosa.sequence.viterbi", "librosa.pyin"],
          ara: "yerel geçiş perde izleme"
        }
      ]
    }
  ]
});
