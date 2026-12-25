"use client";

import { Suspense } from "react";
import { ContentPopup as Register } from "@/app/PopUp/Content/page";

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <Register />
    </Suspense>
  );
}
