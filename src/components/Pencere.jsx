import { useEffect, useRef } from 'react'

// HTML'in kendi <dialog> etiketi: Esc ile kapanma ve klavye odağı hazır gelir.
export default function Pencere({ baslik, kapat, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const pencere = ref.current
    pencere.showModal()
    return () => pencere.close()
  }, [])

  return (
    <dialog
      ref={ref}
      aria-label={baslik}
      onCancel={(olay) => {
        olay.preventDefault() // Kapatmayı React yönetsin
        kapat()
      }}
      className="m-auto max-h-[90dvh] w-[min(42rem,calc(100%-2rem))] overflow-y-auto rounded-lg bg-white text-murekkep backdrop:bg-murekkep/60"
    >
      {children}
    </dialog>
  )
}
