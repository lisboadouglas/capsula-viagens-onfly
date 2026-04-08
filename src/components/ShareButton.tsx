import { useState } from 'react'
import { motion } from 'framer-motion'
import ShareModal from './ShareModal'
import type { RetrospectiveData } from '../data/types'

interface ShareButtonProps {
  data: RetrospectiveData
}

export default function ShareButton({ data }: ShareButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <motion.button
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-white/70 hover:text-white hover:bg-white/20 hover:border-white/25 hover:shadow-lg hover:shadow-onfly-500/20 transition-all duration-300 cursor-pointer"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 2, duration: 0.4, ease: 'easeOut' }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        title="Compartilhar"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M4 12v8a2 2 0 002 2h12a2 2 0 002-2v-8" />
          <polyline points="16 6 12 2 8 6" />
          <line x1="12" y1="2" x2="12" y2="15" />
        </svg>
      </motion.button>

      <ShareModal open={open} onClose={() => setOpen(false)} data={data} />
    </>
  )
}
