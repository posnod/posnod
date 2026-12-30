import { describe, it, expect, beforeEach, afterAll } from '@jest/globals';
import request from 'supertest';
import { inArray } from 'drizzle-orm';
import app from '../src/app';
import { AuthService } from '../src/auth/auth.service';
import db from '../src/db/index';
import { users } from '../src/db/schema';

describe('Auth Module Unit & Integration Tests', () => {
  const createdEmails: string[] = [];

  afterAll(async () => {
    if (createdEmails.length > 0) {
      await db.delete(users).where(inArray(users.email, createdEmails));
    }
  });

  describe('AuthService - checkEmail', () => {
    let authService: AuthService;

    beforeEach(() => {
      authService = new AuthService();
    });

    it('harus melempar error jika format email tidak valid', async () => {
      await expect(authService.checkEmail('bukan-email')).rejects.toThrow(
        'Format email tidak valid'
      );
    });

    it('harus mengembalikan isRegistered: false jika email belum terdaftar', async () => {
      // Gunakan email random yang pasti belum ada di database
      const randomEmail = `unregistered_${Date.now()}@posnod.com`;
      const result = await authService.checkEmail(randomEmail);

      expect(result).toHaveProperty('email', randomEmail);
      expect(result).toHaveProperty('isRegistered', false);
    });
  });

  describe('AuthService - register', () => {
    let authService: AuthService;

    beforeEach(() => {
      authService = new AuthService();
    });

    it('harus melempar error jika format email tidak valid', async () => {
      await expect(
        authService.register({ email: 'bukan-email', password: 'password123' })
      ).rejects.toThrow('Format email tidak valid');
    });

    it('harus melempar error jika password kurang dari 8 karakter', async () => {
      await expect(
        authService.register({ email: 'baru@posnod.com', password: '123' })
      ).rejects.toThrow('Password minimal 8 karakter');
    });

    it('harus melempar error jika konfirmasi password tidak cocok', async () => {
      await expect(
        authService.register({
          email: 'baru@posnod.com',
          password: 'password123',
          confirmPassword: 'password456',
        })
      ).rejects.toThrow('Konfirmasi password tidak cocok');
    });

    it('harus melempar error jika targetPreference tidak valid', async () => {
      await expect(
        authService.register({
          email: 'baru@posnod.com',
          password: 'password123',
          targetPreference: 'invalid' as 'media',
        })
      ).rejects.toThrow('Tujuan masuk tidak valid');
    });
  });

  describe('API Endpoint - POST /api/auth/check-email', () => {
    it('harus mengembalikan 400 jika email kosong', async () => {
      const response = await request(app)
        .post('/api/auth/check-email')
        .send({});

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('message', 'Email wajib diisi');
    });

    it('harus mengembalikan 400 jika format email tidak valid', async () => {
      const response = await request(app)
        .post('/api/auth/check-email')
        .send({ email: 'salah-format' });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('success', false);
      expect(response.body.message).toContain('Format email tidak valid');
    });

    it('harus mengembalikan 200 dan data isRegistered: false jika email belum terdaftar', async () => {
      const randomEmail = `test_${Date.now()}@posnod.com`;
      const response = await request(app)
        .post('/api/auth/check-email')
        .send({ email: randomEmail });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('success', true);
      expect(response.body.data).toHaveProperty('email', randomEmail);
      expect(response.body.data).toHaveProperty('isRegistered', false);
    });
  });

  describe('API Endpoint - POST /api/auth/register', () => {
    it('harus mengembalikan 400 jika email kosong', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({ password: 'password123' });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('message', 'Email wajib diisi');
    });

    it('harus mengembalikan 400 jika password kosong', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({ email: 'newuser@posnod.com' });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('success', false);
      expect(response.body).toHaveProperty('message', 'Password wajib diisi');
    });

    it('harus mengembalikan 400 jika password kurang dari 8 karakter', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({ email: 'newuser@posnod.com', password: 'short' });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('success', false);
      expect(response.body.message).toContain('Password minimal 8 karakter');
    });

    it('harus mengembalikan 201 saat registrasi berhasil dan 409 jika didaftarkan ulang', async () => {
      const randomEmail = `reg_${Date.now()}@posnod.com`;
      createdEmails.push(randomEmail);

      const firstResponse = await request(app)
        .post('/api/auth/register')
        .send({
          email: randomEmail.toUpperCase(),
          password: 'password123',
          confirmPassword: 'password123',
          targetPreference: 'pro+',
        });

      expect(firstResponse.status).toBe(201);
      expect(firstResponse.body).toHaveProperty('success', true);
      expect(firstResponse.body.message).toContain(randomEmail);
      expect(firstResponse.body.data).toHaveProperty('id');
      expect(firstResponse.body.data).toHaveProperty('email', randomEmail);
      expect(firstResponse.body.data).toHaveProperty('isEmailVerified', false);
      expect(firstResponse.body.data).toHaveProperty(
        'status',
        'pending_verification'
      );
      expect(firstResponse.body.data).toHaveProperty('hasProAccess', false);
      expect(firstResponse.body.data).toHaveProperty(
        'targetPreference',
        'pro+'
      );
      expect(firstResponse.body.data).toHaveProperty('redirectTo', 'media');
      expect(firstResponse.body.data).not.toHaveProperty('password');

      const checkResponse = await request(app)
        .post('/api/auth/check-email')
        .send({ email: randomEmail });
      expect(checkResponse.status).toBe(200);
      expect(checkResponse.body.data).toHaveProperty('isRegistered', true);

      const duplicateResponse = await request(app)
        .post('/api/auth/register')
        .send({
          email: randomEmail,
          password: 'password123',
        });

      expect(duplicateResponse.status).toBe(409);
      expect(duplicateResponse.body).toHaveProperty('success', false);
    });
  });
});
