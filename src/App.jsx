import { useState } from 'react'
import DilSecimi from './components/DilSecimi'
import Ozet from './components/Ozet'
import TarifDetay from './components/TarifDetay'
import TarifFormu from './components/TarifFormu'
import TarifKarti from './components/TarifKarti'
import { useLocalStorage } from './hooks/useLocalStorage'
import { useTarifler } from './hooks/useTarifler'
import { dildeGoster } from './utils/ceviriler'
import { KATEGORILER } from './utils/sabitler'

const kucult = (metin) => metin.toLocaleLowerCase('tr')

export default function App() {
  const { tarifler: kayitlar, durum, apidenYukle, kaydet, sil, favoriDegistir } = useTarifler()
  const [dil, setDil] = useLocalStorage('tarif-defteri-dil', 'tr')
  const tarifler = kayitlar.map((t) => dildeGoster(t, dil))
  const [arama, setArama] = useState('')
  const [filtre, setFiltre] = useState('Tümü')
  // Açık pencere: null, { tur: 'detay', id } ya da { tur: 'form', id }
  const [pencere, setPencere] = useState(null)

  const kapat = () => setPencere(null)
  const secili = tarifler.find((t) => t.id === pencere?.id)

  const filtreler = ['Tümü', 'Favoriler', ...KATEGORILER.filter((k) => tarifler.some((t) => t.kategori === k))]
  // Bir kategorinin son tarifi silinirse filtre boşta kalmasın
  const etkinFiltre = filtreler.includes(filtre) ? filtre : 'Tümü'

  const gorunenler = tarifler.filter((t) => {
    const filtreUyar =
      etkinFiltre === 'Tümü' || (etkinFiltre === 'Favoriler' ? t.favori : t.kategori === etkinFiltre)
    const aramaUyar = kucult([t.ad, ...t.malzemeler].join(' ')).includes(kucult(arama.trim()))
    return filtreUyar && aramaUyar
  })

  function yenile() {
    const soru =
      'API tarifleri ilk hâline dönecek: düzenlemelerin silinecek, sildiğin API tarifleri geri gelecek. Kendi tariflerin korunur. Devam edilsin mi?'
    if (window.confirm(soru)) apidenYukle()
  }

  return (
    <>
      <header className="bg-patlican text-white">
        <div className="mx-auto max-w-6xl space-y-6 px-5 py-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold sm:text-5xl">Tarif Defteri</h1>
              <p className="mt-2">Yeni tarifler keşfet, kendi tariflerini ekle ve sakla.</p>
            </div>
            <DilSecimi dil={dil} dilSec={setDil} />
          </div>
          <Ozet tarifler={tarifler} />
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-5 py-6">
        <div className="flex flex-wrap gap-2">
          <input
            type="search"
            value={arama}
            onChange={(olay) => setArama(olay.target.value)}
            aria-label="Tarif ara"
            placeholder="Tarif veya malzeme ara"
            className="min-w-0 flex-[1_1_16rem] rounded-lg border border-cizgi bg-white px-4 py-2 placeholder:text-soluk"
          />
          <button onClick={() => setPencere({ tur: 'form' })} className="buton-ana">Yeni tarif</button>
          <button onClick={yenile} disabled={durum === 'yukleniyor'} className="buton disabled:opacity-60">
            API'den yenile
          </button>
        </div>

        <div role="group" aria-label="Filtre" className="flex flex-wrap gap-2">
          {filtreler.map((ad) => (
            <button
              key={ad}
              onClick={() => setFiltre(ad)}
              aria-pressed={ad === etkinFiltre}
              className="rounded-full border border-cizgi bg-white px-4 py-1.5 hover:border-murekkep aria-pressed:border-limon aria-pressed:bg-limon aria-pressed:font-semibold"
            >
              {ad}
            </button>
          ))}
        </div>

        {durum === 'yukleniyor' && <p role="status">Tarifler API'den yükleniyor...</p>}
        {durum === 'hata' && (
          <p role="alert" className="rounded-lg border border-red-700 bg-white p-4">
            API tarifleri alınamadı. İnternet bağlantını kontrol et.{' '}
            <button onClick={apidenYukle} className="font-semibold underline">Tekrar dene</button>
          </p>
        )}

        {gorunenler.length === 0 ? (
          <p className="py-16 text-center text-lg text-soluk">
            {etkinFiltre === 'Favoriler' && !arama
              ? 'Henüz favorin yok. Bir tarifin kalbine dokunarak ekleyebilirsin.'
              : 'Uygun tarif bulunamadı. Aramayı veya filtreyi değiştir.'}
          </p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {gorunenler.map((tarif) => (
              <TarifKarti
                key={tarif.id}
                tarif={tarif}
                ac={() => setPencere({ tur: 'detay', id: tarif.id })}
                favoriDegistir={() => favoriDegistir(tarif.id)}
              />
            ))}
          </ul>
        )}
      </main>

      <footer className="mx-auto max-w-6xl px-5 pb-8 text-sm text-soluk">
        Tariflerin bu tarayıcıda saklanır. API tarifleri:{' '}
        <a href="https://www.themealdb.com" className="underline">TheMealDB</a>
      </footer>

      {pencere?.tur === 'detay' && secili && (
        <TarifDetay
          tarif={secili}
          kapat={kapat}
          duzenle={() => setPencere({ tur: 'form', id: secili.id })}
          sil={() => {
            sil(secili.id)
            kapat()
          }}
        />
      )}
      {pencere?.tur === 'form' && (
        <TarifFormu
          tarif={secili}
          kapat={kapat}
          kaydet={(tarif) => {
            kaydet(tarif)
            kapat()
          }}
        />
      )}
    </>
  )
}
