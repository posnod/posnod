// Backend dinonaktifkan sementara.
// const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// async function request(path, options = {}) {
//   let res;

//   try {
//     res = await fetch(`${API_BASE}${path}`, {
//       ...options,
//       headers: {
//         'Content-Type': 'application/json',
//         ...options.headers,
//       },
//     });
//   } catch (cause) {
//     const err = new Error('Tidak dapat terhubung ke server. Periksa koneksi atau coba lagi.');
//     err.status = 0;
//     err.cause = cause;
//     throw err;
//   }

//   if (!res.ok) {
//     let message = 'Terjadi kesalahan pada server';
//     try {
//       const body = await res.json();
//       message = body.message || body.error || message;
//     } catch (_) {
//     }
//     const err = new Error(message);
//     err.status = res.status;
//     throw err;
//   }

//   return res.json().catch(() => null);
// }

export const authApi = {
  // checkEmail: (email) =>
  //   request('/api/auth/posnod-email', {
  //     method: 'POST',
  //     body: JSON.stringify({ email }),
  //   }),

  // requestOtp: (email) =>
  //   request('/api/auth/posnod-otp-request', {
  //     method: 'POST',
  //     body: JSON.stringify({ email }),
  //   }),

  // verifyOtp: (email, otp) =>
  //   request('/api/auth/posnod-otp-verify', {
  //     method: 'POST',
  //     body: JSON.stringify({ email, otp }),
  //   }),

  // register: (payload) =>
  //   request('/api/auth/posnod-register', {
  //     method: 'POST',
  //     body: JSON.stringify(payload),
  //   }),

  // saveTopics: (payload) =>
  //   request('/api/auth/posnod-topic', {
  //     method: 'POST',
  //     body: JSON.stringify(payload),
  //   }),
};