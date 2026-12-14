import Foto from './Foto'

export default function TarifKarti({ tarif, ac, favoriDegistir }) {
  return (
    <li className="relative overflow-hidden rounded-lg border border-cizgi bg-white hover:border-murekkep">
      <button onClick={ac} className="flex h-full w-full flex-col text-left">
        <Foto tarif={tarif} className="aspect-4/3 w-full shrink-0" />
        <span className="block p-4">
          <span className="block text-lg leading-snug font-semibold break-words">{tarif.ad}</span>
          <span className="mt-1 block text-sm text-soluk">
            {tarif.kategori}, {tarif.malzemeler.length} malzeme
          </span>
        </span>
      </button>
      <button
        onClick={favoriDegistir}
        aria-pressed={tarif.favori}
        aria-label={`${tarif.ad} favori`}
        className="absolute top-3 right-3 flex size-11 items-center justify-center rounded-full bg-white text-2xl leading-none shadow hover:bg-zemin"
      >
        <span className={tarif.favori ? 'text-patlican' : 'text-soluk'}>{tarif.favori ? '♥' : '♡'}</span>
      </button>
    </li>
  )
}
