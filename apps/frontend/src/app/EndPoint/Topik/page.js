"use client";

import { Suspense } from "react";
import Topik from "@/app/PopUp/Content/page";

export default function TopikPage() {
  return (
    <Suspense fallback={null}>
      <Topik />
    </Suspense>
  );
}