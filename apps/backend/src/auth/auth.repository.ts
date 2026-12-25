import crypto from 'node:crypto';
import { eq } from 'drizzle-orm';
import db from '../db/index';
import { users, emailVerifications, User } from '../db/schema';

export interface CreateUserWithVerificationInput {
  email: string;
  passwordHash: string;
  targetPreference: 'media' | 'pro+';
  verificationTokenHash: string;
  verificationExpiresAt: Date;
}

export class AuthRepository {
  /**
   * Mencari user berdasarkan alamat email
   */
  async findByEmail(email: string): Promise<User | null> {
    const result = await db
      .select()
      .from(users)
      .where(eq(users.email, email))
      .limit(1);

    return result[0] ?? null;
  }

  /**
   * Membuat user baru beserta token verifikasi email secara atomik (transaksi)
   */
  async createUserWithVerification(input: CreateUserWithVerificationInput) {
    const userId = crypto.randomUUID();
    const verificationId = crypto.randomUUID();

    await db.transaction(async (tx) => {
      await tx.insert(users).values({
        id: userId,
        email: input.email,
        password: input.passwordHash,
        isEmailVerified: false,
        status: 'pending_verification',
        hasProAccess: false,
        targetPreference: input.targetPreference,
      });

      await tx.insert(emailVerifications).values({
        id: verificationId,
        userId,
        token: input.verificationTokenHash,
        expiresAt: input.verificationExpiresAt,
      });
    });

    return {
      id: userId,
      email: input.email,
      isEmailVerified: false,
      status: 'pending_verification' as const,
      hasProAccess: false,
      targetPreference: input.targetPreference,
    };
  }
}
