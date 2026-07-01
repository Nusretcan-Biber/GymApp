import { useState } from 'react'
import { motion } from 'framer-motion'
import { Crown, Star, Check, X, CheckCircle, Clock } from 'lucide-react'
import { activePackage, packages } from '../data/mockData'
import { formatDateTR } from '../lib/format'
import { useUI } from '../context/UIContext'
import { container, item, tap } from '../lib/motion'
import AuroraBackground from '../components/AuroraBackground'
import Header from '../components/Header'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import BottomSheet from '../components/ui/BottomSheet'

function MembershipsPage() {
  const { toast } = useUI()
  const [sheetPackage, setSheetPackage] = useState(null)

  // Kalan gün renk eşiği: >=30 yeşil / >=10 sarı / <10 kırmızı (28 → sarı)
  const daysLeft = activePackage.daysLeft
  const daysLeftColor =
    daysLeft >= 30 ? 'text-emerald-400' : daysLeft >= 10 ? 'text-amber-400' : 'text-red-400'

  const handleBuy = () => {
    toast('Talebiniz alındı. En kısa sürede sizinle iletişime geçeceğiz.')
    setSheetPackage(null)
  }

  return (
    <div className="relative min-h-full bg-base overflow-hidden pb-28">
      <AuroraBackground className="opacity-40" />

      <div className="relative z-10">
        <Header showBack title="Üyelik Paketleri" />

        <div className="px-4 pt-4">
          {/* Mevcut Paket kartı (vurgulu — accent cam) */}
          <div className="bg-accent/85 backdrop-blur border border-white/25 rounded-2xl p-4">
            <div className="flex items-center gap-2">
              <Crown className="w-5 h-5 shrink-0 text-white" />
              <span className="font-semibold text-white min-w-0 truncate">{activePackage.name}</span>
            </div>

            <div className="mt-3 space-y-0.5 text-sm text-white/90">
              <p>{`Başlangıç: ${formatDateTR(activePackage.startDate)}`}</p>
              <p>{`Bitiş: ${formatDateTR(activePackage.endDate)}`}</p>
            </div>

            <div className="mt-3 flex items-center justify-between">
              <div className={`flex items-center gap-1.5 font-semibold ${daysLeftColor}`}>
                <Clock className="w-4 h-4" />
                <span>{`${daysLeft} gün kaldı`}</span>
              </div>
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-400/90 text-white text-xs font-bold">
                <CheckCircle className="w-3.5 h-3.5" />
                Mevcut Paketiniz
              </span>
            </div>
          </div>

          {/* Tüm Paketler */}
          <h2 className="font-semibold mt-6 mb-3 text-white">Tüm Paketler</h2>

          <motion.div
            className="space-y-3"
            variants={container}
            initial="hidden"
            animate="show"
          >
            {packages.map((pkg) => (
              <motion.div key={pkg.id} variants={item} whileTap={tap}>
                <Card onClick={() => setSheetPackage(pkg)} className="relative">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-white min-w-0 truncate">{pkg.name}</h3>
                    {pkg.popular && (
                      <Badge tone="warning">
                        <Star className="w-3.5 h-3.5 mr-1" />
                        Popüler
                      </Badge>
                    )}
                  </div>

                  <div className="mt-2 flex items-baseline gap-1.5">
                    <span className="text-2xl font-bold text-accent">
                      {`${pkg.price.toLocaleString('tr-TR')} ${pkg.currency}`}
                    </span>
                    <span className="text-xs text-white/60">{`/ ${pkg.duration}`}</span>
                  </div>

                  <ul className="mt-3 space-y-1.5">
                    {pkg.features.map((f) => (
                      <li key={f.label} className="flex items-center gap-2 text-sm">
                        {f.included ? (
                          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                        ) : (
                          <X className="w-4 h-4 text-white/40 shrink-0" />
                        )}
                        <span className="text-white/80">{f.label}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4">
                    {pkg.isCurrentPlan ? (
                      <Badge tone="success">
                        <CheckCircle className="w-3.5 h-3.5 mr-1" />
                        Mevcut Paketiniz
                      </Badge>
                    ) : (
                      <Button variant="outlineAccent">Seç</Button>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Paket detay bottom sheet */}
      <BottomSheet
        open={!!sheetPackage}
        title={sheetPackage?.name}
        onClose={() => setSheetPackage(null)}
      >
        {sheetPackage && (
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-bold text-accent">
                {`${sheetPackage.price.toLocaleString('tr-TR')} ${sheetPackage.currency}`}
              </span>
              <span className="text-xs text-white/60">{`/ ${sheetPackage.duration}`}</span>
            </div>

            <ul className="mt-3 space-y-1.5">
              {sheetPackage.features.map((f) => (
                <li key={f.label} className="flex items-center gap-2 text-sm">
                  {f.included ? (
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : (
                    <X className="w-4 h-4 text-white/40 shrink-0" />
                  )}
                  <span className="text-white/80">{f.label}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-2">
              {sheetPackage.isCurrentPlan ? (
                <Button disabled full>
                  Mevcut Paketiniz
                </Button>
              ) : (
                <Button variant="primary" full onClick={handleBuy}>
                  Satın Al
                </Button>
              )}
              <Button variant="outline" full onClick={() => setSheetPackage(null)}>
                İptal
              </Button>
            </div>
          </div>
        )}
      </BottomSheet>
    </div>
  )
}

export default MembershipsPage
