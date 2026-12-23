"use client";

import { useState } from 'react';
import '@/styles/global.css';
// import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Button from '@/components/foundations/Button';
import GoogleIcon from '@/components/icons/brand/GoogleIcon';
import AppleIcon from '@/components/icons/brand/AppleIcon';
import TwitterIcon from '@/components/icons/brand/TwitterIcon';
// import { useCheckEmail } from '@/hooks/useAuth';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  // const { checkEmail, loading, error } = useCheckEmail();
  const loading = false;
  const error = null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    // const data = await checkEmail(email);
    // if (data) {
      router.push(`/Verification?email=${encodeURIComponent(email)}`);
    // }
  };

  return (
    <form onSubmit={handleSubmit} className="h-full bg-white flex flex-col items-center justify-center px-4 py-8">
      <h1 className="text-d2 text-primary tracking-tight mb-12 text-center">
        Akun Posnod
      </h1>

      <div className="w-full max-w-md mb-8">
        <label htmlFor="email" className="block text-body-base text-primary mb-3 ml-1 font-medium">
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
          className="w-full h-14 px-6 rounded-full"
        />
        {error && (
          <p className="text-error text-body-sm mt-2 ml-1">
            {error}
          </p>
        )}
        <Button
          type="submit"
          disabled={loading}
          className="w-full h-14 mt-4 rounded-full"
          variant="fill"
          size="md"
          radius="full"
        >
          Lanjutkan
        </Button>
      </div>

      <div className="w-full max-w-md flex items-center gap-4 mb-8">
        <div className="h-px bg-border-light flex-1"></div>
        <span className="text-body-sm text-secondary font-medium">Atau lanjutkan dengan</span>
        <div className="h-px bg-border-light flex-1"></div>
      </div>

      <div className="flex items-center gap-4 w-full max-w-md">
        <Button type="button" className="flex-1 aspect-square" variant="ghost" size="md" radius="16">
          <GoogleIcon className="w-12 h-12" />
        </Button>

        <Button type="button" className="flex-1 aspect-square" variant="ghost" size="md" radius="16">
          <AppleIcon className="w-12 h-12" />
        </Button>

        {/* X / Twitter */}
        <Button type="button" className="flex-1 aspect-square" variant="ghost" size="md" radius="16">
          <TwitterIcon className="w-12 h-12" />
        </Button>
      </div>

    </form>
  );
}
