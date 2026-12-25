"use client";

import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ContentPopup as EmailVerification } from "@/app/PopUp/Content/page";

function VerificationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams?.get("email") || "";

  useEffect(() => {
    if (!email) {
      router.replace("/");
    }
  }, [email, router]);

  if (!email) {
    return null;
  }

  return <EmailVerification email={email} onClose={() => router.push("/")} />;
}

export default function VerificationPage() {
  return (
    <Suspense fallback={null}>
      <VerificationContent />
    </Suspense>
  );
}
