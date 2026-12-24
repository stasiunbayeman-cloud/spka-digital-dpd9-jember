
async function verifyOtp(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();
  if (busy) return;

  setBusy(true);
  setError('');
  setMessage('');

  try {
    const supabase = createClient();

    const { error } = await supabase.auth.verifyOtp({
      email: email.trim(),
      token: token.trim(),
      type: 'email',
    });

    if (error) {
      setError('Kode OTP salah atau sudah kedaluwarsa. Silakan coba lagi.');
      setBusy(false);
      return;
    }

    // Membuat cookie sementara selama sesi browser berlangsung.
    const secureFlag =
      window.location.protocol === 'https:' ? '; Secure' : '';

    document.cookie =
      `spka_browser_session=1; Path=/; SameSite=Lax${secureFlag}`;

    setMessage('Verifikasi berhasil. Mengalihkan ke dashboard...');

    window.location.replace('/anggota/dashboard');
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : 'Terjadi kesalahan saat memverifikasi OTP.'
    );
    setBusy(false);
  }
}
