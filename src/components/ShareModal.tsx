import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import html2canvas from 'html2canvas-pro'
import ShareCard from './ShareCard'
import type { RetrospectiveData } from '../data/types'

interface ShareModalProps {
  open: boolean
  onClose: () => void
  data: RetrospectiveData
}

export default function ShareModal({ open, onClose, data }: ShareModalProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!open) {
      setImageUrl(null)
      setCopied(false)
      return
    }

    // Delay slightly so the offscreen card has time to render
    const timer = setTimeout(async () => {
      if (!cardRef.current) return
      setLoading(true)
      try {
        const canvas = await html2canvas(cardRef.current, {
          scale: 2,
          useCORS: true,
          backgroundColor: null,
        })
        const dataUrl = canvas.toDataURL('image/png')
        setImageUrl(dataUrl)
      } catch (err) {
        console.error('Error generating share card:', err)
      } finally {
        setLoading(false)
      }
    }, 300)

    return () => clearTimeout(timer)
  }, [open])

  const handleDownload = () => {
    if (!imageUrl) return
    const link = document.createElement('a')
    link.download = 'wrapped-onfly-2025.png'
    link.href = imageUrl
    link.click()
  }

  const handleLinkedInShare = () => {
    const caption = [
      `🚀 Wrapped Onfly ${data.year} acabou de sair!`,
      '',
      `${data.bigNumbers.totalTrips.toLocaleString('pt-BR')} viagens. R$ ${data.bigNumbers.totalManaged}${data.bigNumbers.totalManagedUnit} gerenciados. ${data.bigNumbers.connectedCities} cidades conectadas.`,
      '',
      `E o melhor: R$ ${data.savings.totalSaved}${data.savings.totalSavedUnit} economizados com inteligência e planejamento.`,
      '',
      'A Onfly está transformando dados de viagens corporativas em inteligência acionável — e os números falam por si.',
      '',
      'Quer ver a retrospectiva do seu time? 👇',
      '',
      '#WrappedOnfly #OnflyRetrospectiva #ViagensCorporativas #TravelTech #GestaoDeViagens #Onfly',
    ].join('\n')

    const pageUrl = window.location.href
    const linkedInUrl = `https://www.linkedin.com/feed/?shareActive=true&text=${encodeURIComponent(caption + '\n\n' + pageUrl)}`
    window.open(linkedInUrl, '_blank', 'noopener,noreferrer')
  }

  const handleCopyImage = async () => {
    if (!imageUrl) return
    try {
      const response = await fetch(imageUrl)
      const blob = await response.blob()
      await navigator.clipboard.write([
        new ClipboardItem({ 'image/png': blob }),
      ])
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      console.error('Could not copy image to clipboard')
    }
  }

  return (
    <>
      {/* Offscreen card for html2canvas capture */}
      {open && (
        <div style={{ position: 'fixed', left: -9999, top: -9999, zIndex: -1 }}>
          <ShareCard ref={cardRef} data={data} />
        </div>
      )}

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/70 backdrop-blur-sm"
              onClick={onClose}
            />

            {/* Modal content */}
            <motion.div
              className="relative z-10 bg-[#0e1a2e] border border-white/10 rounded-2xl shadow-2xl max-w-2xl w-full overflow-hidden"
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <h2 className="text-lg font-semibold text-white">Compartilhar</h2>
                <button
                  onClick={onClose}
                  className="text-white/40 hover:text-white transition-colors w-8 h-8 flex items-center justify-center rounded-full hover:bg-white/10"
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M12 4L4 12M4 4l8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Preview area */}
              <div className="px-6 py-5">
                <div className="bg-black/30 rounded-xl overflow-hidden border border-white/5">
                  {loading || !imageUrl ? (
                    <div className="flex items-center justify-center h-48">
                      <div className="flex flex-col items-center gap-3">
                        <div className="w-8 h-8 border-2 border-onfly-400 border-t-transparent rounded-full animate-spin" />
                        <span className="text-white/40 text-sm">Gerando imagem...</span>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={imageUrl}
                      alt="Wrapped Onfly 2025"
                      className="w-full h-auto block"
                    />
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="px-6 pb-6 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleDownload}
                  disabled={!imageUrl}
                  className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-onfly-500 hover:bg-onfly-600 text-white font-medium transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M9 2v10m0 0l-3.5-3.5M9 12l3.5-3.5M3 14h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  Baixar imagem
                </button>

                <button
                  onClick={handleCopyImage}
                  disabled={!imageUrl}
                  className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium transition-all border border-white/10 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <rect x="6" y="6" width="9" height="9" rx="2" stroke="currentColor" strokeWidth="1.5" />
                    <path d="M12 6V4a2 2 0 00-2-2H4a2 2 0 00-2 2v6a2 2 0 002 2h2" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                  {copied ? 'Copiado!' : 'Copiar imagem'}
                </button>

                <button
                  onClick={handleLinkedInShare}
                  className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#0077B5] hover:bg-[#006097] text-white font-medium transition-all"
                >
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                    <path d="M4.5 7.5V13.5M4.5 4.5V4.51M7.5 13.5V7.5L10.5 13.5V7.5M13.5 7.5V13.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  LinkedIn
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
