"use client";

import { useState, Suspense, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useCompleteRegister } from '@/hooks/useAuth';
import CloseIcon from '@/components/icons/system/CloseIcon';

function RegisterForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const verificationToken = searchParams?.get('verificationToken') || '';
  const verifiedEmail = searchParams?.get('email') || '';

  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState('');
  const { completeRegister, loading, error } = useCompleteRegister();

  useEffect(() => {
    if (!verifiedEmail) {
      router.replace('/');
    }
  }, [verifiedEmail, router]);

  const handleStepOne = (e) => {
    e.preventDefault();
    setFormError('');

    if (!name || !username) {
      setFormError('Nama dan Username wajib diisi');
      return;
    }

    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (password.length < 8) {
      setFormError('Password minimal 8 karakter');
      return;
    }

    if (password !== confirmPassword) {
      setFormError('Password tidak cocok');
      return;
    }

    if (!verificationToken) {
      setFormError('Sesi verifikasi tidak ditemukan. Silakan verifikasi email terlebih dahulu.');
      return;
    }

    const data = await completeRegister({ name, username, password, verificationToken });
    if (data) {
      router.push(`/Topik?email=${encodeURIComponent(verifiedEmail)}`);
    } else {
      setFormError(error || 'Registrasi gagal. Periksa kembali data Anda.');
    }
  };

  const handleClose = () => {
    router.push('/');
  };

  return (
    <div className="h-full bg-white flex items-center justify-center px-4 py-8">
      <div className="relative w-full max-w-md bg-white rounded-[28px] border border-gray-200 p-8 md:p-10 shadow-sm">
        {/* Tombol Close */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Tutup"
          className="absolute top-5 right-5 w-7 h-7 flex items-center justify-center rounded-full text-gray-500 hover:text-gray-800 transition-colors"
        >
          <CloseIcon className="w-4 h-4" />
        </button>

        {/* Judul */}
        <h1 className="text-[28px] md:text-[32px] font-medium text-gray-900 tracking-tight mb-3">
          Daftar Akun
        </h1>

        {/* Deskripsi Email */}
        <p className="text-[13px] md:text-sm text-gray-700 leading-relaxed mb-6">
          Email <span className="underline">{verifiedEmail}</span> Belum terdaftar di Posnod. Anda dapat melanjutkan untuk membuat akun baru menggunakan email ini.
        </p>

        {/* Step 1: Nama & Username */}
        {step === 1 && (
          <form onSubmit={handleStepOne} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-[14px] font-medium text-gray-900 mb-2"
              >
                Nama
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukkan namamu"
                className="w-full h-12 pl-5 pr-5 rounded-full bg-gray-50 text-[14px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-300 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="username"
                className="block text-[14px] font-medium text-gray-900 mb-2"
              >
                Username
              </label>
              <input
                type="text"
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Pilih username Anda"
                className="w-full h-12 pl-5 pr-5 rounded-full bg-gray-50 text-[14px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-300 transition-all"
              />
            </div>

            {(error || formError) && (
              <p className="text-red-500 text-[13px] mt-2">{error || formError}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-full bg-gray-900 text-white text-[14px] font-medium hover:bg-gray-800 transition-colors disabled:opacity-60"
            >
              {loading ? 'Memproses...' : 'Lanjutkan'}
            </button>
          </form>
        )}

        {/* Step 2: Password & Konfirmasi */}
        {step === 2 && (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="password"
                className="block text-[14px] font-medium text-gray-900 mb-2"
              >
                Kata sandi
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                className="w-full h-12 pl-5 pr-5 rounded-full bg-gray-50 text-[14px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-300 transition-all"
              />
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-[14px] font-medium text-gray-900 mb-2"
              >
                Konfirmasi Kata sandi
              </label>
              <input
                type={showPassword ? 'text' : 'password'}
                id="confirmPassword"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Konfirmasi kata sandi"
                className="w-full h-12 pl-5 pr-5 rounded-full bg-gray-50 text-[14px] text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-300 transition-all"
              />
            </div>

            {/* Tampilkan sandi & Minimal 8 karakter */}
            <div className="flex items-center justify-between pt-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={showPassword}
                  onChange={(e) => setShowPassword(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-gray-900 focus:ring-gray-900"
                />
                <span className="text-[13px] text-gray-600">Tampilkan sandi</span>
              </label>
              <span className="text-[12px] text-gray-400">Minimal 8 karakter</span>
            </div>

            {(error || formError) && (
              <p className="text-red-500 text-[13px] mt-2">{error || formError}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-full bg-gray-900 text-white text-[14px] font-medium hover:bg-gray-800 transition-colors disabled:opacity-60"
            >
              {loading ? 'Memproses...' : 'Lanjutkan'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterForm />
    </Suspense>
  );
}