import { useCallback, useEffect, useState } from 'react'
import { tarifleriGetir } from '../utils/api'
import { HAZIR_TARIFLER } from '../utils/sabitler'
import { useLocalStorage } from './useLocalStorage'

const ILK_KAYIT = { apiYuklendi: false, tarifler: HAZIR_TARIFLER }

// Tariflerle ilgili bütün işlemler (ekle, düzenle, sil, favori, API) burada toplanır.
export function useTarifler() {
  const [kayit, setKayit] = useLocalStorage('tarif-defteri', ILK_KAYIT)
  const [durum, setDurum] = useState(kayit.apiYuklendi ? 'hazir' : 'yukleniyor')
  const { apiYuklendi, tarifler } = kayit

  const listeyiDegistir = (islem) => setKayit((eski) => ({ ...eski, tarifler: islem(eski.tarifler) }))

  // Kullanıcının kendi tarifleri ve favorileri korunur, API tarifleri yeniden yazılır.
  const yukle = useCallback(async () => {
    try {
      const gelenler = await tarifleriGetir()
      setKayit((eski) => {
        const favoriler = new Set(eski.tarifler.filter((t) => t.favori).map((t) => t.id))
        return {
          apiYuklendi: true,
          tarifler: [
            ...eski.tarifler.filter((t) => t.kaynak === 'ben'),
            ...gelenler.map((t) => ({ ...t, favori: favoriler.has(t.id) })),
            ...eski.tarifler.filter((t) => t.kaynak === 'hazir'),
          ],
        }
      })
      setDurum('hazir')
    } catch (hata) {
      console.error(hata)
      setDurum('hata')
    }
  }, [setKayit])

  // Uygulama ilk kez açıldığında tarifleri API'den getir.
  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect -- durum, API cevabı gelince değişir
    if (!apiYuklendi) yukle()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- yalnızca açılışta çalışmalı
  }, [])

  function kaydet(tarif) {
    if (tarif.id) {
      // duzenlendi: çeviri, kullanıcının yazdığının üzerine gelmesin
      listeyiDegistir((liste) =>
        liste.map((t) => (t.id === tarif.id ? { ...t, ...tarif, duzenlendi: true } : t)),
      )
    } else {
      const yeni = { ...tarif, id: crypto.randomUUID(), favori: false, kaynak: 'ben' }
      listeyiDegistir((liste) => [yeni, ...liste])
    }
  }

  return {
    tarifler,
    durum,
    apidenYukle: () => {
      setDurum('yukleniyor')
      yukle()
    },
    kaydet,
    sil: (id) => listeyiDegistir((liste) => liste.filter((t) => t.id !== id)),
    favoriDegistir: (id) =>
      listeyiDegistir((liste) => liste.map((t) => (t.id === id ? { ...t, favori: !t.favori } : t))),
  }
}
