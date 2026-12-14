export default function Ozet({ tarifler }) {
  const say = (kosul) => tarifler.filter(kosul).length
  const kartlar = [
    { ad: 'Toplam tarif', sayi: tarifler.length },
    { ad: "API'den gelen", sayi: say((t) => t.kaynak === 'api') },
    { ad: 'Eklediğim', sayi: say((t) => t.kaynak === 'ben') },
    { ad: 'Favori', sayi: say((t) => t.favori) },
  ]

  return (
    <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {kartlar.map(({ ad, sayi }) => (
        <div key={ad} className="flex flex-col-reverse rounded-lg bg-white/10 px-4 py-3">
          <dt className="text-sm">{ad}</dt>
          <dd className="text-3xl font-bold tabular-nums">{sayi}</dd>
        </div>
      ))}
    </dl>
  )
}
