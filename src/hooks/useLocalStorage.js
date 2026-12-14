import { useEffect, useState } from 'react'

function oku(anahtar, varsayilan) {
  try {
    const kayit = localStorage.getItem(anahtar)
    return kayit === null ? varsayilan : JSON.parse(kayit)
  } catch {
    return varsayilan // Kayıt bozuksa uygulama çökmesin
  }
}

// useState gibi çalışır, ek olarak değeri LocalStorage'a kaydeder.
export function useLocalStorage(anahtar, varsayilan) {
  const [deger, setDeger] = useState(() => oku(anahtar, varsayilan))

  useEffect(() => {
    try {
      localStorage.setItem(anahtar, JSON.stringify(deger))
    } catch (hata) {
      console.error('Kaydedilemedi:', hata)
    }
  }, [anahtar, deger])

  // Uygulama iki sekmede açıksa biri değişince diğeri de güncellenir.
  useEffect(() => {
    const degisti = (olay) => {
      if (olay.key === anahtar && olay.newValue !== null) {
        setDeger(JSON.parse(olay.newValue))
      }
    }
    window.addEventListener('storage', degisti)
    return () => window.removeEventListener('storage', degisti)
  }, [anahtar])

  return [deger, setDeger]
}
