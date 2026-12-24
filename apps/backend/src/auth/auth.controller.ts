import { Request, Response } from 'express';
import { AuthError, AuthService } from './auth.service';

export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  /**
   * Endpoint handler untuk POST /api/auth/check-email
   */
  checkEmail = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email } = req.body ?? {};

      if (!email) {
        res.status(400).json({
          success: false,
          message: 'Email wajib diisi',
        });
        return;
      }

      const result = await this.authService.checkEmail(email);

      res.status(200).json({
        success: true,
        message: result.isRegistered
          ? 'Email sudah terdaftar. Silakan masukkan password.'
          : 'Email belum terdaftar. Silakan lanjutkan pendaftaran.',
        data: result,
      });
    } catch (error: unknown) {
      const statusCode = error instanceof AuthError ? error.statusCode : 400;
      const message =
        error instanceof Error
          ? error.message
          : 'Terjadi kesalahan saat memeriksa email';

      res.status(statusCode).json({
        success: false,
        message,
      });
    }
  };

  /**
   * Endpoint handler untuk POST /api/auth/register
   */
  register = async (req: Request, res: Response): Promise<void> => {
    try {
      const { email, password, confirmPassword, targetPreference } =
        req.body ?? {};

      if (!email) {
        res.status(400).json({
          success: false,
          message: 'Email wajib diisi',
        });
        return;
      }

      if (!password) {
        res.status(400).json({
          success: false,
          message: 'Password wajib diisi',
        });
        return;
      }

      const result = await this.authService.register({
        email,
        password,
        confirmPassword,
        targetPreference,
      });

      res.status(201).json({
        success: true,
        message: `Registrasi berhasil. Silakan verifikasi email yang sudah dikirim ke: ${result.email}`,
        data: result,
      });
    } catch (error: unknown) {
      if (error instanceof AuthError) {
        res.status(error.statusCode).json({
          success: false,
          message: error.message,
        });
        return;
      }

      console.error('[AuthController.register] Unexpected error:', error);
      res.status(500).json({
        success: false,
        message: 'Terjadi kesalahan pada server saat melakukan registrasi',
      });
    }
  };
}
