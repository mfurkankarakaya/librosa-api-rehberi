/* Modül 1: Temel işlevler */
REHBER.modul({
  no: 1,
  id: "core",
  ad: "Temel işlevler",
  en: "Core functionality",
  giris: ["Sesi diziye çevirmek, kanalları ve örnekleme hızını düzenlemek, deney sinyalleri üretmek ve genliği insan kulağına yakın ölçeklere taşımak. Diğer bütün modüller buradan çıkan `y` ve `sr` ikilisi üzerinde çalışır.", "Bu modüldeki fonksiyonlar `librosa.core` içinde tanımlıdır ama doğrudan `librosa.load` gibi üst ad alanından çağrılır."],
  bolumler: [
    {
      id: "audio",
      ad: "Ses sinyalleri",
      en: "Audio signals",
      giris: ["Dosya okuma, akış halinde işleme, kanal dönüşümleri, sentez ve sinyal üzerindeki en temel zaman bölgesi ölçümleri."],
      fonksiyonlar: [
        {
          ad: "librosa.load",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Ses dosyasını açar ve kayan noktalı bir NumPy dizisine çevirir.",
          metin: ["Müzik dosyanız bir kutu gibi düşünülebilir; `load` kutuyu açar ve içindeki dalgayı sayı dizisi olarak önünüze koyar. Geriye iki şey döner: dalganın kendisi (`y`) ve saniyede kaç sayı bulunduğu (`sr`).", "Dikkat edilecek nokta şudur: librosa dosyayı olduğu gibi vermez. Siz bir şey söylemezseniz sesi 22050 Hz'e indirir ve tek kanala karıştırır. Analiz için çoğu zaman istenen de budur."],
          neZaman: "Her librosa çalışmasının ilk satırında. Dosya çok büyükse `offset` ve `duration` ile yalnız ilgilendiğiniz bölümü okuyun ya da `librosa.stream` kullanın.",
          imza: ["path", "*", "sr=22050", "mono=True", "offset=0.0", "duration=None", "dtype=np.float32", "res_type='soxr_hq'"],
          parametreler: [
            ["path", "str, int, pathlib.Path, soundfile.SoundFile veya dosya benzeri nesne", null, "", "Dosya yolu, `pathlib.Path`, açık bir `soundfile.SoundFile` ya da dosya benzeri nesne."],
            ["sr", "sayı > 0", "22050", "anahtar", "Hedef örnekleme hızı. `None` dosyanın özgün hızını korur."],
            ["mono", "bool", "True", "anahtar", "`True` ise kanalların ortalaması alınarak tek kanala indirilir. `False` ise şekil `(kanal, n)` olur."],
            ["offset", "float", "0.0", "anahtar", "Okumaya kaçıncı saniyeden başlanacağı. Negatif değer dosyanın sonundan geriye sayar."],
            ["duration", "float", "None", "anahtar", "En fazla kaç saniye okunacağı."],
            ["dtype", "sayısal tür", "np.float32", "anahtar", "Çıktı dizisinin veri türü."],
            ["res_type", "str", "'soxr_hq'", "anahtar", "Yeniden örnekleme yöntemi. Seçenekler için `librosa.resample` maddesine bakın."]
          ],
          doner: "`(y, sr)` ikilisi. `y` mono dosyada `(n,)`, `mono=False` ve çok kanallı dosyada `(kanal, n)` şeklindedir; değerler kabaca −1 ile 1 arasındadır.",
          kod: String.raw`import librosa

# Kendi dosyanız için: librosa.load("sarki.wav")
yol = librosa.ex("trumpet", hq=True)

y, sr = librosa.load(yol)                       # 22050 Hz, mono
y_ozgun, sr_ozgun = librosa.load(yol, sr=None)  # dosyanın kendi hızı
son, _ = librosa.load(yol, offset=-2.0)         # yalnız son 2 saniye

print("varsayılan:", y.shape, y.dtype, sr)
print("sr=None   :", y_ozgun.shape, sr_ozgun)
print("son 2 sn  :", son.shape)`,
          cikti: String.raw`varsayılan: (117601,) float32 22050
sr=None   : (235201,) 44100
son 2 sn  : (44100,)`,
          sekil: [],
          notlar: ["`sr`, `librosa.load(yol, 44100)` diye konumla verilemez; yıldızdan sonraki bütün argümanlar adıyla yazılmalıdır."],
          ileri: [
            ["`sr=None` ne zaman şart?", "Varsayılan 22050 Hz'te Nyquist sınırı 11025 Hz'dir: üstündeki her şey silinir. Zil, tıslama, kuş sesi, kayıt kalitesi ya da mastering incelemelerinde `sr=None` kullanın. Tersine, veri kümenizdeki dosyalar farklı hızlardaysa `sr=None` özelliklerinizi karşılaştırılamaz hale getirir; o zaman tek bir sabit hız seçin ve makalede belirtin."],
            ["Yeniden örnekleme maliyeti", "Yükleme süresinin önemli bölümü yeniden örneklemeye gider. Büyük veri kümelerinde dosyaları bir kez dönüştürüp diske yazmak ya da `res_type=\"soxr_mq\"` seçmek belirgin zaman kazandırır."],
            ["dtype ve ölçek", "Çıktı varsayılan olarak `float32`'dir. 16 bitlik tamsayı PCM otomatik olarak [−1, 1) aralığına bölünür. MP3 gibi kayıplı biçimlerde çözme sonrası tepe değerler 1'i az da olsa aşabilir; kırpma yapılmaz."],
            ["1.0'dan beri audioread yok", "Çözme işi tamamen `soundfile` (libsndfile) üzerindendir. M4A/AAC gibi desteklenmeyen biçimleri önce `ffmpeg` ile WAV veya FLAC'a çevirin."]
          ],
          bkz: ["librosa.loadx", "librosa.stream", "librosa.resample", "librosa.get_samplerate"],
          ara: "ses yükleme dosya açma okuma wav mp3 flac audio load"
        },
        {
          ad: "librosa.loadx",
          tur: "fonksiyon",
          etiket: ["yeni10"],
          ozet: "Librosa'nın örnek kayıtlarından birini tek adımda yükler.",
          metin: ["`librosa.load(librosa.ex(\"trumpet\"))` yazmanın kısa yoludur. Bu rehberdeki örneklerin çoğu, siz de aynısını çalıştırabilin diye bunu kullanır. Kayıt ilk çağrıda internetten indirilir ve bilgisayarınızda saklanır; sonraki çağrılar çevrimdışı çalışır."],
          neZaman: "Bir fonksiyonu denerken, ders anlatırken ya da hata bildirirken herkesin elinde aynı ses olsun istediğinizde.",
          imza: ["key", "*", "hq=None", "**kwargs"],
          parametreler: [
            ["key", "str", null, "", "Kaydın kısa adı: `\"trumpet\"`, `\"nutcracker\"`, `\"brahms\"`, `\"choice\"`, `\"libri1\"` gibi. Tam liste için `librosa.util.list_examples`."],
            ["hq", "bool", "None", "anahtar", "Yüksek kaliteli sürüm istenip istenmediği. `None` ise `sr` ve `mono` değerlerine bakılarak seçilir."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`librosa.load`'a iletilen argümanlar (`sr`, `offset`, `duration`, ...)."]
          ],
          doner: "`librosa.load` ile aynı: `(y, sr)`.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
print(y.shape, sr)

# Stereo ya da yüksek hız isterseniz HQ sürüm kendiliğinden seçilir
y_hq, sr_hq = librosa.loadx("trumpet", sr=None, mono=False)
print(y_hq.shape, sr_hq)`,
          cikti: String.raw`(117601,) 22050
(2, 235201) 44100`,
          sekil: [],
          notlar: ["Yalnız örnek kayıtlar içindir. Kendi dosyalarınız için `librosa.load` kullanın."],
          ileri: [
            ["Önbellek yeri", "Dosyalar işletim sisteminin kullanıcı önbellek klasöründe tutulur. `LIBROSA_DATA_DIR` ortam değişkeni ile başka bir klasör gösterebilirsiniz; internetsiz laboratuvar bilgisayarlarına bu klasörü kopyalamak yeterlidir."]
          ],
          bkz: ["librosa.load", "librosa.util.example", "librosa.util.list_examples"],
          ara: "örnek kayıt demo ses"
        },
        {
          ad: "librosa.stream",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Büyük bir dosyayı belleğe sığdırmaya çalışmadan, bloklar halinde okur.",
          metin: ["Üç saatlik bir konser kaydını tek seferde açmak yerine sayfa sayfa okumak gibidir. `stream` size sırayla bloklar verir; her blok belli sayıda analiz karesini tam olarak içerecek uzunluktadır. Böylece blok blok hesaplanan STFT, bütün dosyanın STFT'siyle karesi karesine aynı olur."],
          neZaman: "Belleğe sığmayan kayıtlarda, saatlik radyo ya da saha kayıtlarında ve `librosa.StreamBridge` üzerinden gelen canlı ses akışında.",
          imza: ["path", "*", "block_length", "frame_length", "hop_length", "sr=22050", "mono=True", "offset=0.0", "duration=None", "warm_up=False", "fill_value=None", "res_type='soxr_hq'", "dtype=np.float32"],
          parametreler: [
            ["path", "str, int, os.PathLike, sf.SoundFile, dosya benzeri nesne veya librosa.StreamBridge", null, "", "Dosya yolu, `SoundFile` nesnesi ya da canlı akış için `librosa.StreamBridge`."],
            ["block_length", "int > 0", null, "anahtar", "Blok başına kare sayısı."],
            ["frame_length", "int > 0", null, "anahtar", "Kare başına örnek sayısı."],
            ["hop_length", "int > 0", null, "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["sr", "sayı > 0", "22050", "anahtar", "Hedef örnekleme hızı. `None` özgün hızı korur."],
            ["mono", "bool", "True", "anahtar", "`True` ise kanallar akış sırasında tek kanala indirilir."],
            ["offset", "float", "0.0", "anahtar", "Başlangıç saniyesi; negatif değer dosya sonundan sayar (yalnız dosyalarda)."],
            ["duration", "float", "None", "anahtar", "En fazla kaç saniye okunacağı."],
            ["warm_up", "bool", "False", "anahtar", "`True` ise tampon sessizlikle doldurulur; ilk gelen parça beklemeden tam blok üretir."],
            ["fill_value", "float", "None", "anahtar", "Son blok kısa kalırsa hangi değerle tamamlanacağı. `None` ise son blok kısa döner."],
            ["res_type", "str", "'soxr_hq'", "anahtar", "Yeniden örnekleme yöntemi. Seçenekler için `librosa.resample` maddesine bakın."],
            ["dtype", "sayısal tür", "np.float32", "anahtar", "Çıktı dizisinin veri türü."]
          ],
          doner: "Bir üreteç (generator). Her adımda en fazla `(block_length-1) * hop_length + frame_length` örneklik bir dizi verir.",
          kod: String.raw`import librosa
import numpy as np

yol = librosa.ex("brahms")
bloklar = librosa.stream(yol, block_length=128,
                         frame_length=2048, hop_length=512)

parcalar = []
for y_blok in bloklar:
    # center=False şart: blok ortasına dolgu eklenmesin
    D = librosa.stft(y_blok, n_fft=2048, hop_length=512, center=False)
    parcalar.append(np.abs(D))

S = np.concatenate(parcalar, axis=-1)
print("blok sayısı:", len(parcalar))
print("ilk blok   :", parcalar[0].shape)
print("birleşik   :", S.shape)`,
          cikti: String.raw`blok sayısı: 16
ilk blok   : (1025, 128)
birleşik   : (1025, 1971)`,
          sekil: [],
          notlar: ["Blok işlerken bütün çerçeveli analizlerde `center=False` yazın."],
          ileri: [
            ["Örnekleme hızı uyumu", "Hız dönüşümü yapılırken `(block_length * hop_length * native_sr) / sr` tam sayı çıkmalıdır; çıkmazsa hata alırsınız. 44100 → 22050 her zaman uyumludur, 48000 → 22050 ise `block_length` seçimine bağlıdır. Kararsız kaldığınızda `sr=None` kullanın."],
            ["1.1'de varsayılan değişti", "`sr` artık 22050'dir (önceden dosyanın kendi hızıydı). 0.x için yazılmış akış kodlarında açıkça `sr=None` yazmazsanız kare süreleri değişir."],
            ["Neler akışa uygun değil?", "`beat_track`, `cqt` ve tepe değere göre dB dönüşümü (`ref=np.max`) sinyalin bütününe bakar. Bloklarda her biri farklı referans alır ve birleşim yerlerinde sıçrama olur. Sabit bir `ref` verin ya da ilk geçişte küresel tepeyi bulun."],
            ["Döngüden erken çıkmak", "`break` sonrasında dosya tanıtıcısı, üreteç toplanana kadar açık kalır. Kaynağı hemen bırakmak için `bloklar.close()` çağırın."]
          ],
          bkz: ["librosa.StreamBridge", "librosa.load", "librosa.stft"],
          ara: "blok akış büyük dosya bellek canlı"
        },
        {
          ad: "librosa.StreamBridge",
          tur: "sınıf",
          etiket: ["yeni11"],
          ozet: "Mikrofon geri çağrısından gelen parçaları `librosa.stream` ile işlenebilir hale getirir.",
          metin: ["Ses kartı sürücüleri (PortAudio, `sounddevice`) sesi kendi temposunda, küçük parçalar halinde iter. Librosa ise sesi kendi istediği boyda çekmek ister. `StreamBridge` ikisinin arasındaki kuyruktur: bir uçtan callback parçaları bırakır, öteki uçtan `stream` düzenli bloklar alır."],
          neZaman: "Canlı akort aleti, gerçek zamanlı spektrogram ya da sahnede vuruş takibi gibi mikrofonla çalışan uygulamalarda.",
          imza: ["*", "orig_sr", "channels=1", "channels_first=False", "dtype=np.float32", "maxsize=0", "overflow_policy='warn'", "timeout=None"],
          parametreler: [
            ["orig_sr", "float > 0", null, "anahtar", "Gelen sesin örnekleme hızı. Zorunludur."],
            ["channels", "int > 0", "1", "anahtar", "Gelen akıştaki kanal sayısı."],
            ["channels_first", "bool", "False", "anahtar", "`False` ise parçalar `(örnek, kanal)` düzenindedir (sounddevice böyledir) ve otomatik çevrilir."],
            ["dtype", "DTypeLike", "np.float32", "anahtar", "Gelen parçaların veri türü. Tamsayı PCM otomatik olarak [−1, 1] aralığına ölçeklenir."],
            ["maxsize", "int >= 0", "0", "anahtar", "Kuyruğun en fazla kaç parça tutacağı. 0 sınırsız demektir."],
            ["overflow_policy", "{'warn', 'drop_oldest', 'drop_newest', 'error'}", "'warn'", "anahtar", "Kuyruk dolunca ne yapılacağı: `\"warn\"` eskiyi atar ve uyarır, `\"drop_oldest\"` eskiyi sessizce atar, `\"drop_newest\"` yeni geleni atar, `\"error\"` hata verir."],
            ["timeout", "float veya None", "None", "anahtar", "Yeni parça için en fazla kaç saniye bekleneceği. `None` süresiz bekler."]
          ],
          doner: "Hem callback olarak çağrılabilen hem de `librosa.stream`'e verilebilen bir köprü nesnesi.",
          kod: String.raw`import librosa
import numpy as np

# Gerçek kullanımda köprü, ses kartının callback'i olur:
#   sd.InputStream(samplerate=22050, channels=1, callback=kopru)
kopru = librosa.StreamBridge(orig_sr=22050, channels=1)

# Burada mikrofonu taklit edip 20 parça gönderiyoruz
ses = librosa.tone(440, sr=22050, length=20 * 512).astype(np.float32)
for parca in ses.reshape(20, 512, 1):
    kopru(parca, 512, None, None)
kopru.close()

for blok in librosa.stream(kopru, block_length=4, frame_length=2048,
                           hop_length=512, sr=None):
    print(blok.shape, "RMS =", round(float(np.sqrt(np.mean(blok**2))), 3))`,
          cikti: String.raw`(3584,) RMS = 0.707
(3584,) RMS = 0.707
(3584,) RMS = 0.707
(3584,) RMS = 0.707
(2048,) RMS = 0.707`,
          sekil: [],
          notlar: ["Canlı kullanımda `maxsize` için sınır koyun; yoksa işleme yavaş kaldıkça gecikme ve bellek büyür."],
          ileri: [
            ["Gecikme ayarı", "İlk blok, `frame_length + (block_length-1)*hop_length` örnek birikince çıkar. `librosa.stream(..., warm_up=True)` tamponu sessizlikle doldurup bu ilk beklemeyi kaldırır. Kısa gecikme için `maxsize=100` ve `overflow_policy=\"drop_oldest\"` ikilisi sabit gecikmeli halka tampon davranışı verir."],
            ["Yakalanacak hatalar", "Zaman aşımı `StreamTimeoutError` (aynı zamanda `queue.Empty`), taşma `StreamBufferError`, kapatılmış köprüye `push` ile yazma `StreamClosedError` türündendir."]
          ],
          bkz: ["librosa.stream", "librosa.exceptions.StreamTimeoutError", "librosa.exceptions.StreamBufferError"],
          ara: "canlı mikrofon gerçek zamanlı callback sounddevice"
        },
        {
          ad: "librosa.resample",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sinyalin örnekleme hızını değiştirir; süre ve perde aynı kalır.",
          metin: ["Bir filmi 60 kareden 30 kareye indirmek gibidir: aynı sahne, daha az kare. Ses 44100 Hz'ten 22050 Hz'e indirildiğinde yine aynı uzunlukta ve aynı perdede duyulur, yalnız 11025 Hz üstündeki tizler kaybolur."],
          neZaman: "Farklı hızlardaki kayıtları aynı modele vermeden önce ya da ağır bir hesabı daha düşük hızda yapmak istediğinizde.",
          imza: ["y", "*", "orig_sr", "target_sr", "res_type='soxr_hq'", "fix=True", "scale=False", "axis=-1", "**kwargs"],
          parametreler: [
            ["y", "ndarray [shape=(..., n, ...)]", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["orig_sr", "sayı > 0", null, "anahtar", "Sinyalin şu anki örnekleme hızı."],
            ["target_sr", "sayı > 0", null, "anahtar", "İstenen örnekleme hızı."],
            ["res_type", "str", "'soxr_hq'", "anahtar", "Yöntem. `\"soxr_hq\"` (varsayılan), `\"soxr_vhq\"`, `\"soxr_mq\"`, `\"soxr_lq\"`; hızlı ama bant sınırlı olmayan `\"soxr_qq\"`; ayrıca `\"fft\"` ve `\"polyphase\"`."],
            ["fix", "bool", "True", "anahtar", "`True` ise çıktı uzunluğu tam olarak `ceil(target_sr * n / orig_sr)` yapılır."],
            ["scale", "bool", "False", "anahtar", "`True` ise toplam enerji korunacak şekilde ölçeklenir."],
            ["axis", "int", "-1", "anahtar", "İşlemin uygulanacağı eksen."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`fix=True` iken `librosa.util.fix_length`'e iletilir."]
          ],
          doner: "Yeniden örneklenmiş sinyal. Diğer eksenler korunur.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet", sr=44100)
y8 = librosa.resample(y, orig_sr=sr, target_sr=8000)

print("44100 Hz:", y.shape, "->", round(len(y) / sr, 3), "sn")
print(" 8000 Hz:", y8.shape, "->", round(len(y8) / 8000, 3), "sn")`,
          cikti: String.raw`44100 Hz: (235201,) -> 5.333 sn
 8000 Hz: (42667,) -> 5.333 sn`,
          sekil: [],
          notlar: ["Örnekleme hızı değiştiğinde `sr` değişkeninizi de güncellemeyi unutmayın; sonraki her frekans ve zaman hesabı ona dayanır."],
          ileri: [
            ["Örtüşme (aliasing) riski", "`\"soxr_qq\"`, `\"linear\"` ve `\"zero_order_hold\"` bant sınırlı değildir: düşürmede Nyquist üstü bileşenler aşağıya katlanır. Belgeler `\"polyphase\"` için de dikkat önerir. Ölçüm yapılan işlerde `soxr` HQ ailesinde kalın."],
            ["Ek paket isteyen yöntemler", "`\"kaiser_best\"` ve `\"kaiser_fast\"` için `resampy`, `\"sinc_*\"`, `\"linear\"` ve `\"zero_order_hold\"` için `samplerate` paketini ayrıca kurmanız gerekir. Eski makaleleri yinelerken bu fark önemlidir: 0.10 öncesinde varsayılan `kaiser_best` idi."],
            ["Tamsayı hız şartı", "`\"polyphase\"` yalnız tam sayı hızlarla çalışır; aksi halde `ParameterValueError` alırsınız."]
          ],
          bkz: ["librosa.load", "librosa.util.fix_length", "librosa.effects.time_stretch"],
          ara: "örnekleme hızı değiştirme dönüştürme downsample upsample"
        },
        {
          ad: "librosa.get_duration",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sinyalin, spektrogramın ya da dosyanın kaç saniye sürdüğünü bulur.",
          metin: ["Elinizde ne varsa onu verirsiniz: ses dizisi, STFT matrisi ya da yalnızca dosya yolu. Dosya yolu verdiğinizde ses belleğe yüklenmez, yalnız başlık bilgisi okunur."],
          neZaman: "Binlerce dosyalık bir klasörün toplam süresini çıkarırken veya elinizdeki spektrogramın kaç saniyeye karşılık geldiğini denetlerken.",
          imza: ["*", "y=None", "sr=22050", "S=None", "n_fft=2048", "hop_length=512", "center=True", "path=None"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["S", "ndarray [shape=(..., d, t)] veya None", "None", "anahtar", "STFT ya da ondan türetilmiş matris."],
            ["n_fft", "int > 0", "2048", "anahtar", "`S` hesaplanırken kullanılan FFT uzunluğu."],
            ["hop_length", "int > 0", "512", "anahtar", "`S` hesaplanırken kullanılan atlama uzunluğu."],
            ["center", "bool", "True", "anahtar", "`S` ortalanmış karelerle mi hesaplandı?"],
            ["path", "str, yol veya dosya benzeri", "None", "anahtar", "Dosya yolu. Verilirse diğer bütün parametreler yok sayılır."]
          ],
          doner: "Süre (saniye), `float`.",
          kod: String.raw`import librosa

yol = librosa.ex("trumpet")
y, sr = librosa.load(yol)
D = librosa.stft(y)

print("dosyadan     :", librosa.get_duration(path=yol))
print("sinyalden    :", librosa.get_duration(y=y, sr=sr))
print("spektrogramdan:", librosa.get_duration(S=D, sr=sr))`,
          cikti: String.raw`dosyadan     : 5.333378684807256
sinyalden    : 5.333378684807256
spektrogramdan: 5.317369614512471`,
          sekil: [],
          notlar: ["`S` ile hesaplanan süre kare çözünürlüğü kadar kabadır; kesin süre için `y` veya `path` verin."],
          ileri: [
            ["Öncelik sırası", "Birden fazla kaynak verilirse `path` en önde, sonra `S`, sonra `y` gelir. Fazladan verilen argüman için uyarı çıkmaz."],
            ["Varsayılan `sr` tuzağı", "`librosa.load(yol, sr=None)` ile 44100 Hz yükleyip `get_duration(y=y)` yazarsanız 22050 varsayılır ve süre iki kat görünür."]
          ],
          bkz: ["librosa.get_samplerate", "librosa.frames_to_time"],
          ara: "süre uzunluk saniye"
        },
        {
          ad: "librosa.get_samplerate",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Dosyanın özgün örnekleme hızını sesi yüklemeden okur.",
          metin: ["Dosyanın etiketine bakmak gibidir; yalnız başlık okunduğu için uzun kayıtlarda bile anında döner."],
          neZaman: "`librosa.stream`'e uygun blok boyu seçerken ya da bir veri kümesindeki hız karışıklığını tararken.",
          imza: ["path"],
          parametreler: [
            ["path", "str, int, soundfile.SoundFile veya dosya benzeri", null, "", "Dosya yolu, `SoundFile` nesnesi ya da dosya benzeri nesne."]
          ],
          doner: "Örnekleme hızı (Hz).",
          kod: String.raw`import librosa

yol = librosa.ex("trumpet", hq=True)
print("dosyanın hızı:", librosa.get_samplerate(yol))

y, sr = librosa.load(yol)
print("load sonrası :", sr)`,
          cikti: String.raw`dosyanın hızı: 44100
load sonrası : 22050`,
          sekil: [],
          notlar: [],
          ileri: [
            ["`load` ile farkı", "`librosa.load` size *istediğiniz* hızı, `get_samplerate` dosyanın *gerçek* hızını söyler. Veri kümesi raporlarında ikisini karıştırmayın."]
          ],
          bkz: ["librosa.load", "librosa.stream", "librosa.get_duration"],
          ara: "sr örnekleme hızı öğrenme"
        },
        {
          ad: "librosa.to_mono",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Çok kanallı sesi ya da birkaç ayrı sinyali tek kanala indirir.",
          metin: ["Stereo bir kayıtta sol ve sağ hoparlör iki ayrı satırdır. `to_mono` bu satırların ortalamasını alır. Boyları farklı birkaç sinyali tek çağrıda karıştırmak için de kullanılabilir."],
          neZaman: "Stereo yüklediğiniz bir kaydı tek kanal bekleyen bir analize verirken ya da asıl sinyalle klik sesini üst üste koyarken.",
          imza: ["*signals", "pad=True", "norm=True", "out=None"],
          parametreler: [
            ["*signals", "ndarray [shape=(..., n)]", null, "", "Karıştırılacak bir ya da daha çok sinyal; boyları farklı olabilir."],
            ["pad", "bool", "True", "anahtar", "`True` ise kısa sinyaller en uzununa kadar sıfırla doldurulur, `False` ise en kısasına kırpılır."],
            ["norm", "bool", "True", "anahtar", "`True` ortalama alır, `False` toplar."],
            ["out", "ndarray [shape=(n_out,)] veya None", "None", "anahtar", "Sonucun yazılacağı, önceden ayrılmış dizi. Döngülerde yeni bellek ayırmayı önler."]
          ],
          doner: "`(n,)` şeklinde tek kanallı sinyal.",
          kod: String.raw`import librosa

stereo, sr = librosa.loadx("trumpet", mono=False)
mono = librosa.to_mono(stereo)
print("stereo", stereo.shape, "-> mono", mono.shape)

# Farklı boydaki sinyalleri karıştırmak: norm=False toplar
bip = librosa.tone(1000, sr=sr, duration=1.0)
karisim = librosa.to_mono(mono, bip, norm=False)
print("karışım", karisim.shape)`,
          cikti: String.raw`stereo (2, 117601) -> mono (117601,)
karışım (117601,)`,
          sekil: [],
          notlar: ["`norm=False` toplamı ±1'i aşabilir; dosyaya yazmadan önce tepe değerini denetleyin."],
          ileri: [
            ["Faz iptali", "Ters fazlı kanallar ortalamada birbirini siler; geniş stereo efektli miksler monoda ince duyulur. Kanallar arası bilgi önemliyse `librosa.load(..., mono=False)` ile kanalları ayrı analiz edip özellikleri sonra birleştirin."]
          ],
          bkz: ["librosa.to_stereo", "librosa.to_multi", "librosa.load"],
          ara: "mono stereo kanal karıştırma mix downmix"
        },
        {
          ad: "librosa.to_stereo",
          tur: "fonksiyon",
          etiket: ["yeni10"],
          ozet: "İki sinyali sol ve sağ kanal olarak birleştirir.",
          metin: ["Bir kulağınıza özgün kaydı, öteki kulağınıza bulduğunuz vuruşları vermek istediğinizi düşünün. `to_stereo` tam bunu yapar ve boy farkını kendisi halleder."],
          neZaman: "Analiz sonucunu kulakla denetlerken: solda müzik, sağda klik sesi.",
          imza: ["*", "left", "right", "downmix=True", "pad=True", "norm=True", "out=None"],
          parametreler: [
            ["left", "ndarray [shape=(..., n)] veya None", null, "anahtar", "Sol kanal. `None` verilirse sessiz kalır."],
            ["right", "ndarray [shape=(..., m)] veya None", null, "anahtar", "Sağ kanal. `None` verilirse sessiz kalır."],
            ["downmix", "bool", "True", "anahtar", "`True` ise her girdi önce monoya indirilir."],
            ["pad", "bool", "True", "anahtar", "`True` kısa olanı sıfırla doldurur, `False` uzunu kırpar."],
            ["norm", "bool", "True", "anahtar", "Karıştırmada ortalama mı (`True`) toplam mı (`False`) kullanılacağı."],
            ["out", "ndarray [shape=(2, n_out)] veya None", "None", "anahtar", "Sonucun yazılacağı, önceden ayrılmış dizi. Döngülerde yeni bellek ayırmayı önler."]
          ],
          doner: "`(2, n)` şeklinde dizi; ilk satır sol, ikinci satır sağ kanaldır.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("choice", duration=10)
tempo, vuruslar = librosa.beat.beat_track(y=y, sr=sr, units="time")
klik = librosa.clicks(times=vuruslar, sr=sr, length=len(y))

stereo = librosa.to_stereo(left=y, right=klik)
print(stereo.shape)
# Dinlemek için: IPython.display.Audio(stereo, rate=sr)`,
          cikti: "(2, 220500)",
          sekil: [],
          notlar: [],
          ileri: [
            ["Dosyaya yazma yönü", "Librosa kanalları önde tutar: `(2, n)`. `soundfile.write` ise `(n, 2)` bekler. Yazarken `sf.write(\"cikti.wav\", stereo.T, sr)` biçiminde devriğini verin."]
          ],
          bkz: ["librosa.to_mono", "librosa.to_multi", "librosa.clicks"],
          ara: "stereo sol sağ kanal birleştirme"
        },
        {
          ad: "librosa.to_multi",
          tur: "fonksiyon",
          etiket: ["yeni10"],
          ozet: "Birden çok sinyali çok kanallı tek bir dizide toplar.",
          metin: ["Ayrı ayrı kaydedilmiş çalgıları üst üste dizilmiş satırlar olarak düşünün: her satır bir çalgı. Çoğu librosa fonksiyonu bu diziyi doğrudan kabul eder ve her satırı ayrı işler."],
          neZaman: "Çok izli (multitrack) kayıtlarla çalışırken ya da farklı kaynakları tek çağrıda analiz ederken.",
          imza: ["*signals", "downmix=True", "pad=True", "norm=True", "out=None"],
          parametreler: [
            ["*signals", "ndarray [shape=(..., n)]", null, "", "Birleştirilecek sinyaller."],
            ["downmix", "bool", "True", "anahtar", "`True` ise her sinyal önce monoya iner ve ayrı bir satır olur. `False` ise sinyaller toplanır; kanal düzenleri aynı olmalıdır."],
            ["pad", "bool", "True", "anahtar", "`True` en uzuna doldurur, `False` en kısaya kırpar."],
            ["norm", "bool", "True", "anahtar", "Ortalama (`True`) ya da toplam (`False`)."],
            ["out", "ndarray [shape=(m, n_out) veya shape=(..., n_out)] veya None", "None", "anahtar", "Sonucun yazılacağı, önceden ayrılmış dizi. Döngülerde yeni bellek ayırmayı önler."]
          ],
          doner: "`downmix=True` iken `(m, n)`; `m` verilen sinyal sayısıdır.",
          kod: String.raw`import librosa

sr = 22050
do = librosa.tone("C4", sr=sr, duration=1.0)
mi = librosa.tone("E4", sr=sr, duration=1.5)
sol = librosa.tone("G4", sr=sr, duration=2.0)

cok = librosa.to_multi(do, mi, sol)
print("ses :", cok.shape)
print("STFT:", librosa.stft(cok).shape)`,
          cikti: String.raw`ses : (3, 44100)
STFT: (3, 1025, 87)`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Kanal ekseni kuralı", "Librosa'da sinyal `(..., n)`, spektrogram `(..., d, t)` düzenindedir: ek boyutlar hep önde durur. Bu sayede `(parça, kanal, n)` gibi yığınlar da döngüsüz işlenebilir."]
          ],
          bkz: ["librosa.to_mono", "librosa.to_stereo"],
          ara: "çok kanallı multitrack yığın batch"
        },
        {
          ad: "librosa.clicks",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Verdiğiniz anlara klik sesi yerleştirir.",
          metin: ["Elinizdeki zaman listesini metronoma çevirir. Vuruş ya da nota başlangıcı bulduğunuzda sonucu gözle değil kulakla denetlemenin en hızlı yolu budur."],
          neZaman: "Vuruş takibi, onset bulma ve bölütleme sonuçlarını dinleyerek doğrularken.",
          imza: ["*", "times=None", "frames=None", "sr=22050", "hop_length=512", "click_freq=1000.0", "click_duration=0.1", "click=None", "length=None"],
          parametreler: [
            ["times", "ndarray veya None", "None", "anahtar", "Kliklerin saniye cinsinden konumları."],
            ["frames", "ndarray veya None", "None", "anahtar", "Kliklerin kare cinsinden konumları (`times` yerine)."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["hop_length", "int > 0", "512", "anahtar", "`frames` verildiğinde kareler arası örnek sayısı."],
            ["click_freq", "float > 0 veya str", "1000.0", "anahtar", "Varsayılan klik sesinin frekansı; Hz ya da nota adı."],
            ["click_duration", "float > 0", "0.1", "anahtar", "Klik süresi (saniye)."],
            ["click", "ndarray veya None", "None", "anahtar", "Kendi klik sesiniz (ör. bir zil örneği)."],
            ["length", "int > 0", "None", "anahtar", "Çıktının örnek sayısı. Asıl sinyalle karıştıracaksanız `len(y)` verin."]
          ],
          doner: "Klik sinyali, `float32`. Varsayılanda `(n,)`.",
          kod: String.raw`import librosa

y, sr = librosa.loadx("trumpet")
onsetler = librosa.onset.onset_detect(y=y, sr=sr, units="time")

klik = librosa.clicks(times=onsetler, sr=sr, length=len(y))
print(len(onsetler), "onset;", klik.shape, klik.dtype)

karisim = librosa.to_mono(y, klik)`,
          cikti: "16 onset; (117601,) float32",
          sekil: [],
          notlar: ["`length` vermezseniz dizi son klikten hemen sonra biter ve `y` ile boyu tutmaz."],
          ileri: [
            ["Milisaniye hassasiyeti", "`frames` kullanımı `hop_length / sr` kadar yuvarlama taşır (varsayılanda ≈23 ms). İnce zamanlama hatalarını duymak istiyorsanız `times` ile saniye verin."]
          ],
          bkz: ["librosa.beat.beat_track", "librosa.onset.onset_detect", "librosa.to_stereo"],
          ara: "metronom klik tık sonifikasyon dinleme"
        },
        {
          ad: "librosa.tone",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Tek frekanslı saf bir ses (sinüs) üretir.",
          metin: ["Laboratuvardaki diyapazon gibidir: ne duyacağınızı kesin olarak bilirsiniz. Bu yüzden bir analizin doğru çalışıp çalışmadığını denemek için idealdir."],
          neZaman: "Yazdığınız perde bulma ya da görselleştirme kodunu, cevabını önceden bildiğiniz bir sinyalle denerken.",
          imza: ["frequency", "*", "sr=22050", "length=None", "duration=None", "phi=None", "taper=False"],
          parametreler: [
            ["frequency", "float > 0 veya str", null, "", "Frekans: Hz ya da `\"A4\"` gibi nota adı."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["length", "int > 0", "None", "anahtar", "Çıktının örnek sayısı. `duration` ile birlikte verilirse `length` geçerlidir."],
            ["duration", "float > 0", "None", "anahtar", "Süre (saniye)."],
            ["phi", "float veya None", "None", "anahtar", "Başlangıç fazı (radyan). `None` ise `-π/2`; dalga sıfırdan başlar."],
            ["taper", "bool", "False", "anahtar", "`True` ise başa ve sona birer periyotluk yumuşatma eklenir; açılış ve kapanıştaki tık sesini önler."]
          ],
          doner: "`(length,)` şeklinde, `float64`, genliği 1 olan sinyal.",
          kod: String.raw`import librosa
import numpy as np

sr = 22050
la = librosa.tone("A4", sr=sr, duration=1.0)
print(la.shape, la.dtype, "tepe =", round(float(la.max()), 2))

f0 = librosa.yin(la, fmin=200, fmax=800, sr=sr)
print("bulunan perde:", round(float(np.median(f0)), 1), "Hz")`,
          cikti: String.raw`(22050,) float64 tepe = 1.0
bulunan perde: 440.4 Hz`,
          sekil: [],
          notlar: ["Kosinüs üretir: `phi=0` verirseniz dalga tepe noktasından başlar ve başta tık duyulur."],
          ileri: [
            ["Nyquist üstü frekans", "`frequency > sr/2` için hata verilmez; sinyal örtüşerek başka bir frekansta duyulur. Deney düzeneklerinde bunu kendiniz denetleyin."]
          ],
          bkz: ["librosa.chirp", "librosa.shepard_tone", "librosa.clicks"],
          ara: "sinüs saf ses sentez üretme test sinyali"
        },
        {
          ad: "librosa.chirp",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bir frekanstan ötekine kayan ses (frekans süpürmesi) üretir.",
          metin: ["Siren gibi, alçaktan tize kesintisiz kayar. Spektrogramda tek bir çizgi olarak görünür; bu yüzden frekans eksenlerinin nasıl davrandığını anlamak için birebirdir."],
          neZaman: "Filtre, spektrogram ayarı ya da hoparlör yanıtı denerken.",
          imza: ["*", "fmin", "fmax", "sr=22050", "length=None", "duration=None", "linear=False", "phi=None", "weighting=None"],
          parametreler: [
            ["fmin", "float > 0 veya str", null, "anahtar", "Başlangıç frekansı; Hz ya da nota adı."],
            ["fmax", "float > 0 veya str", null, "anahtar", "Bitiş frekansı; Hz ya da nota adı."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["length", "int > 0", "None", "anahtar", "Çıktının örnek sayısı. `duration` ile birlikte verilirse `length` geçerlidir."],
            ["duration", "float > 0", "None", "anahtar", "Süre (saniye)."],
            ["linear", "bool", "False", "anahtar", "`True` ise frekans eşit hızla, `False` ise eşit oranla (oktav başına eşit süre) artar."],
            ["phi", "float veya None", "None", "anahtar", "Başlangıç fazı (radyan)."],
            ["weighting", "str veya None", "None", "anahtar", "Algısal ağırlık eğrisi (`\"A\"`, `\"B\"`, `\"C\"`, `\"D\"`, `\"Z\"`). `None` ağırlık uygulamaz."]
          ],
          doner: "`(length,)` şeklinde `float64` sinyal.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

sr = 22050
ustel = librosa.chirp(fmin=110, fmax=7040, sr=sr, duration=3)
dogrusal = librosa.chirp(fmin=110, fmax=7040, sr=sr, duration=3, linear=True)
print(ustel.shape)

fig, ax = plt.subplots(1, 2, sharey=True)
for a, x, ad in zip(ax, (ustel, dogrusal), ("üstel", "doğrusal")):
    S = librosa.amplitude_to_db(np.abs(librosa.stft(x)), ref=np.max)
    librosa.display.specshow(S, sr=sr, x_axis="time", y_axis="linear", ax=a)
    a.set(title=ad)
plt.show()`,
          cikti: "(66150,)",
          sekil: [
            {
              ad: "chirp",
              en: 1080,
              boy: 465
            }
          ],
          notlar: [],
          ileri: [
            ["Üstel mi, doğrusal mı?", "Üstel süpürme her oktavda eşit süre kalır, bu yüzden logaritmik eksende düz çizgi verir. Oda yanıtı ölçümünde üstel süpürme tercih edilir, çünkü bozulma bileşenleri zamanda ayrışır."],
            ["Alçalan süpürme", "`fmin` ve `fmax` adlarına rağmen değerler \"başlangıç\" ve \"bitiş\"tir; `fmin=7040, fmax=110` yazarsanız ses pesleşir."]
          ],
          bkz: ["librosa.tone", "librosa.shepard_risset_glissando", "librosa.stft"],
          ara: "süpürme sweep siren glissando"
        },
        {
          ad: "librosa.shepard_tone",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Aynı notanın bütün oktavlarını birden içeren bir Shepard sesi üretir.",
          metin: ["Bütün oktavlardaki \"do\"lara aynı anda basmak gibidir: notanın do olduğu bellidir ama pes mi tiz mi olduğu belirsizdir. Kroma özelliklerinin (oktavı yok sayan temsiller) kulaktaki karşılığıdır."],
          neZaman: "Oktavdan bağımsız perde algısını göstermek, algı deneyi hazırlamak ya da kroma çıkarımını sınamak için.",
          imza: ["frequency", "*", "sr=22050", "length=None", "duration=None", "weighting='A'", "taper=False"],
          parametreler: [
            ["frequency", "float > 0 veya str", null, "", "Taban frekans; Hz ya da nota adı. Hangi oktavı verdiğiniz sonucu etkilemez."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["length", "int > 0 veya None", "None", "anahtar", "Çıktının örnek sayısı. `duration` ile birlikte verilirse `length` geçerlidir."],
            ["duration", "float > 0 veya None", "None", "anahtar", "Süre (saniye)."],
            ["weighting", "str veya None", "'A'", "anahtar", "Oktav bileşenlerine uygulanacak algısal ağırlık."],
            ["taper", "bool", "False", "anahtar", "`True` ise bileşenlerin uçları yumuşatılır."]
          ],
          doner: "`(length,)` şeklinde `float64` sinyal.",
          kod: String.raw`import librosa
import numpy as np

sr = 22050
s = librosa.shepard_tone("C4", sr=sr, duration=2.0)
print(s.shape, s.dtype)

kroma = librosa.feature.chroma_stft(y=s, sr=sr).mean(axis=1)
print("en güçlü ton sınıfı:", librosa.midi_to_note(int(np.argmax(kroma)),
                                                   octave=False))`,
          cikti: String.raw`(44100,) float64
en güçlü ton sınıfı: C`,
          sekil: [],
          notlar: [],
          ileri: [
            ["Bileşen aralığı", "Bileşenler 30 Hz ile Nyquist arasındaki oktavlardır; `sr` değişince tını da değişir. Algı deneylerinde `sr` değerini mutlaka raporlayın."]
          ],
          bkz: ["librosa.shepard_scale", "librosa.shepard_risset_glissando", "librosa.feature.chroma_stft"],
          ara: "shepard oktav yanılsama illüzyon"
        },
        {
          ad: "librosa.shepard_scale",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Shepard seslerinden oluşan, basamak basamak ilerleyen bir dizi üretir.",
          metin: ["On iki adım çıktıktan sonra başladığınız notaya, hem de aynı yükseklikte dönersiniz; Escher'in hiç bitmeyen merdiveni gibi. Üst üste çaldırıldığında hep çıkıyormuş gibi duyulur."],
          neZaman: "Perde algısı derslerinde ve farklı akort sistemlerinin aynı ezgide nasıl duyulduğunu karşılaştırırken.",
          imza: ["frequency", "*", "sr=22050", "length=None", "duration=None", "intervals='equal'", "n_steps=12", "bins_per_octave=12", "tuning=0.0", "weighting='A'"],
          parametreler: [
            ["frequency", "float > 0 veya str", null, "", "Başlangıç notası; Hz ya da nota adı."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["length", "int > 0 veya None", "None", "anahtar", "Çıktının örnek sayısı. `duration` ile birlikte verilirse `length` geçerlidir."],
            ["duration", "float > 0 veya None", "None", "anahtar", "Süre (saniye)."],
            ["intervals", "str veya float dizisi", "'equal'", "anahtar", "Aralık sistemi: `\"equal\"`, `\"pythagorean\"`, `\"ji3\"`, `\"ji5\"`, `\"ji7\"` ya da doğrudan oran listesi."],
            ["n_steps", "int", "12", "anahtar", "Süreye yayılacak adım sayısı. Negatif değer inici dizi üretir."],
            ["bins_per_octave", "int > 0", "12", "anahtar", "`intervals` ad olarak verildiğinde oktavdaki adım sayısı."],
            ["tuning", "float", "0.0", "anahtar", "A4=440 Hz akordundan sapma, kutu kesri cinsinden. `None` verilen yerlerde sinyalden kestirilir."],
            ["weighting", "str veya None", "'A'", "anahtar", "Algısal ağırlık eğrisi."]
          ],
          doner: "`(length,)` şeklinde `float64` sinyal.",
          kod: String.raw`import librosa

sr = 22050
esit = librosa.shepard_scale("C4", sr=sr, duration=6, n_steps=12)
pisagor = librosa.shepard_scale("C4", sr=sr, duration=6,
                                intervals="pythagorean")
inen = librosa.shepard_scale("C4", sr=sr, duration=6, n_steps=-12)
print(esit.shape, pisagor.shape, inen.shape)`,
          cikti: "(132300,) (132300,) (132300,)",
          sekil: [],
          notlar: [],
          ileri: [
            ["Kendi dizinizi vermek", "`intervals` için oran listesi verebilirsiniz; makam perdeleri gibi eşit olmayan bölünmeler bu yolla denenebilir. Oranlar tonik için 1 olacak şekilde yazılır."]
          ],
          bkz: ["librosa.shepard_tone", "librosa.interval_frequencies"],
          ara: "shepard dizi gam sonsuz merdiven"
        },
        {
          ad: "librosa.shepard_risset_glissando",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Hiç durmadan yükseliyor ya da alçalıyormuş gibi duyulan kesintisiz bir ses üretir.",
          metin: ["Berber direğindeki çizgiler gibi: her şey yukarı gider ama hiçbir şey yukarı varmaz. Tizdeki bileşenler sönerken pesten yenileri belirir."],
          neZaman: "Algı yanılsaması gösterimlerinde, ses tasarımında ve perde takip algoritmalarını zorlayan sınama sinyali olarak.",
          imza: ["frequency", "*", "n_octaves=1.0", "sr=22050", "length=None", "duration=None", "weighting='A'"],
          parametreler: [
            ["frequency", "float > 0 veya str", null, "", "Taban sesin başlangıç frekansı; Hz ya da nota adı."],
            ["n_octaves", "float", "1.0", "anahtar", "Süre boyunca kaç oktav kayılacağı. Negatif değer alçalan yanılsama verir."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["length", "int > 0 veya None", "None", "anahtar", "Çıktının örnek sayısı. `duration` ile birlikte verilirse `length` geçerlidir."],
            ["duration", "float > 0 veya None", "None", "anahtar", "Süre (saniye)."],
            ["weighting", "str veya None", "'A'", "anahtar", "Algısal ağırlık eğrisi."]
          ],
          doner: "`(length,)` şeklinde `float64` sinyal.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

sr = 22050
g = librosa.shepard_risset_glissando("C4", n_octaves=1, sr=sr, duration=8)
print(g.shape)

fig, ax = plt.subplots()
S = librosa.amplitude_to_db(np.abs(librosa.stft(g)), ref=np.max)
librosa.display.specshow(S, sr=sr, x_axis="time", y_axis="log", ax=ax)
ax.set(title="Shepard-Risset glissandosu")
plt.show()`,
          cikti: "(176400,)",
          sekil: [
            {
              ad: "shepard_risset_glissando",
              en: 1080,
              boy: 465
            }
          ],
          notlar: [],
          ileri: [
            ["Döngüye almak", "Tam sayı `n_octaves` seçerseniz son ve baş spektrum olarak örtüşür; ses art arda çalındığında yanılsama kesintisiz sürer. Faz birebir tutmayabileceğinden ek yerinde kısa bir çapraz geçiş uygulamak iyi olur."]
          ],
          bkz: ["librosa.shepard_tone", "librosa.shepard_scale", "librosa.chirp"],
          ara: "sonsuz yükselen ses illüzyon glissando risset"
        },
        {
          ad: "librosa.autocorrelate",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sinyalin kendisinin kaydırılmış haline ne kadar benzediğini ölçer.",
          metin: ["Bir deseni şeffaf kâğıda çizip kendi üzerinde kaydırdığınızı düşünün. Desen yinelendiğinde çizgiler yeniden çakışır; çakıştığı kaydırma miktarı yinelenme süresidir. Perde de tempo da özünde böyle bir yinelenmedir."],
          neZaman: "Perde ya da tempo gibi periyodik bir olgunun periyodunu bulurken; tempogramın temelinde de bu işlem vardır.",
          imza: ["y", "*", "max_size=None", "axis=-1"],
          parametreler: [
            ["y", "ndarray", null, "", "Girdi dizisi (yalnız ses değil, herhangi bir zaman serisi olabilir)."],
            ["max_size", "int > 0 veya None", "None", "anahtar", "En büyük gecikme. `None` ise bütün gecikmeler hesaplanır."],
            ["axis", "int", "-1", "anahtar", "İşlemin uygulanacağı eksen."]
          ],
          doner: "Gecikmeye göre dizilmiş benzerlik değerleri; uzunluğu `max_size` ile sınırlıdır.",
          kod: String.raw`import librosa
import numpy as np

sr = 22050
y = librosa.tone(220, sr=sr, duration=0.5)
r = librosa.autocorrelate(y, max_size=400)
print(r.shape)

# Sıfır gecikme hep en büyüktür; onu atlayıp ilk tepeyi arıyoruz
gecikme = 50 + int(np.argmax(r[50:]))
print("gecikme:", gecikme, "örnek ->", round(sr / gecikme, 1), "Hz")`,
          cikti: String.raw`(400,)
gecikme: 100 örnek -> 220.5 Hz`,
          sekil: [],
          notlar: ["Sıfırıncı değer sinyalin enerjisidir ve her zaman en büyüktür; tepe ararken atlayın."],
          ileri: [
            ["Yanlılık", "Sonuç normalleştirilmemiş toplamdır: büyük gecikmelerde daha az örnek çarpıştığı için değerler doğal olarak küçülür. Karşılaştırma yapacaksanız `r / r[0]` ile ölçekleyin, gerekirse örtüşen örnek sayısına bölün."],
            ["Hesap", "FFT ile yapılır, bu yüzden O(n log n) sürer. `max_size` yalnız çıktıyı kırpar."]
          ],
          bkz: ["librosa.feature.tempogram", "librosa.yin", "librosa.zero_crossings"],
          ara: "otokorelasyon öz ilinti periyot"
        },
        {
          ad: "librosa.envelope",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Sinyalin genlik zarfını çıkarır: sesin zaman içinde kabarıp sönmesini.",
          metin: ["Dalganın üzerine örtü sermek gibidir; tek tek titreşimler kaybolur, yalnız genel yükselip alçalma kalır. Vurmalı bir seste ani çıkış ve yavaş sönüş, yaylıda yumuşak kabarış görünür."],
          neZaman: "Bir notanın atak ve sönüm biçimini incelerken, dinamik analizde ya da dalga formunu sade çizmek istediğinizde.",
          imza: ["y", "*", "frame_length=2048", "hop_length=512", "kind='max'", "mode='reflect'", "center=True", "percentile=100.0", "axis=-1"],
          parametreler: [
            ["y", "ndarray", null, "", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["frame_length", "int > 0", "2048", "anahtar", "Filtre penceresinin uzunluğu (örnek). Büyüdükçe zarf yumuşar."],
            ["hop_length", "int > 0", "512", "anahtar", "Çıktı noktaları arasındaki örnek sayısı."],
            ["kind", "str", "'max'", "anahtar", "Pencere içinde ne alınacağı: `\"max\"`, `\"max_abs\"`, `\"min\"`, `\"median\"`, `\"percentile\"`."],
            ["mode", "str", "'reflect'", "anahtar", "Uçlardaki dolgu biçimi (`scipy.ndimage` modu)."],
            ["center", "bool", "True", "anahtar", "`True` ise `t`. kare `t * hop_length` örneğini ortalar ve sinyal iki uçtan doldurulur; `False` ise kare o örnekte başlar."],
            ["percentile", "float", "100.0", "anahtar", "`kind=\"percentile\"` iken yüzdelik değeri (0–100)."],
            ["axis", "int", "-1", "anahtar", "İşlemin uygulanacağı eksen."]
          ],
          doner: "Seyreltilmiş zarf; `hop_length` örnekte bir değer.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet")
zarf = librosa.envelope(y, frame_length=2048, hop_length=256, kind="max_abs")
print(y.shape, "->", zarf.shape, zarf.dtype)

fig, ax = plt.subplots()
librosa.display.waveshow(y, sr=sr, ax=ax, alpha=0.4, label="sinyal")
t = librosa.times_like(zarf, sr=sr, hop_length=256)
ax.plot(t, zarf, label="zarf")
ax.legend()
plt.show()`,
          cikti: "(117601,) -> (460,) float32",
          sekil: [
            {
              ad: "envelope",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Varsayılan `kind=\"max\"` yalnız pozitif tepelere bakar. Klasik genlik zarfı için `\"max_abs\"` yazın."],
          ileri: [
            ["RMS'ten farkı", "Zarf tepe değeri, `librosa.feature.rms` ortalama enerjiyi izler. Atak zamanı için zarf, algılanan yükseklik için RMS daha uygundur."]
          ],
          bkz: ["librosa.feature.rms", "librosa.effects.tremolo", "librosa.display.waveshow"],
          ara: "zarf genlik dinamik atak sönüm adsr"
        },
        {
          ad: "librosa.zero_crossings",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sinyalin sıfır çizgisini nerelerde kestiğini işaretler.",
          metin: ["Dalga sıfırın altından üstüne ya da üstünden altına geçtiği her yerde `True` verir. Tıslamalı, gürültülü seslerde kesişim çok, pes ve tonlu seslerde azdır."],
          neZaman: "Sesi tık oluşturmadan kesecek noktaları bulurken ya da gürültülü/tonlu ayrımı için kaba bir ölçü isterken.",
          imza: ["y", "*", "threshold=1e-10", "ref_magnitude=None", "pad=True", "zero_pos=True", "axis=-1"],
          parametreler: [
            ["y", "ndarray", null, "", "Girdi dizisi."],
            ["threshold", "float >= 0", "1e-10", "anahtar", "Bu değerden küçük genlikler sıfır sayılır; sessizlikteki titreşimin sayılmasını önler."],
            ["ref_magnitude", "float > 0 veya fonksiyon", "None", "anahtar", "Eşiğin neye göre ölçekleneceği: sayı ya da `np.max` gibi bir fonksiyon."],
            ["pad", "bool", "True", "anahtar", "`True` ise ilk örnek her zaman kesişim sayılır."],
            ["zero_pos", "bool", "True", "anahtar", "`True` ise 0 pozitif kabul edilir; `False` ise −, 0, + üç ayrı işarettir."],
            ["axis", "int", "-1", "anahtar", "İşlemin uygulanacağı eksen."]
          ],
          doner: "`y` ile aynı şekilde mantıksal (`bool`) dizi.",
          kod: String.raw`import librosa
import numpy as np

sr = 22050
y = librosa.tone(100, sr=sr, duration=1.0)
z = librosa.zero_crossings(y, pad=False)

print(z.shape, z.dtype)
print("kesişim sayısı:", int(z.sum()), "(100 Hz x 2 beklenir)")
print("ilk konumlar  :", np.flatnonzero(z)[:4])`,
          cikti: String.raw`(22050,) bool
kesişim sayısı: 199 (100 Hz x 2 beklenir)
ilk konumlar  : [111 221 331 441]`,
          sekil: [],
          notlar: ["`pad=True` varsayılanı sayıma bir fazladan kesişim ekler."],
          ileri: [
            ["Eşik seçimi", "Varsayılan `1e-10` neredeyse yoktur; sessiz bölümlerdeki kuantalama gürültüsü yüksek kesişim oranı üretir. Gerçek kayıtlarda `threshold=0.01, ref_magnitude=np.max` gibi göreli bir eşik daha anlamlıdır."]
          ],
          bkz: ["librosa.feature.zero_crossing_rate", "librosa.effects.remix"],
          ara: "sıfır geçiş kesişim zcr"
        }
      ]
    },
    {
      id: "harmonics",
      ad: "Armonikler",
      en: "Harmonics",
      giris: ["Bir çalgı sesi temel frekans ve onun katlarından oluşur. Buradaki fonksiyonlar bir spektrogramda bu katları izler."],
      fonksiyonlar: [
        {
          ad: "librosa.interp_harmonics",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Spektrogramdaki her frekansın katlarında ne kadar enerji olduğunu çıkarır.",
          metin: ["Spektrogramın her satırı için \"bu frekansın iki katında, üç katında ne var?\" diye sorar. Sonuç üst üste konmuş spektrogramlardır: birinci katman özgün hali, ikinci katman ikinci armonikler, böyle gider."],
          neZaman: "Armonik içerikten perde kestiren bir model kurarken; derin öğrenmede \"harmonic CQT\" girdisi hazırlarken.",
          imza: ["x", "*", "freqs", "harmonics", "kind='linear'", "fill_value=0", "axis=-2"],
          parametreler: [
            ["x", "ndarray", null, "", "Girdi enerjisi: STFT/CQT genliği ya da tempogram."],
            ["freqs", "ndarray, shape=(x.shape[axis]) veya shape=x.shape", null, "anahtar", "Satırların frekansları. Yeniden atanmış spektrogramda olduğu gibi zamana göre değişen `x` şeklinde de olabilir."],
            ["harmonics", "liste benzeri, negatif olmayan", null, "anahtar", "İstenen katlar. 1'den küçükler (0.5 gibi) alt armoniklerdir."],
            ["kind", "str", "'linear'", "anahtar", "Ara değerleme türü. `\"slinear\"` 1.1'de kullanımdan kaldırıldı, `\"linear\"` yazın."],
            ["fill_value", "float", "0", "anahtar", "Gözlenen aralığın dışına düşen katlar için değer."],
            ["axis", "int", "-2", "anahtar", "Frekans ekseni."]
          ],
          doner: "`x` ile aynı şekil, frekans ekseninden hemen önce armonik ekseni eklenmiş halde: `(..., len(harmonics), d, t)`.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet", duration=3)
S = np.abs(librosa.stft(y))
frekanslar = librosa.fft_frequencies(sr=sr)

H = librosa.interp_harmonics(S, freqs=frekanslar, harmonics=[0.5, 1, 2, 3])
print("S:", S.shape)
print("H:", H.shape, "= (armonik, frekans, kare)")`,
          cikti: String.raw`S: (1025, 130)
H: (4, 1025, 130) = (armonik, frekans, kare)`,
          sekil: [],
          notlar: [],
          ileri: [
            ["CQT'de daha ucuz yol", "Logaritmik eksende `h`. armonik sabit bir kaydırmadır (`bins_per_octave * log2(h)`). Tam sayı kaydırmaya denk gelen oktav katlarında ara değerleme kaybı olmaz; 3. ve 5. armonikler için 36 veya 60 kutu/oktav önerilir."]
          ],
          bkz: ["librosa.salience", "librosa.f0_harmonics", "librosa.cqt"],
          ara: "armonik harmonik katlar hcqt"
        },
        {
          ad: "librosa.salience",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Her frekansın \"temel frekans olma\" gücünü, armoniklerini toplayarak ölçer.",
          metin: ["Bir ezgide kulağın yakaladığı perde, her zaman en gürültülü frekans değildir; katları düzenli dizilmiş olandır. `salience` bu mantıkla her frekansın katlarına bakar ve tutarlı olanları öne çıkarır."],
          neZaman: "Çok sesli kayıtta baskın ezgiyi ararken ya da perde haritası çıkarırken.",
          imza: ["S", "*", "freqs", "harmonics", "weights=None", "aggregate=None", "filter_peaks=True", "fill_value=np.nan", "kind='linear'", "axis=-2"],
          parametreler: [
            ["S", "ndarray [shape=(..., d, n)]", null, "", "Genlik spektrogramı; gerçel ve negatif olmayan."],
            ["freqs", "ndarray, shape=(S.shape[axis]) veya shape=S.shape", null, "anahtar", "Satırların frekansları."],
            ["harmonics", "liste benzeri, negatif olmayan", null, "anahtar", "Toplama katılacak katlar."],
            ["weights", "liste benzeri", "None", "anahtar", "Her katın ağırlığı; `harmonics` ile aynı uzunlukta. `None` hepsini eşit sayar."],
            ["aggregate", "fonksiyon", "None", "anahtar", "Birleştirme fonksiyonu. `np.average` dışında bir şey verilirse ağırlıklar kullanılmaz."],
            ["filter_peaks", "bool", "True", "anahtar", "`True` ise yalnız yerel tepe olan frekanslarda değer verilir."],
            ["fill_value", "float", "np.nan", "anahtar", "Tepe olmayan yerlere yazılacak değer."],
            ["kind", "str", "'linear'", "anahtar", "Ara değerleme türü."],
            ["axis", "int", "-2", "anahtar", "Frekans ekseni."]
          ],
          doner: "`S` ile aynı şekilde belirginlik haritası.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet", duration=5)
S = np.abs(librosa.stft(y))
f = librosa.fft_frequencies(sr=sr)

sal = librosa.salience(S, freqs=f, harmonics=[1, 2, 3, 4],
                       weights=[1.0, 0.5, 0.33, 0.25], fill_value=0)
print(sal.shape)

fig, ax = plt.subplots()
librosa.display.specshow(librosa.amplitude_to_db(sal, ref=np.max), sr=sr,
                         x_axis="time", y_axis="log", ax=ax)
ax.set(title="Harmonik belirginlik", ylim=[200, 4000])
plt.show()`,
          cikti: "(1025, 216)",
          sekil: [
            {
              ad: "salience",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["`filter_peaks=True` iken tepe dışı hücreler `NaN` olur. Sonra dB'ye çevirecek ya da ortalama alacaksanız `fill_value=0` verin."],
          ileri: [
            ["Oktav yanılgısı", "Bir frekansın alt oktavı, onun çift katlarını paylaştığı için yüksek puan alabilir. Üst katların ağırlığını azaltmak (1/h gibi) bu hatayı düşürür, tamamen yok etmez."]
          ],
          bkz: ["librosa.interp_harmonics", "librosa.f0_harmonics", "librosa.piptrack"],
          ara: "belirginlik ezgi melodi perde saliency"
        },
        {
          ad: "librosa.f0_harmonics",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Bilinen bir temel frekans çizgisi boyunca armoniklerin gücünü toplar.",
          metin: ["Önce `pyin` ile ezginin perdesini bulursunuz, sonra bu fonksiyon her an için o perdenin 1., 2., 3. katlarının gücünü okur. Perde değişse de satırlar hep aynı armoniği gösterir; elinizde tınının saf resmi kalır."],
          neZaman: "Çalgı tınısını perdeden bağımsız karşılaştırırken; vibrato ya da ezgi içinde tınının nasıl değiştiğini izlerken.",
          imza: ["x", "*", "f0", "freqs", "harmonics", "kind='linear'", "fill_value=0", "axis=-2"],
          parametreler: [
            ["x", "ndarray [shape=(..., frequencies, n)]", null, "", "Girdi (ör. STFT genliği), `(..., d, t)`."],
            ["f0", "ndarray [shape=(..., n)]", null, "anahtar", "Her karenin temel frekansı. Kare sayısı `x` ile aynı olmalıdır."],
            ["freqs", "ndarray, shape=(x.shape[axis]) veya shape=x.shape", null, "anahtar", "Satırların frekansları."],
            ["harmonics", "liste benzeri, negatif olmayan", null, "anahtar", "İstenen katlar."],
            ["kind", "str", "'linear'", "anahtar", "Ara değerleme türü."],
            ["fill_value", "float", "0", "anahtar", "Aralık dışı frekanslar için değer."],
            ["axis", "int", "-2", "anahtar", "Frekans ekseni."]
          ],
          doner: "`(..., len(harmonics), t)` şeklinde armonik enerjisi.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet", duration=5)
f0, sesli, olasilik = librosa.pyin(y, sr=sr, fmin="C2", fmax="C7")

S = np.abs(librosa.stft(y))
f = librosa.fft_frequencies(sr=sr)
katlar = np.arange(1, 13)
H = librosa.f0_harmonics(S, f0=f0, freqs=f, harmonics=katlar)
print("STFT:", S.shape, "-> armonik:", H.shape)

fig, ax = plt.subplots()
librosa.display.specshow(librosa.amplitude_to_db(H, ref=np.max), sr=sr,
                         x_axis="time", ax=ax)
ax.set_yticks(katlar - 1, labels=katlar)
ax.set(ylabel="armonik no")
plt.show()`,
          cikti: "STFT: (1025, 216) -> armonik: (12, 216)",
          sekil: [
            {
              ad: "f0_harmonics",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["`f0` ile `x` aynı `hop_length` ile hesaplanmış olmalı; değilse kareler birbirini tutmaz."],
          ileri: [
            ["Sessiz kareler", "`pyin` sessiz karelerde `NaN` döndürür. Bu kareler `fill_value` ile dolar; ortalama tını hesabında `sesli` maskesiyle elemek gerekir, yoksa ortalama aşağı çekilir."],
            ["Ritimde kullanım", "Girdi olarak tempogram, `f0` olarak tempo eğrisi verirseniz ritmin metrik bileşenlerini elde edersiniz; `librosa.feature.tempogram_ratio` tam olarak bunu yapar."]
          ],
          bkz: ["librosa.interp_harmonics", "librosa.pyin", "librosa.feature.tempogram_ratio"],
          ara: "tını armonik temel frekans timbre"
        }
      ]
    },
    {
      id: "interpolation",
      ad: "Ara değerleme",
      en: "Interpolation",
      giris: ["Farklı zaman ya da frekans ızgaralarında duran verileri aynı ızgaraya taşımak için."],
      fonksiyonlar: [
        {
          ad: "librosa.interp_time",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Bir özelliği istediğiniz zaman noktalarına yeniden örnekler.",
          metin: ["Kroma saniyede 43 kare, hareket verisi saniyede 30 kare üretiyorsa ikisini yan yana koyamazsınız. `interp_time` birini ötekinin saatine göre okur."],
          neZaman: "Farklı `hop_length` ile hesaplanmış özellikleri birleştirirken; video, MIDI ya da etiket zamanlarına göre özellik okurken.",
          imza: ["x", "*", "target_times", "times=None", "sr=22050", "hop_length=512", "kind='linear'", "fill_value=0.0", "axis=-1", "assume_sorted=False"],
          parametreler: [
            ["x", "ndarray", null, "", "Ara değerleri hesaplanacak dizi."],
            ["target_times", "ndarray", null, "anahtar", "İstenen zamanlar (saniye)."],
            ["times", "ndarray", "None", "anahtar", "`x`'in kendi zamanları. Verilmezse `sr` ve `hop_length`'ten hesaplanır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Yalnız `times` verilmediğinde kullanılır."],
            ["hop_length", "int > 0", "512", "anahtar", "Yalnız `times` verilmediğinde kullanılır."],
            ["kind", "str", "'linear'", "anahtar", "`\"linear\"`, `\"nearest\"`, `\"cubic\"` ve diğer SciPy türleri."],
            ["fill_value", "float, float demeti veya 'extrapolate'", "0.0", "anahtar", "Aralık dışı zamanlar için değer; `\"extrapolate\"` dışa uzatır."],
            ["axis", "int", "-1", "anahtar", "Zaman ekseni."],
            ["assume_sorted", "bool", "False", "anahtar", "Zamanların artan sırada olduğunu biliyorsanız `True` yapın."]
          ],
          doner: "Zaman ekseni `len(target_times)` uzunluğunda olan dizi.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet")
kroma = librosa.feature.chroma_stft(y=y, sr=sr)       # ~43 kare/sn

saat = np.arange(0, 5, 0.1)                           # 10 kare/sn
kroma10 = librosa.interp_time(kroma, target_times=saat, sr=sr)
print(kroma.shape, "->", kroma10.shape)`,
          cikti: "(12, 230) -> (12, 50)",
          sekil: [],
          notlar: ["Aralık dışı zamanlar sessizce 0 olur. Son saniyelerde beklenmedik sıfır görürseniz nedeni budur."],
          ileri: [
            ["Seyreltmede örtüşme", "Ara değerleme alçak geçiren süzgeç uygulamaz. Hızlı değişen bir özelliği çok seyreltecekseniz önce yumuşatın ya da `librosa.util.sync` ile aralık ortalaması alın."],
            ["Kategorik veriler", "Etiket, MIDI notası ya da `bool` dizilerde `kind=\"nearest\"` kullanın; doğrusal ara değer anlamsız sınıflar üretir."]
          ],
          bkz: ["librosa.interp_frequency", "librosa.times_like", "librosa.util.sync"],
          ara: "enterpolasyon zaman hizalama yeniden örnekleme"
        },
        {
          ad: "librosa.interp_frequency",
          tur: "fonksiyon",
          etiket: ["yeni11"],
          ozet: "Spektrogramı istediğiniz frekans eksenine taşır.",
          metin: ["FFT frekansları eşit aralıklıdır; müzik ise oktavlarla düşünür. `interp_frequency` elinizdeki satırları okuyup istediğiniz frekanslarda yeni satırlar üretir."],
          neZaman: "Farklı `n_fft` ile hesaplanmış spektrogramları karşılaştırırken ya da özel bir frekans ızgarası (ör. koma çözünürlüğü) istediğinizde.",
          imza: ["x", "*", "target_freqs", "freqs", "kind='linear'", "fill_value=0.0", "axis=-2", "assume_sorted=False"],
          parametreler: [
            ["x", "ndarray", null, "", "Girdi, `(..., d, t)`."],
            ["target_freqs", "ndarray", null, "anahtar", "İstenen frekanslar (Hz)."],
            ["freqs", "ndarray", null, "anahtar", "`x`'in satır frekansları."],
            ["kind", "str", "'linear'", "anahtar", "Ara değerleme türü."],
            ["fill_value", "float, float demeti veya 'extrapolate'", "0.0", "anahtar", "Aralık dışı frekanslar için değer."],
            ["axis", "int", "-2", "anahtar", "Frekans ekseni."],
            ["assume_sorted", "bool", "False", "anahtar", "`freqs` artan sıradaysa `True` yapmak hızlandırır."]
          ],
          doner: "Frekans ekseni `len(target_freqs)` uzunluğunda olan dizi.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet", duration=3)
S = np.abs(librosa.stft(y))

# Oktavda 53 kutu: Holder koması çözünürlüğünde ızgara
hedef = librosa.cqt_frequencies(53 * 5, fmin="C3", bins_per_octave=53)
S53 = librosa.interp_frequency(S, target_freqs=hedef,
                               freqs=librosa.fft_frequencies(sr=sr))
print(S.shape, "->", S53.shape)`,
          cikti: "(1025, 130) -> (265, 130)",
          sekil: [],
          notlar: [],
          ileri: [
            ["Çözünürlük yaratmaz", "Ara değerleme yeni bilgi eklemez. `n_fft=2048`, 22050 Hz'te kutular ≈10,8 Hz aralıklıdır; C3 (131 Hz) çevresinde bir koma yalnız ≈1,7 Hz'tir. Pes bölgede gerçek ayrıntı için `librosa.cqt` ya da çok daha büyük `n_fft` gerekir."]
          ],
          bkz: ["librosa.interp_time", "librosa.cqt", "librosa.feature.logfrequency_spectrogram"],
          ara: "enterpolasyon frekans koma ızgara"
        }
      ]
    },
    {
      id: "magnitude",
      ad: "Genlik ölçekleme",
      en: "Magnitude scaling",
      giris: ["Ham genlikler çok geniş bir aralığa yayılır; kulak ise sesi yaklaşık logaritmik algılar. Bu bölüm genliği desibele, algısal ağırlıklara ve sıkıştırılmış ölçeklere çevirir."],
      fonksiyonlar: [
        {
          ad: "librosa.magphase",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Karmaşık STFT'yi genlik ve faz olarak ikiye ayırır.",
          metin: ["STFT'nin her hücresi hem \"ne kadar güçlü\" hem \"dalga döngüsünün neresinde\" bilgisini taşır. `magphase` bu ikisini ayırır; genlikle oynayıp fazı geri takarak sese dönebilirsiniz."],
          neZaman: "Genlik üzerinde işlem yapıp (maskeleme, gürültü azaltma) sonra sesi geri kurmak istediğinizde.",
          imza: ["D", "*", "power=1"],
          parametreler: [
            ["D", "ndarray [shape=(..., d, t), dtype=complex]", null, "", "Karmaşık spektrogram."],
            ["power", "float > 0", "1", "anahtar", "Genliğin üssü: 1 genlik, 2 güç."]
          ],
          doner: "`(S, P)`: gerçel genlik ve birim uzunlukta karmaşık faz (`exp(1j*φ)`).",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet", duration=2)
D = librosa.stft(y)
S, P = librosa.magphase(D)

print("S:", S.shape, S.dtype)
print("P:", P.shape, P.dtype)
print("D = S * P mi?", np.allclose(D, S * P))`,
          cikti: String.raw`S: (1025, 87) float32
P: (1025, 87) complex64
D = S * P mi? True`,
          sekil: [],
          notlar: ["İkinci çıktı açı değil, karmaşık sayıdır. Radyan isterseniz `np.angle(P)` yazın."],
          ileri: [
            ["`power=2` ile geri çarpma", "`power=2` seçerseniz `S * P` artık `D`'ye eşit değildir. Geri dönüşte `np.sqrt(S) * P` kullanın."],
            ["Yalnız genlik gerekiyorsa", "`np.abs(D)` yeterlidir; faz dizisi için gereksiz bellek ayrılmaz."]
          ],
          bkz: ["librosa.stft", "librosa.istft", "librosa.util.phasor"],
          ara: "genlik faz ayırma magnitude phase"
        },
        {
          ad: "librosa.amplitude_to_db",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Genlik spektrogramını desibele (dB) çevirir.",
          metin: ["Ham spektrogramı çizdiğinizde çoğu zaman kapkara bir resim görürsünüz, çünkü birkaç güçlü nokta her şeyi bastırır. Desibel, kulağın yaptığı gibi oranlara bakar: zayıf ayrıntılar da görünür hale gelir."],
          neZaman: "`np.abs(librosa.stft(y))` ya da `np.abs(librosa.cqt(y))` sonucunu çizmeden veya modele vermeden önce.",
          imza: ["S", "*", "ref=1.0", "amin=1e-05", "top_db=80.0", "axes='auto'"],
          parametreler: [
            ["S", "ndarray", null, "", "Genlik değerleri (güç değil)."],
            ["ref", "skaler veya fonksiyon", "1.0", "anahtar", "0 dB sayılacak referans. `np.max` verilirse en güçlü nokta 0 dB olur, diğerleri negatif çıkar."],
            ["amin", "float > 0", "1e-05", "anahtar", "Bu değerden küçük genlikler buna yükseltilir; `log(0)` hatasını önler."],
            ["top_db", "float >= 0", "80.0", "anahtar", "Tepenin kaç dB altının kesileceği. `None` kesmeyi kapatır."],
            ["axes", "None, \"auto\", int veya int demeti", "'auto'", "anahtar", "`ref` fonksiyonunun ve tepe aramasının hangi eksenlerde yapılacağı. `\"auto\"` her kanalı ayrı değerlendirir."]
          ],
          doner: "`S` ile aynı şekilde dB değerleri.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("trumpet", duration=5)
S = np.abs(librosa.stft(y))
S_db = librosa.amplitude_to_db(S, ref=np.max)
print("genlik:", S.min().round(4), "...", S.max().round(1))
print("dB    :", S_db.min(), "...", S_db.max())

fig, ax = plt.subplots(1, 2, sharey=True)
librosa.display.specshow(S, sr=sr, y_axis="log", x_axis="time", ax=ax[0])
librosa.display.specshow(S_db, sr=sr, y_axis="log", x_axis="time", ax=ax[1])
ax[0].set(title="ham genlik")
ax[1].set(title="dB")
plt.show()`,
          cikti: String.raw`genlik: 0.0 ... 81.2
dB    : -80.0 ... 0.0`,
          sekil: [
            {
              ad: "amplitude_to_db",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Mel spektrogramı varsayılan olarak **güç** ölçeğindedir; ona bunu değil `librosa.power_to_db`'yi uygulayın. Yanlış fonksiyon dB değerlerini iki katına çıkarır."],
          ileri: [
            ["`ref=np.max` ve veri kümeleri", "Her dosyanın tepesi 0 dB yapılınca dosyalar arası yükseklik farkı silinir. Yükseklik anlamlıysa sabit `ref=1.0` kullanın."],
            ["`top_db` dosyaya bağlıdır", "Varsayılan 80 dB'lik kesme her dosyanın kendi tepesine göre yapılır; bloklar halinde işlenen sesle bütün olarak işlenen ses farklı tabanlar alır. Akışta `top_db=None` ve sabit `ref` seçin."],
            ["Karmaşık girdi", "`S` karmaşıksa mutlak değeri alınır ve faz kaybolur; uyarı verilir. Açıkça `np.abs(D)` yazmak daha temizdir."]
          ],
          bkz: ["librosa.db_to_amplitude", "librosa.power_to_db", "librosa.display.specshow"],
          ara: "desibel db logaritma genlik"
        },
        {
          ad: "librosa.db_to_amplitude",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Desibel değerlerini yeniden genliğe çevirir.",
          metin: ["`amplitude_to_db`'nin tersidir. dB ölçeğinde düzenlediğiniz bir spektrogramı sese çevirmeden önce genliğe dönmeniz gerekir."],
          neZaman: "dB üzerinde çalışan bir modelin çıktısını `librosa.istft` ya da `librosa.griffinlim`'e vermeden önce.",
          imza: ["S_db", "*", "ref=1.0"],
          parametreler: [
            ["S_db", "ndarray", null, "", "dB değerleri."],
            ["ref", "sayı > 0", "1.0", "anahtar", "0 dB'nin karşılığı olan genlik. İleri dönüşümde ne kullandıysanız onu verin."]
          ],
          doner: "Doğrusal genlik değerleri.",
          kod: String.raw`import librosa
import numpy as np

print(librosa.db_to_amplitude(np.array([0.0, -6.0, -20.0, -40.0])).round(3))

y, sr = librosa.loadx("trumpet", duration=2)
S = np.abs(librosa.stft(y))
tepe = S.max()
geri = librosa.db_to_amplitude(librosa.amplitude_to_db(S, ref=np.max), ref=tepe)
print("en büyük hata:", float(np.abs(S - geri).max()))`,
          cikti: String.raw`[1.    0.501 0.1   0.01 ]
en büyük hata: 0.008120195008814335`,
          sekil: [],
          notlar: ["İleri dönüşümde `ref=np.max` kullandıysanız tepe değerini saklayın; burada fonksiyon değil sayı istenir."],
          ileri: [
            ["Kayıplı kısım", "`top_db` ile kesilen değerler geri gelmez; taban seviyesine yükseltilmiş olarak kalır. Örnekteki hata bundan kaynaklanır."]
          ],
          bkz: ["librosa.amplitude_to_db", "librosa.db_to_power", "librosa.griffinlim"],
          ara: "desibel ters dönüşüm"
        },
        {
          ad: "librosa.power_to_db",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Güç spektrogramını (genliğin karesi) desibele çevirir.",
          metin: ["`amplitude_to_db` ile aynı işi güç değerleri için yapar. Fark katsayıdadır: güçte 10, genlikte 20 ile çarpılır; doğru eşleştirildiklerinde sonuç aynıdır."],
          neZaman: "`librosa.feature.melspectrogram` çıktısını log-mel'e çevirirken. Derin öğrenme girdisi hazırlamanın en yaygın adımıdır.",
          imza: ["S", "*", "ref=1.0", "amin=1e-10", "top_db=80.0", "axes='auto'"],
          parametreler: [
            ["S", "ndarray", null, "", "Güç değerleri."],
            ["ref", "skaler veya fonksiyon", "1.0", "anahtar", "0 dB referansı; sayı ya da fonksiyon."],
            ["amin", "float > 0", "1e-10", "anahtar", "Alt sınır. Varsayılan `1e-10`, −100 dB'ye karşılık gelir."],
            ["top_db", "float >= 0", "80.0", "anahtar", "Tepenin kaç dB altının kesileceği."],
            ["axes", "None, \"auto\", int veya int demeti", "'auto'", "anahtar", "Referans ve tepe hesabının eksenleri."]
          ],
          doner: "`S` ile aynı şekilde dB değerleri.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet")
M = librosa.feature.melspectrogram(y=y, sr=sr)     # güç ölçeğinde
M_db = librosa.power_to_db(M, ref=np.max)
print(M_db.shape, M_db.dtype, M_db.min(), "...", M_db.max())

# Genlik ve güç yolları aynı yere çıkar
S = np.abs(librosa.stft(y))
print(np.allclose(librosa.power_to_db(S**2), librosa.amplitude_to_db(S),
                  atol=1e-3))`,
          cikti: String.raw`(128, 230) float32 -80.0 ... 0.0
True`,
          sekil: [],
          notlar: ["`ref` yalnız adıyla verilebilir: `power_to_db(S, np.max)` artık hata verir."],
          ileri: [
            ["Eğitim ve çıkarımda tutarlılık", "`ref=np.max` ve `top_db=80` her örneğe ayrı uygulandığında modelin gördüğü ölçek örnekten örneğe kayar. Yayınlanabilir sonuç için sabit `ref=1.0, top_db=None` kullanıp ortalama ve sapmayı eğitim kümesinden hesaplamak daha sağlamdır."],
            ["Çok kanallı girdi", "1.0'dan beri `axes=\"auto\"` her kanalın tepesini ayrı bulur. Kanallar arası seviye ilişkisini korumak için `axes=None` verin."]
          ],
          bkz: ["librosa.amplitude_to_db", "librosa.db_to_power", "librosa.feature.melspectrogram", "librosa.pcen"],
          ara: "desibel güç log-mel logmel"
        },
        {
          ad: "librosa.db_to_power",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Desibel değerlerini yeniden güce çevirir.",
          metin: ["`power_to_db`'nin tersidir. −10 dB gücün onda biri, −20 dB yüzde biri demektir."],
          neZaman: "Log-mel üreten bir modelin çıktısını `librosa.feature.inverse.mel_to_audio` ile dinlemek istediğinizde.",
          imza: ["S_db", "*", "ref=1.0"],
          parametreler: [
            ["S_db", "ndarray", null, "", "dB değerleri."],
            ["ref", "sayı > 0", "1.0", "anahtar", "0 dB'nin karşılığı olan güç."]
          ],
          doner: "Güç değerleri.",
          kod: String.raw`import librosa
import numpy as np

print(librosa.db_to_power(np.array([0.0, -3.0, -10.0, -20.0])).round(3))`,
          cikti: "[1.    0.501 0.1   0.01 ]",
          sekil: [],
          notlar: [],
          ileri: [
            ["dB'de ortalama almak", "dB değerlerinin aritmetik ortalaması, güçlerin geometrik ortalamasıdır. Ortalama seviye bildirecekseniz önce güce dönün, ortalamayı alın, sonra yeniden dB'ye çevirin."]
          ],
          bkz: ["librosa.power_to_db", "librosa.feature.inverse.mel_to_audio"],
          ara: "desibel ters güç"
        },
        {
          ad: "librosa.perceptual_weighting",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Güç spektrogramını kulağın frekanslara duyarlılığına göre ağırlıklandırır ve dB verir.",
          metin: ["Aynı güçteki 50 Hz ve 3000 Hz kulağa eşit yükseklikte gelmez; pes sesi çok daha kısık duyarız. Bu fonksiyon spektrogramı kulağın terazisinden geçirir."],
          neZaman: "Görselin ya da özelliğin duyulana yakın olmasını istediğinizde; örneğin güçlü bas enerjisinin resmi domine etmesini önlerken.",
          imza: ["S", "frequencies", "*", "kind='A'", "**kwargs"],
          parametreler: [
            ["S", "ndarray [shape=(..., d, t)]", null, "", "**Güç** spektrogramı, `(..., d, t)`."],
            ["frequencies", "ndarray [shape=(d,)]", null, "", "Her satırın merkez frekansı."],
            ["kind", "str", "'A'", "anahtar", "Eğri: `\"A\"`, `\"B\"`, `\"C\"`, `\"D\"` ya da `\"Z\"` (düz)."],
            ["**kwargs", "anahtar kelime argümanları", null, "", "`librosa.power_to_db`'ye iletilir (`ref`, `amin`, `top_db`)."]
          ],
          doner: "dB cinsinden ağırlıklı spektrogram.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet")
C = np.abs(librosa.cqt(y, sr=sr, fmin="A1"))
f = librosa.cqt_frequencies(C.shape[0], fmin="A1")

agirlikli = librosa.perceptual_weighting(C**2, f, ref=np.max)
print(agirlikli.shape, agirlikli.min().round(1), "...", agirlikli.max().round(1))`,
          cikti: "(84, 230) -108.6 ... 0.3",
          sekil: [],
          notlar: ["Çıktı zaten dB'dir; üstüne yeniden `power_to_db` uygulamayın."],
          ileri: [
            ["Sınırı", "A ağırlığı 40 fonluk eş yükseklik eğrisinin eski bir yaklaşımıdır ve kayıttaki mutlak ses basıncını bilmez. Yükseklik (loudness) ölçümü gerekiyorsa ITU-R BS.1770 (LUFS) uygulayan ayrı bir araç kullanın."]
          ],
          bkz: ["librosa.frequency_weighting", "librosa.A_weighting", "librosa.power_to_db"],
          ara: "algısal ağırlık kulak yükseklik loudness"
        },
        {
          ad: "librosa.frequency_weighting",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Verilen frekanslar için seçtiğiniz algısal ağırlığı dB olarak verir.",
          metin: ["A, B, C, D ve Z eğrilerinin hepsine tek kapıdan ulaşmanızı sağlar; eğriyi `kind` ile seçersiniz."],
          neZaman: "Eğri türünü parametre olarak değiştirilebilir tutmak istediğiniz kodlarda.",
          imza: ["frequencies", "*", "kind='A'", "**kwargs"],
          parametreler: [
            ["frequencies", "skaler veya ndarray [shape=(n,)]", null, "", "Bir ya da daha çok frekans (Hz)."],
            ["kind", "str", "'A'", "anahtar", "`\"A\"`, `\"B\"`, `\"C\"`, `\"D\"`, `\"Z\"` ya da `None`."],
            ["**kwargs", "", null, "", "Seçilen eğri fonksiyonuna iletilir (ör. `min_db`)."]
          ],
          doner: "Girdiyle aynı şekilde dB ağırlıkları. 1000 Hz'te yaklaşık 0'dır.",
          kod: String.raw`import librosa

for f in (50, 200, 1000, 4000, 10000):
    a = librosa.frequency_weighting(f, kind="A")
    c = librosa.frequency_weighting(f, kind="C")
    print(f"{f:>6} Hz   A: {a:6.1f} dB   C: {c:6.1f} dB")`,
          cikti: String.raw`    50 Hz   A:  -30.3 dB   C:   -1.3 dB
   200 Hz   A:  -10.8 dB   C:   -0.0 dB
  1000 Hz   A:    0.0 dB   C:    0.0 dB
  4000 Hz   A:    1.0 dB   C:   -0.8 dB
 10000 Hz   A:   -2.5 dB   C:   -4.4 dB`,
          sekil: [],
          notlar: [],
          ileri: [
            ["dB'dir, çarpan değil", "Güç spektrogramına uygulamak için dB'ye çevrilmiş haline **ekleyin**. Doğrusal çarpan gerekiyorsa `librosa.db_to_amplitude(w)` kullanın."]
          ],
          bkz: ["librosa.A_weighting", "librosa.multi_frequency_weighting", "librosa.perceptual_weighting"],
          ara: "ağırlık eğrisi A C dBA"
        },
        {
          ad: "librosa.multi_frequency_weighting",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Birden çok ağırlık eğrisini tek seferde hesaplar.",
          metin: ["`kinds=\"ZAC\"` yazmak, üç eğriyi alt alta üç satır olarak almak demektir."],
          neZaman: "Eğrileri karşılaştırmalı çizerken ya da birkaç ağırlıkla RMS hesaplarken.",
          imza: ["frequencies", "*", "kinds='ZAC'", "**kwargs"],
          parametreler: [
            ["frequencies", "skaler veya ndarray [shape=(n,)]", null, "", "Bir ya da daha çok frekans (Hz)."],
            ["kinds", "list veya demet veya str", "'ZAC'", "anahtar", "Eğri adları: `\"ZAC\"` gibi bir dize ya da liste."],
            ["**kwargs", "", null, "", "Eğri fonksiyonlarına iletilir."]
          ],
          doner: "`(len(kinds), n)` şeklinde dB ağırlıkları.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

f = np.geomspace(20, 11025, 400)
W = librosa.multi_frequency_weighting(f, kinds="ZABCD")
print(W.shape)

fig, ax = plt.subplots()
for satir, ad in zip(W, "ZABCD"):
    ax.semilogx(f, satir, label=ad)
ax.set(xlabel="Hz", ylabel="dB", ylim=[-60, 15], title="Ağırlık eğrileri")
ax.legend(ncols=5)
plt.show()`,
          cikti: "(5, 400)",
          sekil: [
            {
              ad: "multi_frequency_weighting",
              en: 1080,
              boy: 465
            }
          ],
          notlar: [],
          ileri: [
            ["Yayınla kullanım", "`librosa.feature.rms(S=...)` ile birleştirmek için ağırlıkları `librosa.db_to_amplitude` ile çarpana çevirip genlik spektrogramının satırlarıyla çarpın."]
          ],
          bkz: ["librosa.frequency_weighting", "librosa.feature.rms"],
          ara: "eğri karşılaştırma ağırlık"
        },
        {
          ad: "librosa.A_weighting",
          tur: "fonksiyon",
          etiket: [],
          ozet: "A ağırlık eğrisini hesaplar (dBA'nın \"A\"sı).",
          metin: ["Gürültü ölçerlerde gördüğünüz \"dBA\" bu eğridir. Pes sesleri güçlü biçimde kısar, 2–4 kHz çevresini hafifçe yükseltir."],
          neZaman: "Düşük ve orta ses seviyelerinde duyuma yakın bir ağırlık istediğinizde; en yaygın tercih budur.",
          imza: ["frequencies", "*", "min_db=-80.0"],
          parametreler: [
            ["frequencies", "skaler veya ndarray [shape=(n,)]", null, "", "Bir ya da daha çok frekans (Hz)."],
            ["min_db", "float veya None", "-80.0", "anahtar", "Bu değerin altındaki ağırlıklar buna yükseltilir. `None` sınırı kaldırır."]
          ],
          doner: "dB cinsinden ağırlık; girdiyle aynı şekilde.",
          kod: String.raw`import librosa
import numpy as np

f = np.array([31.5, 100, 1000, 2500, 10000])
print(np.round(librosa.A_weighting(f), 1))`,
          cikti: "[-39.5 -19.1   0.    1.3  -2.5]",
          sekil: [],
          notlar: [],
          ileri: [
            ["0 Hz", "Eğri 0 Hz'te eksi sonsuza gider. Varsayılan `min_db=-80` bunu sınırlar; `min_db=None` verirseniz ilk FFT kutusu `-inf` olur ve sonraki işlemlere bulaşır."]
          ],
          bkz: ["librosa.B_weighting", "librosa.C_weighting", "librosa.frequency_weighting"],
          ara: "dBA a ağırlığı gürültü"
        },
        {
          ad: "librosa.B_weighting",
          tur: "fonksiyon",
          etiket: [],
          ozet: "B ağırlık eğrisini hesaplar.",
          metin: ["A ile C arasında durur: pes sesleri A kadar sert kısmaz."],
          neZaman: "Eski ölçümlerle karşılaştırma yaparken. Güncel standartlarda pek kullanılmaz.",
          imza: ["frequencies", "*", "min_db=-80.0"],
          parametreler: [
            ["frequencies", "skaler veya ndarray [shape=(n,)]", null, "", "Bir ya da daha çok frekans (Hz)."],
            ["min_db", "float veya None", "-80.0", "anahtar", "Ağırlıkların alt sınırı. `None` sınırı kaldırır."]
          ],
          doner: "dB cinsinden ağırlık.",
          kod: String.raw`import librosa
import numpy as np

f = np.array([31.5, 100, 1000, 2500, 10000])
print(np.round(librosa.B_weighting(f), 1))`,
          cikti: "[-17.1  -5.6   0.   -0.2  -4.3]",
          sekil: [],
          notlar: [],
          ileri: [
            ["Tarihsel not", "Orta seviyeli sesler (yaklaşık 70 fon) için tasarlanmıştı ve güncel ses seviyesi ölçer standardı IEC 61672'de yer almaz. Yeni çalışmada seçmek için özel bir gerekçe gerekir."]
          ],
          bkz: ["librosa.A_weighting", "librosa.C_weighting"],
          ara: "b ağırlığı"
        },
        {
          ad: "librosa.C_weighting",
          tur: "fonksiyon",
          etiket: [],
          ozet: "C ağırlık eğrisini hesaplar.",
          metin: ["Neredeyse düzdür; yalnız çok pes ve çok tiz uçları hafifçe kısar. Kulak yüksek seslerde bu eğriye yaklaşır."],
          neZaman: "Konser gibi yüksek ses ortamlarında ya da bas içeriğini korumak istediğiniz ölçümlerde.",
          imza: ["frequencies", "*", "min_db=-80.0"],
          parametreler: [
            ["frequencies", "skaler veya ndarray [shape=(n,)]", null, "", "Bir ya da daha çok frekans (Hz)."],
            ["min_db", "float veya None", "-80.0", "anahtar", "Ağırlıkların alt sınırı. `None` sınırı kaldırır."]
          ],
          doner: "dB cinsinden ağırlık.",
          kod: String.raw`import librosa
import numpy as np

f = np.array([31.5, 100, 1000, 2500, 10000])
print(np.round(librosa.C_weighting(f), 1))`,
          cikti: "[-3.  -0.3  0.  -0.3 -4.4]",
          sekil: [],
          notlar: [],
          ileri: [
            ["C − A farkı", "Aynı kaydın C ve A ağırlıklı seviyeleri arasındaki fark, pes frekans ağırlığının pratik bir göstergesidir; büyük fark bas baskın bir sese işaret eder."]
          ],
          bkz: ["librosa.A_weighting", "librosa.D_weighting"],
          ara: "dBC c ağırlığı bas"
        },
        {
          ad: "librosa.D_weighting",
          tur: "fonksiyon",
          etiket: [],
          ozet: "D ağırlık eğrisini hesaplar.",
          metin: ["Uçak gürültüsü için geliştirilmiştir; 3–4 kHz çevresini belirgin biçimde yükseltir."],
          neZaman: "Yalnız tarihsel havacılık gürültüsü verileriyle karşılaştırırken.",
          imza: ["frequencies", "*", "min_db=-80.0"],
          parametreler: [
            ["frequencies", "skaler veya ndarray [shape=(n,)]", null, "", "Bir ya da daha çok frekans (Hz)."],
            ["min_db", "float veya None", "-80.0", "anahtar", "Ağırlıkların alt sınırı. `None` sınırı kaldırır."]
          ],
          doner: "dB cinsinden ağırlık.",
          kod: String.raw`import librosa
import numpy as np

f = np.array([31.5, 100, 1000, 3000, 10000])
print(np.round(librosa.D_weighting(f), 1))`,
          cikti: "[-16.7  -7.2  -0.   11.4   3.4]",
          sekil: [],
          notlar: [],
          ileri: [
            ["Standart durumu", "IEC 537 geri çekilmiştir; bugün uçak gürültüsünde de A ağırlıklı ölçüler kullanılır."]
          ],
          bkz: ["librosa.A_weighting", "librosa.frequency_weighting"],
          ara: "d ağırlığı uçak"
        },
        {
          ad: "librosa.pcen",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Spektrogramı bant bant otomatik kazanç ayarından geçirip sıkıştırır (PCEN).",
          metin: ["Her frekans bandının başında ses düğmesini sürekli ayarlayan biri olduğunu düşünün: uğultu gibi sabit sesleri kısar, ani değişimleri bırakır. Gürültülü sahada kaydedilmiş kuş sesi ya da konuşma böylece öne çıkar."],
          neZaman: "Arka plan gürültüsü değişken kayıtlarda, dB ölçeği yerine; anahtar kelime tanıma ve biyoakustikte yaygındır.",
          imza: ["S", "*", "sr=22050", "hop_length=512", "gain=0.98", "bias=2", "power=0.5", "time_constant=0.4", "eps=1e-06", "b=None", "max_size=1", "S_ref=None", "axis=-1", "max_axis=None", "zi=None", "return_zf=False"],
          parametreler: [
            ["S", "ndarray (negatif olmayan)", null, "", "Genlik spektrogramı; negatif olmayan."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["hop_length", "int > 0", "512", "anahtar", "`S`'nin atlama uzunluğu. Zaman sabiti buna göre hesaplanır."],
            ["gain", "sayı >= 0", "0.98", "anahtar", "Kazanç üssü; 1'in biraz altı önerilir."],
            ["bias", "sayı >= 0", "2", "anahtar", "Sıkıştırmanın kayma noktası."],
            ["power", "sayı >= 0", "0.5", "anahtar", "Sıkıştırma üssü; küçüldükçe sıkıştırma artar, 0'da logaritmik olur."],
            ["time_constant", "sayı > 0", "0.4", "anahtar", "Yumuşatıcı süzgecin zaman sabiti (saniye). Kısa değer daha hızlı uyum demektir."],
            ["eps", "sayı > 0", "1e-06", "anahtar", "Sıfıra bölmeyi önleyen küçük sabit."],
            ["b", "sayı, [0, 1]", "None", "anahtar", "Süzgeç katsayısı. Verilmezse `time_constant`'tan hesaplanır."],
            ["max_size", "int > 0", "1", "anahtar", "1'den büyükse komşu frekanslar üzerinde azami süzgeç uygulanır."],
            ["S_ref", "None veya ndarray (shape=S.shape)", "None", "anahtar", "Önceden hesaplanmış referans spektrumu."],
            ["axis", "int", "-1", "anahtar", "Zaman ekseni."],
            ["max_axis", "None veya int", "None", "anahtar", "`max_size > 1` iken frekans ekseni."],
            ["zi", "ndarray", "None", "anahtar", "Süzgecin başlangıç durumu; akışta önceki bloktan gelir."],
            ["return_zf", "bool", "False", "anahtar", "`True` ise süzgecin son durumu da döner."],
            ["ref", "None veya ndarray (shape=S.shape)", null, "eski anahtar", "`S_ref`'in eski adı; 1.2'de kaldırılacak."]
          ],
          doner: "`P`; `return_zf=True` ise `(P, zf)`.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("robin")
M = librosa.feature.melspectrogram(y=y, sr=sr, power=1)   # genlik
db = librosa.amplitude_to_db(M, ref=np.max)
P = librosa.pcen(M * (2**31), sr=sr)                      # ölçek önemli
print(P.shape, P.dtype)

fig, ax = plt.subplots(1, 2, sharey=True)
librosa.display.specshow(db, sr=sr, x_axis="time", y_axis="mel", ax=ax[0])
librosa.display.specshow(P, sr=sr, x_axis="time", y_axis="mel", ax=ax[1])
ax[0].set(title="dB")
ax[1].set(title="PCEN")
plt.show()`,
          cikti: "(128, 117) float32",
          sekil: [
            {
              ad: "pcen",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Varsayılan değerler ses örneklerinin 32 bit tamsayı ölçeğinde olduğunu varsayar. [−1, 1] aralığındaki sesle çalışıyorsanız spektrogramı `2**31` ile çarpın."],
          ileri: [
            ["Akışta kullanım", "İlk blokta `return_zf=True` alın, sonraki blokta `zi=zf` verin. Böylece blok sınırında kazanç sıfırlanmaz ve sonuç bütün dosyanınkiyle aynı olur."],
            ["Dinamiği siler", "Otomatik kazanç mutlak seviyeyi yok eder. Dinamik, yükseklik ya da duygu gibi seviyenin bilgi taşıdığı işlerde uygun değildir."],
            ["Kaynak", "Wang ve ark. (2017), *Trainable frontend for robust and far-field keyword spotting*; parametrelerin akustik yorumu için Lostanlen ve ark. (2019), *Per-Channel Energy Normalization: Why and How*."]
          ],
          bkz: ["librosa.power_to_db", "librosa.feature.melspectrogram"],
          ara: "gürültü otomatik kazanç agc normalizasyon"
        },
        {
          ad: "librosa.mu_compress",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Sinyali μ-yasası ile sıkıştırır; istenirse 256 basamağa indirger.",
          metin: ["Kısık seslere daha çok, gürültülü seslere daha az basamak ayırır. Telefon hatlarının 8 bitle anlaşılır konuşma taşıyabilmesinin sırrı budur."],
          neZaman: "WaveNet benzeri, örneği sınıf olarak tahmin eden modellerde ya da 8 bitlik depolamada.",
          imza: ["x", "*", "mu=255", "quantize=True"],
          parametreler: [
            ["x", "ndarray, değerler [-1, +1]", null, "", "−1 ile 1 arasında sinyal."],
            ["mu", "sayı > 0", "255", "anahtar", "Sıkıştırma katsayısı; `2**n - 1` biçimindeki değerler olağandır."],
            ["quantize", "bool", "True", "anahtar", "`True` ise `1 + mu` ayrı tamsayı değere yuvarlanır."]
          ],
          doner: "`quantize=True` iken tamsayı, `False` iken −1 ile 1 arasında kayan nokta.",
          kod: String.raw`import librosa
import numpy as np

x = np.array([-1.0, -0.1, -0.01, 0.0, 0.01, 0.1, 1.0])
print("tamsayı :", librosa.mu_compress(x))
print("sürekli :", librosa.mu_compress(x, quantize=False).round(3))`,
          cikti: String.raw`tamsayı : [-128  -75  -29    0   29   75  127]
sürekli : [-1.    -0.591 -0.228  0.     0.228  0.591  1.   ]`,
          sekil: [],
          notlar: ["Kuantalanmış çıktı −128…127 aralığındadır. Sınıf etiketi olarak kullanmak için 128 ekleyin."],
          ileri: [
            ["Aralık denetimi", "`x` ±1'i aşarsa `ParameterValueError` alırsınız. MP3'ten gelen seslerde önce `np.clip(y, -1, 1)` uygulayın."]
          ],
          bkz: ["librosa.mu_expand"],
          ara: "mu yasası wavenet kuantalama sıkıştırma"
        },
        {
          ad: "librosa.mu_expand",
          tur: "fonksiyon",
          etiket: [],
          ozet: "μ-yasası ile sıkıştırılmış sinyali geri açar.",
          metin: ["`mu_compress`'in tersidir. Kuantalama yapıldıysa sonuç özgününe çok yakın ama birebir aynı olmaz."],
          neZaman: "μ-yasası sınıfları üreten bir modelin çıktısını dinlenebilir sese çevirirken.",
          imza: ["x", "*", "mu=255.0", "quantize=True"],
          parametreler: [
            ["x", "ndarray", null, "", "Sıkıştırılmış sinyal."],
            ["mu", "sayı > 0", "255.0", "anahtar", "Sıkıştırmada kullanılan değerle aynı olmalıdır."],
            ["quantize", "bool", "True", "anahtar", "Girdi tamsayı kodlarsa `True`, sürekli değerlerse `False`."]
          ],
          doner: "−1 ile 1 arasında sinyal.",
          kod: String.raw`import librosa
import numpy as np

y, sr = librosa.loadx("trumpet")
kod = librosa.mu_compress(y)
geri = librosa.mu_expand(kod)

print("ayrı değer sayısı:", len(np.unique(kod)))
print("en büyük hata    :", round(float(np.abs(y - geri).max()), 4))`,
          cikti: String.raw`ayrı değer sayısı: 236
en büyük hata    : 0.0272`,
          sekil: [],
          notlar: ["`quantize` değeri sıkıştırmadakiyle aynı olmalı. Tamsayı kodlara `quantize=False` verirseniz aralık hatası alırsınız."],
          ileri: [],
          bkz: ["librosa.mu_compress"],
          ara: "mu yasası açma çözme"
        }
      ]
    }
  ]
});
