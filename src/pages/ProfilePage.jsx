import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Pencil, Lock, LogOut } from 'lucide-react'
import { container, item, tap } from '../lib/motion'
import { useUI } from '../context/UIContext'
import { user, activePackage } from '../data/mockData'
import { formatDateTR } from '../lib/format'
import AuroraBackground from '../components/AuroraBackground'
import Header from '../components/Header'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import BottomSheet from '../components/ui/BottomSheet'
import Dialog from '../components/ui/Dialog'

const initialForm = {
  ad: user.firstName,
  soyad: user.lastName,
  email: user.email,
  telefon: user.phone,
}

// Koyu-cam input sınıfı (AURORA)
const darkInput =
  'w-full h-11 min-h-[44px] px-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/40 outline-none focus:ring-1 focus:ring-accent focus:border-accent'

function ProfilePage() {
  const navigate = useNavigate()
  const { toast } = useUI()

  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [pwSheetOpen, setPwSheetOpen] = useState(false)
  const [pwForm, setPwForm] = useState({ current: '', next: '', repeat: '' })
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false)

  // Kalan gün renk eşiği: >=30 emerald, >=10 amber, else red (28 → amber)
  const daysLeft = activePackage.daysLeft
  const daysLeftColor =
    daysLeft >= 30
      ? 'text-emerald-400'
      : daysLeft >= 10
        ? 'text-amber-400'
        : 'text-red-400'

  const handleSave = () => {
    setEditing(false)
    toast('Kaydedildi')
  }

  const handleCancel = () => {
    setForm(initialForm)
    setEditing(false)
  }

  const handlePwChange = () => {
    setPwForm({ current: '', next: '', repeat: '' })
    setPwSheetOpen(false)
    toast('Şifreniz güncellendi')
  }

  const handleLogout = () => {
    setLogoutDialogOpen(false)
    toast('Çıkış yapıldı')
    navigate('/home')
  }

  const editBtn = (
    <button
      type="button"
      aria-label="Düzenle"
      onClick={() => setEditing(true)}
      className="flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full cursor-pointer transition-colors duration-200 text-white hover:bg-white/10"
    >
      <Pencil className="w-5 h-5" />
    </button>
  )

  // Kişisel bilgiler satırları (görüntüleme)
  const infoRows = [
    { label: 'Ad', value: form.ad },
    { label: 'Soyad', value: form.soyad },
    { label: 'E-posta', value: form.email },
    { label: 'Telefon', value: form.telefon },
  ]

  // Düzenleme inputları
  const editFields = [
    { label: 'Ad', key: 'ad', type: 'text' },
    { label: 'Soyad', key: 'soyad', type: 'text' },
    { label: 'E-posta', key: 'email', type: 'email' },
    { label: 'Telefon', key: 'telefon', type: 'tel' },
  ]

  return (
    <div className="relative min-h-full bg-base overflow-hidden pb-28">
      <AuroraBackground />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 pb-4"
      >
        <motion.div variants={item}>
          <Header showBack title="Profilim" right={editing ? null : editBtn} />
        </motion.div>

        <div className="px-4">
          {/* Avatar & isim */}
          <motion.div variants={item} className="flex flex-col items-center pt-6">
            <div className="flex items-center justify-center w-20 h-20 rounded-full glass">
              <User className="w-10 h-10 text-white/70" />
            </div>
            <h2 className="mt-3 text-xl font-bold text-white">
              {`${user.firstName} ${user.lastName}`}
            </h2>
            <span className="mt-2 inline-block bg-accent text-white text-sm rounded-full px-3 py-1">
              {activePackage.name}
            </span>
          </motion.div>

          {/* Kişisel Bilgiler */}
          <motion.div variants={item}>
            <Card className="mt-6">
              <h3 className="text-base font-semibold text-white">Kişisel Bilgiler</h3>

              {editing ? (
                <div className="mt-3 space-y-3">
                  {editFields.map((f) => (
                    <div key={f.key}>
                      <label className="block text-sm text-white/60 mb-1">{f.label}</label>
                      <input
                        type={f.type}
                        value={form[f.key]}
                        onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                        className={darkInput}
                      />
                    </div>
                  ))}

                  <div className="flex gap-3 pt-1">
                    <Button variant="primary" full onClick={handleSave}>
                      Kaydet
                    </Button>
                    <Button variant="outline" full onClick={handleCancel}>
                      İptal
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="mt-2">
                  {infoRows.map((row, i) => (
                    <div
                      key={row.label}
                      className={`flex items-center justify-between py-3 ${
                        i < infoRows.length - 1 ? 'border-b border-white/10' : ''
                      }`}
                    >
                      <span className="text-white/60">{row.label}</span>
                      <span className="text-white font-medium">{row.value}</span>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </motion.div>

          {/* Şifremi Değiştir */}
          <motion.div variants={item} whileTap={tap} className="mt-4">
            <Button
              variant="outlineAccent"
              full
              onClick={() => setPwSheetOpen(true)}
              className="flex items-center justify-center gap-2"
            >
              <Lock className="w-5 h-5" />
              Şifremi Değiştir
            </Button>
          </motion.div>

          {/* Üyelik Bilgileri (salt okunur) */}
          <motion.div variants={item}>
            <Card className="mt-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-semibold text-white">Üyelik Bilgileri</h3>
                <Badge tone="success">{activePackage.status}</Badge>
              </div>

              <div className="mt-2">
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <span className="text-white/60">Paket</span>
                  <span className="text-white font-medium">{activePackage.name}</span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <span className="text-white/60">Başlangıç</span>
                  <span className="text-white font-medium">
                    {formatDateTR(activePackage.startDate)}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3 border-b border-white/10">
                  <span className="text-white/60">Bitiş</span>
                  <span className="text-white font-medium">
                    {formatDateTR(activePackage.endDate)}
                  </span>
                </div>
                <div className="flex items-center justify-between py-3">
                  <span className="text-white/60">Kalan</span>
                  <span className={`font-semibold ${daysLeftColor}`}>{`${daysLeft} gün`}</span>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Antrenör (salt okunur) */}
          <motion.div variants={item}>
            <Card className="mt-4">
              <h3 className="text-base font-semibold text-white mb-3">Antrenörüm</h3>
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/10 overflow-hidden shrink-0">
                  {user.trainer.avatar ? (
                    <img
                      src={user.trainer.avatar}
                      alt={user.trainer.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-6 h-6 text-white/70" />
                  )}
                </div>
                <span className="text-base font-semibold text-white min-w-0">
                  {user.trainer.name}
                </span>
              </div>
            </Card>
          </motion.div>

          {/* Çıkış Yap */}
          <motion.div variants={item} whileTap={tap} className="mt-8">
            <Button
              variant="danger"
              full
              onClick={() => setLogoutDialogOpen(true)}
              className="flex items-center justify-center gap-2"
            >
              <LogOut className="w-5 h-5" />
              Çıkış Yap
            </Button>
          </motion.div>
        </div>
      </motion.div>

      {/* Şifre değiştir bottom sheet */}
      <BottomSheet
        open={pwSheetOpen}
        title="Şifremi Değiştir"
        onClose={() => setPwSheetOpen(false)}
      >
        <div className="space-y-3">
          <div>
            <label className="block text-sm text-white/60 mb-1">Mevcut Şifre</label>
            <input
              type="password"
              value={pwForm.current}
              onChange={(e) => setPwForm({ ...pwForm, current: e.target.value })}
              className={darkInput}
            />
          </div>
          <div>
            <label className="block text-sm text-white/60 mb-1">Yeni Şifre</label>
            <input
              type="password"
              value={pwForm.next}
              onChange={(e) => setPwForm({ ...pwForm, next: e.target.value })}
              className={darkInput}
            />
          </div>
          <div>
            <label className="block text-sm text-white/60 mb-1">Yeni Şifre (Tekrar)</label>
            <input
              type="password"
              value={pwForm.repeat}
              onChange={(e) => setPwForm({ ...pwForm, repeat: e.target.value })}
              className={darkInput}
            />
          </div>
          <Button variant="primary" full onClick={handlePwChange} className="mt-1">
            Şifreyi Değiştir
          </Button>
        </div>
      </BottomSheet>

      {/* Çıkış onay dialogu */}
      <Dialog
        open={logoutDialogOpen}
        title="Çıkış Yap"
        body="Çıkış yapmak istediğinize emin misiniz?"
        cancelText="İptal"
        confirmText="Evet, Çıkış Yap"
        danger
        onCancel={() => setLogoutDialogOpen(false)}
        onConfirm={handleLogout}
      />
    </div>
  )
}

export default ProfilePage
