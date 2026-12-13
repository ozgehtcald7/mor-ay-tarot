// Kendi Project URL ve Publishable key değerlerini tırnakların içine yaz.
// Secret anahtarı ASLA buraya yazma.
const SUPABASE_URL = "https://wmkrafzzwinsrlkhruvn.supabase.co";
const SUPABASE_KEY = "sb_publishable_26bgA99LbDCr4cdKmdIQSg_n6BJQ6yz";
const TABLO = "tarot_kayitlari";

// [ad, sembol, eğilim (1 evet, 0 belki, -1 hayır), düz anlam, ters anlam]
const KARTLAR = [
  ["Deli", "🎒", 1, "Yeni başlangıçlar, masumiyet, özgür ruh, inanç sıçraması.", "Düşüncesizlik, pervasızlık, gereksiz risk."],
  ["Büyücü", "🪄", 1, "İrade, beceri, yaratıcı güç, isteği gerçeğe dönüştürme.", "Manipülasyon, aldatma, kullanılmayan yetenek."],
  ["Azize", "📜", 0, "Sezgi, gizli bilgi, bilinçaltı, sessiz bilgelik.", "Sırlar, sezgiden kopma, bastırılan iç ses."],
  ["İmparatoriçe", "🌷", 1, "Bereket, annelik, doğurganlık, güzellik, doğa.", "Yaratıcılıkta tıkanma, bağımlılık, kendini ihmal."],
  ["İmparator", "🏛️", 1, "Otorite, düzen, istikrar, koruyucu liderlik.", "Baskıcılık, katılık, kontrolün yitirilmesi."],
  ["Aziz", "🗝️", 0, "Gelenek, inanç, öğreti, manevi rehberlik.", "Kurallara başkaldırı, alışılmadık yol, dogmayı sorgulama."],
  ["Âşıklar", "💞", 1, "Aşk, uyum, birliktelik, kalpten yapılan seçim.", "Uyumsuzluk, dengesizlik, yanlış seçim."],
  ["Savaş Arabası", "🐎", 1, "Zafer, kararlılık, irade ile ilerleme.", "Kontrol kaybı, yönsüzlük, saldırganlık."],
  ["Güç", "🦁", 1, "Cesaret, sabır, şefkat, içsel güç.", "Özgüven eksikliği, zayıflık, dizginlenemeyen dürtüler."],
  ["Ermiş", "🏮", 0, "İçe dönüş, arayış, yalnızlık, iç rehberlik.", "Yalnızlaşma, içe kapanma, yolunu kaybetme."],
  ["Kader Çarkı", "🎡", 1, "Kader, döngüler, şans, dönüm noktası.", "Talihsizlik, değişime direnç, tekrar eden döngü."],
  ["Adalet", "⚖️", 0, "Adalet, doğruluk, sebep ve sonuç, denge.", "Haksızlık, dürüst olmama, sorumluluktan kaçma."],
  ["Asılan Adam", "🙃", 0, "Teslimiyet, bekleyiş, fedakârlık, yeni bakış açısı.", "Oyalanma, direnç, boşa giden fedakârlık."],
  ["Ölüm", "🍂", -1, "Bitiş, dönüşüm, yenilenme, geçiş.", "Değişime direnme, bırakamama, durgunluk."],
  ["Denge", "🏺", 1, "Ölçülülük, uyum, sabır, orta yol.", "Aşırılık, dengesizlik, acelecilik."],
  ["Şeytan", "⛓️", -1, "Bağımlılık, tutku, maddeye bağlılık, gölge yanlar.", "Zincirlerden kurtulma, farkındalık, bağımlılığı bırakma."],
  ["Kule", "⚡", -1, "Ani değişim, yıkım, sarsıcı gerçek, aydınlanma.", "Kaçınılan felaket, değişim korkusu, ertelenen yıkım."],
  ["Yıldız", "⭐", 1, "Umut, ilham, iyileşme, huzur.", "Umutsuzluk, inanç kaybı, kopukluk."],
  ["Ay", "🌘", -1, "Yanılsama, korku, belirsizlik, bilinçaltı.", "Korkuların çözülmesi, sisin dağılması, gerçeğin ortaya çıkışı."],
  ["Güneş", "☀️", 1, "Neşe, başarı, canlılık, açıklık.", "Geciken mutluluk, aşırı iyimserlik, gölgelenen sevinç."],
  ["Mahkeme", "📯", 1, "Uyanış, yeniden doğuş, hesaplaşma, çağrı.", "Kendinden şüphe, iç sesi duymama, sert öz eleştiri."],
  ["Dünya", "🌍", 1, "Tamamlanma, bütünlük, başarı, yolculuğun sonu.", "Yarım kalan işler, gecikme, kapanmayan konu."]
];

const ACILIMLAR = [
  { ad: "Tek Kart", aciklama: "Günün mesajı için bir kart.", yerler: ["Mesajın"] },
  { ad: "Evet / Hayır", aciklama: "Evet ya da hayır diye yanıtlanacak bir soru düşün.", yerler: ["Cevabın"] },
  { ad: "Aşk", aciklama: "İlişkine veya aklındaki kişiye odaklan.", yerler: ["Sen", "O", "Aranızdaki bağ"] },
  { ad: "Geçmiş / Şimdi / Gelecek", aciklama: "Bir konunun akışına bak.", yerler: ["Geçmiş", "Şimdi", "Gelecek"] },
  { ad: "Serbest", aciklama: "İstediğin kadar kart çek (en fazla 6).", yerler: null }
];

const $ = (id) => document.getElementById(id);
let secili = ACILIMLAR[0];
let cekilen = [];
let kaydedildi = false;

function oge(etiket, metin, sinif) {
  const e = document.createElement(etiket);
  e.textContent = metin;
  if (sinif) e.className = sinif;
  return e;
}

const sinir = () => (secili.yerler ? secili.yerler.length : 6);
const yerAdi = (i) => (secili.yerler ? secili.yerler[i] : `${i + 1}. kart`);
const tamamMi = () => (secili.yerler ? cekilen.length === sinir() : cekilen.length > 0);
const yonAdi = (c) => (c.ters ? "Ters" : "Düz");

function ciz() {
  $("aciklama").textContent = secili.aciklama;
  [...$("acilimlar").children].forEach((b, i) => {
    b.classList.toggle("secili", ACILIMLAR[i] === secili);
    b.setAttribute("aria-pressed", ACILIMLAR[i] === secili);
  });

  const adet = secili.yerler ? sinir() : Math.min(cekilen.length + 1, sinir());
  $("masa").replaceChildren(...Array.from({ length: adet }, (_, i) => {
    const yuva = oge("div", "", "yuva");
    const c = cekilen[i];
    const kart = oge("div", c ? "" : "✦", c ? `kart acik${c.ters ? " ters" : ""}` : "kart kapali");
    if (c) kart.append(oge("span", c.kart[1], "sembol"), oge("span", c.kart[0], "ad"), oge("span", yonAdi(c), "yon"));
    yuva.append(oge("div", yerAdi(i), "etiket"), kart);
    return yuva;
  }));

  $("anlamlar").replaceChildren(...cekilen.map((c, i) => {
    const li = oge("li", "");
    li.append(oge("strong", `${yerAdi(i)}: ${c.kart[0]} (${yonAdi(c)})`), oge("div", c.kart[c.ters ? 4 : 3]));
    return li;
  }));

  const evetHayir = secili.ad === "Evet / Hayır" && cekilen.length === 1;
  $("cevap").hidden = !evetHayir;
  if (evetHayir) {
    // Ters gelen kart eğilimi tersine çevirir.
    const puan = cekilen[0].kart[2] * (cekilen[0].ters ? -1 : 1);
    $("cevap").textContent = puan > 0 ? "Evet" : puan < 0 ? "Hayır" : "Belki";
  }

  $("cek").disabled = cekilen.length >= sinir();
  $("kaydet").disabled = !tamamMi() || kaydedildi;
}

function sifirla() {
  cekilen = [];
  kaydedildi = false;
  $("durum").textContent = "Kaydetmek için önce açılımını tamamla.";
  ciz();
}

ACILIMLAR.forEach((a) => {
  const b = oge("button", a.ad);
  b.type = "button";
  b.addEventListener("click", () => { secili = a; sifirla(); });
  $("acilimlar").append(b);
});

$("cek").addEventListener("click", () => {
  if (cekilen.length >= sinir()) return;
  const kalan = KARTLAR.filter((k) => !cekilen.some((c) => c.kart === k));
  cekilen.push({ kart: kalan[Math.floor(Math.random() * kalan.length)], ters: Math.random() < 0.5 });
  kaydedildi = false;
  $("durum").textContent = tamamMi() ? "Notunu yazıp kaydedebilirsin." : "Sıradaki kartı çek.";
  ciz();
});
$("sifirla").addEventListener("click", sifirla);

// --- Supabase ---
let db = null;
if (SUPABASE_URL.startsWith("https://") && window.supabase) {
  db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
}

async function listele() {
  if (!db) {
    $("listeDurum").textContent = "Supabase bağlantısı kurulamadı. URL ve anahtarı kontrol et.";
    return;
  }
  const { data, error } = await db.from(TABLO)
    .select("rumuz, acilim, kart, mesaj, created_at")
    .order("created_at", { ascending: false })
    .limit(20);
  if (error) {
    console.error(error);
    $("listeDurum").textContent = "Kayıtlar okunamadı.";
    return;
  }
  $("listeDurum").textContent = data.length ? "" : "Henüz kayıt yok. İlkini sen ekle.";
  $("liste").replaceChildren(...data.map((k) => {
    const li = oge("li", "");
    li.append(
      oge("strong", `${k.rumuz} · ${k.acilim}`),
      oge("span", k.kart, "soluk"),
      oge("span", k.mesaj),
      oge("small", new Date(k.created_at).toLocaleString("tr-TR"), "soluk")
    );
    return li;
  }));
}

$("form").addEventListener("submit", async (olay) => {
  olay.preventDefault();
  if (!db) { $("durum").textContent = "Supabase bağlantısı ayarlanmamış."; return; }
  if (!tamamMi() || kaydedildi) return;
  const kayit = {
    rumuz: $("rumuz").value.trim(),
    acilim: secili.ad,
    kart: cekilen.map((c, i) => `${yerAdi(i)}: ${c.kart[0]} (${yonAdi(c)})`).join(", "),
    mesaj: $("mesaj").value.trim()
  };
  if (kayit.rumuz.length < 2 || !kayit.mesaj) {
    $("durum").textContent = "Rumuz en az 2 karakter olmalı ve not boş kalmamalı.";
    return;
  }
  $("kaydet").disabled = true;
  const { error } = await db.from(TABLO).insert(kayit);
  if (error) {
    console.error(error);
    $("durum").textContent = "Kaydedilemedi. Konsoldaki hataya bak.";
    $("kaydet").disabled = false;
    return;
  }
  kaydedildi = true;
  $("kaydet").disabled = true;
  $("mesaj").value = "";
  $("durum").textContent = "Günlüğe eklendi ✨";
  listele();
});

sifirla();
listele();
