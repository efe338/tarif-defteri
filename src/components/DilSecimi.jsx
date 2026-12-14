const DILLER = [
  { kod: 'tr', ad: 'Türkçe' },
  { kod: 'en', ad: 'English' },
]

// API tariflerinin hangi dilde görüneceğini seçtirir.
export default function DilSecimi({ dil, dilSec }) {
  return (
    <div role="group" aria-label="Tarif dili" className="flex rounded-lg bg-white/10 p-1">
      {DILLER.map(({ kod, ad }) => (
        <button
          key={kod}
          lang={kod}
          onClick={() => dilSec(kod)}
          aria-pressed={dil === kod}
          className="rounded-md px-3 py-1.5 focus-visible:outline-limon aria-pressed:bg-limon aria-pressed:font-semibold aria-pressed:text-murekkep"
        >
          {ad}
        </button>
      ))}
    </div>
  )
}
