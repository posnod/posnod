import crypto from 'node:crypto';
import { promisify } from 'node:util';
import { AuthRepository } from './auth.repository';

const scryptAsync = promisify(crypto.scrypt);
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;
const VERIFICATION_TOKEN_TTL_MS = 24 * 60 * 60 * 1000; // 24 jam
const VALID_TARGETS = new Set(['media', 'pro+']);

export class AuthError extends Error {
  statusCode: number;

  constructor(message: string, statusCode = 400) {
    super(message);
    this.name = 'AuthError';
    this.statusCode = statusCode;
  }
}

export interface RegisterInput {
  email: string;
  password: string;
  confirmPassword?: string;
  targetPreference?: 'media' | 'pro+';
}

function isDuplicateEntryError(error: unknown): boolean {
  if (!error || typeof error !== 'object') {
    return false;
  }
  const err = error as { code?: string; errno?: number; cause?: unknown };
  if (err.code === 'ER_DUP_ENTRY' || err.errno === 1062) {
    return true;
  }
  if (err.cause) {
    return isDuplicateEntryError(err.cause);
  }
  return false;
}

async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString('hex');
  const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${salt}:${derivedKey.toString('hex')}`;
}

function hashVerificationToken(rawToken: string): string {
  return crypto.createHash('sha256').update(rawToken).digest('hex');
}

export class AuthService {
  private authRepository: AuthRepository;

  constructor() {
    this.authRepository = new AuthRepository();
  }

  /**
   * Mengecek status ketersediaan email sesuai Auth Spec Posnod:
   * - Jika terdaftar -> Frontend melanjutkan ke input password
   * - Jika belum terdaftar -> Frontend memunculkan popup konfirmasi registrasi
   */
  async checkEmail(email: string) {
    // Validasi format email dasar
    if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
      throw new AuthError('Format email tidak valid', 400);
    }

    const normalizedEmail = email.trim().toLowerCase();
    const existingUser = await this.authRepository.findByEmail(normalizedEmail);

    if (existingUser) {
      return {
        email: existingUser.email,
        isRegistered: true,
        isEmailVerified: existingUser.isEmailVerified,
        hasProAccess: existingUser.hasProAccess,
      };
    }

    return {
      email: normalizedEmail,
      isRegistered: false,
    };
  }

  /**
   * Mendaftarkan pengguna baru menggunakan email dan password sesuai Auth Spec Posnod:
   * - Membuat user dengan status pending_verification dan isEmailVerified: false
   * - Membuat token verifikasi email (disimpan dalam bentuk hash SHA-256)
   * - Registrasi pengguna baru selalu diarahkan ke Media (redirectTo: 'media')
   */
  async register(input: RegisterInput) {
    const rawEmail = typeof input.email === 'string' ? input.email.trim() : '';
    if (!rawEmail || !EMAIL_REGEX.test(rawEmail)) {
      throw new AuthError('Format email tidak valid', 400);
    }

    if (typeof input.password !== 'string' || input.password.length === 0) {
      throw new AuthError('Password wajib diisi', 400);
    }

    if (input.password.length < MIN_PASSWORD_LENGTH) {
      throw new AuthError(
        `Password minimal ${MIN_PASSWORD_LENGTH} karakter`,
        400
      );
    }

    if (
      input.confirmPassword !== undefined &&
      input.password !== input.confirmPassword
    ) {
      throw new AuthError('Konfirmasi password tidak cocok', 400);
    }

    const targetPreference = input.targetPreference ?? 'media';
    if (!VALID_TARGETS.has(targetPreference)) {
      throw new AuthError('Tujuan masuk tidak valid. Pilih media atau pro+', 400);
    }

    const normalizedEmail = rawEmail.toLowerCase();
    const existingUser = await this.authRepository.findByEmail(normalizedEmail);

    if (existingUser) {
      throw new AuthError('Email sudah terdaftar. Silakan login.', 409);
    }

    const passwordHash = await hashPassword(input.password);
    const rawVerificationToken = crypto.randomBytes(32).toString('hex');
    const verificationTokenHash = hashVerificationToken(rawVerificationToken);
    const verificationExpiresAt = new Date(Date.now() + VERIFICATION_TOKEN_TTL_MS);

    let createdUser;
    try {
      createdUser = await this.authRepository.createUserWithVerification({
        email: normalizedEmail,
        passwordHash,
        targetPreference,
        verificationTokenHash,
        verificationExpiresAt,
      });
    } catch (error) {
      if (isDuplicateEntryError(error)) {
        throw new AuthError('Email sudah terdaftar. Silakan login.', 409);
      }
      throw error;
    }

    // Pengiriman email SMTP belum terkonfigurasi.
    // Token mentah hanya dicatat di log saat mode non-produksi untuk kebutuhan pengujian lokal.
    if (process.env.NODE_ENV !== 'production' && process.env.NODE_ENV !== 'test') {
      console.info(
        `[DEV] Verification token untuk ${normalizedEmail}: ${rawVerificationToken}`
      );
    }

    return {
      ...createdUser,
      // Sesuai Auth Spec: registrasi pengguna baru selalu diarahkan ke Media
      // meskipun sebelumnya memilih Pro+.
      redirectTo: 'media' as const,
    };
  }
}
