import { useState } from 'react'
import { KATEGORILER } from '../utils/sabitler'
import Pencere from './Pencere'

// tarif verilirse düzenleme, verilmezse yeni tarif ekleme formu olur.
export default function TarifFormu({ tarif, kapat, kaydet }) {
  const [hata, setHata] = useState('')
  const baslik = tarif ? 'Tarifi düzenle' : 'Yeni tarif'

  function gonder(olay) {
    olay.preventDefault() // Form gönderilince sayfa yenilenmesin
    const form = new FormData(olay.currentTarget)
    const oku = (alan) => form.get(alan).trim()
    const malzemeler = oku('malzemeler')
      .split('\n')
      .map((satir) => satir.trim())
      .filter(Boolean)

    if (!oku('ad') || malzemeler.length === 0 || !oku('yapilis')) {
      setHata('Tarif adı, malzemeler ve yapılışı boş bırakılamaz.')
      return
    }

    kaydet({
      id: tarif?.id,
      ad: oku('ad'),
      kategori: oku('kategori'),
      foto: oku('foto'),
      malzemeler,
      yapilis: oku('yapilis'),
    })
  }

  return (
    <Pencere baslik={baslik} kapat={kapat}>
      <form onSubmit={gonder} className="space-y-4 p-5 sm:p-7">
        <h2 className="text-2xl font-bold">{baslik}</h2>

        <label className="block font-medium">
          Tarif adı
          <input name="ad" required maxLength={80} defaultValue={tarif?.ad} placeholder="Örn. Karnıyarık" className="alan" />
        </label>

        <label className="block font-medium">
          Kategori
          <select name="kategori" defaultValue={tarif?.kategori ?? KATEGORILER[0]} className="alan">
            {KATEGORILER.map((kategori) => (
              <option key={kategori}>{kategori}</option>
            ))}
          </select>
        </label>

        <label className="block font-medium">
          Malzemeler (her satıra bir tane)
          <textarea
            name="malzemeler"
            required
            rows={5}
            defaultValue={tarif?.malzemeler.join('\n')}
            placeholder={'4 patlıcan\n250 gr kıyma'}
            className="alan"
          />
        </label>

        <label className="block font-medium">
          Yapılışı
          <textarea name="yapilis" required rows={5} defaultValue={tarif?.yapilis} className="alan" />
        </label>

        <label className="block font-medium">
          Fotoğraf bağlantısı (isteğe bağlı)
          <input name="foto" type="url" defaultValue={tarif?.foto} placeholder="https://..." className="alan" />
        </label>

        {hata && <p role="alert" className="text-red-700">{hata}</p>}

        <div className="flex gap-2 pt-2">
          <button type="submit" className="buton-ana">Kaydet</button>
          <button type="button" onClick={kapat} className="buton">Vazgeç</button>
        </div>
      </form>
    </Pencere>
  )
}
