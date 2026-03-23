// ===== UMKM Digital Boost — Mock Data =====

export const dashboardStats = [
  { id: 1, label: 'Total UMKM', value: '12,847', trend: '+12.5%', up: true, icon: 'Store' },
  { id: 2, label: 'Transaksi Bulan Ini', value: 'Rp 2.4M', trend: '+8.3%', up: true, icon: 'TrendingUp' },
  { id: 3, label: 'Pekerjaan Aktif', value: '1,203', trend: '+23.1%', up: true, icon: 'Briefcase' },
  { id: 4, label: 'Credit Score Diproses', value: '3,456', trend: '-2.1%', up: false, icon: 'ShieldCheck' },
];

export const recentActivity = [
  { id: 1, type: 'credit', description: 'Toko Makmur mendapat credit score 780', user: 'Budi Santoso', time: '5 menit lalu', avatar: 'BS' },
  { id: 2, type: 'marketplace', description: 'Order desain logo baru dari CreativeHub', user: 'Siti Nurhaliza', time: '12 menit lalu', avatar: 'SN' },
  { id: 3, type: 'gig', description: 'Lowongan Social Media Manager diterbitkan', user: 'PT Digital Karya', time: '30 menit lalu', avatar: 'DK' },
  { id: 4, type: 'credit', description: 'Warung Barokah berhasil naik ke tier Gold', user: 'Ahmad Hidayat', time: '1 jam lalu', avatar: 'AH' },
  { id: 5, type: 'marketplace', description: 'Pembayaran jasa video editing selesai', user: 'Rina Melati', time: '2 jam lalu', avatar: 'RM' },
  { id: 6, type: 'gig', description: 'Freelancer Content Writer melamar pekerjaan', user: 'Dian Prasetyo', time: '3 jam lalu', avatar: 'DP' },
  { id: 7, type: 'credit', description: 'Analisis kredit batch 45 UMKM selesai', user: 'System', time: '4 jam lalu', avatar: 'SY' },
  { id: 8, type: 'marketplace', description: 'Review 5 bintang untuk jasa fotografi', user: 'Lisa Permata', time: '5 jam lalu', avatar: 'LP' },
];

export const chartData = [
  { month: 'Jan', transactions: 4200, creditScores: 320, revenue: 1800 },
  { month: 'Feb', transactions: 4800, creditScores: 380, revenue: 2100 },
  { month: 'Mar', transactions: 5100, creditScores: 420, revenue: 2400 },
  { month: 'Apr', transactions: 4700, creditScores: 390, revenue: 2200 },
  { month: 'Mei', transactions: 5800, creditScores: 510, revenue: 2800 },
  { month: 'Jun', transactions: 6200, creditScores: 560, revenue: 3100 },
];

export const creditScoreFactors = [
  { factor: 'Riwayat Transaksi', value: 85, fullMark: 100 },
  { factor: 'Kehadiran Sosmed', value: 72, fullMark: 100 },
  { factor: 'Usia Bisnis', value: 90, fullMark: 100 },
  { factor: 'Pendapatan', value: 68, fullMark: 100 },
  { factor: 'Risiko Industri', value: 55, fullMark: 100 },
  { factor: 'Tingkat Pertumbuhan', value: 78, fullMark: 100 },
];

export const creditScoreHistory = [
  { id: 1, business: 'Toko Makmur', date: '2026-03-15', score: 780, tier: 'Gold', status: 'Approved' },
  { id: 2, business: 'Warung Barokah', date: '2026-03-14', score: 650, tier: 'Silver', status: 'Approved' },
  { id: 3, business: 'CV Kreatif Digital', date: '2026-03-13', score: 820, tier: 'Platinum', status: 'Approved' },
  { id: 4, business: 'UD Berkah Jaya', date: '2026-03-12', score: 450, tier: 'Bronze', status: 'Review' },
  { id: 5, business: 'Butik Cantik', date: '2026-03-11', score: 710, tier: 'Gold', status: 'Approved' },
];

export const serviceCategories = [
  { id: 'all', name: 'Semua', icon: 'LayoutGrid' },
  { id: 'design', name: 'Desain', icon: 'Palette' },
  { id: 'content', name: 'Konten', icon: 'FileText' },
  { id: 'video', name: 'Video', icon: 'Video' },
  { id: 'music', name: 'Musik', icon: 'Music' },
  { id: 'photo', name: 'Fotografi', icon: 'Camera' },
  { id: 'animation', name: 'Animasi', icon: 'Clapperboard' },
];

export const services = [
  {
    id: 1, title: 'Desain Logo Profesional', category: 'design',
    price: 500000, rating: 4.9, reviews: 128,
    seller: { name: 'Andi Kreatif', avatar: 'AK', level: 'Top Rated' },
    description: 'Logo profesional untuk brand UMKM dengan 3 konsep awal dan unlimited revisi.',
    tags: ['Logo', 'Branding', 'Desain Grafis'],
  },
  {
    id: 2, title: 'Video Promosi 60 Detik', category: 'video',
    price: 1500000, rating: 4.8, reviews: 89,
    seller: { name: 'VideoMaster ID', avatar: 'VM', level: 'Pro' },
    description: 'Video promosi berkualitas tinggi untuk media sosial, termasuk script dan voice over.',
    tags: ['Video', 'Promosi', 'Social Media'],
  },
  {
    id: 3, title: 'Konten Instagram 30 Post', category: 'content',
    price: 750000, rating: 4.7, reviews: 234,
    seller: { name: 'ContentQueen', avatar: 'CQ', level: 'Top Rated' },
    description: 'Paket 30 post Instagram dengan desain feeds yang aesthetic dan copywriting menarik.',
    tags: ['Instagram', 'Konten', 'Social Media'],
  },
  {
    id: 4, title: 'Jingle & Musik Iklan', category: 'music',
    price: 2000000, rating: 4.6, reviews: 45,
    seller: { name: 'SoundLab Studio', avatar: 'SL', level: 'Pro' },
    description: 'Jingle custom untuk brand Anda, termasuk lirik dan aransemen musik full.',
    tags: ['Musik', 'Jingle', 'Audio'],
  },
  {
    id: 5, title: 'Foto Produk Katalog', category: 'photo',
    price: 350000, rating: 4.9, reviews: 167,
    seller: { name: 'LensaPro', avatar: 'LP', level: 'Top Rated' },
    description: 'Foto produk profesional untuk katalog online, hingga 20 produk per sesi.',
    tags: ['Fotografi', 'Produk', 'E-commerce'],
  },
  {
    id: 6, title: 'Animasi Explainer 2D', category: 'animation',
    price: 3500000, rating: 4.8, reviews: 56,
    seller: { name: 'MotionKraft', avatar: 'MK', level: 'Pro' },
    description: 'Video animasi explainer 2D untuk menjelaskan produk/layanan, durasi 60-90 detik.',
    tags: ['Animasi', '2D', 'Explainer'],
  },
  {
    id: 7, title: 'Desain UI/UX Aplikasi', category: 'design',
    price: 4000000, rating: 4.9, reviews: 73,
    seller: { name: 'PixelPerfect', avatar: 'PP', level: 'Top Rated' },
    description: 'Desain UI/UX lengkap untuk aplikasi mobile/web, termasuk prototype interaktif.',
    tags: ['UI/UX', 'Desain', 'Aplikasi'],
  },
  {
    id: 8, title: 'Artikel SEO 10 Post', category: 'content',
    price: 600000, rating: 4.5, reviews: 198,
    seller: { name: 'WriterPro ID', avatar: 'WP', level: 'Pro' },
    description: 'Paket 10 artikel SEO-optimized untuk blog/website bisnis Anda.',
    tags: ['SEO', 'Artikel', 'Blog'],
  },
];

export const jobListings = [
  {
    id: 1, title: 'Social Media Manager', company: 'PT Digital Karya',
    location: 'Jakarta (Remote)', type: 'Freelance',
    payRange: 'Rp 3-5 Juta/bulan', skills: ['Social Media', 'Content Creator', 'Analytics'],
    matchScore: 92, posted: '2 hari lalu',
    description: 'Mengelola akun media sosial klien UMKM, membuat konten, dan menganalisis performa.',
  },
  {
    id: 2, title: 'Graphic Designer', company: 'CreativeHub Agency',
    location: 'Bandung (Hybrid)', type: 'Contract',
    payRange: 'Rp 4-7 Juta/bulan', skills: ['Adobe Suite', 'Figma', 'Branding'],
    matchScore: 85, posted: '1 hari lalu',
    description: 'Desain visual untuk kampanye marketing klien, branding, dan materi promosi.',
  },
  {
    id: 3, title: 'Content Writer', company: 'Media Nusantara',
    location: 'Full Remote', type: 'Freelance',
    payRange: 'Rp 150-300K/artikel', skills: ['SEO', 'Copywriting', 'Research'],
    matchScore: 78, posted: '3 hari lalu',
    description: 'Menulis artikel dan konten marketing untuk berbagai industri UMKM.',
  },
  {
    id: 4, title: 'Video Editor', company: 'Produksi Sinema ID',
    location: 'Surabaya (On-site)', type: 'Full-time',
    payRange: 'Rp 5-8 Juta/bulan', skills: ['Premiere Pro', 'After Effects', 'DaVinci'],
    matchScore: 88, posted: '5 jam lalu',
    description: 'Edit video promosi, company profile, dan konten YouTube untuk UMKM.',
  },
  {
    id: 5, title: 'Web Developer', company: 'TechBangkit',
    location: 'Full Remote', type: 'Freelance',
    payRange: 'Rp 8-15 Juta/proyek', skills: ['React', 'Node.js', 'UI/UX'],
    matchScore: 95, posted: '12 jam lalu',
    description: 'Membangun website dan aplikasi web untuk UMKM yang ingin go digital.',
  },
  {
    id: 6, title: 'Digital Marketing Specialist', company: 'GrowthID',
    location: 'Jakarta (Remote)', type: 'Contract',
    payRange: 'Rp 6-10 Juta/bulan', skills: ['Google Ads', 'Meta Ads', 'Analytics'],
    matchScore: 81, posted: '1 hari lalu',
    description: 'Strategi dan eksekusi digital marketing campaign untuk klien UMKM.',
  },
];

export const talentProfiles = [
  {
    id: 1, name: 'Rizki Pratama', avatar: 'RP',
    skills: ['React', 'Node.js', 'Python'], rating: 4.9,
    completedJobs: 47, hourlyRate: 'Rp 200K/jam',
    bio: 'Full-stack developer dengan 5 tahun pengalaman di startup dan UMKM.',
  },
  {
    id: 2, name: 'Maya Indah', avatar: 'MI',
    skills: ['UI/UX', 'Figma', 'Adobe XD'], rating: 4.8,
    completedJobs: 63, hourlyRate: 'Rp 175K/jam',
    bio: 'UI/UX designer yang fokus pada desain user-centered untuk produk digital.',
  },
  {
    id: 3, name: 'Fajar Nugroho', avatar: 'FN',
    skills: ['Video Editing', 'Motion Graphics', 'Photography'], rating: 4.7,
    completedJobs: 89, hourlyRate: 'Rp 150K/jam',
    bio: 'Creative professional dengan portfolio luas di bidang visual content.',
  },
  {
    id: 4, name: 'Dewi Lestari', avatar: 'DL',
    skills: ['Content Writing', 'SEO', 'Social Media'], rating: 4.9,
    completedJobs: 112, hourlyRate: 'Rp 125K/jam',
    bio: 'Content strategist berpengalaman membantu UMKM membangun presence online.',
  },
  {
    id: 5, name: 'Arief Rahman', avatar: 'AR',
    skills: ['Digital Marketing', 'Google Ads', 'Analytics'], rating: 4.6,
    completedJobs: 34, hourlyRate: 'Rp 225K/jam',
    bio: 'Digital marketing specialist dengan track record ROI positif untuk klien UMKM.',
  },
];

export const quickAccessCards = [
  {
    id: 1, title: 'AI Credit Scoring', description: 'Analisis kredit UMKM berbasis AI menggunakan data QRIS dan sosial media.',
    icon: 'ShieldCheck', color: 'cyan', link: '/credit-scoring',
  },
  {
    id: 2, title: 'Creative Marketplace', description: 'Temukan jasa kreatif terbaik untuk mengembangkan brand UMKM Anda.',
    icon: 'Palette', color: 'purple', link: '/marketplace',
  },
  {
    id: 3, title: 'Gig Economy', description: 'Cari pekerjaan atau talenta terbaik untuk proyek digital Anda.',
    icon: 'Briefcase', color: 'emerald', link: '/gig-economy',
  },
];
