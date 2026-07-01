import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { User, Pencil, Lock, LogOut } from 'lucide-react'
import { useUI } from '../context/UIContext'
import { user, activePackage } from '../data/mockData'
import { formatDateTR } from '../lib/format'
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

function ProfilePage() {
  const navigate = useNavigate()
  const { toast } = useUI()

  const [editing, setEditing] = useState(false)
  const [form, setForm] = useState(initialForm)
  const [pwSheetOpen, setPwSheetOpen] = useState(false)
  const [pwForm, setPwForm] = useState({ current: '', next: '', repeat: '' })
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false)

  // Kalan gün renk eşiği: 28 → sarı, <10 → kırmızı
  const daysLeft = activePackage.daysLeft
  const daysLeftColor = daysLeft < 10 ? 'text-danger' : 'text-warning'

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
      className="flex items-center justify-center w-11 h-11 rounded-full cursor-pointer transition-colors duration-200 hover:bg-surface"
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
    <div className="pb-4">
      <Header
        variant="light"
        showBack
        title="Profilim"
        right={editing ? null : editBtn}
      />

      <div className="px-4">
        {/* Avatar & isim */}
        <div className="flex flex-col items-center pt-6">
          <div className="flex items-center justify-center w-20 h-20 rounded-full bg-surface">
            <User className="w-10 h-10 text-textsub" />
          </div>
          <h2 className="mt-3 text-xl font-bold text-textmain">
            {`${user.firstName} ${user.lastName}`}
          </h2>
          <span className="mt-2 inline-block bg-accent text-white text-sm rounded-full px-3 py-1">
            {activePackage.name}
          </span>
        </div>

        {/* Kişisel Bilgiler */}
        <Card className="mt-6">
          <h3 className="text-base font-semibold text-textmain">Kişisel Bilgiler</h3>

          {editing ? (
            <div className="mt-3 space-y-3">
              {editFields.map((f) => (
                <div key={f.key}>
                  <label className="block text-sm text-textsub mb-1">{f.label}</label>
                  <input
                    type={f.type}
                    value={form[f.key]}
                    onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                    className="w-full h-11 px-3 border border-accent rounded-lg text-textmain outline-none focus:ring-1 focus:ring-accent"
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
                    i < infoRows.length - 1 ? 'border-b border-surface' : ''
                  }`}
                >
                  <span className="text-textsub">{row.label}</span>
                  <span className="text-textmain font-medium">{row.value}</span>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Şifremi Değiştir */}
        <Button
          variant="outlineAccent"
          full
          onClick={() => setPwSheetOpen(true)}
          className="mt-4 flex items-center justify-center gap-2"
        >
          <Lock className="w-5 h-5" />
          Şifremi Değiştir
        </Button>

        {/* Üyelik Bilgileri (salt okunur) */}
        <Card className="mt-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-semibold text-textmain">Üyelik Bilgileri</h3>
            <Badge tone="success">{activePackage.status}</Badge>
          </div>

          <div className="mt-2">
            <div className="flex items-center justify-between py-3 border-b border-surface">
              <span className="text-textsub">Paket</span>
              <span className="text-textmain font-medium">{activePackage.name}</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-surface">
              <span className="text-textsub">Başlangıç</span>
              <span className="text-textmain font-medium">
                {formatDateTR(activePackage.startDate)}
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-surface">
              <span className="text-textsub">Bitiş</span>
              <span className="text-textmain font-medium">
                {formatDateTR(activePackage.endDate)}
              </span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-textsub">Kalan</span>
              <span className={`font-semibold ${daysLeftColor}`}>{`${daysLeft} gün`}</span>
            </div>
          </div>
        </Card>

        {/* Antrenör (salt okunur) */}
        <Card className="mt-4">
          <h3 className="text-base font-semibold text-textmain mb-3">Antrenörüm</h3>
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-full bg-surface overflow-hidden shrink-0">
              {user.trainer.avatar ? (
                <img
                  src={user.trainer.avatar}
                  alt={user.trainer.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <User className="w-6 h-6 text-textsub" />
              )}
            </div>
            <span className="text-base font-semibold text-textmain min-w-0">
              {user.trainer.name}
            </span>
          </div>
        </Card>

        {/* Çıkış Yap */}
        <Button
          variant="danger"
          full
          onClick={() => setLogoutDialogOpen(true)}
          className="mt-8 flex items-center justify-center gap-2"
        >
          <LogOut className="w-5 h-5" />
          Çıkış Yap
        </Button>
      </div>

      {/* Şifre değiştir bottom sheet */}
      <BottomSheet
        open={pwSheetOpen}
        title="Şifremi Değiştir"
        onClose={() => setPwSheetOpen(false)}
      >
        <div className="space-y-3">
          <div>
            <label className="block text-sm text-textsub mb-1">Mevcut Şifre</label>
            <input
              type="password"
              value={pwForm.current}
              onChange={(e) => setPwForm({ ...pwForm, current: e.target.value })}
              className="w-full h-11 px-3 border border-accent rounded-lg text-textmain outline-none focus:ring-1 focus:ring-accent"
            />
          </div>
          <div>
            <label className="block text-sm text-textsub mb-1">Yeni Şifre</label>
            <input
              type="password"
              value={pwForm.next}
              onChange={(e) => setPwForm({ ...pwForm, next: e.target.value })}
              className="w-full h-11 px-3 border border-accent rounded-lg text-textmain outline-none focus:ring-1 focus:ring-accent"
            />
          </div>
          <div>
            <label className="block text-sm text-textsub mb-1">Yeni Şifre (Tekrar)</label>
            <input
              type="password"
              value={pwForm.repeat}
              onChange={(e) => setPwForm({ ...pwForm, repeat: e.target.value })}
              className="w-full h-11 px-3 border border-accent rounded-lg text-textmain outline-none focus:ring-1 focus:ring-accent"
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
