import type { Experience } from '@/components/experience-card';

/**
 * MVP öncesi mock veri. Faz 0/1'de Supabase'e taşınacak.
 * Görseller picsum.photos (deterministic seed) — gerçek lansmanda Cloudinary.
 */
const img = (seed: string) => `https://picsum.photos/seed/${seed}/800/1000`;

export const featured: Experience[] = [
  {
    id: 'f1',
    title: 'Çamura el atalım',
    category: 'Seramik · Atölye',
    area: 'Kadıköy',
    when: 'Cuma 19:00',
    price: '850₺ / kafa başı',
    matchScore: 96,
    imageUri: img('olta-pottery-1'),
  },
  {
    id: 'f2',
    title: 'Boğazda gün batımı yelken',
    category: 'Doğa · Sosyal',
    area: 'Bebek',
    when: 'Cumartesi 18:30',
    price: '1.200₺',
    matchScore: 88,
    imageUri: img('olta-sail-2'),
  },
  {
    id: 'f3',
    title: 'Stand-up gecesi · Hiranur',
    category: 'Sahne',
    area: 'Beyoğlu',
    when: 'Pazar 21:00',
    price: '450₺',
    matchScore: 79,
    imageUri: img('olta-standup-3'),
  },
];

export const forYou: Experience[] = [
  {
    id: 'y1',
    title: 'Reformer Pilates · ilk seans',
    category: 'Pilates · Sağlık',
    area: 'Nişantaşı',
    when: 'Hafta içi her gün',
    price: '600₺',
    matchScore: 93,
    imageUri: img('olta-pilates-4'),
  },
  {
    id: 'y2',
    title: 'Şile kıyısı doğa yürüyüşü',
    category: 'Doğa · Grup',
    area: 'Şile',
    when: 'Pazar 09:00',
    price: '550₺',
    matchScore: 91,
    imageUri: img('olta-hike-5'),
  },
  {
    id: 'y3',
    title: 'İtalyan ev yemekleri · küçük grup',
    category: 'Yemek · Atölye',
    area: 'Cihangir',
    when: 'Çarşamba 19:00',
    price: '1.450₺',
    matchScore: 84,
    imageUri: img('olta-pasta-6'),
  },
];

export const nearby: Experience[] = [
  {
    id: 'n1',
    title: 'Mahalle kahvecisinde demleme dersi',
    category: 'Kahve',
    area: '500m uzakta',
    when: 'Bugün 16:00',
    price: '350₺',
    matchScore: 72,
    imageUri: img('olta-coffee-7'),
  },
  {
    id: 'n2',
    title: 'Rooftop akustik · küçük buluşma',
    category: 'Müzik',
    area: '1.2km uzakta',
    when: 'Bu akşam 21:00',
    price: '700₺',
    imageUri: img('olta-rooftop-8'),
  },
  {
    id: 'n3',
    title: 'Kapalıçarşı fotoğraf turu',
    category: 'Foto · Şehir',
    area: '2km uzakta',
    when: 'Cumartesi 11:00',
    price: '650₺',
    matchScore: 67,
    imageUri: img('olta-photo-9'),
  },
];
