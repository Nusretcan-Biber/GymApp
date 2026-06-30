import { QRCodeSVG } from 'qrcode.react'
import { X, CheckCircle } from 'lucide-react'
import { motion } from 'framer-motion'
import { useUI } from '../context/UIContext'
import { qrInfo } from '../data/mockData'

function QRPage() {
  const { closeQR } = useUI()

  return (
    <div className="min-h-full bg-primary flex flex-col items-center justify-center px-6 text-center">
      <button
        type="button"
        onClick={closeQR}
        aria-label="Kapat"
        className="absolute top-4 right-4 flex min-w-[44px] min-h-[44px] items-center justify-center cursor-pointer"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15 hover:bg-white/25 transition-colors">
          <X size={22} className="text-white" />
        </span>
      </button>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
        className="flex flex-col items-center"
      >
        <div className="relative overflow-hidden bg-white p-4 rounded-xl shadow-[0_0_40px_rgba(255,255,255,0.25)]">
          <QRCodeSVG value={qrInfo.qrContent} size={240} />
          <motion.div
            className="absolute left-0 w-full h-0.5 bg-accent opacity-70"
            initial={{ y: 0 }}
            animate={{ y: [0, 240] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          />
        </div>

        <div className="mt-6 flex flex-col items-center">
          <h2 className="text-[22px] font-semibold text-white">{qrInfo.fullName}</h2>
          <p className="text-lg font-semibold text-[#AAAACC]">{qrInfo.memberNo}</p>

          {qrInfo.status === 'AKTİF' && (
            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-success px-3 py-1 text-xs font-bold text-white">
              <CheckCircle size={14} />
              Üyelik Aktif
            </span>
          )}

          <p className="mt-1 text-[13px] text-[#AAAACC]">{qrInfo.packageName}</p>
        </div>
      </motion.div>
    </div>
  )
}

export default QRPage
