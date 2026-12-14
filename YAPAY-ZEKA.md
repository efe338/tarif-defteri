# Yapay zeka kullanımı

Bu projede yapay zeka asistanı olarak **Claude** kullanıldı. Kodun tamamını Claude yazdı, testleri de Claude tarayıcıda çalıştırdı. Fikre, yöne ve onaya proje sahibi karar verdi.

## Kullanılan istemler

| Aşama | İstem (özet) | Sonuç |
|---|---|---|
| Planlama | "Yönergedeki örnek gibi bana bir fikir bul, listeden bir çatı seç, ekranları ve veri modelini planla." | React + Vite + Tailwind seçildi, ilk fikir bir odak sayacıydı. |
| Düzeltme | "Sayacı kapat, ben senden böyle bir şey istemedim." | Fikir onaylanmadan kod yazıldığı için sayaç bırakıldı. |
| Yeni fikir | "Bu bağlantıdaki projeyi detaylıca incele ve benzer bir fikir sun." | Örnek CRUD uygulaması incelendi, Tarif Defteri önerildi ve onaylandı. |
| Geliştirme | "React ile tarif defteri için kartlı bir arayüz yaz. Tarifler API'den gelsin, kullanıcı kendi tarifini ekleyip düzenleyip silebilsin, veriler LocalStorage'da saklansın." | Uygulamanın ilk sürümü yazıldı. |
| Doğrulama | "Bu tarif defteri proje yönergesi doğrultusunda mı tasarlandı, detaylıca kontrol et." | Eksik maddeler belirlendi. |
| Yeni özellik | "Tarif defterine Türkçe dil seçeneğini de ekler misin? Hem Türkçe hem İngilizce olsun." | 12 API tarifi çevrildi, Türkçe / English düğmesi eklendi. |

**Çıkarılan ders:** Genel bir istem istenmeyen bir uygulamaya yol açtı. Örnek site verilip ne istendiği netleşince sonuç beklentiye uydu.

## Üretilen kodun değerlendirilmesi

| Deneme | Sonuç |
|---|---|
| Tarif ekleme, düzenleme, silme, favori | Çalışıyor |
| Arama (büyük/küçük harf ve Türkçe karakter) ve filtre | Çalışıyor |
| Sayfayı yenileme | Veriler korunuyor |
| Yalnızca boşluk yazılmış form | Kaydedilmiyor, uyarı çıkıyor |
| Tarif adına HTML kodu yazma | Kod çalışmıyor, düz yazı olarak görünüyor |
| Açılmayan fotoğraf bağlantısı | Yerine tarifin baş harfi çıkıyor |
| API'ye ulaşılamaması | Uyarı ve "Tekrar dene" çıkıyor, tarifler kaybolmuyor |
| Bozuk LocalStorage kaydı | Uygulama çökmüyor, başlangıç tarifleriyle açılıyor |
| Telefon boyutu (375 px) | Yatay taşma yok |

## Bulunan ve düzeltilen sorunlar

1. Tarif detayı en alttan açılıyordu. "Kapat" butonu en üste alındı.
2. Fotoğraflı tarifler listenin gerisinde kalıyordu. Sıralama değiştirildi.
3. Özet kartlarından biri iki satıra taşıyordu. Yazısı kısaltıldı.
4. "API'den yenile" uyarısı, silinen API tariflerinin geri geleceğini söylemiyordu. Metin düzeltildi.

## Bilinen sınırlar

- Dil seçeneği yalnızca API tariflerini değiştirir, menüler Türkçedir. Çevirileri Claude yaptı, bir aşçı kontrol etmedi.
- Veriler yalnızca kullanılan tarayıcıda durur, başka cihaza taşınmaz.
- Otomatik test yazılmadı, denemeler tarayıcıda yapıldı.
