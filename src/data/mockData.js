// Mock Data — tüm ekranlar bu sabit verilerle doldurulur. Gerçek API yok.
// Kaynak: docs/02_MOCK_DATA.md (birebir).

export const user = {
  id: 'USR-00142',
  firstName: 'Ahmet',
  lastName: 'Yılmaz',
  email: 'ahmet@email.com',
  phone: '0532 123 45 67',
  avatar: null,
  memberNo: '#00142',
  trainer: {
    name: 'Murat Demir',
    specialty: 'Fitness & Güç Antrenmanı',
    avatar: null,
  },
};

export const activePackage = {
  id: 'PKG-002',
  name: '3 Aylık Plus Paket',
  startDate: '2024-10-01',
  endDate: '2025-01-01',
  daysLeft: 28,
  status: 'AKTİF',
};

export const packages = [
  {
    id: 'PKG-001',
    name: '1 Aylık Standart',
    price: 600,
    currency: '₺',
    duration: '1 Ay',
    popular: false,
    isCurrentPlan: false,
    features: [
      { label: 'Antrenman Programı', included: true },
      { label: 'Aylık 1 Ölçüm', included: true },
      { label: 'Ekstra Ölçüm', included: false },
      { label: 'Protein Tozu Hediyesi', included: false },
    ],
  },
  {
    id: 'PKG-002',
    name: '3 Aylık Plus Paket',
    price: 1500,
    currency: '₺',
    duration: '3 Ay',
    popular: true,
    isCurrentPlan: true,
    features: [
      { label: 'Antrenman Programı', included: true },
      { label: 'Aylık 2 Ölçüm', included: true },
      { label: 'Ekstra Ölçüm (İndirimli)', included: true },
      { label: 'Protein Tozu Hediyesi', included: false },
    ],
  },
  {
    id: 'PKG-003',
    name: '6 Aylık Premium Paket',
    price: 2500,
    currency: '₺',
    duration: '6 Ay',
    popular: false,
    isCurrentPlan: false,
    features: [
      { label: 'Antrenman Programı', included: true },
      { label: 'Aylık 3 Ölçüm', included: true },
      { label: 'Ekstra Ölçüm (Ücretsiz)', included: true },
      { label: 'Protein Tozu Hediyesi', included: true },
    ],
  },
];

export const programs = [
  {
    id: 'PRG-001',
    name: 'Üst Vücut Güç Programı',
    status: 'AKTİF',
    totalDays: 5,
    completedDays: 3,
    progressPercent: 60,
    intensity: 'Yüksek',
    avgDurationMin: 65,
    createdAt: '2024-11-01',
    days: [
      {
        dayNo: 1,
        label: 'Göğüs & Triceps',
        exercises: [
          { id: 'EX-001', name: 'Bench Press', sets: 4, reps: 10, unit: 'tekrar', effort: 'Ağır' },
          { id: 'EX-002', name: 'Dumbbell Flyes', sets: 3, reps: 15, unit: 'tekrar', effort: 'Orta' },
          { id: 'EX-003', name: 'Dip', sets: 3, reps: 12, unit: 'tekrar', effort: 'Orta' },
          { id: 'EX-004', name: 'Skull Crusher', sets: 4, reps: 10, unit: 'tekrar', effort: 'Orta' },
        ],
      },
      {
        dayNo: 2,
        label: 'Sırt & Biceps',
        exercises: [
          { id: 'EX-005', name: 'Pull-up', sets: 4, reps: 8, unit: 'tekrar', effort: 'Ağır' },
          { id: 'EX-006', name: 'Barbell Row', sets: 4, reps: 10, unit: 'tekrar', effort: 'Ağır' },
          { id: 'EX-007', name: 'Lat Pulldown', sets: 3, reps: 12, unit: 'tekrar', effort: 'Orta' },
          { id: 'EX-008', name: 'Bicep Curl', sets: 3, reps: 12, unit: 'tekrar', effort: 'Orta' },
        ],
      },
      {
        dayNo: 3,
        label: 'Bacak',
        exercises: [
          { id: 'EX-009', name: 'Squat', sets: 5, reps: 5, unit: 'tekrar', effort: 'Çok Ağır' },
          { id: 'EX-010', name: 'Leg Press', sets: 4, reps: 12, unit: 'tekrar', effort: 'Ağır' },
          { id: 'EX-011', name: 'Leg Curl', sets: 3, reps: 15, unit: 'tekrar', effort: 'Orta' },
          { id: 'EX-012', name: 'Calf Raise', sets: 4, reps: 20, unit: 'tekrar', effort: 'Hafif' },
        ],
      },
      {
        dayNo: 4,
        label: 'Omuz',
        exercises: [
          { id: 'EX-013', name: 'Overhead Press', sets: 4, reps: 10, unit: 'tekrar', effort: 'Ağır' },
          { id: 'EX-014', name: 'Lateral Raise', sets: 3, reps: 15, unit: 'tekrar', effort: 'Hafif' },
          { id: 'EX-015', name: 'Face Pull', sets: 3, reps: 15, unit: 'tekrar', effort: 'Hafif' },
        ],
      },
      {
        dayNo: 5,
        label: 'Karın & Kondisyon',
        exercises: [
          { id: 'EX-016', name: 'Plank', sets: 3, reps: 60, unit: 'saniye', effort: 'Orta' },
          { id: 'EX-017', name: 'Mekik', sets: 3, reps: 20, unit: 'tekrar', effort: 'Hafif' },
          { id: 'EX-018', name: 'Koşu Bandı', sets: 1, reps: 20, unit: 'dakika', effort: 'Orta' },
        ],
      },
    ],
  },
  {
    id: 'PRG-002',
    name: 'Başlangıç Kondisyon',
    status: 'PASİF',
    totalDays: 3,
    completedDays: 3,
    progressPercent: 100,
    intensity: 'Düşük',
    avgDurationMin: 40,
    createdAt: '2024-09-01',
  },
  {
    id: 'PRG-003',
    name: 'Full Body Şekillendirme',
    status: 'PASİF',
    totalDays: 4,
    completedDays: 0,
    progressPercent: 0,
    intensity: 'Orta',
    avgDurationMin: 55,
    createdAt: '2024-10-15',
  },
];

export const measurements = [
  {
    id: 'MSR-001',
    date: '2024-11-15',
    dateLabel: '15 Kasım 2024 — Cuma',
    trainer: 'Murat Demir',
    note: 'İlk ölçüm, başlangıç referansı',
    measurements: [
      { key: 'Vücut Ağırlığı', value: 82, unit: 'kg', bodyPart: 'genel' },
      { key: 'Kol (Sağ)', value: 36, unit: 'cm', bodyPart: 'kol' },
      { key: 'Göğüs', value: 100, unit: 'cm', bodyPart: 'gogus' },
      { key: 'Bel', value: 82, unit: 'cm', bodyPart: 'bel' },
      { key: 'Karın', value: 88, unit: 'cm', bodyPart: 'karin' },
      { key: 'Kalça', value: 98, unit: 'cm', bodyPart: 'kalca' },
      { key: 'Bacak (Uyluk)', value: 58, unit: 'cm', bodyPart: 'bacak' },
      { key: 'Baldır', value: 38, unit: 'cm', bodyPart: 'baldir' },
    ],
  },
  {
    id: 'MSR-002',
    date: '2024-12-01',
    dateLabel: '1 Aralık 2024 — Pazar',
    trainer: 'Murat Demir',
    note: '',
    measurements: [
      { key: 'Vücut Ağırlığı', value: 80.5, unit: 'kg', bodyPart: 'genel', change: -1.5 },
      { key: 'Kol (Sağ)', value: 36.5, unit: 'cm', bodyPart: 'kol', change: 0.5 },
      { key: 'Göğüs', value: 101, unit: 'cm', bodyPart: 'gogus', change: 1 },
      { key: 'Bel', value: 80, unit: 'cm', bodyPart: 'bel', change: -2 },
      { key: 'Karın', value: 85, unit: 'cm', bodyPart: 'karin', change: -3 },
      { key: 'Kalça', value: 97, unit: 'cm', bodyPart: 'kalca', change: -1 },
      { key: 'Bacak (Uyluk)', value: 58.5, unit: 'cm', bodyPart: 'bacak', change: 0.5 },
      { key: 'Baldır', value: 38, unit: 'cm', bodyPart: 'baldir', change: 0 },
    ],
  },
  {
    id: 'MSR-003',
    date: '2024-12-15',
    dateLabel: '15 Aralık 2024 — Pazar',
    trainer: 'Murat Demir',
    measurements: [
      { key: 'Vücut Ağırlığı', value: 79, unit: 'kg', bodyPart: 'genel', change: -1.5 },
      { key: 'Bel', value: 78, unit: 'cm', bodyPart: 'bel', change: -2 },
      { key: 'Karın', value: 82, unit: 'cm', bodyPart: 'karin', change: -3 },
    ],
  },
  {
    id: 'MSR-004',
    date: '2025-01-01',
    dateLabel: '1 Ocak 2025 — Çarşamba',
    trainer: 'Murat Demir',
    measurements: [
      { key: 'Vücut Ağırlığı', value: 78, unit: 'kg', bodyPart: 'genel', change: -1 },
      { key: 'Kol (Sağ)', value: 37, unit: 'cm', bodyPart: 'kol', change: 0.5 },
      { key: 'Bel', value: 77, unit: 'cm', bodyPart: 'bel', change: -1 },
    ],
  },
];

export const appointments = [
  {
    id: 'APT-001',
    date: '2025-01-20',
    time: '10:30',
    status: 'ONAYLANDI',
    statusLabel: '✅ Onaylandı',
  },
  {
    id: 'APT-002',
    date: '2025-01-25',
    time: '15:00',
    status: 'BEKLIYOR',
    statusLabel: '⏳ Onay Bekleniyor',
  },
];

export const busySlots = ['10:00', '11:30', '14:00', '16:30'];

export const activity = {
  currentStreak: 5,
  totalDays: 47,
  thisMonthDays: 14,
  thisMonthMinutes: 1680,
  months: {
    '2024-11': { activeDays: 12 },
    '2024-12': { activeDays: 18 },
    '2025-01': { activeDays: 14 },
  },
  sessions: [
    { date: '2025-01-27', checkIn: '09:15', checkOut: '11:00', durationMin: 105 },
    { date: '2025-01-28', checkIn: '08:30', checkOut: '10:15', durationMin: 105 },
    { date: '2025-01-29', checkIn: '10:00', checkOut: '11:30', durationMin: 90 },
    { date: '2025-01-30', checkIn: '09:45', checkOut: '11:20', durationMin: 95 },
    { date: '2025-01-31', checkIn: '09:00', checkOut: '10:45', durationMin: 105 },
  ],
};

export const qrInfo = {
  qrContent: 'GYM-USR-00142-2025',
  memberNo: '#00142',
  fullName: 'Ahmet Yılmaz',
  status: 'AKTİF',
  packageName: '3 Aylık Plus Paket',
};

export default {
  user,
  activePackage,
  packages,
  programs,
  measurements,
  appointments,
  busySlots,
  activity,
  qrInfo,
};
