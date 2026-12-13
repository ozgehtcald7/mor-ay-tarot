# Promptlar, hatalar ve çözümler

**Kullanılan LLM:** Claude (Anthropic)

## Promptlar
1. Ödev yönergesi (PDF) + "ödevi istenenlere göre yapalım"
2. Claude'un fikir ve tasarım sorusuna yanıtım: "tarot", "mor tema"
3. "çekilen kartlar yan yana dizilsin birkaç kart çekilebilsin ters ve düz olarak kartlar rastgele gelsin birkaç farklı açılımlar ekle evet hayır aşk açılımları gibi"
4. "kart anlamlarını klasik tarot anlamları olarak yap"

Claude önce CONTEXT.md ve sayfa planını hazırladı; 3. prompttaki isteklerle kodu yazdı.

## Hatalar ve çözümleri

| Hata | Sebep | Çözüm |
|------|-------|-------|
| GitHub'a yüklerken dosya adları `/mor-ay-tarot/` ile başladı | Dosyalar yerine klasörün kendisini sürükledim | Claude'a ekran görüntüsü gönderdim; sayfayı yenileyip klasörün içindeki dosyaları sürükledim |
| `ERR_CONNECTION_TIMED_OUT` (github.com) | Geçici bağlantı sorunu | Sayfayı yeniden açtım ve yüklemeyi tamamladım |
