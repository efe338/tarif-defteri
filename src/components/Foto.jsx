import { useState } from 'react'

// Fotoğraf yoksa ya da açılmıyorsa tarifin baş harfini gösterir.
export default function Foto({ tarif, className = '' }) {
  const [bozukAdres, setBozukAdres] = useState(null)

  if (!tarif.foto || tarif.foto === bozukAdres) {
    return (
      <div
        aria-hidden="true"
        className={`flex items-center justify-center bg-limon text-8xl font-bold text-patlican ${className}`}
      >
        {tarif.ad.charAt(0).toLocaleUpperCase('tr')}
      </div>
    )
  }

  return (
    <img
      src={tarif.foto}
      alt=""
      loading="lazy"
      onError={() => setBozukAdres(tarif.foto)}
      className={`object-cover ${className}`}
    />
  )
}
