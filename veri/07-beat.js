/* Modül 7: Vuruş takibi */
REHBER.modul({
  no: 7,
  id: "beat",
  ad: "Vuruş takibi",
  en: "Beat tracking",
  giris: ["Dinlerken ayağınızla vurduğunuz düzenli anları bulur. Onset \"bir ses girdi\" demektir; vuruş ise sessiz de olabilen, düzenli bir ızgaradır."],
  bolumler: [
    {
      id: "beat",
      ad: "Vuruş takibi",
      en: "Beat tracking",
      giris: ["Temposu sabit kayıtlarda `beat_track`, belirgin biçimde değişenlerde `plp` daha uygundur."],
      fonksiyonlar: [
        {
          ad: "librosa.beat.beat_track",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Kaydın temposunu ve vuruşların yerlerini bulur.",
          metin: ["Önce tempoyu tahmin eder, sonra iki isteği dengeleyen bir yol arar: vuruşlar güçlü seslere denk gelsin ve aralarındaki süre eşit olsun."],
          neZaman: "Vuruşa eşlenmiş özellik çıkarırken, otomatik klik eklerken ya da müzikle görüntüyü eşlerken.",
          imza: ["*", "y=None", "sr=22050", "onset_envelope=None", "hop_length=512", "start_bpm=120.0", "tightness=100", "trim=True", "bpm=None", "prior=None", "units='frames'", "sparse=True"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["onset_envelope", "ndarray [shape=(..., m)] veya None", "None", "anahtar", "Önceden hesaplanmış onset zarfı (`librosa.onset.onset_strength` çıktısı). Verilirse `y` gerekmez."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["start_bpm", "float > 0", "120.0", "anahtar", "Tempo tahmininin başlangıç değeri."],
            ["tightness", "float", "100", "anahtar", "Vuruş aralığının eşitliğine verilen önem. Küçük değer ifadeli çalmaya izin verir."],
            ["trim", "bool", "True", "anahtar", "`True` ise baştaki ve sondaki zayıf vuruşlar atılır."],
            ["bpm", "float veya ndarray [shape=(...)]", "None", "anahtar", "Tempoyu biliyorsanız verin; kare başına değişen dizi de olabilir."],
            ["prior", "scipy.stats.rv_continuous", "None", "anahtar", "Tempo önsel dağılımı. Verilirse `start_bpm` yok sayılır."],
            ["units", "{'frames', 'samples', 'time'}", "'frames'", "anahtar", "Sonucun birimi: `\"frames\"`, `\"samples\"` ya da `\"time\"`."],
            ["sparse", "bool", "True", "anahtar", "`True` konum listesi, `False` kare başına mantıksal dizi. Çok kanallı girdi yalnız `False` ile çalışır."]
          ],
          doner: "`(tempo, vuruşlar)`. `tempo` tek kanalda bile `(1,)` şeklinde dizidir; `vuruşlar` seçilen birimdedir.",
          kod: String.raw`import librosa
import matplotlib.pyplot as plt

y, sr = librosa.loadx("choice", duration=10)
tempo, vurus = librosa.beat.beat_track(y=y, sr=sr, units="time")
print("tempo:", tempo[0].round(1), "BPM |", len(vurus), "vuruş")
print("ilk vuruşlar:", vurus[:5].round(2))

fig, ax = plt.subplots()
zarf = librosa.onset.onset_strength(y=y, sr=sr)
ax.plot(librosa.times_like(zarf, sr=sr), zarf, alpha=0.6)
ax.vlines(vurus, 0, zarf.max(), color="tab:orange", ls="--", label="vuruş")
ax.set(xlabel="saniye")
ax.legend(loc="upper right")
plt.show()`,
          cikti: String.raw`tempo: 136.0 BPM | 23 vuruş
ilk vuruşlar: [0.07 0.49 0.93 1.37 1.81]`,
          sekil: [
            {
              ad: "beat-beat_track",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["`print(f\"{tempo:.1f}\")` artık hata verir, çünkü `tempo` bir dizidir. `tempo[0]` yazın.", "Varsayılan birim **karedir**; saniye için `units=\"time\"` verin."],
          ileri: [
            ["Tempo değişen kayıtlar", "`bpm` için kare kare tempo verebilirsiniz: `librosa.feature.tempo(..., aggregate=None)`. Rubato çalınan eserlerde `tightness`'i azaltmak da işe yarar."],
            ["Ölçü başı yok", "Fonksiyon vuruşu bulur, ölçünün birinci vuruşunu işaretlemez. Ölçü başı (downbeat) için `madmom` ya da `beat_this` gibi öğrenilmiş modeller gerekir."],
            ["Aksak usuller", "Dinamik programlama eşit aralık varsayar. 9/8 (2+2+2+3) gibi kalıplarda vuruş yerine çoğu zaman sekizlik ızgarayı ya da ölçü başlarını izler. `start_bpm`'i sekizlik hızına ayarlayıp gruplamayı sonradan yapmak daha güvenilirdir."],
            ["Değerlendirme", "`mir_eval.beat` ile F-ölçüsü (±70 ms), CMLt ve AMLt birlikte raporlanır. AMLt oktav hatalarını hoş gördüğünden tek başına yanıltıcıdır."],
            ["Kaynak", "Ellis (2007), *Beat tracking by dynamic programming*."]
          ],
          bkz: ["librosa.beat.plp", "librosa.feature.tempo", "librosa.util.sync", "librosa.clicks"],
          ara: "beat vuruş tempo bpm metronom"
        },
        {
          ad: "librosa.beat.plp",
          tur: "fonksiyon",
          etiket: [],
          ozet: "Yerel nabzı izler: tempo değişse de uyum sağlayan bir vuruş eğrisi çıkarır.",
          metin: ["Orkestra şefini izleyen bir dinleyici gibi çalışır. Her anın yakın çevresindeki en uygun tempoyu bulur ve o tempoda dalgalar üretir; dalgalar toplandığında gerçek vuruşlarda tepe oluşur."],
          neZaman: "Hızlanıp yavaşlayan kayıtlarda ve bütün sinyali beklemeden çalışması gereken akış uygulamalarında.",
          imza: ["*", "y=None", "sr=22050", "onset_envelope=None", "hop_length=512", "win_length=384", "tempo_min=30", "tempo_max=300", "prior=None"],
          parametreler: [
            ["y", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Ses sinyali. Mono için `(n,)`, çok kanallı için `(..., n)`; son eksen her zaman zamandır."],
            ["sr", "sayı > 0", "22050", "anahtar", "Örnekleme hızı (Hz). Varsayılan 22050'dir; dosyanız farklıysa mutlaka elle verin, çünkü yanlış `sr` hata üretmez, yalnızca sonucu sessizce kaydırır."],
            ["onset_envelope", "ndarray [shape=(..., n)] veya None", "None", "anahtar", "Önceden hesaplanmış onset zarfı (`librosa.onset.onset_strength` çıktısı). Verilirse `y` gerekmez."],
            ["hop_length", "int > 0", "512", "anahtar", "Ardışık kareler arasındaki örnek sayısı. Küçüldükçe zaman çözünürlüğü ve kare sayısı artar."],
            ["win_length", "int > 0", "384", "anahtar", "Yerel tempo penceresi (kare). Kısalttıkça değişime daha hızlı uyar, daha gürültülü olur."],
            ["tempo_min", "sayı > 0", "30", "anahtar", "İzin verilen en düşük tempo. `None` sınırı kaldırır."],
            ["tempo_max", "sayı > 0", "300", "anahtar", "İzin verilen en yüksek tempo."],
            ["prior", "scipy.stats.rv_continuous", "None", "anahtar", "Tempo önsel dağılımı. Verilmezse aralıkta düz dağılım kullanılır."]
          ],
          doner: "`(..., kare)` şeklinde nabız eğrisi. Tepeleri vuruş adayıdır.",
          kod: String.raw`import librosa
import numpy as np
import matplotlib.pyplot as plt

y, sr = librosa.loadx("brahms", duration=20)
zarf = librosa.onset.onset_strength(y=y, sr=sr)
nabiz = librosa.beat.plp(onset_envelope=zarf, sr=sr)
vurus = np.flatnonzero(librosa.util.localmax(nabiz))
print(nabiz.shape, len(vurus), "vuruş")

fig, ax = plt.subplots()
t = librosa.times_like(nabiz, sr=sr)
ax.plot(t, librosa.util.normalize(zarf), alpha=0.5, label="onset gücü")
ax.plot(t, librosa.util.normalize(nabiz), label="nabız (PLP)")
ax.set(xlabel="saniye", xlim=[5, 15])
ax.legend(loc="upper right")
plt.show()`,
          cikti: "(862,) 68 vuruş",
          sekil: [
            {
              ad: "beat-plp",
              en: 1080,
              boy: 465
            }
          ],
          notlar: ["Vuruş listesi değil, eğri döner. Vuruşlar için `librosa.util.localmax` ya da `librosa.util.peak_pick` uygulayın."],
          ileri: [
            ["Aralığı daraltın", "Varsayılan 30–300 BPM iki oktavdan geniştir; yerel tempo kolayca yarıya ya da iki katına atlar. Bildiğiniz bir aralık (ör. 80–160) sonucu belirgin biçimde kararlı hale getirir."],
            ["Kaynak", "Grosche ve Müller (2011), *Extracting predominant local pulse information from music recordings*."]
          ],
          bkz: ["librosa.beat.beat_track", "librosa.feature.fourier_tempogram", "librosa.util.localmax"],
          ara: "nabız yerel tempo pulse rubato"
        }
      ]
    }
  ]
});
