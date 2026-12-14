# Tarif Defteri

Yeni tarifler keşfedebileceğin, kendi tariflerini ekleyip saklayabileceğin bir web uygulaması. Yapay Zeka Destekli Web Geliştirme eğitiminin bitirme projesi olarak hazırlandı.

**Canlı site:** https://tarif-defteri-m199.netlify.app

![Tarif Defteri ana ekranı](ekran-goruntuleri/masaustu.png)

## Proje açıklaması

Uygulama ilk açıldığında TheMealDB servisinden 12 fotoğraflı tarif getirir, yanına 3 Türkçe tarif ekler. Bütün veriler tarayıcıda, LocalStorage'da saklanır.

- Tarif ekleme, düzenleme ve silme
- Tarif adına veya malzemeye göre arama
- Kategoriye göre filtreleme
- Favorilere ekleme
- Toplam, API'den gelen, eklenen ve favori tarif sayıları
- Bilgisayar ve telefon ekranına uyum
- API'den gelen tarifleri Türkçe veya İngilizce okuma

API tarifleri İngilizce verir. Türkçe karşılıkları `src/utils/ceviriler.js` dosyasındadır, yapılışlar kısaltılarak çevrilmiştir.

<details>
<summary>Telefon görünümü</summary>

<img src="ekran-goruntuleri/telefon.png" alt="Tarif Defteri telefon görünümü" width="320">

</details>

## Kurulum adımları

Bilgisayarda [Node.js](https://nodejs.org) 22.12 veya üzeri kurulu olmalıdır.

1. Bu sayfadaki **Code > Download ZIP** ile projeyi indir ve klasöre çıkar.
2. Klasörü VS Code'da aç, **Terminal > New Terminal** ile terminali başlat.
3. Paketleri kur:

   ```bash
   npm install
   ```

4. Uygulamayı çalıştır ve terminalde çıkan adresi tarayıcıda aç:

   ```bash
   npm run dev
   ```

Yayına hazır sürüm için `npm run build` kullanılır, dosyalar `dist` klasöründe oluşur.

## Kullanılan teknolojiler

| Teknoloji | Ne için kullanıldı? |
|---|---|
| React | Arayüz ve bileşenler |
| Vite | Kurulum, geliştirme sunucusu ve derleme |
| Tailwind CSS | Tasarım |
| LocalStorage | Tarifleri tarayıcıda saklama |
| [TheMealDB API](https://www.themealdb.com/api.php) | Hazır tarifler ve fotoğraflar |

### Klasör yapısı

```text
src/
  App.jsx        Ana ekran, arama ve filtre
  components/    Kart, detay penceresi, form, özet kutuları
  hooks/         Tarif işlemleri ve LocalStorage kaydı
  utils/         API bağlantısı, kategoriler ve hazır tarifler
```

## Yapay zeka hangi aşamalarda, nasıl kullanıldı?

Projede yapay zeka asistanı olarak **Claude** kullanıldı.

| Aşama | Nasıl kullanıldı? |
|---|---|
| Fikir ve planlama | Örnek proje incelendi; ekranlar ve veri modeli Claude ile planlandı, plan onaylandıktan sonra koda geçildi. |
| Kurulum | Vite, React ve Tailwind CSS kurulumu Claude tarafından yapıldı. |
| Geliştirme | Bileşenlerin, API bağlantısının ve LocalStorage kaydının kodunu Claude yazdı. |
| Hata ayıklama | Claude uygulamayı tarayıcıda denedi, bulduğu sorunları düzeltti. |
| Dokümantasyon | README ve ekran görüntüleri Claude ile hazırlandı. |

Örnek istem:

> "React ile tarif defteri için kartlı bir arayüz yaz. Tarifler API'den gelsin, kullanıcı kendi tarifini ekleyip düzenleyip silebilsin, veriler LocalStorage'da saklansın."

Kullanılan diğer istemler, yapılan denemeler ve düzeltilen sorunlar [YAPAY-ZEKA.md](YAPAY-ZEKA.md) dosyasındadır.
