/* Modül 15: İstisnalar */
REHBER.modul({
  no: 15,
  id: "exceptions",
  ad: "İstisnalar",
  en: "Exceptions",
  giris: ["Librosa'nın hata sınıfları. Hata mesajı bir engel değil, neyin düzeltileceğini söyleyen nottur; hangi sınıftan geldiğini bilmek düzeltmeyi hızlandırır.", "1.1.0 ile hiyerarşi genişledi: artık her hata hem librosa'nın kendi sınıfından hem de Python'un tanıdık sınıfından (`ValueError`, `TypeError`, ...) türer. Bu yüzden eski `except librosa.ParameterError:` satırları da, genel `except ValueError:` satırları da çalışmaya devam eder."],
  bolumler: [
    {
      id: "exceptions",
      ad: "İstisna sınıfları",
      en: "Exceptions",
      giris: ["En genelden en özele doğru: `LibrosaError` → `ParameterError` / `StreamError` → ayrıntılı alt sınıflar."],
      fonksiyonlar: [
        {
          ad: "librosa.exceptions.LibrosaError",
          tur: "sınıf",
          etiket: [],
          ozet: "Bütün librosa hatalarının ortak atası.",
          metin: ["\"Bu hata librosa'dan mı geldi, başka bir yerden mi?\" sorusunu tek satırda yanıtlar."],
          neZaman: "Uzun bir işlem hattında, librosa kaynaklı her sorunu kaydedip sonraki dosyaya geçmek istediğinizde.",
          imza: [],
          parametreler: [],
          doner: "",
          kod: String.raw`import librosa
import numpy as np

kayitlar = {"iyi": np.zeros(4096, dtype=np.float32),
            "bozuk": np.full(4096, np.nan, dtype=np.float32)}
for ad, y in kayitlar.items():
    try:
        print(ad, "->", librosa.feature.rms(y=y).shape)
    except librosa.LibrosaError as h:
        print(ad, "-> atlandı:", type(h).__name__)`,
          cikti: String.raw`iyi -> (1, 9)
bozuk -> atlandı: ParameterValueError`,
          sekil: [],
          notlar: ["Dosya açma hataları bu sınıftan değildir: `soundfile` kendi hatasını (`LibsndfileError`) ya da `FileNotFoundError` verir. Onları ayrıca yakalayın."],
          ileri: [
            ["Alttaki kitaplıklar", "`soundfile`, `pooch` ve ağ hataları bilinçli olarak dokunulmadan geçirilir. Toplu işlemede `except (librosa.LibrosaError, OSError, sf.LibsndfileError)` gibi açık bir demet yazmak, çıplak `except:`'ten daha güvenlidir."]
          ],
          bkz: ["librosa.exceptions.ParameterError", "librosa.exceptions.StreamError"],
          ara: "hata yakalama try except temel sınıf"
        },
        {
          ad: "librosa.exceptions.ParameterError",
          tur: "sınıf",
          etiket: [],
          ozet: "Yanlış verilmiş parametre ya da girdi hatalarının ortak atası.",
          metin: ["Librosa'da göreceğiniz hataların büyük çoğunluğu bunun altındadır: \"bana verdiğin şeyle bu işi yapamam\"."],
          neZaman: "Türünü ayırt etmeden bütün girdi hatalarını yakalarken.",
          imza: [],
          parametreler: [],
          doner: "",
          kod: String.raw`import librosa

try:
    librosa.note_to_midi("H4")
except librosa.ParameterError as h:
    print(type(h).__name__, "->", h)

print([s.__name__ for s in librosa.exceptions.ParameterError.__subclasses__()])`,
          cikti: String.raw`ParameterValueError -> Improper note format: H4
['ParameterValueError', 'ParameterTypeError', 'ParameterKeyError']`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Doğrudan fırlatılmaz sayılır", "1.1'de kütüphane genellikle alt sınıfları kullanır. Kendi librosa tabanlı kitaplığınızda da en özel alt sınıfı seçin."]
          ],
          bkz: ["librosa.exceptions.ParameterValueError", "librosa.exceptions.ParameterTypeError", "librosa.exceptions.ParameterShapeError", "librosa.exceptions.ParameterKeyError"],
          ara: "parametre hatası girdi"
        },
        {
          ad: "librosa.exceptions.ParameterValueError",
          tur: "sınıf",
          etiket: ["yeni11"],
          ozet: "Parametrenin türü doğru ama değeri uygun değil.",
          metin: ["`hop_length=0` ya da Nyquist'i aşan frekans gibi: sayı verdiniz ama o sayı işe yaramaz."],
          neZaman: "Kullanıcıdan gelen ayarları denetlerken.",
          imza: [],
          parametreler: [],
          doner: "",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet", duration=1)
try:
    librosa.cqt(y, sr=sr, n_bins=120)
except ValueError as h:                  # librosa.ParameterValueError da olur
    print(type(h).__name__)
    print(h)`,
          cikti: String.raw`ParameterValueError
Wavelet basis with max frequency=31608.53128039194 would exceed the Nyquist frequency=11025.0. Try reducing the number of frequency bins.`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Kalıtım", "`ParameterError` ve `ValueError`'dan türer. `ParameterShapeError` de bunun alt sınıfıdır; ikisini ayırmak istiyorsanız önce `ParameterShapeError`'ı yakalayın."]
          ],
          bkz: ["librosa.exceptions.ParameterShapeError", "librosa.exceptions.ParameterError"],
          ara: "değer hatası valueerror"
        },
        {
          ad: "librosa.exceptions.ParameterTypeError",
          tur: "sınıf",
          etiket: ["yeni11"],
          ozet: "Yanlış türde nesne verildi.",
          metin: ["Ses dizisi yerine Python listesi ya da kayan noktalı yerine tamsayı ses verdiğinizde görülür."],
          neZaman: "\"Audio data must be floating-point\" hatasını yakalayıp veriyi dönüştürürken.",
          imza: [],
          parametreler: [],
          doner: "",
          kod: String.raw`import librosa
import numpy as np

ham = np.array([0, 1000, -1000] * 1000, dtype=np.int16)
try:
    librosa.stft(ham)
except librosa.ParameterTypeError as h:
    print(h)
    y = librosa.util.buf_to_float(ham, n_bytes=2)
    print("dönüştürüldü:", librosa.stft(y).shape)`,
          cikti: String.raw`Audio data must be floating-point
dönüştürüldü: (1025, 6)`,
          sekil: [],
          notlar: ["Unutulan anahtar kelime hatası (`takes 1 positional argument but 2 were given`) bu sınıftan değildir; Python'un kendi `TypeError`'ıdır."],
          ileri: [],
          bkz: ["librosa.util.buf_to_float", "librosa.util.valid_audio", "librosa.exceptions.ParameterError"],
          ara: "tür hatası typeerror int16"
        },
        {
          ad: "librosa.exceptions.ParameterShapeError",
          tur: "sınıf",
          etiket: ["yeni11"],
          ozet: "Dizinin şekli, boyut sayısı ya da kanal düzeni uygun değil.",
          metin: ["En sık nedeni: `(n, 2)` düzeninde stereo ses vermek ya da birbirine uymayan iki matris."],
          neZaman: "Şekil uyuşmazlıklarını değer hatalarından ayrı ele alırken.",
          imza: [],
          parametreler: [],
          doner: "",
          kod: String.raw`import librosa
import numpy as np

try:
    librosa.util.frame(np.zeros(100), frame_length=2048, hop_length=512)
except librosa.ParameterShapeError as h:
    print(h)

print([c.__name__ for c in librosa.exceptions.ParameterShapeError.__mro__][:5])`,
          cikti: String.raw`Input is too short (n=100) for frame_length=2048
['ParameterShapeError', 'ParameterValueError', 'ParameterError', 'LibrosaError', 'ValueError']`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Sessiz şekil hataları", "`(n, 2)` ses her zaman hata vermez: librosa bunu iki örneklik `n` kanal sanabilir ve anlamsız ama geçerli bir sonuç üretebilir. Yükledikten sonra `assert y.shape[-1] > y.shape[0]` gibi basit bir denetim koyun."]
          ],
          bkz: ["librosa.exceptions.ParameterValueError", "librosa.util.valid_audio"],
          ara: "şekil boyut shape hatası"
        },
        {
          ad: "librosa.exceptions.ParameterKeyError",
          tur: "sınıf",
          etiket: ["yeni11"],
          ozet: "Sözlükte aranan ad bulunamadı.",
          metin: ["Bilinmeyen örnek kayıt adı gibi bir anahtar yanlış yazıldığında çıkar."],
          neZaman: "Kullanıcının yazdığı adları denetlerken.",
          imza: [],
          parametreler: [],
          doner: "",
          kod: String.raw`import librosa

try:
    librosa.ex("saksofon")
except librosa.exceptions.ParameterKeyError as h:
    print(type(h).__name__, "->", h)
    print("KeyError sayılır mı?", isinstance(h, KeyError))`,
          cikti: String.raw`ParameterKeyError -> 'Unknown example key: saksofon'
KeyError sayılır mı? True`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Tırnaklı mesaj", "`KeyError`'dan türediği için `str(h)` mesajı tırnak içinde verir. Temiz metin için `h.args[0]` kullanın."]
          ],
          bkz: ["librosa.exceptions.ParameterError", "librosa.util.list_examples"],
          ara: "anahtar keyerror ad bulunamadı"
        },
        {
          ad: "librosa.exceptions.StreamError",
          tur: "sınıf",
          etiket: ["yeni11"],
          ozet: "Akış sırasında çıkan hataların ortak atası.",
          metin: ["`StreamBridge` kapandı, doldu ya da veri gelmedi: üçü de bunun altındadır."],
          neZaman: "Canlı ses döngüsünü tek bir `except` ile güvenceye alırken.",
          imza: [],
          parametreler: [],
          doner: "",
          kod: String.raw`import librosa

print([s.__name__ for s in librosa.exceptions.StreamError.__subclasses__()])`,
          cikti: "['StreamClosedError', 'StreamBufferError', 'StreamTimeoutError']",
          sekil: [],
          notlar: ["`ParameterError`'ın altında değildir. Akış kodunda ikisini de yakalayın ya da `LibrosaError` kullanın."],
          ileri: [],
          bkz: ["librosa.exceptions.StreamClosedError", "librosa.exceptions.StreamBufferError", "librosa.exceptions.StreamTimeoutError", "librosa.StreamBridge"],
          ara: "akış hatası"
        },
        {
          ad: "librosa.exceptions.StreamClosedError",
          tur: "sınıf",
          etiket: ["yeni11"],
          ozet: "Kapatılmış köprüye veri gönderilmeye çalışıldı.",
          metin: ["Telefonu kapattıktan sonra konuşmaya devam etmek gibidir. Köprüye veriyi `push` ile elle gönderdiğinizde ve arada `close` çağrıldığında görülür."],
          neZaman: "Canlı akışı düzgün kapatırken.",
          imza: [],
          parametreler: [],
          doner: "",
          kod: String.raw`import librosa
import numpy as np

kopru = librosa.StreamBridge(orig_sr=22050)
kopru.close()
try:
    kopru.push(np.zeros(512, dtype=np.float32))
except librosa.exceptions.StreamClosedError as h:
    print(type(h).__name__, "->", h)`,
          cikti: "StreamClosedError -> Cannot push data to a closed StreamBridge.",
          sekil: [],
          notlar: [],
          ileri: [
            ["Callback olarak kullanımda", "Köprü ses kartına callback olarak verildiyse kapandıktan sonra hata vermez; `(None, 1)` döndürerek akışın bittiğini bildirir (PyAudio bunu anlar, sounddevice dönüş değerini yok sayar). Yine de önce ses akışını (`InputStream.stop()`), sonra köprüyü kapatmak en temiz sıradır."]
          ],
          bkz: ["librosa.StreamBridge", "librosa.exceptions.StreamError"],
          ara: "kapalı köprü runtimeerror"
        },
        {
          ad: "librosa.exceptions.StreamBufferError",
          tur: "sınıf",
          etiket: ["yeni11"],
          ozet: "Köprünün kuyruğu doldu ve taşma ilkesi `\"error\"` seçili.",
          metin: ["Gelen ses, işleyebildiğinizden hızlı. Posta kutusu doldu ve siz \"dolunca haber ver\" demiştiniz."],
          neZaman: "Veri kaybının kabul edilemez olduğu ölçüm ve kayıt işlerinde.",
          imza: [],
          parametreler: [],
          doner: "",
          kod: String.raw`import librosa
import numpy as np

kopru = librosa.StreamBridge(orig_sr=22050, maxsize=2,
                             overflow_policy="error")
try:
    for i in range(5):
        kopru.push(np.zeros(512, dtype=np.float32))
except librosa.exceptions.StreamBufferError as h:
    print(i, "parça sonra:", type(h).__name__, "->", h)`,
          cikti: "2 parça sonra: StreamBufferError -> StreamBridge queue overflow: consumer is slower than capture.",
          sekil: [],
          notlar: [],
          ileri: [
            ["Doğru çözüm nerede?", "Kuyruğu büyütmek yalnız erteler. Ortalama işleme süresi blok süresinden kısa değilse taşma kaçınılmazdır: `hop_length`'i büyütün ya da işlemi sadeleştirin."]
          ],
          bkz: ["librosa.StreamBridge", "librosa.exceptions.StreamError"],
          ara: "taşma tampon buffererror"
        },
        {
          ad: "librosa.exceptions.StreamTimeoutError",
          tur: "sınıf",
          etiket: ["yeni11"],
          ozet: "Belirlenen sürede yeni ses parçası gelmedi.",
          metin: ["Mikrofon çekildi, sürücü durdu ya da köprü kapatılmadan veri kesildi."],
          neZaman: "`timeout` verdiğiniz canlı akışlarda bağlantı kopmasını yakalarken.",
          imza: [],
          parametreler: [],
          doner: "",
          kod: String.raw`import librosa
import queue

kopru = librosa.StreamBridge(orig_sr=22050, timeout=0.1)
try:
    for blok in librosa.stream(kopru, block_length=1, frame_length=512,
                               hop_length=512, sr=None):
        pass
except librosa.exceptions.StreamTimeoutError as h:
    print(type(h).__name__, "->", h)
    print("queue.Empty sayılır mı?", isinstance(h, queue.Empty))`,
          cikti: String.raw`StreamTimeoutError -> Timeout waiting for audio data from StreamBridge.
queue.Empty sayılır mı? True`,
          sekil: [],
          notlar: ["`timeout=None` (varsayılan) süresiz bekler: mikrofon koparsa program hata vermeden donmuş gibi görünür."],
          ileri: [],
          bkz: ["librosa.StreamBridge", "librosa.exceptions.StreamError"],
          ara: "zaman aşımı timeout mikrofon"
        },
        {
          ad: "librosa.exceptions.LibrosaNotImplementedError",
          tur: "sınıf",
          etiket: ["yeni11"],
          ozet: "Çağrılan arayüz yöntemi bu sınıfta uygulanmamış.",
          metin: ["Yalnız iskeleti olan bir yöntemi çağırdığınızı söyler. Günlük kullanımda pek görülmez."],
          neZaman: "Librosa'nın sınıflarını genişletirken eksik yöntemi fark etmek için.",
          imza: [],
          parametreler: [],
          doner: "",
          kod: String.raw`import librosa

h = librosa.exceptions.LibrosaNotImplementedError("örnek")
print(isinstance(h, NotImplementedError), isinstance(h, librosa.LibrosaError))`,
          cikti: "True True",
          sekil: [],
          notlar: [],
          ileri: [
            ["`ParameterError` değildir", "Girdi hatası yakalayan bloklarınız bunu yakalamaz; bu bilinçli bir tercihtir, çünkü sorun veride değil koddadır."]
          ],
          bkz: ["librosa.exceptions.LibrosaError"],
          ara: "uygulanmamış notimplemented"
        }
      ]
    }
  ]
});
