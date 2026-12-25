"use client";

import { Suspense } from "react";
import { ContentPopup as Topik } from "@/app/PopUp/Content/page";

export default function TopikPage() {
  return (
    <Suspense fallback={null}>
      <Topik />
    </Suspense>
  );
}
