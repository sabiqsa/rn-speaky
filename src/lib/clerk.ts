import { isClerkAPIResponseError } from '@clerk/expo';

export const GENERIC_AUTH_ERROR = 'Terjadi kesalahan. Silakan coba lagi.';

// Clerk only sends its messages in English, so the common ones are translated here by their code.
const AUTH_ERRORS: Record<string, string> = {
  form_code_incorrect: 'Kode verifikasi salah. Periksa kembali, lalu coba lagi.',
  form_identifier_exists: 'Email ini sudah terdaftar. Silakan masuk.',
  form_identifier_not_found: 'Akun dengan email ini tidak ditemukan. Silakan daftar terlebih dahulu.',
  form_param_format_invalid: 'Format email tidak valid.',
  form_param_nil: 'Semua kolom wajib diisi.',
  form_password_length_too_short: 'Kata sandi terlalu pendek. Gunakan minimal 8 karakter.',
  form_password_pwned: 'Kata sandi ini pernah bocor di internet. Gunakan kata sandi lain.',
  too_many_requests: 'Terlalu banyak percobaan. Tunggu sebentar, lalu coba lagi.',
  verification_expired: 'Kode verifikasi sudah kedaluwarsa. Silakan minta kode baru.',
  verification_failed: 'Terlalu banyak percobaan yang salah. Silakan minta kode baru.',
};

/** Turns an error from Clerk into text that can be shown to the user. */
export function getAuthErrorMessage(error: unknown) {
  const code = isClerkAPIResponseError(error) ? error.errors[0]?.code : undefined;
  if (code && !AUTH_ERRORS[code]) {
    console.warn('No translation for this Clerk error:', code);
  }
  return (code && AUTH_ERRORS[code]) || GENERIC_AUTH_ERROR;
}
