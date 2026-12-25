"use client";

import { useEffect, useRef, useState, Suspense } from "react";
import Button from "@/components/foundations/Button";
import Card from "@/app/PopUp/Card/page";
import { useRequestOtp, useVerifyOtp, useCompleteRegister } from "@/hooks/useAuth";
import { useRouter, useSearchParams } from "next/navigation";

import IconRiset from "@/components/icons/topik/IconRiset";
import IconSpiritualitas from "@/components/icons/topik/IconSpiritualitas";
import IconBisnis from "@/components/icons/topik/IconBisnis";
import IconLingkungan from "@/components/icons/topik/IconLingkungan";
import IconBahasa from "@/components/icons/topik/IconBahasa";
import IconTeknologi from "@/components/icons/topik/IconTeknologi";
import IconMatematika from "@/components/icons/topik/IconMatematika";
import IconSosial from "@/components/icons/topik/IconSosial";
import IconFilsafat from "@/components/icons/topik/Iconfilsafat";
import IconKesehatan from "@/components/icons/topik/IconKesehatan";
import IconRekayasa from "@/components/icons/topik/IconRekayasa";
import IconHukum from "@/components/icons/topik/IconHukum";
import IconPsikologi from "@/components/icons/topik/IconPsikologi";
import IconKreatif from "@/components/icons/topik/IconKreatif";
import IconDesain from "@/components/icons/topik/IconDesain";
import IconPendidikan from "@/components/icons/topik/IconPendidikan";
import CloseIcon from "@/components/icons/system/CloseIcon";


function ContentPopup({ email = "", onClose }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const verifiedEmail = searchParams?.get("email") || email || "";
  const verificationToken = searchParams?.get("verificationToken") || "";

  const { requestOtp, loading: requesting, error: requestError } = useRequestOtp();
  const { verifyOtp, loading: verifying, error: verifyError } = useVerifyOtp();
  const { completeRegister, loading: registering, error: registerError } = useCompleteRegister();

  /* OTP state */
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [countdown, setCountdown] = useState(42);
  const [canResend, setCanResend] = useState(false);
  const [statusError, setStatusError] = useState("");
  const inputRefs = useRef([]);

  /* Register state */
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formError, setFormError] = useState("");
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const isRegister = Boolean(verificationToken);

  /* Effects */
  useEffect(() => {
    if (!isRegister && email) requestOtp(email);
  }, [email, isRegister]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (isRegister) return;
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          setCanResend(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isRegister]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${mins}.${secs}`;
  };

  /* OTP handlers */
  const handleChange = (index, value) => {
    if (value.length > 1) return;
    if (value && !/^\d$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    if (value && index < 5) inputRefs.current[index + 1]?.focus();
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d+$/.test(pastedData)) return;
    const newOtp = [...otp];
    pastedData.split("").forEach((char, i) => {
      if (i < 6) newOtp[i] = char;
    });
    setOtp(newOtp);
    inputRefs.current[Math.min(pastedData.length, 5)]?.focus();
  };

  const handleResend = async () => {
    if (!canResend || requesting) return;
    const data = await requestOtp(email);
    if (!data) return;
    setCountdown(Number(data.expiresIn) || 42);
    setCanResend(false);
    setOtp(["", "", "", "", "", ""]);
    setStatusError("");
    inputRefs.current[0]?.focus();
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length !== 6 || verifying) return;
    const data = await verifyOtp(email, code);
    if (!data) return;
    if (data.verified === false) {
      setStatusError("Kode OTP tidak valid. Silakan coba lagi.");
      return;
    }
    if (data.action === "register") {
      if (!data.token) {
        setStatusError("Token verifikasi tidak diterima. Silakan minta kode baru.");
        return;
      }
      router.push(
        `/PopUp/Content?email=${encodeURIComponent(email)}&verificationToken=${encodeURIComponent(data.token)}`
      );
      return;
    }
    router.push("/");
  };

  /* Register handlers */
  const handleStepOne = (e) => {
    e.preventDefault();
    setFormError("");
    if (!name || !username) {
      setFormError("Nama dan Username wajib diisi");
      return;
    }
    setStep(2);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError("");
    if (password.length < 8) {
      setFormError("Password minimal 8 karakter");
      return;
    }
    if (password !== confirmPassword) {
      setFormError("Password tidak cocok");
      return;
    }
    if (!verificationToken) {
      setFormError("Sesi verifikasi tidak ditemukan. Silakan verifikasi email terlebih dahulu.");
      return;
    }
    const data = await completeRegister({ name, username, password, verificationToken });
    if (data) {
      setStep(3);
    } else {
      setFormError(registerError || "Registrasi gagal. Periksa kembali data Anda.");
    }
  };

  const toggleTopic = (id) =>
    setSelectedTopics((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );

  const handleFinishTopics = async () => {
    if (selectedTopics.length === 0 || submitting) return;
    setSubmitting(true);
    // TODO: ganti dengan API
    // await saveTopics({ email: verifiedEmail, topics: selectedTopics });
    setSubmitting(false);
    router.push("/");
  };

  const handleClose = () => {
    if (onClose) onClose();
    else router.push("/");
  };

  const errorMessage = statusError || verifyError || requestError;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white px-4 py-8 overflow-y-auto">
      <Card className={isRegister ? "max-w-lg" : ""}>
        {/* Close icon — Icon 24px, primary-black (PDF) */}
        <button
          type="button"
          onClick={handleClose}
          aria-label="Tutup"
          className="absolute top-6 right-6 w-7 h-7 flex items-center justify-center rounded-full text-primary-black hover:text-primary-600 transition-colors"
        >
          <CloseIcon className="w-6 h-6" />
        </button>

        {/* VERIFIKASI EMAIL */}
        {!isRegister ? (
          <>
            <h1 className="text-h1 text-primary-black mb-4">
              Verifikasi Email
            </h1>
            <p className="text-lg text-primary mb-8">
              Kami telah mengirimkan kode verifikasi ke{" "}
              <span className="underline">{verifiedEmail || email}</span>.
            </p>

            <p className="text-lg text-primary mb-5">
              Konfirmasi Kode OTP
            </p>

            <div className="flex items-center justify-center gap-2 md:gap-3 mb-8">
              {otp.map((digit, index) => (
                <Button
                  key={index}
                  as="input"
                  ref={(el) => (inputRefs.current[index] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  onPaste={handlePaste}
                  placeholder="0"
                  aria-label={`Digit OTP ${index + 1}`}
                  variant="ghost"
                  size="md"
                  radius="full"
                  className="p-0! w-13.5 h-13.5 rounded-3xl bg-gray-200 text-center text-lg leading-none text-primary placeholder:text-primary-500 focus:outline-none"
                />
              ))}
            </div>

            <p className="text-sm text-secondary">
              Tidak menerima kode?{" "}
              {canResend ? (
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-primary hover:text-secondary"
                  disabled={requesting}
                >
                  Kirim ulang
                </button>
              ) : (
                <span className="text-primary">
                  Kirim ulang dalam {formatTime(countdown)}
                </span>
              )}
            </p>

            <div className="min-h-5 mb-4">
              {errorMessage && (
                <p className="text-sm text-error">{errorMessage}</p>
              )}
            </div>

            <Button
              type="button"
              variant="fill"
              size="md"
              radius="full"
              onClick={handleVerify}
              disabled={otp.join("").length !== 6 || verifying}
              className="w-full h-13.5 rounded-full text-md font-medium"
            >
              {verifying ? "Memverifikasi..." : "Lanjutkan"}
            </Button>
          </>
        ) : (
          <>
            {/* DAFTAR AKUN */}
            {step !== 3 && (
              <>
                <h1 className="text-h1 text-primary mb-3">
                  Daftar Akun
                </h1>
                <p className="text-md text-primary leading-relaxed mb-6">
                  Email <span className="underline">{verifiedEmail}</span> Belum terdaftar di
                  Posnod. Anda dapat melanjutkan untuk membuat akun baru menggunakan email ini.
                </p>
              </>
            )}

            {/* Nama & Username */}
            {step === 1 && (
              <form onSubmit={handleStepOne} className="space-y-4">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-md text-primary mb-2"
                  >
                    Nama
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Masukkan namamu"
                    className="w-full h-13.5 px-5 rounded-xl bg-gray-200 text-md text-primary placeholder:text-secondary focus:outline-none focus:ring-1 focus:ring-primary-200 transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="username"
                    className="block text-md text-primary mb-2"
                  >
                    Username
                  </label>
                  <input
                    type="text"
                    id="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Pilih username Anda"
                    className="w-full h-13.5 px-5 rounded-full bg-gray-200 text-md text-primary placeholder:text-secondary focus:outline-none focus:ring-1 focus:ring-primary-200 transition-all"
                  />
                </div>
                {(registerError || formError) && (
                  <p className="text-error text-sm mt-2">{registerError || formError}</p>
                )}
                <Button
                  type="submit"
                  disabled={registering}
                  variant="fill"
                  size="md"
                  radius="full"
                  className="w-full h-13.5 rounded-full text-md"
                >
                  {registering ? "Memproses..." : "Lanjutkan"}
                </Button>
              </form>
            )}

            {/* Kata Sandi */}
            {step === 2 && (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label
                    htmlFor="password"
                    className="block text-md text-primary mb-2"
                  >
                    Kata sandi
                  </label>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan kata sandi"
                    className="w-full h-13.5 px-5 rounded-full bg-gray-200 text-md text-primary placeholder:text-secondary focus:outline-none focus:ring-1 focus:ring-primary-200 transition-all"
                  />
                </div>
                <div>
                  <label
                    htmlFor="confirmPassword"
                    className="block text-md text-primary mb-2"
                  >
                    Konfirmasi Kata sandi
                  </label>
                  <input
                    type={showPassword ? "text" : "password"}
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Konfirmasi kata sandi"
                    className="w-full h-13.5 px-5 rounded-xl bg-gray-200 text-md text-primary placeholder:text-secondary focus:outline-none focus:ring-1 focus:ring-primary-200 transition-all"
                  />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={showPassword}
                      onChange={(e) => setShowPassword(e.target.checked)}
                      className="w-4 h-4 rounded border-medium text-primary focus:ring-primary-600"
                    />
                    <span className="text-sm text-primary">
                      Tampilkan sandi
                    </span>
                  </label>
                  <span className="text-sm text-primary">
                    Minimal 8 karakter
                  </span>
                </div>
                {(registerError || formError) && (
                  <p className="text-error text-sm mt-2">{registerError || formError}</p>
                )}
                <Button
                  type="submit"
                  disabled={registering}
                  variant="fill"
                  size="md"
                  radius="full"
                  className="w-full h-13.5 rounded-xl text-md"
                >
                  {registering ? "Memproses..." : "Lanjutkan"}
                </Button>
              </form>
            )}

            {/* Pilih Topik */}
            {step === 3 && (
              <div>
                <h1 className="text-h1 text-primary mb-3">
                  Pilih Topik
                </h1>
                <p className="text-md text-primary leading-relaxed mb-6">
                  Email <span className="underline">{verifiedEmail}</span> Belum terdaftar di
                  Posnod. Anda dapat melanjutkan untuk membuat akun baru menggunakan email ini.
                </p>

                <div className="grid grid-cols-3 gap-2.5 md:gap-3 mb-6">
                  {[
                    { label: "Riset", icon: IconRiset },
                    { label: "Spiritualitas", icon: IconSpiritualitas },
                    { label: "Bisnis", icon: IconBisnis },
                    { label: "Lingkungan", icon: IconLingkungan },
                    { label: "Bahasa", icon: IconBahasa },
                    { label: "Teknologi", icon: IconTeknologi },
                    { label: "Matematika", icon: IconMatematika },
                    { label: "Sosial", icon: IconSosial },
                    { label: "Filsafat", icon: IconFilsafat },
                    { label: "Kesehatan", icon: IconKesehatan },
                    { label: "Rekayasa", icon: IconRekayasa },
                    { label: "Hukum", icon: IconHukum },
                    { label: "Psikologi", icon: IconPsikologi },
                    { label: "Kreatif", icon: IconKreatif },
                    { label: "Desain", icon: IconDesain },
                    { label: "Pendidikan", icon: IconPendidikan },
                  ].map((topic) => {
                    const Icon = topic.icon;
                    const active = selectedTopics.includes(topic.label);
                    return (
                      <button
                        key={topic.label}
                        type="button"
                        onClick={() => toggleTopic(topic.label)}
                        aria-pressed={active}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-2.5 text-sm transition-colors ${
                          active
                            ? "bg-primary text-white"
                            : "bg-primary-50 text-primary hover:bg-primary-100"
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{topic.label}</span>
                      </button>
                    );
                  })}
                </div>

                <Button
                  type="button"
                  variant="fill"
                  size="md"
                  radius="full"
                  onClick={handleFinishTopics}
                  disabled={selectedTopics.length === 0 || submitting}
                  className="w-full h-13.5 rounded-xl text-md"
                >
                  {submitting ? "Menyimpan..." : "Lanjutkan"}
                </Button>
              </div>
            )}
          </>
        )}
      </Card>
    </div>
  );
}


export default function Page() {
  return (
    <Suspense fallback={null}>
      <ContentPopup />
    </Suspense>
  );
}
export { ContentPopup };
