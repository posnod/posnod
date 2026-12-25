"use client";

import { useState } from 'react';
import '@/styles/global.css';
import { useRouter } from 'next/navigation';
import Button from '@/components/foundations/Button';
import GoogleIcon from '@/components/icons/brand/GoogleIcon';
import AppleIcon from '@/components/icons/brand/AppleIcon';
import TwitterIcon from '@/components/icons/brand/TwitterIcon';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const loading = false;
  const error = null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    router.push(`/PopUp/Content?email=${encodeURIComponent(email)}`);
  };

  return (
    <form onSubmit={handleSubmit} className="h-full bg-white flex flex-col items-center justify-center px-4 py-8">

      <h1 className="text-s1 text-primary-black tracking-tight mb-8 text-center">
        Akun Posnod
      </h1>

      <div className="w-full max-w-xl mb-6">
        <label htmlFor="email" className="block text-[18px] text-primary mb-2 ml-1 font-medium">
          Email/Username
        </label>

        <Button
          as="input"
          id="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Masukkan email atau username"
          variant="ghost"
          size="md"
          radius="full"
          className="w-full h-14 px-6 rounded-xl text-md font-normal text-primary-black placeholder:text-primary-500 bg-primary-50"
        />

        {error && (
          <p className="text-error text-[14px] mt-2 ml-1">
            {error}
          </p>
        )}

        <Button
          type="submit"
          disabled={loading}
          className="w-full h-14 mt-4 rounded-xl text-md font-medium"
          variant="fill"
          size="md"
          radius="full"
        >
          Lanjutkan
        </Button>
      </div>

      <div className="w-full max-w-xl flex items-center gap-4 mt-6 mb-6">
        <div className="h-px bg-border-light flex-1"></div>
        <span className="text-[16px] text-primary-200 font-normal">Atau lanjutkan dengan</span>
        <div className="h-px bg-border-light flex-1"></div>
      </div>

      {/* Social buttons */}
      <div className="flex items-center justify-center gap-4 w-full max-w-140">
        <Button
          type="button"
          className="w-44 h-44 rounded-xl bg-primary-50 hover:bg-primary-100 flex items-center justify-center transition-colors"
          variant="ghost"
          size="md"
          radius="16"
          aria-label="Masuk dengan Google"
        >
          <GoogleIcon className="w-14 h-14" />
        </Button>

        <Button
          type="button"
          className="w-44 h-44 rounded-xl bg-primary-50 hover:bg-primary-100 flex items-center justify-center transition-colors"
          variant="ghost"
          size="md"
          radius="16"
          aria-label="Masuk dengan Apple"
        >
          <AppleIcon className="w-15 h-15" />
        </Button>

        <Button
          type="button"
          className="w-44 h-44 rounded-xl bg-primary-50 hover:bg-primary-100 flex items-center justify-center transition-colors"
          variant="ghost"
          size="md"
          radius="16"
          aria-label="Masuk dengan X"
        >
          <TwitterIcon className="w-14 h-14" />
        </Button>
      </div>
    </form>
  );
}