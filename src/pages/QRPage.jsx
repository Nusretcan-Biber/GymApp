import { QRCodeSVG } from 'qrcode.react'
import { X, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useUI } from '../context/UIContext'
import { qrInfo } from '../data/mockData'
import Badge from '../components/ui/Badge'

function QRPage() {
  const { closeQR } = useUI()

  return (
    <div className="relative overflow-hidden min-h-full bg-base flex flex-col items-center justify-center px-6 text-center">
      <div className="pointer-events-none absolute top-1/4 left-1/2 -translate-x-1/2 w-[97.4cqw] h-[97.4cqw] rounded-full bg-accent/15 blur-3xl" aria-hidden="true" />

      <button
        type="button"
        onClick={closeQR}
        aria-label="Kapat"
        className="absolute top-4 right-4 z-10 flex min-w-[44px] min-h-[44px] items-center justify-center cursor-pointer"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/15 transition-colors">
          <X size={22} className="text-white" />
        </span>
      </button>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="relative overflow-hidden bg-white p-4 rounded-xl shadow-[0_0_40px_rgba(255,255,255,0.25)] max-w-full">
          <QRCodeSVG value={qrInfo.qrContent} size={240} />
          <motion.div
            className="absolute left-0 w-full h-0.5 bg-accent opacity-70"
            initial={{ y: 0 }}
            animate={{ y: [0, 240] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          />
        </div>

        <div className="mt-6 flex flex-col items-center">
          <h2 className="text-[1.375rem] font-semibold text-white">{qrInfo.fullName}</h2>
          <p className="text-base font-semibold text-white/60">{qrInfo.memberNo}</p>

          {qrInfo.status === 'AKTİF' && (
            <Badge tone="success" className="mt-2 gap-1">
              <CheckCircle size={14} />
              Üyelik Aktif
            </Badge>
          )}

          <p className="mt-1 text-[0.8125rem] text-white/60">{qrInfo.packageName}</p>
        </div>
      </motion.div>
    </div>
  )
}

export default QRPage
