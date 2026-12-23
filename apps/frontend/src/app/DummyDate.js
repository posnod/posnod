export const dummyTopics = [
  { id: 'topik-1', name: 'Riset', description: 'Topik seputar riset dan penelitian.', createdAt: '2026-01-01T00:00:00Z' },
  { id: 'topik-2', name: 'Teknologi', description: 'Topik seputar teknologi dan inovasi.', createdAt: '2026-01-02T00:00:00Z' },
  { id: 'topik-3', name: 'Bisnis', description: 'Topik seputar bisnis dan strategi.', createdAt: '2026-01-03T00:00:00Z' },
  { id: 'topik-4', name: 'Kesehatan', description: 'Topik seputar kesehatan dan medis.', createdAt: '2026-01-04T00:00:00Z' },
  { id: 'topik-5', name: 'Pendidikan', description: 'Topik seputar pendidikan dan pembelajaran.', createdAt: '2026-01-05T00:00:00Z' },
];

export const dummyProfessionals = [
  {
    id: 'prof-1',
    displayName: 'Dr. Andi Wijaya',
    username: 'andiwijaya',
    avatarUrl: 'https://i.pravatar.cc/150?img=11',
    bio: 'Peneliti dan praktisi teknologi.',
    topics: [{ id: 'topik-1', name: 'Riset' }],
    followerCount: 1240,
    postCount: 38,
  },
  {
    id: 'prof-2',
    displayName: 'Siti Rahma',
    username: 'sitirahma',
    avatarUrl: 'https://i.pravatar.cc/150?img=12',
    bio: 'Konsultan bisnis dan strategi.',
    topics: [{ id: 'topik-3', name: 'Bisnis' }],
    followerCount: 890,
    postCount: 24,
  },
  {
    id: 'prof-3',
    displayName: 'Budi Santoso',
    username: 'budisantoso',
    avatarUrl: 'https://i.pravatar.cc/150?img=13',
    bio: 'Dokter dan edukator kesehatan.',
    topics: [{ id: 'topik-4', name: 'Kesehatan' }],
    followerCount: 2100,
    postCount: 56,
  },
  {
    id: 'prof-4',
    displayName: 'Maya Lestari',
    username: 'mayalestari',
    avatarUrl: 'https://i.pravatar.cc/150?img=14',
    bio: 'Pengajar dan penulis pendidikan.',
    topics: [{ id: 'topik-5', name: 'Pendidikan' }],
    followerCount: 670,
    postCount: 19,
  },
];

export const dummyUnits = [
  {
    id: 'unit-1',
    name: 'Unit Riset Teknologi',
    description: 'Unit yang membahas perkembangan riset dan teknologi terkini.',
    owner: { displayName: 'Dr. Andi Wijaya', username: 'andiwijaya', avatarUrl: 'https://i.pravatar.cc/150?img=11' },
    topics: [{ id: 'topik-1', name: 'Riset' }, { id: 'topik-2', name: 'Teknologi' }],
    postCount: 38,
    followerCount: 1240,
  },
  {
    id: 'unit-2',
    name: 'Unit Bisnis Strategi',
    description: 'Unit yang membahas strategi dan pengembangan bisnis.',
    owner: { displayName: 'Siti Rahma', username: 'sitirahma', avatarUrl: 'https://i.pravatar.cc/150?img=12' },
    topics: [{ id: 'topik-3', name: 'Bisnis' }],
    postCount: 24,
    followerCount: 890,
  },
  {
    id: 'unit-3',
    name: 'Unit Kesehatan Masyarakat',
    description: 'Unit yang membahas isu kesehatan dan gaya hidup sehat.',
    owner: { displayName: 'Budi Santoso', username: 'budisantoso', avatarUrl: 'https://i.pravatar.cc/150?img=13' },
    topics: [{ id: 'topik-4', name: 'Kesehatan' }],
    postCount: 56,
    followerCount: 2100,
  },
  {
    id: 'unit-4',
    name: 'Unit Pendidikan Masa Depan',
    description: 'Unit yang membahas inovasi dalam dunia pendidikan.',
    owner: { displayName: 'Maya Lestari', username: 'mayalestari', avatarUrl: 'https://i.pravatar.cc/150?img=14' },
    topics: [{ id: 'topik-5', name: 'Pendidikan' }],
    postCount: 19,
    followerCount: 670,
  },
];

export const dummyPosts = [
  {
    id: 'post-1',
    title: 'Perkembangan AI dalam Riset Ilmiah',
    content: 'Artificial intelligence kini semakin banyak digunakan dalam riset ilmiah untuk mempercepat analisis data dan penemuan baru.',
    professional: { displayName: 'Dr. Andi Wijaya', username: 'andiwijaya', avatarUrl: 'https://i.pravatar.cc/40?img=12' },
    topics: [{ id: 'topik-1', name: 'Riset' }],
    thumbnailUrl: 'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600&h=400&fit=crop',
    mediaUrls: [],
    meta: [{ icon: 'clock', label: '12:34' }, { icon: 'article', label: 'Artikel' }],
    publishedAt: '2026-02-10T08:00:00Z',
    stats: { viewCount: 1234, likeCount: 87 },
  },
  {
    id: 'post-2',
    title: 'Strategi Bisnis di Era Digital',
    content: 'Bisnis perlu beradaptasi dengan transformasi digital agar tetap kompetitif di pasar global.',
    professional: { displayName: 'Siti Rahma', username: 'sitirahma', avatarUrl: 'https://i.pravatar.cc/40?img=13' },
    topics: [{ id: 'topik-3', name: 'Bisnis' }],
    thumbnailUrl: 'https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&h=400&fit=crop',
    mediaUrls: [],
    meta: [{ icon: 'clock', label: '10:20' }, { icon: 'article', label: 'Artikel' }],
    publishedAt: '2026-02-12T10:30:00Z',
    stats: { viewCount: 980, likeCount: 54 },
  },
  {
    id: 'post-3',
    title: 'Tips Menjaga Kesehatan di Musim Hujan',
    content: 'Menjaga daya tahan tubuh sangat penting saat musim hujan untuk mencegah penyakit.',
    professional: { displayName: 'Budi Santoso', username: 'budisantoso', avatarUrl: 'https://i.pravatar.cc/40?img=14' },
    topics: [{ id: 'topik-4', name: 'Kesehatan' }],
    thumbnailUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80',
    mediaUrls: [],
    meta: [{ icon: 'clock', label: '10:20' }, { icon: 'article', label: 'Artikel' }],
    publishedAt: '2026-02-14T09:15:00Z',
    stats: { viewCount: 2100, likeCount: 132 },
  },
  {
    id: 'post-4',
    title: 'Inovasi Pembelajaran Hybrid',
    content: 'Pembelajaran hybrid menggabungkan keunggulan tatap muka dan daring untuk hasil optimal.',
    professional: { displayName: 'Maya Lestari', username: 'mayalestari', avatarUrl: 'https://i.pravatar.cc/40?img=15' },
    topics: [{ id: 'topik-5', name: 'Pendidikan' }],
    thumbnailUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=600&h=400&fit=crop',
    mediaUrls: [],
    meta: [{ icon: 'clock', label: '10:20' }, { icon: 'article', label: 'Artikel' }],
    publishedAt: '2026-02-16T11:45:00Z',
    stats: { viewCount: 760, likeCount: 41 },
  },
  {
    id: 'post-5',
    title: 'Tren Teknologi 2026',
    content: 'Berbagai teknologi baru seperti AI, IoT, dan blockchain terus berkembang pesat di tahun 2026.',
    professional: { displayName: 'Dr. Andi Wijaya', username: 'andiwijaya', avatarUrl: 'https://i.pravatar.cc/40?img=12' },
    topics: [{ id: 'topik-2', name: 'Teknologi' }],
    thumbnailUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop',
    mediaUrls: [],
    meta: [{ icon: 'clock', label: '10:20' }, { icon: 'article', label: 'Artikel' }],
    publishedAt: '2026-02-18T13:00:00Z',
    stats: { viewCount: 1540, likeCount: 99 },
  },
];

export const dummyKontenUnits = [
  {
    id: 1,
    type: "video",
    duration: "22 menit",
    articleAvailable: true,
    image: "https://images.unsplash.com/photo-1504198357879-8de6ce9c097a?w=600&h=400&fit=crop",
    timeAgo: "3 minggu",
    views: "2.6k ditonton",
    votes: "786 Votes",
    title: "How To Socialize Without Feeling Drained",
    description:
      "quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    status: null,
  },
  {
    id: 2,
    type: "video",
    duration: null,
    articleAvailable: false,
    image: "https://images.unsplash.com/photo-1499951360447-b3557a6d6acb?w=600&h=400&fit=crop",
    timeAgo: "3 minggu",
    views: "2.6k ditonton",
    votes: "786 Votes",
    title: "How To Socialize Without Feeling Drained",
    description:
      "quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    status: "Sedang diskusi",
  },
  {
    id: 3,
    type: "article",
    duration: "22 menit baca",
    articleAvailable: false,
    image: "https://images.unsplash.com/photo-1486325212027-8081e485225e?w=600&h=400&fit=crop",
    timeAgo: null,
    views: null,
    votes: null,
    title: null,
    description: null,
    status: null,
  },
];

export const dummyVideoContent = {
  author: {
    name: "Amelia Jacobs",
    username: "@ameliajacobs",
    category: "Design",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  thumbnail:
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
  duration: "12:42/05:23",
  progress: 45,
  publishedAt: "12/06/2026",
  views: "1.154 ditonton",
  title: "The Science of Playing Hard To Get",
  subtitle: "Nothing is often the most important thing you can do",
  votes: 232,
  connections: "2.213 hubungan",
  preview: [
    "But when I look back at the thousands of poems I've written and the hundreds of comics I've made, one theme keeps surfacing:",
  ],
  previewHighlight: "Nothing.",
  previewBody:
    "Nothing allows me to live in the moment, and it's the pure essence of mindfulness. Blank agendas, empty canvases, and resisting the urge to hustle all strengthen the bonds of love and grease the wheels of creativity.",
  continuation:
    "The science of playing hard to get is not about manipulation — it is about giving yourself and others the space to simply be present.",
};

export const dummyArticleContent = {
  author: {
    name: "Amelia Jacobs",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80",
  },
  category: "Comics",
  timeAgo: "3 Days Ago",
  title: "The Science of Playing Hard To Get",
  subtitle: "Nothing is often the most important thing you can do",
  votes: 232,
  connections: "2.213 hubungan",
  body: [
    {
      type: "p",
      text: "But when I look back at the thousands of poems I've written and the hundreds of comics I've made, one theme keeps surfacing:",
    },
    { type: "p", text: "Nothing.", variant: "lead" },
    {
      type: "p",
      text: "Nothing allows me to live in the moment, and it's the pure essence of mindfulness. Blank agendas, empty canvases, and resisting the urge to hustle all strengthen the bonds of love and grease the wheels of creativity.",
    },
    {
      type: "p",
      text: "I'm not interested in the idea of nothing as the void to be filled or the abyss to be stared into. I'm interested in the idea of nothing as the space that makes everything else possible.",
    },
    {
      type: "p",
      text: "So I've decided to fill this blog with nothing. Not as a gimmick, but as a practice. A daily reminder that sometimes the most productive thing you can do is absolutely nothing at all.",
    },
    { type: "h2", text: "What is the Idea of Nothing?" },
    {
      type: "p",
      text: "The idea of nothing is simple: it's the space between thoughts, the pause between actions, the silence between sounds. It's the canvas before the paint, the page before the words, the moment before the decision.",
    },
    {
      type: "p",
      text: "In a world that constantly demands our attention, nothing is a radical act of resistance. It's a declaration that we are more than our productivity, more than our output, more than our achievements.",
    },
    { type: "h2", text: "How to Practice Nothing" },
    { type: "p", text: "Here is a simple framework for doing nothing:" },
    {
      type: "ul",
      items: [
        "Start by setting aside 15 minutes of doing absolutely nothing each day. No phone, no books, no podcasts.",
        "Allow boredom to exist without immediately filling it.",
        'Practice saying "no" to non-essential commitments.',
      ],
    },
    {
      type: "p",
      segments: [
        {
          text: "Twenty minutes. Go ahead. When you sit down to do nothing, resist the urge to check messages on ",
        },
        { text: "Facebook", link: true },
        { text: ", watch " },
        { text: "YouTube", link: true },
        { text: ", scroll " },
        { text: "Instagram", link: true },
        { text: ", or read an article." },
      ],
    },
    {
      type: "p",
      text: "The practice of nothing is not about laziness or apathy. It's about intentionality. It's about choosing when to act and when to rest, when to speak and when to listen, when to create and when to simply be.",
    },
  ],
  closingImage:
    "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800&q=80",
  closingText:
    "Stealing the words about nothing is not something I take lightly. Everything I have written, I have written in the margins of doing nothing — and it is precisely those margins that give the words their meaning.",
};

export const dummyTanggapan = [
  {
    id: 1,
    name: "Amelia Jacobs",
    time: "2 hari",
    preview: "Are you coming to class tomorrow...",
    avatar: "https://i.pravatar.cc/150?img=11",
    hasAvatar: true,
    topic: { id: 'topik-1', name: 'Riset' },
  },
  {
    id: 2,
    name: "Amelia Jacobs",
    time: "2 hari",
    preview: "Are you coming to class tomorrow...",
    avatar: "A",
    hasAvatar: false,
    avatarColor: "bg-pink-500",
    topic: { id: 'topik-2', name: 'Teknologi' },
  },
];

export const dummyProfessionalsConnected = [
  {
    id: 1,
    name: 'Amelia Jacbs',
    username: '@username',
    avatar: 'https://i.pravatar.cc/150?img=1',
    category: 'Riset',
    isFollowing: false,
  },
  {
    id: 2,
    name: 'Thomas Smythymen',
    username: '@username',
    avatar: 'https://i.pravatar.cc/150?img=2',
    category: 'Riset',
    isFollowing: false,
  },
  {
    id: 3,
    name: 'Isla Williams',
    username: '@username',
    avatar: 'https://i.pravatar.cc/150?img=3',
    category: 'Riset',
    isFollowing: false,
  },
  {
    id: 4,
    name: 'George Brown',
    username: '@username',
    avatar: 'https://i.pravatar.cc/150?img=4',
    category: 'Riset',
    isFollowing: false,
  },
  {
    id: 5,
    name: 'Steve Rogers',
    username: '@username',
    avatar: 'https://i.pravatar.cc/150?img=5',
    category: 'Riset',
    isFollowing: false,
  },
];

export const dummySaluran = [
  {
    id: 1,
    title: "From UI Components to Design System",
    preview: "Lorem ipsum dolor sit amet consectetur. Non massa et lacus vitae a sed in tempor a. Gravi...",
    avatars: ["https://i.pravatar.cc/150?img=1", "https://i.pravatar.cc/150?img=2", "https://i.pravatar.cc/150?img=3"],
    views: 6,
    bookmarks: 25,
  },
  {
    id: 2,
    title: "From UI Components to Design System",
    preview: "Lorem ipsum dolor sit amet consectetur. Non massa et lacus vitae a sed in tempor a. Gravi...",
    avatars: ["https://i.pravatar.cc/150?img=4", "https://i.pravatar.cc/150?img=5", "https://i.pravatar.cc/150?img=6"],
    views: 6,
    bookmarks: 25,
  },
];

export default {
  topics: dummyTopics,
  professionals: dummyProfessionals,
  units: dummyUnits,
  posts: dummyPosts,
  kontenUnits: dummyKontenUnits,
  videoContent: dummyVideoContent,
  articleContent: dummyArticleContent,
  tanggapan: dummyTanggapan,
  saluran: dummySaluran,
};
