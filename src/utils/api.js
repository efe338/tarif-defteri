import { CEVIRILER } from './ceviriler'

// TheMealDB: ücretsiz tarif servisi (https://www.themealdb.com/api.php)
const ADRES = 'https://www.themealdb.com/api/json/v1/1/search.php?s='
const ARAMALAR = ['chicken', 'soup', 'salad', 'cake']
const ARAMA_BASINA = 3

const KATEGORI_CEVIRI = {
  Chicken: 'Tavuk',
  Beef: 'Et',
  Lamb: 'Et',
  Goat: 'Et',
  Seafood: 'Deniz ürünü',
  Vegetarian: 'Sebze',
  Vegan: 'Sebze',
  Pasta: 'Makarna',
  Breakfast: 'Kahvaltı',
  Dessert: 'Tatlı',
}

// API'nin verdiği biçimi uygulamanın kullandığı biçime çevirir.
function donustur(yemek, arama) {
  // API malzemeleri strIngredient1, strIngredient2 ... strIngredient20 diye ayrı ayrı verir.
  const malzemeler = []
  for (let i = 1; i <= 20; i++) {
    const malzeme = yemek[`strIngredient${i}`]?.trim()
    const olcu = yemek[`strMeasure${i}`]?.trim()
    if (malzeme) malzemeler.push(olcu ? `${olcu} ${malzeme}` : malzeme)
  }

  return {
    id: `api-${yemek.idMeal}`,
    ad: yemek.strMeal,
    kategori: arama === 'soup' ? 'Çorba' : (KATEGORI_CEVIRI[yemek.strCategory] ?? 'Diğer'),
    foto: yemek.strMealThumb ? `${yemek.strMealThumb}/medium` : '',
    malzemeler,
    yapilis: yemek.strInstructions?.trim() ?? '',
    favori: false,
    kaynak: 'api',
  }
}

export async function tarifleriGetir() {
  const listeler = await Promise.all(
    ARAMALAR.map(async (arama) => {
      const cevap = await fetch(ADRES + arama)
      if (!cevap.ok) throw new Error(`API hatası: ${cevap.status}`)
      const { meals } = await cevap.json()
      const tarifler = (meals ?? []).map((yemek) => donustur(yemek, arama))
      // Türkçe karşılığı olanlar öne alınır: API'nin sıralaması değişse de aynı tarifler gelir.
      const cevrilenler = tarifler.filter((t) => CEVIRILER[t.id])
      const digerleri = tarifler.filter((t) => !CEVIRILER[t.id])
      return [...cevrilenler, ...digerleri].slice(0, ARAMA_BASINA)
    }),
  )
  // Aynı tarif iki aramada birden çıkarsa bir kez alınır.
  return [...new Map(listeler.flat().map((tarif) => [tarif.id, tarif])).values()]
}
