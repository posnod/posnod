"use client";

import { useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Button from '@/components/foundations/Button';
import { useSaveTopics } from '@/hooks/useAuth';
import IconRiset from '@/components/icons/topik/IconRiset';
import IconSpiritualitas from '@/components/icons/topik/IconSpiritualitas';
import IconBisnis from '@/components/icons/topik/IconBisnis';
import IconLingkungan from '@/components/icons/topik/IconLingkungan';
import IconBahasa from '@/components/icons/topik/IconBahasa';
import IconTeknologi from '@/components/icons/topik/IconTeknologi';
import IconMatematika from '@/components/icons/topik/IconMatematika';
import IconSosial from '@/components/icons/topik/IconSosial';
import IconFilsafat from '@/components/icons/topik/Iconfilsafat';
import IconKesehatan from '@/components/icons/topik/IconKesehatan';
import IconRekayasa from '@/components/icons/topik/IconRekayasa';
import IconHukum from '@/components/icons/topik/IconHukum';
import IconPsikologi from '@/components/icons/topik/IconPsikologi';
import IconKreatif from '@/components/icons/topik/IconKreatif';
import IconDesain from '@/components/icons/topik/IconDesain';
import IconPendidikan from '@/components/icons/topik/IconPendidikan';
import CloseIcon from '@/components/icons/system/CloseIcon';

export default function TopicSelectionPage() {
  return (
    <Suspense fallback={null}>
      <TopicSelectionForm />
    </Suspense>
  );
}

function TopicSelectionForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get('email') || '';

  const [selectedTopics, setSelectedTopics] = useState([]);
  const [formError, setFormError] = useState('');
  const { saveTopics, loading, error } = useSaveTopics();

  const topics = [
    { label: 'Riset', icon: IconRiset },
    { label: 'Spiritualitas', icon: IconSpiritualitas },
    { label: 'Bisnis', icon: IconBisnis },
    { label: 'Lingkungan', icon: IconLingkungan },
    { label: 'Bahasa', icon: IconBahasa },
    { label: 'Teknologi', icon: IconTeknologi },
    { label: 'Matematika', icon: IconMatematika },
    { label: 'Sosial', icon: IconSosial },
    { label: 'Filsafat', icon: IconFilsafat },
    { label: 'Kesehatan', icon: IconKesehatan },
    { label: 'Rekayasa', icon: IconRekayasa },
    { label: 'Hukum', icon: IconHukum },
    { label: 'Psikologi', icon: IconPsikologi },
    { label: 'Kreatif', icon: IconKreatif },
    { label: 'Desain', icon: IconDesain },
    { label: 'Pendidikan', icon: IconPendidikan },
  ];

  const toggleTopic = (label) => {
    setFormError('');
    setSelectedTopics((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selectedTopics.length === 0) {
      setFormError('Pilih minimal satu topik untuk melanjutkan');
      return;
    }

    if (!email) {
      setFormError('Email tidak ditemukan. Silakan mulai dari halaman autentikasi.');
      return;
    }

    const data = await saveTopics({ email, topics: selectedTopics });
    if (data) {
      router.push('/');
    }
  };

  const handleClose = () => {
    router.back();
  };

  const message = formError || error;

  return (
    <div className="h-full bg-white flex items-center justify-center px-4 py-8">
      <div className="relative w-full max-w-xl radius-32 border border-medium bg-white p-8 md:p-10">
        {/* Tombol Close */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Tutup"
          className="absolute top-5 right-5 w-7 h-7 flex items-center justify-center rounded-full text-secondary hover:text-primary transition-colors"
        >
          <CloseIcon className="w-4 h-4" />
        </button>

        {/* Judul */}
        <h1 className="text-d2 text-primary tracking-tight mb-3">
          Pilih Topik
        </h1>

        {/* Deskripsi Email */}
        <p className="text-body-sm text-secondary leading-relaxed mb-6">
          Email <span className="underline text-primary">{email || '-'}</span> Belum
          terdaftar di Posnod. Anda dapat melanjutkan untuk membuat akun baru
          menggunakan email ini.
        </p>

        {/* Grid Pilihan Topik */}
        <div className="grid grid-cols-3 gap-2.5 md:gap-3 mb-6">
          {topics.map((topic) => {
            const isSelected = selectedTopics.includes(topic.label);
            const Icon = topic.icon;

            return (
              <button
                key={topic.label}
                type="button"
                onClick={() => toggleTopic(topic.label)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-2.5 text-body-sm transition-colors ${
                  isSelected
                    ? 'bg-primary text-white'
                    : 'bg-gray-50 text-primary hover:bg-gray-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="truncate">{topic.label}</span>
              </button>
            );
          })}
        </div>

        {/* Pesan Error */}
        {message && (
          <p className="text-error text-body-sm mb-4">{message}</p>
        )}

        {/* Tombol Lanjutkan */}
        <Button
          type="submit"
          onClick={handleSubmit}
          disabled={loading}
          className="w-full h-12 rounded-full"
          variant="fill"
          size="sm"
          radius="full"
        >
          {loading ? 'Memproses...' : 'Lanjutkan'}
        </Button>
      </div>
    </div>
  );
}