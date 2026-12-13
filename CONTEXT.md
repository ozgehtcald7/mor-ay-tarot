# CONTEXT.md: Mor Ay Tarot Günlüğü

## Amaç
Kullanıcı bir tarot kartı çeker, kartın kısa anlamını okur, kendi notunu yazar ve
bunu ortak günlüğe kaydeder. Kayıtlar Supabase'de tutulur ve sayfada listelenir.
Uygulama eğlence ve kendini düşünme amaçlıdır; gelecekten haber verme iddiası yoktur.

## Hedef kitle
Tarota merak duyan, telefondan hızlıca kart çekmek isteyen üniversite öğrencileri.

## Bölümler
1. Başlık: site adı ve tek cümlelik açıklama.
2. Açılım seçimi: Tek Kart, Evet / Hayır, Aşk (Sen, O, Aranızdaki bağ),
   Geçmiş / Şimdi / Gelecek, Serbest (en fazla 6 kart).
3. Kart çekme: kartlar yan yana dizilir; her kart rastgele düz veya ters gelir.
   Aynı açılımda bir kart iki kez çıkmaz. Altında anlamlar listelenir.
4. Günlüğe ekleme: rumuz, not ve "Kaydet". Açılım tamamlanmadan kaydedilemez.
5. Ortak günlük: son 20 kayıt, en yeni en üstte.
6. Alt bilgi: eğlence amaçlıdır, gerçek kişisel bilgi yazma.

## İçerik
- 22 Büyük Arkana kartı, Türkçe adları ve düz ve ters için klasik (Rider-Waite geleneği) anahtar anlamlar, kısa biçimde.
- Evet / Hayır cevabı kartın eğilimine ve yönüne göre: Evet, Hayır veya Belki.
- Kart görseli yerine emoji sembolleri ve CSS ile çizilen kart.

## Ton
Sakin, samimi, hafif gizemli. "Sen" diliyle.

## Tasarım
Mor tema: koyu mor arka plan, lila vurgular, açık renkli okunaklı yazı.
Mobil öncelikli; 390 px genişlikte taşma olmayacak.

## Veri
Tablo: `tarot_kayitlari`

| Sütun      | Tür         | Kural                |
|------------|-------------|----------------------|
| id         | bigint      | otomatik             |
| rumuz      | text        | zorunlu, 2-30 karakter |
| acilim     | text        | zorunlu, açılım adı  |
| kart       | text        | zorunlu, çekilen kartlar ve yönleri |
| mesaj      | text        | zorunlu, 1-280 karakter |
| created_at | timestamptz | otomatik             |

## Teknik
- HTML, CSS, JavaScript (index.html, style.css, script.js).
- Supabase bağlantısı supabase-js CDN ile.
- Yalnızca publishable anahtar kullanılır. RLS açık; sadece okuma ve ekleme izni.
- Kullanıcı metni sayfaya textContent ile yazılır.

## Olmayacaklar
- Üyelik, giriş, ödeme.
- Silme ve düzenleme.
- Kesin kehanet; sağlık, para veya hukuk tavsiyesi.
- Gerçek ad, telefon, e-posta, doğum tarihi gibi kişisel veriler.
- Hazır tarot destesi görselleri.

## Bilinmeyenler
- Öğrenci adı: [EKSİK]
- Canlı site linki: [EKSİK]
