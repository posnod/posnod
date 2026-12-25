import { useState } from 'react';
// import { authApi } from '@/lib/api';

function getErrorMessage(err, fallback) {
  return err instanceof Error && err.message ? err.message : fallback;
}

// Backend dinonaktifkan sementara.
// Setiap pemanggilan API di-comment dan diganti data mock
// agar alur UI tetap dapat dijalankan tanpa server.

export function useCheckEmail() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const checkEmail = async (email) => {
    setLoading(true);
    setError(null);
    try {
      // const data = await authApi.checkEmail(email);
      // return data;
      return { email, exists: false, action: 'register' };
    } catch (err) {
      setError(getErrorMessage(err, 'Gagal memeriksa email'));
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { checkEmail, loading, error };
}

export function useRequestOtp() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const requestOtp = async (email) => {
    setLoading(true);
    setError(null);
    try {
      // const data = await authApi.requestOtp(email);
      // return data;
      return { message: 'OTP terkirim (mock)', expiresIn: 42 };
    } catch (err) {
      setError(getErrorMessage(err, 'Gagal mengirim OTP'));
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { requestOtp, loading, error };
}

export function useVerifyOtp() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const verifyOtp = async (email, otp) => {
    setLoading(true);
    setError(null);
    try {
      // const data = await authApi.verifyOtp(email, otp);
      // return data;
      return { verified: true, action: 'register', token: 'mock-verification-token' };
    } catch (err) {
      setError(getErrorMessage(err, 'Gagal verifikasi OTP'));
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { verifyOtp, loading, error };
}

export function useCompleteRegister() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const completeRegister = async (payload) => {
    setLoading(true);
    setError(null);
    try {
      // const data = await authApi.register(payload);
      // return data;
      return { message: 'Registrasi berhasil (mock)', userId: 'mock-user-id', token: 'mock-auth-token' };
    } catch (err) {
      setError(getErrorMessage(err, 'Gagal mendaftarkan akun'));
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { completeRegister, loading, error };
}

export function useSaveTopics() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const saveTopics = async (payload) => {
    setLoading(true);
    setError(null);
    try {
      // const data = await authApi.saveTopics(payload);
      // return data;
      return { message: 'Topik disimpan (mock)', topics: payload?.topics ?? [] };
    } catch (err) {
      setError(getErrorMessage(err, 'Gagal menyimpan pilihan topik'));
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { saveTopics, loading, error };
}