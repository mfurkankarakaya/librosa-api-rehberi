/* Modül 8: Müzik yazımı */
REHBER.modul({
  no: 8,
  id: "notation",
  ad: "Müzik yazımı",
  en: "Music notation",
  giris: ["Nota adlarını doğru yazmak, dizilerin seslerini bulmak ve 12 eşit aralığın dışındaki akort sistemlerini hesaplamak için.", "Hint müziği fonksiyonları (mela, thaat, svara) bu kütüphanenin yerleşik modal sistemidir. Türk makamları için hazır fonksiyon yoktur; ama aşağıdaki aralık fonksiyonlarına kendi oranlarınızı vererek makam dizileriyle çalışabilirsiniz."],
  bolumler: [
    {
      id: "notation",
      ad: "Müzik yazımı",
      en: "Music notation",
      giris: ["Tonalite, dizi ve aralık yardımcıları."],
      fonksiyonlar: [
        {
          ad: "librosa.key_to_notes",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bir tonalitede 12 sesin nasıl yazılacağını listeler.",
          metin: ["Piyanoda aynı tuş hem do diyez hem re bemoldür. Hangisini yazacağınızı tonalite belirler: fa majörde si bemol yazılır, la diyez değil."],
          neZaman: "Grafik etiketlerinde ve nota çıktılarında doğru yazımı seçerken.",
          imza: ["key", "*", "unicode=True", "natural=False"],
          parametreler: [
            ["key", "str", null, "", "Tonalite adı: `\"C:maj\"`, `\"A:min\"`, `\"D:dorian\"` gibi `tonik:mod` biçiminde."],
            ["unicode", "bool", "True", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."],
            ["natural", "bool", "False", "anahtar", "`True` ise doğal sesler ♮ işaretiyle yazılır."]
          ],
          doner: "12 dizeden oluşan liste; sıfırıncı eleman do'nun (perde sınıfı 0) adıdır.",
          kod: String.raw`import librosa

for ton in ("C:maj", "F:maj", "E:maj", "Ab:min"):
    print(f"{ton:7s}", " ".join(librosa.key_to_notes(ton)))`,
          cikti: String.raw`C:maj   C C♯ D D♯ E F F♯ G G♯ A A♯ B
F:maj   C D♭ D E♭ E F G♭ G A♭ A B♭ B
E:maj   C C♯ D D♯ E F F♯ G G♯ A A♯ B
Ab:min  C D♭ D E♭ F♭ F G♭ G A♭ A B♭ C♭`,
          sekil: [],
          notlar: ["Liste tonikten değil **do'dan** başlar. Dizinin seslerini istiyorsanız `librosa.key_to_degrees` ile birlikte kullanın."],
          ileri: [
            ["Yazım kuralları", "Tonik değiştirici içeriyorsa aynı tür (diyez/bemol) her yerde kullanılır; içermiyorsa dizi seslerindeki değiştirici sayısını en aza indiren seçilir; eşitlikte diyez yeğlenir. `fa♭`, `mi♯` gibi yazımlar bu kurallardan doğar."],
            ["Desteklenen modlar", "`maj`, `min`, `ionian`, `dorian`, `phrygian`, `lydian`, `mixolydian`, `aeolian`, `locrian` ve bunların ilk üç harfi."]
          ],
          bkz: ["librosa.key_to_degrees", "librosa.midi_to_note", "librosa.display.ChromaFormatter"],
          ara: "tonalite nota adı enarmonik diyez bemol"
        },
        {
          ad: "librosa.key_to_degrees",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bir tonalitenin yedi sesini perde sınıfı numarası olarak verir.",
          metin: ["Do majör için 0, 2, 4, 5, 7, 9, 11: piyanonun beyaz tuşları. Tonikten başlayarak sıralanır."],
          neZaman: "Kroma vektörünü bir tonaliteyle karşılaştırırken ya da dizi dışı sesleri ayıklarken.",
          imza: ["key"],
          parametreler: [
            ["key", "str", null, "", "Tonalite adı: `\"C:maj\"`, `\"A:min\"`, `\"D:dorian\"` gibi `tonik:mod` biçiminde."]
          ],
          doner: "7 elemanlı tamsayı dizisi; 0 = do.",
          kod: String.raw`import librosa
import numpy as np

print("C:maj   ", librosa.key_to_degrees("C:maj"))
print("D:dorian", librosa.key_to_degrees("D:dorian"))

# Dizi seslerini adlarıyla yazmak
ton = "Eb:maj"
adlar = np.array(librosa.key_to_notes(ton))
print(ton, adlar[librosa.key_to_degrees(ton)])`,
          cikti: String.raw`C:maj    [ 0  2  4  5  7  9 11]
D:dorian [ 2  4  5  7  9 11  0]
Eb:maj ['E♭' 'F' 'G' 'A♭' 'B♭' 'C' 'D']`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Tonalite kestirimi", "Bu fonksiyon tonaliteyi *bulmaz*. Bulmak için ortalama kromayı Krumhansl-Kessler gibi profillerin 12 döndürülmüş haliyle ilişkilendirmek yaygın yöntemdir; librosa bunu hazır sunmaz."]
          ],
          bkz: ["librosa.key_to_notes", "librosa.feature.chroma_cqt"],
          ara: "dizi gam derece mod"
        },
        {
          ad: "librosa.mela_to_svara",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bir melakarta ragada 12 perde sınıfının Karnatik adlarını verir.",
          metin: ["Karnatik müzikte aynı perde, ragaya göre Ri3 ya da Ga2 olarak adlandırılır. Raga verildiğinde doğru ad seçilir."],
          neZaman: "Karnatik müzik verisini etiketlerken.",
          imza: ["mela", "*", "abbr=True", "unicode=True"],
          parametreler: [
            ["mela", "str veya int", null, "", "Melakarta raganın adı ya da 1–72 arası numarası."],
            ["abbr", "bool", "True", "anahtar", "`True` kısaltılmış (S, R, G), `False` uzun adlar (Sa, Re, Ga) verir."],
            ["unicode", "bool", "True", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "12 dizeden oluşan liste; sıfırıncı eleman Sa'dır.",
          kod: String.raw`import librosa

print(librosa.mela_to_svara(29, unicode=False))
print(librosa.mela_to_svara("kanakangi", unicode=False))`,
          cikti: String.raw`['S', 'R1', 'R2', 'G2', 'G3', 'M1', 'M2', 'P', 'D1', 'D2', 'N2', 'N3']
['S', 'R1', 'G1', 'G2', 'G3', 'M1', 'M2', 'P', 'D1', 'N1', 'N2', 'N3']`,
          sekil: [],
          notlar: ["Sıfırıncı eleman do değil, tonik (Sa) sayılır."],
          ileri: [],
          bkz: ["librosa.mela_to_degrees", "librosa.list_mela", "librosa.hz_to_svara_c"],
          ara: "karnatik raga svara hint"
        },
        {
          ad: "librosa.mela_to_degrees",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bir melakarta raganın yedi sesini numara olarak verir.",
          metin: ["72 melakartanın her biri Sa'dan başlayan yedi sesten oluşur; fonksiyon bu seslerin Sa'ya uzaklığını yarım ton olarak döndürür."],
          neZaman: "Raga tanıma ya da dizi karşılaştırma çalışmalarında.",
          imza: ["mela"],
          parametreler: [
            ["mela", "str veya int", null, "", "Melakarta raganın adı ya da 1–72 arası numarası."]
          ],
          doner: "7 elemanlı tamsayı dizisi; 0 = Sa.",
          kod: String.raw`import librosa

print("29 (shankarabharanam):", librosa.mela_to_degrees(29))
print(" 1 (kanakangi)       :", librosa.mela_to_degrees(1))`,
          cikti: String.raw`29 (shankarabharanam): [ 0  2  4  5  7  9 11]
 1 (kanakangi)       : [0 1 2 5 7 8 9]`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Batı karşılıkları", "29 numaralı mela majör dizinin perde sınıflarıyla örtüşür. Raga ise yalnız dizi değildir; seyir ve süsleme bilgisi bu gösterimde yer almaz."]
          ],
          bkz: ["librosa.list_mela", "librosa.thaat_to_degrees"],
          ara: "karnatik dizi raga"
        },
        {
          ad: "librosa.thaat_to_degrees",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bir Hindustani thaatın yedi sesini numara olarak verir.",
          metin: ["Thaat, Kuzey Hint müziğinde ragaların gruplandığı ana dizidir. Bilaval, majör diziyle aynı perde sınıflarını kullanır."],
          neZaman: "Hindustani kayıtlarda kroma etiketlerken ya da dizileri karşılaştırırken.",
          imza: ["thaat"],
          parametreler: [
            ["thaat", "str", null, "", "Thaat adı; `librosa.list_thaat` ile listelenir."]
          ],
          doner: "7 elemanlı tamsayı dizisi; 0 = Sa.",
          kod: String.raw`import librosa

for t in librosa.list_thaat()[:4]:
    print(f"{t:10s}", librosa.thaat_to_degrees(t))`,
          cikti: String.raw`bilaval    [ 0  2  4  5  7  9 11]
khamaj     [ 0  2  4  5  7  9 10]
kafi       [ 0  2  3  5  7  9 10]
asavari    [ 0  2  3  5  7  8 10]`,
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.list_thaat", "librosa.mela_to_degrees"],
          ara: "hindustani thaat dizi"
        },
        {
          ad: "librosa.list_mela",
          tur: "fonksiyon",
          etiket: [],
          ozet: "72 melakarta raganın adlarını ve numaralarını verir.",
          metin: ["Adları doğru yazmak için başvuracağınız sözlüktür."],
          neZaman: "`mela=` parametresine vereceğiniz adı ararken.",
          imza: [],
          parametreler: [],
          doner: "Ad → numara (1–72) sözlüğü.",
          kod: String.raw`import librosa

tablo = librosa.list_mela()
print(len(tablo), "raga")
print(list(tablo.items())[:3])`,
          cikti: String.raw`72 raga
[('kanakangi', 1), ('ratnangi', 2), ('ganamurthi', 3)]`,
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.mela_to_degrees", "librosa.mela_to_svara"],
          ara: "raga listesi melakarta"
        },
        {
          ad: "librosa.list_thaat",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Desteklenen thaat adlarını listeler.",
          metin: ["Kısa bir başvuru listesidir."],
          neZaman: "`thaat=` parametresine vereceğiniz adı ararken.",
          imza: [],
          parametreler: [],
          doner: "Dizelerden oluşan liste.",
          kod: String.raw`import librosa

print(librosa.list_thaat())`,
          cikti: "['bilaval', 'khamaj', 'kafi', 'asavari', 'bhairavi', 'kalyan', 'marva', 'poorvi', 'todi', 'bhairav']",
          sekil: [],
          notlar: [],
          ileri: [],
          bkz: ["librosa.thaat_to_degrees"],
          ara: "thaat listesi"
        },
        {
          ad: "librosa.fifths_to_note",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bir sesten belli sayıda tam beşli uzaktaki notanın adını verir.",
          metin: ["Do'dan bir beşli yukarısı sol, iki beşli yukarısı re'dir. Beşliler çemberi kapanmaz: 12 beşli sonunda do değil **si diyez** yazılır, çünkü saf beşlilerle o ses do'dan biraz tizdir."],
          neZaman: "Pisagor akordunda ses adlandırırken ya da FJS yazımıyla çalışırken.",
          imza: ["*", "unison", "fifths", "unicode=True"],
          parametreler: [
            ["unison", "str", null, "anahtar", "Başlangıç notası (ör. `\"C\"`, `\"Bb\"`)."],
            ["fifths", "int", null, "anahtar", "Beşli sayısı; negatif değer aşağı yönü gösterir."],
            ["unicode", "bool", "True", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "Nota adı.",
          kod: String.raw`import librosa

print([librosa.fifths_to_note(unison="C", fifths=k) for k in range(-3, 4)])
print("12 beşli:", librosa.fifths_to_note(unison="C", fifths=12))`,
          cikti: String.raw`['E♭', 'B♭', 'F', 'C', 'G', 'D', 'A']
12 beşli: B♯`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Pisagor koması", "12 saf beşli ile 7 oktav arasındaki fark ≈23,46 senttir. Türk müziği kuramındaki 53 bölünme bu koma büyüklüğüne yakın olduğu için Pisagor dizisini iyi temsil eder."]
          ],
          bkz: ["librosa.interval_to_fjs", "librosa.pythagorean_intervals"],
          ara: "beşliler çemberi pisagor koma"
        },
        {
          ad: "librosa.interval_to_fjs",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bir frekans oranını FJS nota adına çevirir.",
          metin: ["5/4 oranı mi'ye karşılık gelir ama Pisagor mi'sinden (81/64) biraz pestir. FJS bu farkı ada eklenen küçük 5 simgesiyle gösterir."],
          neZaman: "Tam (just) akort sistemlerini yazıya dökerken.",
          imza: ["interval", "*", "unison='C'", "tolerance=1.0317460317460319", "unicode=True"],
          parametreler: [
            ["interval", "float > 0 veya float dizisi", null, "", "Bir ya da daha çok oran (0'dan büyük)."],
            ["unison", "str", "'C'", "anahtar", "Oranın 1 olduğu notanın adı."],
            ["tolerance", "float", "1.0317460317460319", "anahtar", "Çekirdek nota adını belirlerken izin verilen sapma."],
            ["unicode", "bool", "True", "anahtar", "`True` ise ♯ ♭ gibi Unicode simgeler, `False` ise `#` `b` gibi ASCII karakterler kullanılır."]
          ],
          doner: "Dize ya da dize dizisi.",
          kod: String.raw`import librosa

for oran, ad in ((3/2, "3/2"), (5/4, "5/4"), (6/5, "6/5"), (81/64, "81/64")):
    print(f"{ad:6s}", librosa.interval_to_fjs(oran, unison="C", unicode=False))`,
          cikti: String.raw`3/2    G
5/4    E^5
6/5    Eb_5
81/64  E`,
          sekil: [],
          notlar: ["Yalnız küçük asal çarpanlı oranlar tanınır. `2**(1/12)` gibi eşit aralık değerleri `ParameterError` verir."],
          ileri: [],
          bkz: ["librosa.hz_to_fjs", "librosa.plimit_intervals", "librosa.display.FJSFormatter"],
          ara: "fjs oran just doğal"
        },
        {
          ad: "librosa.interval_frequencies",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Seçtiğiniz aralık sistemine göre frekans ızgarası üretir.",
          metin: ["`cqt_frequencies`'in akort sistemi seçilebilen halidir. Kendi oran listenizi de kabul eder."],
          neZaman: "VQT ya da özel filtre bankası için merkez frekansları hazırlarken; makam perdelerini Hz olarak hesaplarken.",
          imza: ["n_bins", "*", "fmin", "intervals", "bins_per_octave=12", "tuning=0.0", "sort=True"],
          parametreler: [
            ["n_bins", "int", null, "", "Üretilecek frekans sayısı."],
            ["fmin", "float > 0 veya str", null, "anahtar", "En düşük frekans; toniktir."],
            ["intervals", "str veya [1, 2) aralığında float dizisi", null, "anahtar", "`\"equal\"`, `\"pythagorean\"`, `\"ji3\"`, `\"ji5\"`, `\"ji7\"` ya da [1, 2) aralığında oranlar."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "Ad verildiğinde oktavdaki ses sayısı. Dizi verildiğinde yok sayılır."],
            ["tuning", "float", "0.0", "anahtar", "Akort sapması; yalnız `\"equal\"` ile."],
            ["sort", "bool", "True", "anahtar", "`True` ise artan sırada döner."]
          ],
          doner: "`(n_bins,)` şeklinde frekanslar (Hz).",
          kod: String.raw`import librosa
import numpy as np

esit = librosa.interval_frequencies(12, fmin="A4", intervals="equal")
pis = librosa.interval_frequencies(12, fmin="A4", intervals="pythagorean")
print("sent farkı:", (1200 * np.log2(pis / esit)).round(1))

# Çargâh dizisi (Arel-Ezgi-Uzdilek): 53 komalık bölünmede adımlar
koma = np.cumsum([0, 9, 9, 4, 9, 9, 9])
dizi = librosa.interval_frequencies(8, fmin="C4", intervals=2 ** (koma / 53))
print("dizi (Hz):", dizi.round(1))`,
          cikti: String.raw`sent farkı: [ 0.  13.7  3.9 17.6  7.8 21.5 11.7  2.  15.6  5.9 19.6  9.8]
dizi (Hz): [261.6 294.3 331.1 348.8 392.4 441.4 496.6 523.3]`,
          sekil: [],
          notlar: ["Oran listesine oktavı (2) eklemeyin; liste [1, 2) aralığında kalmalıdır."],
          ileri: [
            ["Makam çalışmaları", "Kuramsal perdeler ile icra edilen perdeler ölçülebilir biçimde ayrışır (özellikle uşşak ikinci derecesi). Bu ızgarayı kesin doğru değil, `pyin` histogramıyla karşılaştırılacak bir başvuru olarak kullanın."]
          ],
          bkz: ["librosa.vqt", "librosa.pythagorean_intervals", "librosa.plimit_intervals", "librosa.cqt_frequencies"],
          ara: "makam koma arel ezgi uzdilek akort sistemi 53 frekans dizi"
        },
        {
          ad: "librosa.pythagorean_intervals",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Üst üste konmuş saf beşlilerden oluşan aralıkları üretir.",
          metin: ["Yalnız 3/2 oranını yineleyip bir oktavın içine katlayarak ses üretir. Pisagor akordu tam olarak budur."],
          neZaman: "Pisagor temelli dizileri hesaplarken ya da eşit aralıkla karşılaştırırken.",
          imza: ["*", "bins_per_octave=12", "sort=True", "return_factors=False"],
          parametreler: [
            ["bins_per_octave", "int", "12", "anahtar", "Üretilecek aralık sayısı."],
            ["sort", "bool", "True", "anahtar", "`True` artan sıra, `False` beşliler sırası verir."],
            ["return_factors", "bool", "False", "anahtar", "`True` ise oranlar yerine asal çarpan üsleri döner."]
          ],
          doner: "[1, 2) aralığında oranlar ya da çarpan sözlükleri.",
          kod: String.raw`import librosa
import numpy as np

p = librosa.pythagorean_intervals(bins_per_octave=7)
print(p.round(4))
print("sent:", (1200 * np.log2(p)).round(1))
print(librosa.pythagorean_intervals(bins_per_octave=3, sort=False,
                                    return_factors=True))`,
          cikti: String.raw`[1.     1.125  1.2656 1.4238 1.5    1.6875 1.8984]
sent: [   0.   203.9  407.8  611.7  702.   905.9 1109.8]
[{2: np.int64(0), 3: np.int64(0)}, {2: np.int64(-1), 3: np.int64(1)}, {2: np.int64(-3), 3: np.int64(2)}]`,
          sekil: [],
          notlar: ["Yalnız **yukarı** doğru beşliler kullanılır; bu yüzden 7 seste tam dörtlü (4/3) değil artık dörtlü (729/512) çıkar. İki yönlü üretim için `plimit_intervals(primes=[3])` kullanın."],
          ileri: [],
          bkz: ["librosa.plimit_intervals", "librosa.interval_frequencies"],
          ara: "pisagor beşli oran"
        },
        {
          ad: "librosa.plimit_intervals",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Belirlediğiniz asal sayılardan oluşan doğal (just) aralıkları üretir.",
          metin: ["\"5-limit\" denince 2, 3 ve 5'ten oluşan oranlar anlaşılır: 5/4, 6/5, 3/2 gibi. Fonksiyon birbirine armonik olarak en yakın oranları sırayla ekleyerek diziyi büyütür."],
          neZaman: "Doğal akort sistemleri kurarken ve karşılaştırırken.",
          imza: ["*", "primes", "bins_per_octave=12", "sort=True", "return_factors=False"],
          parametreler: [
            ["primes", "tek asal sayılar dizisi", null, "anahtar", "Kullanılacak tek asal sayılar."],
            ["bins_per_octave", "int", "12", "anahtar", "Üretilecek aralık sayısı."],
            ["sort", "bool", "True", "anahtar", "`True` artan sıra, `False` üretilme sırası verir."],
            ["return_factors", "bool", "False", "anahtar", "`True` ise asal çarpan üsleri döner."]
          ],
          doner: "[1, 2) aralığında oranlar ya da çarpan sözlükleri.",
          kod: String.raw`import librosa
from fractions import Fraction

for asal in ([3], [3, 5], [3, 5, 7]):
    a = librosa.plimit_intervals(primes=asal, bins_per_octave=7)
    print(asal, [str(Fraction(float(x)).limit_denominator(1000)) for x in a])`,
          cikti: String.raw`[3] ['1', '9/8', '32/27', '4/3', '3/2', '27/16', '16/9']
[3, 5] ['1', '9/8', '5/4', '4/3', '3/2', '5/3', '15/8']
[3, 5, 7] ['1', '9/8', '5/4', '4/3', '3/2', '5/3', '15/8']`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Yöntem", "James Tenney'nin \"harmonik uzayda kristal büyümesi\" algoritmasıdır. Hangi oranların seçildiği `bins_per_octave`'a bağlıdır: 12 seslik kümenin ilk 7'si ile 7 seslik küme üretim sırasında aynıdır, artan sırada farklı görünür."]
          ],
          bkz: ["librosa.pythagorean_intervals", "librosa.interval_to_fjs"],
          ara: "just intonation doğal akort asal limit"
        }
      ]
    }
  ]
});
