"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/foundations/Button";
import { useRequestOtp, useVerifyOtp } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import CloseIcon from "@/components/icons/system/CloseIcon";

export default function AuthPopup({ email = "", onClose }) {
  const router = useRouter();
  const { requestOtp, loading: requesting, error: requestError } = useRequestOtp();
  const { verifyOtp, loading: verifying, error: verifyError } = useVerifyOtp();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [countdown, setCountdown] = useState(42);
  const [canResend, setCanResend] = useState(false);
  const [statusError, setStatusError] = useState("");
  const inputRefs = useRef([]);

  useEffect(() => {
    if (!email) return;
    requestOtp(email);
  }, [email]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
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
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${mins}.${secs}`;
  };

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
    const focusIndex = Math.min(pastedData.length, 5);
    inputRefs.current[focusIndex]?.focus();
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

  const handleSubmit = async () => {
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
      router.push(`/Verification/Register?email=${encodeURIComponent(email)}&verificationToken=${encodeURIComponent(data.token)}`);
      return;
    }

    router.push("/");
  };

  const errorMessage = statusError || verifyError || requestError;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white px-4 py-8">
      <div className="relative w-full max-w-lg radius-32 border border-medium bg-white px-8 py-10 md:px-12 md:py-12">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup"
            className="absolute top-6 right-6 text-secondary"
          >
            <CloseIcon className="w-4 h-4" />
          </button>
        )}

        <h1 className="text-s1 text-primary mb-4">Verifikasi Email</h1>

        <p className="text-body-base text-secondary mb-8">
          Kami telah mengirimkan kode verifikasi ke{" "}
          <span className="text-primary underline">{email}</span>.
        </p>

        <p className="text-body-base text-primary mb-5">Konfirmasi Kode OTP</p>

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
              className="p-0! w-12 h-12 md:w-13 md:h-13 rounded-full! border border-light text-center text-body-lg leading-none text-primary focus:outline-none"
            />
          ))}
        </div>

        <p className="text-body-sm text-secondary mb-8">
          Tidak menerima kode?{" "}
          {canResend ? (
            <button type="button" onClick={handleResend} className="text-primary" disabled={requesting}>
              Kirim ulang
            </button>
          ) : (
            <span className="text-primary">Kirim ulang dalam {formatTime(countdown)}</span>
          )}
        </p>

        {errorMessage && <p className="text-body-sm text-error mb-4">{errorMessage}</p>}

        <Button type="button" variant="fill" size="md" radius="full" onClick={handleSubmit} disabled={otp.join("").length !== 6 || verifying} className="w-full h-12 md:h-13 rounded-xl">
          {verifying ? "Memverifikasi..." : "Lanjutkan"}
        </Button>
      </div>
    </div>
  );
}
