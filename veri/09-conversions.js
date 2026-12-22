/* Modül 9: Zaman ve frekans dönüşümleri */
REHBER.modul({
  no: 9,
  id: "conversions",
  ad: "Zaman ve frekans dönüşümleri",
  en: "Time and frequency conversions",
  giris: ["Birim çevirme fonksiyonları. Kısa ve sıkıcı görünürler ama MIR'daki sessiz hataların büyük bölümü elle yazılmış `* 512 / 22050` satırlarından çıkar. Dönüşümü fonksiyona bırakın ve `sr` ile `hop_length`'i her zaman açıkça verin."],
  bolumler: [
    {
      id: "time",
      ad: "Zaman birimleri",
      en: "Time unit conversion",
      giris: ["Üç birim vardır: **örnek** (ham sinyaldeki sıra), **kare** (spektrogram sütunu) ve **saniye**. Akışta bunlara **blok** eklenir."],
      fonksiyonlar: [
        {
          ad: "librosa.frames_to_samples",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Kare numarasını örnek numarasına çevirir.",
          metin: ["Üçüncü spektrogram sütunu sinyalin kaçıncı sayısına denk gelir? Yanıt: kare × `hop_length`."],
          neZaman: "Onset ya da vuruş karelerini kullanarak ses dizisinden dilim keserken.",
          imza: ["frames", "*", "hop_length=512", "n_fft=None"],
          parametreler: [
            ["frames", "sayı veya ndarray [shape=(n,)]", null, "", "Kare numarası ya da kare numaraları dizisi."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["n_fft", "None veya int > 0", "None", "anahtar", "Yalnız `center=False` ile hesaplanmış karelerde verin; `n_fft // 2` kadar kayma ekler."]
          ],
          doner: "Tamsayı örnek konumları; girdiyle aynı şekilde.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
onset = librosa.onset.onset_detect(y=y, sr=sr)
ornek = librosa.frames_to_samples(onset)
print("kare :", onset[:4])
print("örnek:", ornek[:4])

ilk_nota = y[ornek[0]:ornek[1]]
print("ilk nota:", ilk_nota.shape)`,
          cikti: String.raw`kare : [ 3 10 17 26]
örnek: [ 1536  5120  8704 13312]
ilk nota: (3584,)`,
          sekil: [],
          notlar: ["Analizde kullandığınız `hop_length`'i verin; varsayılan 512'dir."],
          ileri: [],
          bkz: ["librosa.samples_to_frames", "librosa.frames_to_time", "librosa.onset.onset_detect"],
          ara: "kare örnek çevirme"
        },
        {
          ad: "librosa.frames_to_time",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Kare numarasını saniyeye çevirir.",
          metin: ["Bilgisayarın \"43. sütun\" dediği yerin insanca karşılığını verir: \"1,00. saniye\"."],
          neZaman: "Onset, vuruş ya da bölüm sınırlarını raporlarken ve etiket dosyası yazarken.",
          imza: ["frames", "*", "sr=22050", "hop_length=512", "n_fft=None"],
          parametreler: [
            ["frames", "ndarray [shape=(n,)]", null, "", "Kare numarası ya da kare numaraları dizisi."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["n_fft", "None veya int > 0", "None", "anahtar", "Yalnız `center=False` ile hesaplanmış karelerde verin; pencere merkezine göre düzeltir."]
          ],
          doner: "Saniye değerleri.",
          kod: String.raw`import librosa

print(librosa.frames_to_time([0, 43, 86], sr=22050, hop_length=512).round(3))

# Aynı kare, yanlış sr ile bambaşka bir an
print(librosa.frames_to_time(1000, sr=22050), "sn  /",
      librosa.frames_to_time(1000, sr=44100), "sn")`,
          cikti: String.raw`[0.    0.998 1.997]
23.219954648526077 sn  / 11.609977324263038 sn`,
          sekil: [],
          notlar: ["`sr=None` ile yüklediğiniz kayıtta `sr` vermeyi unutursanız bütün zamanlar yanlış çıkar; hata mesajı gelmez."],
          ileri: [
            ["`n_fft` ne zaman verilir?", "`center=True` (varsayılan) iken karenin merkezi zaten `t * hop_length`'tedir, `n_fft` vermeyin. `center=False` iken kare o noktada *başlar*; merkezini istiyorsanız `n_fft` verin. İkisini birlikte kullanmak yaklaşık 46 ms'lik sistematik kayma yaratır."]
          ],
          bkz: ["librosa.time_to_frames", "librosa.times_like", "librosa.frames_to_samples"],
          ara: "kare saniye zaman çevirme"
        },
        {
          ad: "librosa.samples_to_frames",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Örnek numarasının hangi kareye düştüğünü bulur.",
          metin: ["`frames_to_samples`'ın tersidir; aşağı yuvarlar."],
          neZaman: "Elinizdeki kesim noktasının spektrogramda hangi sütuna denk geldiğini ararken.",
          imza: ["samples", "*", "hop_length=512", "n_fft=None"],
          parametreler: [
            ["samples", "int veya ndarray [shape=(n,)]", null, "", "Örnek numarası ya da numaraları."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["n_fft", "None veya int > 0", "None", "anahtar", "Yalnız `center=False` ile hesaplanmış karelerde verin."]
          ],
          doner: "Tamsayı kare numaraları.",
          kod: String.raw`import librosa

print(librosa.samples_to_frames([0, 511, 512, 22050]))`,
          cikti: "[ 0  0  1 43]",
          sekil: [],
          notlar: ["`n_fft` verildiğinde sonuç negatif olabilir; dizin olarak kullanmadan önce sıfırla sınırlayın."],
          ileri: [
            ["Yuvarlama yönü", "Sonuç `floor(samples / hop_length)`'tir. `center=True` karelerde en yakın merkez için `samples + hop_length // 2` verin."]
          ],
          bkz: ["librosa.frames_to_samples", "librosa.samples_to_time"],
          ara: "örnek kare çevirme"
        },
        {
          ad: "librosa.samples_to_time",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Örnek numarasını saniyeye çevirir.",
          metin: ["Örnek numarasını örnekleme hızına böler; o kadar."],
          neZaman: "`librosa.effects.split` ya da `trim` gibi örnek döndüren fonksiyonların sonucunu okurken.",
          imza: ["samples", "*", "sr=22050"],
          parametreler: [
            ["samples", "ndarray", null, "", "Örnek numarası ya da numaraları."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."]
          ],
          doner: "Saniye değerleri; girdiyle aynı şekilde.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
araliklar = librosa.effects.split(y, top_db=30)
print(librosa.samples_to_time(araliklar, sr=sr).round(2))`,
          cikti: String.raw`[[0.   1.93]
 [1.97 3.07]]`,
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.time_to_samples", "librosa.effects.split"],
          ara: "örnek saniye"
        },
        {
          ad: "librosa.time_to_frames",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Saniyeyi kare numarasına çevirir.",
          metin: ["\"2,5. saniyede hangi sütuna bakmalıyım?\" sorusunun yanıtıdır."],
          neZaman: "Etiket zamanlarını özellik matrisinin sütunlarıyla eşlerken.",
          imza: ["times", "*", "sr=22050", "hop_length=512", "n_fft=None"],
          parametreler: [
            ["times", "ndarray [shape=(n,)]", null, "", "Saniye değeri ya da değerleri."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["n_fft", "None veya int > 0", "None", "anahtar", "Yalnız `center=False` ile hesaplanmış karelerde verin."]
          ],
          doner: "Tamsayı kare numaraları; aşağı yuvarlanır.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
kroma = librosa.feature.chroma_stft(y=y, sr=sr)
bas, son = librosa.time_to_frames([1.0, 2.0], sr=sr)
print("sütunlar:", bas, "-", son, "| dilim:", kroma[:, bas:son].shape)`,
          cikti: "sütunlar: 43 - 86 | dilim: (12, 43)",
          sekil: [],
          notlar: [],
          ileri: [
            ["Gidiş dönüş kaybı", "`frames_to_time(time_to_frames(t))` genellikle `t`'yi vermez: en çok bir kare (≈23 ms) erkene kayar. Değerlendirme verisini kareye çevirip geri dönmek yerine karşılaştırmayı saniye cinsinden yapın."]
          ],
          bkz: ["librosa.frames_to_time", "librosa.time_to_samples"],
          ara: "saniye kare"
        },
        {
          ad: "librosa.time_to_samples",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Saniyeyi örnek numarasına çevirir.",
          metin: ["Zaman etiketleriyle sinyali keserken gereken dönüşümdür."],
          neZaman: "\"12. ile 15. saniye arası\" gibi bir bölümü diziden alırken.",
          imza: ["times", "*", "sr=22050"],
          parametreler: [
            ["times", "sayı veya ndarray", null, "", "Saniye değeri ya da değerleri."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."]
          ],
          doner: "Tamsayı örnek numaraları.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
bas, son = librosa.time_to_samples([0.5, 1.5], sr=sr)
print(bas, son, "->", y[bas:son].shape)`,
          cikti: "11025 33075 -> (22050,)",
          sekil: [],
          notlar: [],
          ileri: [
            ["Sınırda tık sesi", "Rastgele örnekten kesmek duyulur bir tık yaratabilir. Kesimi en yakın sıfır geçişine kaydırın (`librosa.zero_crossings`) ya da birkaç milisaniyelik geçiş uygulayın."]
          ],
          bkz: ["librosa.samples_to_time", "librosa.zero_crossings"],
          ara: "saniye örnek kesme"
        },
        {
          ad: "librosa.blocks_to_frames",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Akış bloklarının başladığı kare numarasını verir.",
          metin: ["Kitabın 3. bölümünün hangi sayfada başladığını bulmak gibidir: blok × blok başına kare."],
          neZaman: "`librosa.stream` ile işlerken sonucu bütün dosyanın kare numarasına taşırken.",
          imza: ["blocks", "*", "block_length"],
          parametreler: [
            ["blocks", "ndarray", null, "", "Blok numarası ya da numaraları."],
            ["block_length", "int > 0", null, "anahtar", "Blok başına kare sayısı."]
          ],
          doner: "Her bloğun ilk karesinin numarası.",
          kod: String.raw`import librosa

print(librosa.blocks_to_frames([0, 1, 2], block_length=128))`,
          cikti: "[  0 128 256]",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.blocks_to_samples", "librosa.blocks_to_time", "librosa.stream"],
          ara: "blok kare akış"
        },
        {
          ad: "librosa.blocks_to_samples",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Akış bloklarının başladığı örnek numarasını verir.",
          metin: ["Blok × blok başına kare × `hop_length`."],
          neZaman: "Akışta bulunan bir olayın dosyadaki yerini hesaplarken.",
          imza: ["blocks", "*", "block_length", "hop_length"],
          parametreler: [
            ["blocks", "ndarray", null, "", "Blok numarası ya da numaraları."],
            ["block_length", "int > 0", null, "anahtar", "Blok başına kare sayısı."],
            ["hop_length", "int > 0", null, "anahtar", "Akışta kullanılan atlama uzunluğu; burada zorunludur."]
          ],
          doner: "Her bloğun ilk örneğinin numarası.",
          kod: String.raw`import librosa

print(librosa.blocks_to_samples([0, 1, 2], block_length=128, hop_length=512))`,
          cikti: "[     0  65536 131072]",
          sekil: [],
          notlar: ["Bloğun ilk **örneğini** verir, ilk karenin merkezini değil."],
          ileri: [],
          bkz: ["librosa.blocks_to_frames", "librosa.stream"],
          ara: "blok örnek akış"
        },
        {
          ad: "librosa.blocks_to_time",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Akış bloklarının kaçıncı saniyede başladığını verir.",
          metin: ["Ekranda \"şu an 00:06'dayız\" yazmak için gereken dönüşümdür."],
          neZaman: "Akış işlerken ilerleme göstermek ya da olay zamanı kaydetmek için.",
          imza: ["blocks", "*", "block_length", "hop_length", "sr"],
          parametreler: [
            ["blocks", "ndarray", null, "", "Blok numarası ya da numaraları."],
            ["block_length", "int > 0", null, "anahtar", "Blok başına kare sayısı."],
            ["hop_length", "int > 0", null, "anahtar", "Zorunludur."],
            ["sr", "int > 0", null, "anahtar", "Zorunludur; varsayılanı yoktur."]
          ],
          doner: "Saniye değerleri.",
          kod: String.raw`import librosa

print(librosa.blocks_to_time([0, 1, 2], block_length=128,
                             hop_length=512, sr=22050).round(2))`,
          cikti: "[0.   2.97 5.94]",
          sekil: [],
          notlar: [],
          ileri: [
            ["Hangi `sr`?", "Akış yeniden örnekleme yapıyorsa dosyanın değil, akışın (`librosa.stream`'e verdiğiniz) hızını yazın."]
          ],
          bkz: ["librosa.blocks_to_samples", "librosa.stream"],
          ara: "blok saniye akış"
        },
        {
          ad: "librosa.samples_like",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bir özellik matrisinin her sütunu için örnek numarası üretir.",
          metin: ["Matrisi verirsiniz, sütun sayısına bakıp uygun ızgarayı kurar."],
          neZaman: "Özellik eğrisini ham dalganın üzerine örnek ekseninde çizerken.",
          imza: ["X", "*", "hop_length=512", "n_fft=None", "axis=-1"],
          parametreler: [
            ["X", "ndarray veya skaler", null, "", "Özellik matrisi ya da doğrudan kare sayısı."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["n_fft", "None veya int > 0", "None", "anahtar", "Yalnız `center=False` ile hesaplanmış karelerde verin."],
            ["axis", "int", "-1", "anahtar", "Zaman ekseni."]
          ],
          doner: "`(kare,)` şeklinde tamsayı dizi.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
rms = librosa.feature.rms(y=y)
x = librosa.samples_like(rms)
print(rms.shape, "->", x.shape, x[:4])`,
          cikti: "(1, 230) -> (230,) [   0  512 1024 1536]",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.times_like", "librosa.frames_to_samples"],
          ara: "zaman ekseni örnek ızgara"
        },
        {
          ad: "librosa.times_like",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bir özellik matrisinin her sütunu için saniye değeri üretir.",
          metin: ["`plt.plot(librosa.times_like(rms), rms[0])` yazdığınızda yatay eksen kendiliğinden saniye olur. Grafik çizerken en çok kullanacağınız dönüşümdür."],
          neZaman: "RMS, spektral merkez, onset gücü gibi her türlü eğriyi zaman ekseninde çizerken.",
          imza: ["X", "*", "sr=22050", "hop_length=512", "n_fft=None", "axis=-1"],
          parametreler: [
            ["X", "ndarray veya skaler", null, "", "Özellik matrisi ya da doğrudan kare sayısı."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["n_fft", "None veya int > 0", "None", "anahtar", "Yalnız `center=False` ile hesaplanmış karelerde verin."],
            ["axis", "int", "-1", "anahtar", "Zaman ekseni."]
          ],
          doner: "`(kare,)` şeklinde saniye dizisi.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
c = librosa.feature.spectral_centroid(y=y, sr=sr, hop_length=256)
t = librosa.times_like(c, sr=sr, hop_length=256)
print(c.shape, t.shape, "son zaman:", t[-1].round(2), "sn")`,
          cikti: "(1, 460) (460,) son zaman: 5.33 sn",
          sekil: [],
          notlar: ["`hop_length`'i burada da yinelemeyi unutmayın; unutulduğunda eğri iki kat uzamış ya da kısalmış görünür."],
          ileri: [],
          bkz: ["librosa.samples_like", "librosa.frames_to_time", "librosa.display.waveshow"],
          ara: "zaman ekseni saniye çizim"
        }
      ]
    },
    {
      id: "freq",
      ad: "Frekans birimleri",
      en: "Frequency unit conversion",
      giris: ["Hz, nota adı, MIDI, mel, oktav ve svara arasında geçiş yapar. Dizilerle de tek sayılarla da çalışır."],
      fonksiyonlar: [
        {
          ad: "librosa.hz_to_note",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Frekansı en yakın nota adına çevirir.",
          metin: ["440 → A4. Adlandırma bilimsel perde yazımına göredir: orta do C4'tür."],
          neZaman: "Perde çıkarımı sonucunu okunur hale getirirken.",
          imza: ["frequencies", "**kwargs"],
          parametreler: [
            ["frequencies", "float veya float dizisi", null, "", "Bir ya da daha çok frekans (Hz)."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`librosa.midi_to_note`'a iletilir: `octave`, `cents`, `key`, `unicode`."]
          ],
          doner: "Dize ya da dize dizisi.",
          kod: String.raw`import librosa

print(librosa.hz_to_note([261.63, 440.0, 466.16]))
print(librosa.hz_to_note(448.0, cents=True))
print(librosa.hz_to_note(466.16, key="F:maj"))`,
          cikti: String.raw`['C4' 'A4' 'A♯4']
A4+31
B♭4`,
          sekil: [],
          notlar: ["Yuvarlama yapar: 448 Hz de A4 olur. Sapmayı görmek için `cents=True` ekleyin."],
          ileri: [
            ["Geçersiz değerler", "`NaN` ve sonsuz değerler boş dizeye çevrilir; bu sayede `pyin` çıktısını süzmeden verebilirsiniz."]
          ],
          bkz: ["librosa.note_to_hz", "librosa.hz_to_midi", "librosa.midi_to_note"],
          ara: "frekans nota adı"
        },
        {
          ad: "librosa.hz_to_midi",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Frekansı (kesirli) MIDI numarasına çevirir.",
          metin: ["MIDI ölçeğinde her yarım ton 1 birimdir. Oranları farka çevirdiği için perde karşılaştırmayı kolaylaştırır."],
          neZaman: "Perde farkını sent ya da koma olarak hesaplarken; perde histogramı çıkarırken.",
          imza: ["frequencies"],
          parametreler: [
            ["frequencies", "float veya ndarray [shape=(n,), dtype=float]", null, "", "Bir ya da daha çok frekans (Hz)."]
          ],
          doner: "Kayan noktalı MIDI değerleri; yuvarlanmaz.",
          kod: String.raw`import librosa

m = librosa.hz_to_midi([440.0, 445.0])
print(m)
print("fark:", round(float((m[1] - m[0]) * 100), 1), "sent,",
      round(float((m[1] - m[0]) * 53 / 12), 2), "koma")`,
          cikti: String.raw`[69.         69.19562175]
fark: 19.6 sent, 0.86 koma`,
          sekil: [],
          notlar: ["0 Hz için sonuç `-inf` olur. `piptrack` gibi sıfır içeren çıktıları önce süzün."],
          ileri: [
            ["Sent hesabı", "İki frekans arasındaki uzaklık `100 * (hz_to_midi(b) - hz_to_midi(a))` senttir; `1200 * log2(b/a)` ile aynıdır."]
          ],
          bkz: ["librosa.midi_to_hz", "librosa.hz_to_note"],
          ara: "midi sent koma yarım ton"
        },
        {
          ad: "librosa.hz_to_svara_h",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Frekansı Hindustani svara adına çevirir.",
          metin: ["Svara toniğe göre görelidir; önce Sa'nın frekansını söylemeniz gerekir."],
          neZaman: "Kuzey Hint müziği kayıtlarında perde etiketlerken.",
          imza: ["frequencies", "*", "Sa", "abbr=True", "octave=True", "unicode=True"],
          parametreler: [
            ["frequencies", "sayı > 0 veya ndarray", null, "", "Bir ya da daha çok frekans (Hz)."],
            ["Sa", "sayı > 0", null, "anahtar", "Toniğin frekansı (Hz)."],
            ["abbr", "bool", "True", "anahtar", "`True` kısaltılmış (S, R, G), `False` uzun adlar (Sa, Re, Ga) verir."],
            ["octave", "bool", "True", "anahtar", "`True` ise komşu oktavlar nokta işaretiyle belirtilir."],
            ["unicode", "bool", "True", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "Dize ya da dize dizisi.",
          kod: String.raw`import librosa

print(librosa.hz_to_svara_h([220, 247, 277, 330], Sa=220, unicode=False))
print(librosa.hz_to_svara_h([220, 247, 277, 330], Sa=220, abbr=False,
                            unicode=False))`,
          cikti: String.raw`['S' 'R' 'G' 'P']
['Sa' 'Re' 'Ga' 'Pa']`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Yuvarlama", "12 eşit aralığa yuvarlanır; mikrotonal ayrımlar kaybolur."]
          ],
          bkz: ["librosa.hz_to_svara_c", "librosa.midi_to_svara_h", "librosa.note_to_svara_h"],
          ara: "hindustani svara"
        },
        {
          ad: "librosa.hz_to_svara_c",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Frekansı seçilen melakartaya göre Karnatik svara adına çevirir.",
          metin: ["Aynı perdenin adı ragaya göre değiştiği için `mela` da istenir."],
          neZaman: "Güney Hint müziği kayıtlarında perde etiketlerken.",
          imza: ["frequencies", "*", "Sa", "mela", "abbr=True", "octave=True", "unicode=True"],
          parametreler: [
            ["frequencies", "sayı > 0 veya ndarray", null, "", "Bir ya da daha çok frekans (Hz)."],
            ["Sa", "sayı > 0", null, "anahtar", "Toniğin frekansı (Hz)."],
            ["mela", "int [1, 72] veya str", null, "anahtar", "Melakarta raganın adı ya da 1–72 arası numarası."],
            ["abbr", "bool", "True", "anahtar", "`True` kısaltılmış (S, R, G), `False` uzun adlar (Sa, Re, Ga) verir."],
            ["octave", "bool", "True", "anahtar", "`True` ise komşu oktavlar nokta işaretiyle belirtilir."],
            ["unicode", "bool", "True", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "Dize ya da dize dizisi.",
          kod: String.raw`import librosa

print(librosa.hz_to_svara_c([220, 247, 277, 330], Sa=220, mela=29,
                            unicode=False))`,
          cikti: "['S' 'R2' 'G3' 'P']",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.hz_to_svara_h", "librosa.mela_to_svara"],
          ara: "karnatik svara"
        },
        {
          ad: "librosa.hz_to_fjs",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Doğal (just) akortlu frekansları FJS nota adlarına çevirir.",
          metin: ["En pes frekansı birim ses kabul eder, ötekileri ona oranlarıyla adlandırır."],
          neZaman: "Doğal akortlu bir diziyi yazıya dökerken.",
          imza: ["frequencies", "*", "fmin=None", "unison=None", "unicode=False"],
          parametreler: [
            ["frequencies", "float veya float dizisi", null, "", "Bir ya da daha çok frekans (Hz)."],
            ["fmin", "float veya str", "None", "anahtar", "Birim sesin frekansı. `None` ise listenin en küçüğü."],
            ["unison", "str", "None", "anahtar", "Birim sesin adı. `None` ise `fmin`'den bulunur."],
            ["unicode", "bool", "False", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "Dize ya da dize dizisi.",
          kod: String.raw`import librosa

f = librosa.interval_frequencies(7, fmin="C4", intervals="ji5",
                                 bins_per_octave=7)
print(f.round(1))
print(librosa.hz_to_fjs(f, fmin="C4", unison="C"))`,
          cikti: String.raw`[261.6 294.3 327.  348.8 392.4 436.  490.5]
['C' 'D' 'E^5' 'F' 'G' 'A^5' 'B^5']`,
          sekil: [],
          notlar: ["Ölçülmüş (gürültülü) frekanslar için değildir; oran küçük asal çarpanlara ayrılamazsa hata verir."],
          ileri: [],
          bkz: ["librosa.interval_to_fjs", "librosa.interval_frequencies"],
          ara: "fjs just doğal"
        },
        {
          ad: "librosa.midi_to_hz",
          tur: "fonksiyon",
          etiket: [],
          ozet: "MIDI numarasını frekansa çevirir.",
          metin: ["69 → 440 Hz. Kesirli değer kabul eder: 69.5, çeyrek ton tiz la'dır."],
          neZaman: "MIDI dosyasını sesle karşılaştırırken ya da sentez yaparken.",
          imza: ["notes"],
          parametreler: [
            ["notes", "int veya ndarray [shape=(n,), dtype=int]", null, "", "MIDI numarası ya da numaraları."]
          ],
          doner: "Hz değerleri.",
          kod: String.raw`import librosa

print(librosa.midi_to_hz([60, 69, 69.5]).round(2))`,
          cikti: "[261.63 440.   452.89]",
          sekil: [],
          notlar: [],
          ileri: [
            ["Referans sabittir", "A4 = 440 Hz varsayılır. Başka bir akort için MIDI değerine `librosa.A4_to_tuning(A4)` ekleyin."]
          ],
          bkz: ["librosa.hz_to_midi", "librosa.midi_to_note", "librosa.A4_to_tuning"],
          ara: "midi frekans"
        },
        {
          ad: "librosa.midi_to_note",
          tur: "fonksiyon",
          etiket: [],
          ozet: "MIDI numarasını nota adına çevirir.",
          metin: ["60 → C4. Perde sınıfı adlarını almak için `octave=False` yeterlidir."],
          neZaman: "Kroma satırlarını ya da MIDI verisini adlandırırken.",
          imza: ["midi", "*", "octave=True", "cents=False", "key='C:maj'", "unicode=True"],
          parametreler: [
            ["midi", "int veya int dizisi", null, "", "MIDI numarası ya da numaraları."],
            ["octave", "bool", "True", "anahtar", "Oktav numarası yazılsın mı?"],
            ["cents", "bool", "False", "anahtar", "Yarım tondan sapma sent olarak eklensin mi? `octave=False` ile birlikte kullanılamaz."],
            ["key", "str", "'C:maj'", "anahtar", "Diyez/bemol yazımını belirleyen tonalite."],
            ["unicode", "bool", "True", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "Dize ya da dize dizisi.",
          kod: String.raw`import librosa

print(librosa.midi_to_note([60, 61, 69.3], cents=True))
print(librosa.midi_to_note(range(12), octave=False, key="F:maj"))
print(librosa.midi_to_note(61, unicode=False))`,
          cikti: String.raw`['C4+0' 'C♯4+0' 'A4+30']
['C' 'D♭' 'D' 'E♭' 'E' 'F' 'G♭' 'G' 'A♭' 'A' 'B♭' 'B']
C#4`,
          sekil: [],
          notlar: ["Çıktıdaki ♯, klavyedeki `#` değildir. Dize karşılaştırması ya da dosya adı için `unicode=False` kullanın."],
          ileri: [],
          bkz: ["librosa.note_to_midi", "librosa.hz_to_note", "librosa.key_to_notes"],
          ara: "midi nota adı"
        },
        {
          ad: "librosa.midi_to_svara_h",
          tur: "fonksiyon",
          etiket: [],
          ozet: "MIDI numarasını Hindustani svara adına çevirir.",
          metin: ["Sa burada Hz değil MIDI numarası olarak verilir."],
          neZaman: "MIDI biçimindeki Hint müziği verisini adlandırırken.",
          imza: ["midi", "*", "Sa", "abbr=True", "octave=True", "unicode=True"],
          parametreler: [
            ["midi", "sayısal veya ndarray", null, "", "MIDI numarası ya da numaraları."],
            ["Sa", "sayı > 0", null, "anahtar", "Toniğin MIDI numarası."],
            ["abbr", "bool", "True", "anahtar", "`True` kısaltılmış (S, R, G), `False` uzun adlar (Sa, Re, Ga) verir."],
            ["octave", "bool", "True", "anahtar", "`True` ise komşu oktavlar nokta işaretiyle belirtilir."],
            ["unicode", "bool", "True", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "Dize ya da dize dizisi.",
          kod: String.raw`import librosa

print(librosa.midi_to_svara_h(range(60, 73), Sa=60, unicode=False))`,
          cikti: "['S' 'r' 'R' 'g' 'G' 'm' 'M' 'P' 'd' 'D' 'n' 'N' \"S'\"]",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.hz_to_svara_h", "librosa.midi_to_svara_c"],
          ara: "svara midi hindustani"
        },
        {
          ad: "librosa.midi_to_svara_c",
          tur: "fonksiyon",
          etiket: [],
          ozet: "MIDI numarasını Karnatik svara adına çevirir.",
          metin: ["Adlandırma seçilen melakartaya göre yapılır."],
          neZaman: "MIDI biçimindeki Karnatik müzik verisini adlandırırken.",
          imza: ["midi", "*", "Sa", "mela", "abbr=True", "octave=True", "unicode=True"],
          parametreler: [
            ["midi", "sayısal", null, "", "MIDI numarası ya da numaraları."],
            ["Sa", "sayı > 0", null, "anahtar", "Toniğin MIDI numarası."],
            ["mela", "int veya str", null, "anahtar", "Melakarta raganın adı ya da 1–72 arası numarası."],
            ["abbr", "bool", "True", "anahtar", "`True` kısaltılmış (S, R, G), `False` uzun adlar (Sa, Re, Ga) verir."],
            ["octave", "bool", "True", "anahtar", "`True` ise komşu oktavlar nokta işaretiyle belirtilir."],
            ["unicode", "bool", "True", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "Dize ya da dize dizisi.",
          kod: String.raw`import librosa

print(librosa.midi_to_svara_c(range(60, 73), Sa=60, mela=22, unicode=False))`,
          cikti: "['S' 'R1' 'R2' 'G2' 'G3' 'M1' 'M2' 'P' 'D1' 'D2' 'N2' 'N3' \"S'\"]",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.hz_to_svara_c", "librosa.midi_to_svara_h"],
          ara: "svara midi karnatik"
        },
        {
          ad: "librosa.note_to_hz",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Nota adını frekansa çevirir.",
          metin: ["A4 → 440 Hz. `\"Bb3\"`, `\"C#5\"`, `\"A4+25\"` (25 sent tiz) gibi yazımları anlar."],
          neZaman: "Frekans isteyen parametreleri nota olarak düşünürken. 1.1'den beri `fmin=\"C2\"` gibi doğrudan yazım da çoğu fonksiyonda çalışır.",
          imza: ["note", "*", "round_midi=False"],
          parametreler: [
            ["note", "str veya str dizisi", null, "", "Nota adı ya da adları."],
            ["round_midi", "bool", "False", "anahtar", "`True` ise önce en yakın yarım tona yuvarlanır."]
          ],
          doner: "Hz değerleri.",
          kod: String.raw`import librosa

print(librosa.note_to_hz(["C4", "Bb3", "A4", "A4+25"]).round(2))`,
          cikti: "[261.63 233.08 440.   446.4 ]",
          sekil: [],
          notlar: ["1.0'dan beri yuvarlama varsayılan olarak **kapalıdır**: `\"A4+25\"` artık 440 değil 446,4 Hz verir."],
          ileri: [],
          bkz: ["librosa.hz_to_note", "librosa.note_to_midi"],
          ara: "nota frekans"
        },
        {
          ad: "librosa.note_to_midi",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Nota adını MIDI numarasına çevirir.",
          metin: ["C4 → 60. Oktav yazmazsanız sıfırıncı oktav varsayılır."],
          neZaman: "Metin olarak yazılmış ezgileri sayıya dökerken.",
          imza: ["note", "*", "round_midi=True"],
          parametreler: [
            ["note", "str veya str dizisi", null, "", "Nota adı ya da adları."],
            ["round_midi", "bool", "True", "anahtar", "`True` ise en yakın tam sayıya yuvarlanır. `note_to_hz`'in aksine burada varsayılan `True`'dur."]
          ],
          doner: "MIDI değerleri.",
          kod: String.raw`import librosa

print(librosa.note_to_midi(["C4", "F#4", "Gb4"]))
print("oktavsız C:", librosa.note_to_midi("C"))
print("sentli    :", librosa.note_to_midi("A4+50", round_midi=False))`,
          cikti: String.raw`[60 66 66]
oktavsız C: 12
sentli    : 69.5`,
          sekil: [],
          notlar: ["`\"C\"` 60 değil 12 döner, çünkü oktavsız ad C0 sayılır."],
          ileri: [
            ["Türkçe nota adları", "`\"do\"`, `\"re\"` gibi adlar tanınmaz. Küçük bir sözlükle `do→C, re→D, mi→E, fa→F, sol→G, la→A, si→B` çevirin."]
          ],
          bkz: ["librosa.midi_to_note", "librosa.note_to_hz"],
          ara: "nota midi numara"
        },
        {
          ad: "librosa.note_to_svara_h",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Batı nota adını Hindustani svaraya çevirir.",
          metin: ["Toniği nota olarak verirsiniz: Sa = C4 ise E4, Ga olur."],
          neZaman: "Batı notasyonuyla yazılmış bir ezgiyi Hindustani adlarıyla göstermek için.",
          imza: ["notes", "*", "Sa", "abbr=True", "octave=True", "unicode=True"],
          parametreler: [
            ["notes", "str veya str dizisi", null, "", "Nota adı ya da adları."],
            ["Sa", "str", null, "anahtar", "Toniğin nota adı. Oktav yazılmazsa 0 kabul edilir."],
            ["abbr", "bool", "True", "anahtar", "`True` kısaltılmış (S, R, G), `False` uzun adlar (Sa, Re, Ga) verir."],
            ["octave", "bool", "True", "anahtar", "`True` ise komşu oktavlar nokta işaretiyle belirtilir."],
            ["unicode", "bool", "True", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "Dize ya da dize dizisi.",
          kod: String.raw`import librosa

print(librosa.note_to_svara_h(["C4", "D4", "E4", "G4"], Sa="C4",
                              unicode=False))`,
          cikti: "['S' 'R' 'G' 'P']",
          sekil: [],
          notlar: ["`Sa=\"C\"` yazarsanız C0 anlaşılır ve bütün sonuçlar üst oktav işareti taşır."],
          ileri: [],
          bkz: ["librosa.note_to_svara_c", "librosa.hz_to_svara_h"],
          ara: "svara nota"
        },
        {
          ad: "librosa.note_to_svara_c",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Batı nota adını Karnatik svaraya çevirir.",
          metin: ["Tonik ve melakarta birlikte verilir."],
          neZaman: "Batı notasyonundaki ezgiyi Karnatik adlarla göstermek için.",
          imza: ["notes", "*", "Sa", "mela", "abbr=True", "octave=True", "unicode=True"],
          parametreler: [
            ["notes", "str veya str dizisi", null, "", "Nota adı ya da adları."],
            ["Sa", "str", null, "anahtar", "Toniğin nota adı. Oktav yazılmazsa 0 kabul edilir."],
            ["mela", "str veya int [1, 72]", null, "anahtar", "Melakarta raganın adı ya da 1–72 arası numarası."],
            ["abbr", "bool", "True", "anahtar", "`True` kısaltılmış (S, R, G), `False` uzun adlar (Sa, Re, Ga) verir."],
            ["octave", "bool", "True", "anahtar", "`True` ise komşu oktavlar nokta işaretiyle belirtilir."],
            ["unicode", "bool", "True", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "Dize ya da dize dizisi.",
          kod: String.raw`import librosa

print(librosa.note_to_svara_c(["C4", "D4", "E4", "G4"], Sa="C4", mela=29,
                              unicode=False))`,
          cikti: "['S' 'R2' 'G3' 'P']",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.note_to_svara_h", "librosa.mela_to_svara"],
          ara: "svara nota karnatik"
        },
        {
          ad: "librosa.hz_to_mel",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Frekansı mel ölçeğine çevirir.",
          metin: ["Mel, eşit adımların kulağa eşit uzaklıkta geldiği bir ölçektir. Varsayılan sürümde 1000 Hz'e kadar doğrusal, üstünde logaritmiktir."],
          neZaman: "Kendi mel filtrelerinizi tasarlarken ya da iki mel formülünü karşılaştırırken.",
          imza: ["frequencies", "*", "htk=False"],
          parametreler: [
            ["frequencies", "sayı veya ndarray [shape=(n,)], float", null, "", "Bir ya da daha çok frekans (Hz)."],
            ["htk", "bool", "False", "anahtar", "`True` ise HTK mel formülü, `False` ise Slaney (Auditory Toolbox) formülü kullanılır."]
          ],
          doner: "Mel değerleri.",
          kod: String.raw`import librosa

f = [100, 1000, 4000, 8000]
print("Slaney:", librosa.hz_to_mel(f).round(2))
print("HTK   :", librosa.hz_to_mel(f, htk=True).round(1))`,
          cikti: String.raw`Slaney: [ 1.5  15.   35.16 45.25]
HTK   : [ 150.5 1000.  2146.1 2840. ]`,
          sekil: [],
          notlar: ["İki formülün sayıları birbirine benzemez (1000 Hz: 15 ve 1000). Hangisini kullandığınızı yazın."],
          ileri: [],
          bkz: ["librosa.mel_to_hz", "librosa.mel_frequencies"],
          ara: "mel ölçeği"
        },
        {
          ad: "librosa.hz_to_octs",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Frekansı (kesirli) oktav numarasına çevirir.",
          metin: ["La seslerinden sayar: 440 Hz tam 4'tür, 880 Hz tam 5."],
          neZaman: "Oktav uzaklığı ya da oktav temelli pencere hesaplarken.",
          imza: ["frequencies", "*", "tuning=0.0", "bins_per_octave=12"],
          parametreler: [
            ["frequencies", "sayı > 0 veya ndarray [shape=(n,)] veya float", null, "", "Bir ya da daha çok frekans (Hz)."],
            ["tuning", "float", "0.0", "anahtar", "A440'tan sapma (kutu kesri)."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."]
          ],
          doner: "Oktav değerleri.",
          kod: String.raw`import librosa

print(librosa.hz_to_octs([27.5, 440, 880, 660]).round(3))`,
          cikti: "[0.    4.    5.    4.585]",
          sekil: [],
          notlar: ["Tam sayılar do'da değil **la'da** değişir; nota adındaki oktav numarasıyla aynı değildir."],
          ileri: [],
          bkz: ["librosa.octs_to_hz", "librosa.hz_to_midi"],
          ara: "oktav"
        },
        {
          ad: "librosa.mel_to_hz",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Mel değerini frekansa çevirir.",
          metin: ["`hz_to_mel`'in tersidir."],
          neZaman: "Mel bandı numarasından Hz karşılığını bulurken.",
          imza: ["mels", "*", "htk=False"],
          parametreler: [
            ["mels", "ndarray [shape=(n,)], float", null, "", "Mel değeri ya da değerleri."],
            ["htk", "bool", "False", "anahtar", "`True` ise HTK mel formülü, `False` ise Slaney (Auditory Toolbox) formülü kullanılır."]
          ],
          doner: "Hz değerleri.",
          kod: String.raw`import librosa

print(librosa.mel_to_hz([1, 15, 30]).round(1))`,
          cikti: "[  66.7 1000.  2804.6]",
          sekil: [],
          notlar: ["`htk` değeri iki yönde de aynı olmalı."],
          ileri: [],
          bkz: ["librosa.hz_to_mel", "librosa.mel_frequencies"],
          ara: "mel hz ters"
        },
        {
          ad: "librosa.octs_to_hz",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Oktav numarasını frekansa çevirir.",
          metin: ["`hz_to_octs`'un tersidir: 4 → 440 Hz."],
          neZaman: "Oktav olarak hesapladığınız bir merkezi Hz'e geri çevirirken.",
          imza: ["octs", "*", "tuning=0.0", "bins_per_octave=12"],
          parametreler: [
            ["octs", "ndarray [shape=(n,)] veya float", null, "", "Oktav değeri ya da değerleri."],
            ["tuning", "float", "0.0", "anahtar", "A440'tan sapma (kutu kesri)."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."]
          ],
          doner: "Hz değerleri.",
          kod: String.raw`import librosa

print(librosa.octs_to_hz([1, 4, 4.5]).round(1))`,
          cikti: "[ 55.  440.  622.3]",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.hz_to_octs"],
          ara: "oktav hz"
        },
        {
          ad: "librosa.A4_to_tuning",
          tur: "fonksiyon",
          etiket: [],
          ozet: "A4 referans frekansını akort sapmasına çevirir.",
          metin: ["Orkestra 442 Hz'e akortluysa librosa'ya bunu \"tuning\" olarak söylemeniz gerekir; bu fonksiyon o sayıyı verir."],
          neZaman: "Akordunu bildiğiniz bir kayıt için `cqt(..., tuning=...)` değerini hazırlarken.",
          imza: ["A4", "*", "bins_per_octave=12"],
          parametreler: [
            ["A4", "float veya ndarray [shape=(n,), dtype=float]", null, "", "Referans frekans (Hz)."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."]
          ],
          doner: "Sapma, kutu kesri cinsinden.",
          kod: String.raw`import librosa

for a4 in (415, 432, 440, 442):
    print(a4, "Hz ->", round(float(librosa.A4_to_tuning(a4)), 3), "yarım ton")`,
          cikti: String.raw`415 Hz -> -1.013 yarım ton
432 Hz -> -0.318 yarım ton
440 Hz -> 0.0 yarım ton
442 Hz -> 0.079 yarım ton`,
          sekil: [],
          notlar: ["`bins_per_octave=36` kullanıyorsanız burada da 36 verin; birim kutuya göredir."],
          ileri: [],
          bkz: ["librosa.tuning_to_A4", "librosa.estimate_tuning"],
          ara: "akort 442 432 415 barok"
        },
        {
          ad: "librosa.tuning_to_A4",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Akort sapmasını A4 referans frekansına çevirir.",
          metin: ["`estimate_tuning` sonucunu müzisyenin anlayacağı dile çevirir: \"la = 443\"."],
          neZaman: "Tarihî kayıtların akort referansını raporlarken.",
          imza: ["tuning", "*", "bins_per_octave=12"],
          parametreler: [
            ["tuning", "float veya ndarray [shape=(n,), dtype=float]", null, "", "Sapma (kutu kesri)."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."]
          ],
          doner: "Hz değerleri.",
          kod: String.raw`import librosa

print(librosa.tuning_to_A4([-0.2, 0.0, 0.1]).round(1))`,
          cikti: "[434.9 440.  442.5]",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.A4_to_tuning", "librosa.estimate_tuning"],
          ara: "akort referans la"
        }
      ]
    },
    {
      id: "range",
      ad: "Frekans ızgaraları",
      en: "Frequency range generation",
      giris: ["Bir temsilin satırlarının gerçekte hangi frekansa ya da tempoya karşılık geldiğini verir."],
      fonksiyonlar: [
        {
          ad: "librosa.fft_frequencies",
          tur: "fonksiyon",
          etiket: [],
          ozet: "STFT satırlarının frekanslarını verir.",
          metin: ["\"Spektrogramın 41. satırı kaç Hz?\" sorusunun yanıtıdır. Satırlar 0'dan `sr/2`'ye eşit aralıklarla dizilir."],
          neZaman: "STFT üzerinde bant seçerken, süzerken ya da harmonik fonksiyonlara `freqs` verirken.",
          imza: ["*", "sr=22050", "n_fft=2048", "dtype=float64"],
          parametreler: [
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["n_fft", "int > 0", "2048", "anahtar", "FFT penceresinin uzunluğu (örnek). Büyüdükçe frekans çözünürlüğü artar, zaman çözünürlüğü azalır."],
            ["dtype", "np.dtype", "float64", "anahtar", "Çıktı dizisinin veri türü."]
          ],
          doner: "`(1 + n_fft//2,)` şeklinde Hz değerleri.",
          kod: String.raw`import librosa
import numpy as np

f = librosa.fft_frequencies(sr=22050, n_fft=2048)
print(f.shape, f[:3].round(2), "...", f[-1])

# 200-2000 Hz bandını seçmek
y, sr = librosa.loadx("trumpet")
S = np.abs(librosa.stft(y))
bant = S[(f >= 200) & (f <= 2000)]
print(bant.shape)`,
          cikti: String.raw`(1025,) [ 0.   10.77 21.53] ... 11025.0
(167, 230)`,
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.stft", "librosa.interp_harmonics"],
          ara: "fft satır frekans ekseni bin"
        },
        {
          ad: "librosa.cqt_frequencies",
          tur: "fonksiyon",
          etiket: [],
          ozet: "CQT satırlarının merkez frekanslarını verir.",
          metin: ["Oktav başına eşit sayıda, giderek açılan adımlarla ilerler."],
          neZaman: "CQT üzerinde algısal ağırlık uygularken ya da belli bir notanın satırını ararken.",
          imza: ["n_bins", "*", "fmin", "bins_per_octave=12", "tuning=0.0", "dtype=float64"],
          parametreler: [
            ["n_bins", "int > 0", null, "", "Kutu sayısı."],
            ["fmin", "float > 0 veya str", null, "anahtar", "En düşük frekans; zorunludur."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Bir oktavdaki frekans kutusu sayısı. 12 yarım ton, 36 ise yarım tonun üçte biri çözünürlüktür."],
            ["tuning", "float", "0.0", "anahtar", "Akort sapması (kutu kesri)."],
            ["dtype", "np.dtype", "float64", "anahtar", "Çıktı dizisinin veri türü."]
          ],
          doner: "`(n_bins,)` şeklinde Hz değerleri.",
          kod: String.raw`import librosa

f = librosa.cqt_frequencies(24, fmin="C2")
print(f[:3].round(2), "...", f[12].round(2))
print(librosa.hz_to_note(f[[0, 7, 12]]))`,
          cikti: String.raw`[65.41 69.3  73.42] ... 130.81
['C2' 'G2' 'C3']`,
          sekil: [],
          notlar: ["`librosa.cqt` çağrısındaki `fmin`, `bins_per_octave` ve `tuning` değerlerini aynen verin."],
          ileri: [],
          bkz: ["librosa.cqt", "librosa.interval_frequencies", "librosa.perceptual_weighting"],
          ara: "cqt frekans ekseni"
        },
        {
          ad: "librosa.mel_frequencies",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Mel ölçeğinde eşit aralıklı frekansların Hz karşılıklarını verir.",
          metin: ["Pes bölgede sık, tiz bölgede seyrek noktalar üretir."],
          neZaman: "Mel bantlarının sınırlarını öğrenirken ya da onset bölgesi seçerken.",
          imza: ["n_mels=128", "*", "fmin=0.0", "fmax=11025.0", "htk=False", "dtype=float64"],
          parametreler: [
            ["n_mels", "int > 0", "128", "", "Nokta sayısı."],
            ["fmin", "float >= 0 veya str", "0.0", "anahtar", "En düşük frekans."],
            ["fmax", "float >= 0 veya str", "11025.0", "anahtar", "En yüksek frekans."],
            ["htk", "bool", "False", "anahtar", "`True` ise HTK mel formülü, `False` ise Slaney (Auditory Toolbox) formülü kullanılır."],
            ["dtype", "np.dtype", "float64", "anahtar", "Çıktı dizisinin veri türü."]
          ],
          doner: "`(n_mels,)` şeklinde Hz değerleri; uçlar dahildir.",
          kod: String.raw`import librosa

f = librosa.mel_frequencies(n_mels=8, fmin=0, fmax=8000)
print(f.round(0))`,
          cikti: "[   0.  431.  862. 1352. 2109. 3289. 5130. 8000.]",
          sekil: [],
          notlar: ["`melspectrogram(n_mels=128)` bantlarının **merkezlerini** istiyorsanız `mel_frequencies(130, ...)[1:-1]` kullanın; ilk ve son nokta filtre kenarıdır."],
          ileri: [],
          bkz: ["librosa.hz_to_mel", "librosa.feature.melspectrogram"],
          ara: "mel frekans ekseni"
        },
        {
          ad: "librosa.tempo_frequencies",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Otokorelasyon tempogramının satırlarının kaç BPM olduğunu verir.",
          metin: ["Satırlar gecikmedir; gecikme uzadıkça tempo düşer. İlk satır sıfır gecikme, yani sonsuz tempodur."],
          neZaman: "`librosa.feature.tempogram` çıktısında belli bir tempoyu ararken.",
          imza: ["n_bins", "*", "hop_length=512", "sr=22050", "dtype=float64"],
          parametreler: [
            ["n_bins", "int > 0", null, "", "Satır sayısı (tempogramın `win_length` değeri)."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["dtype", "np.dtype", "float64", "anahtar", "Çıktı dizisinin veri türü."]
          ],
          doner: "`(n_bins,)` şeklinde **azalan** BPM değerleri.",
          kod: String.raw`import librosa

t = librosa.tempo_frequencies(384, sr=22050, hop_length=512)
print(t.shape, t[:4].round(1))
print("20-24. satırlar:", t[20:25].round(1))`,
          cikti: String.raw`(384,) [   inf 2584.  1292.   861.3]
20-24. satırlar: [129.2 123.  117.5 112.3 107.7]`,
          sekil: [],
          notlar: ["İlk değer `inf`'tir; ortalama alırken dışarıda bırakın."],
          ileri: [],
          bkz: ["librosa.feature.tempogram", "librosa.fourier_tempo_frequencies"],
          ara: "tempo ekseni bpm"
        },
        {
          ad: "librosa.fourier_tempo_frequencies",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Fourier tempogramının satırlarının kaç BPM olduğunu verir.",
          metin: ["Burada satırlar eşit aralıklıdır ve 0 BPM'den başlayarak artar."],
          neZaman: "`librosa.feature.fourier_tempogram` ve `hybrid_tempogram` çıktısını okurken.",
          imza: ["*", "sr=22050", "win_length=384", "hop_length=512", "dtype=float64"],
          parametreler: [
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["win_length", "int > 0", "384", "anahtar", "Tempogram penceresi (kare). Varsayılan 384."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["dtype", "np.dtype", "float64", "anahtar", "Çıktı dizisinin veri türü."]
          ],
          doner: "`(win_length//2 + 1,)` şeklinde artan BPM değerleri.",
          kod: String.raw`import librosa

t = librosa.fourier_tempo_frequencies(sr=22050, hop_length=512,
                                      win_length=384)
print(t.shape, t[:4].round(2), "...", t[-1].round(1))`,
          cikti: "(193,) [ 0.    6.73 13.46 20.19] ... 1292.0",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.feature.fourier_tempogram", "librosa.tempo_frequencies"],
          ara: "fourier tempo ekseni bpm"
        }
      ]
    }
  ]
});
