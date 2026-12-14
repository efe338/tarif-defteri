import Foto from './Foto'
import Pencere from './Pencere'

export default function TarifDetay({ tarif, kapat, duzenle, sil }) {
  function silmeyiSor() {
    if (window.confirm(`“${tarif.ad}” silinsin mi?`)) sil()
  }

  return (
    <Pencere baslik={tarif.ad} kapat={kapat}>
      {/* Kapat butonu en üstte: pencere açılınca odak buraya gelir, sayfa aşağı kaymaz */}
      <button onClick={kapat} className="buton absolute top-4 right-4">Kapat</button>
      <Foto tarif={tarif} className="h-56 w-full sm:h-72" />
      <div className="p-5 sm:p-7">
        <h2 className="text-3xl font-bold break-words">{tarif.ad}</h2>
        <p className="mt-1 text-soluk">{tarif.kategori}</p>

        <h3 className="mt-6 text-lg font-semibold">Malzemeler</h3>
        <ul className="mt-2 list-disc space-y-1 pl-5 sm:columns-2">
          {tarif.malzemeler.map((malzeme, i) => (
            <li key={i} className="break-words">{malzeme}</li>
          ))}
        </ul>

        <h3 className="mt-6 text-lg font-semibold">Yapılışı</h3>
        <p className="mt-2 leading-relaxed break-words whitespace-pre-line">{tarif.yapilis}</p>

        <div className="mt-8 flex flex-wrap gap-2">
          <button onClick={duzenle} className="buton">Düzenle</button>
          <button onClick={silmeyiSor} className="buton text-red-700">Sil</button>
        </div>
      </div>
    </Pencere>
  )
}
