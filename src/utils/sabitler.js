export const KATEGORILER = [
  'Çorba',
  'Tavuk',
  'Et',
  'Deniz ürünü',
  'Sebze',
  'Makarna',
  'Kahvaltı',
  'Tatlı',
  'Diğer',
]

// Uygulama ilk açıldığında, API cevap vermese bile görünen Türkçe tarifler
export const HAZIR_TARIFLER = [
  {
    id: 'hazir-1',
    ad: 'Mercimek çorbası',
    kategori: 'Çorba',
    foto: '',
    malzemeler: [
      '1,5 su bardağı kırmızı mercimek',
      '1 soğan',
      '1 havuç',
      '2 yemek kaşığı tereyağı',
      '1 tatlı kaşığı pul biber',
      '6 su bardağı su',
      'Tuz',
    ],
    yapilis:
      'Doğranmış soğanı ve havucu tereyağının yarısıyla kavur.\nYıkanmış mercimeği, suyu ve tuzu ekle. Mercimekler dağılana kadar pişir.\nBlenderdan geçir. Kalan tereyağını pul biberle kızdırıp üzerine gezdir.',
    favori: false,
    kaynak: 'hazir',
  },
  {
    id: 'hazir-2',
    ad: 'Menemen',
    kategori: 'Kahvaltı',
    foto: '',
    malzemeler: ['3 domates', '3 yeşil biber', '3 yumurta', '2 yemek kaşığı zeytinyağı', 'Tuz, karabiber'],
    yapilis:
      'Biberleri doğrayıp zeytinyağında yumuşat.\nRendelenmiş domatesi ekle, suyunu çekene kadar pişir.\nYumurtaları kır, tuz ve karabiber ekle, hafifçe karıştırıp ocaktan al.',
    favori: false,
    kaynak: 'hazir',
  },
  {
    id: 'hazir-3',
    ad: 'Sütlaç',
    kategori: 'Tatlı',
    foto: '',
    malzemeler: ['1 litre süt', '1 çay bardağı pirinç', '1 su bardağı şeker', '2 yemek kaşığı nişasta', 'Tarçın'],
    yapilis:
      'Pirinci üzerini geçecek kadar suda haşla.\nSütü ekleyip kaynat, şekeri kat.\nNişastayı az suyla açıp ekle, koyulaşana kadar karıştır.\nKaselere böl, soğuyunca tarçın serp.',
    favori: false,
    kaynak: 'hazir',
  },
]
