"use client";

import React, { Suspense, useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { useAuth } from "@/context/auth-context";
import { COOKIE_KEYS, getCookie } from "@/lib/cookies";
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

 useEffect(() => {
    // 1. Kiểm tra cookie access_token trên trình duyệt
    const token = getCookie(COOKIE_KEYS.ACCESS_TOKEN);
    // 2. Nếu không có cookie token, hoặc đã tải xong mà không có user -> redirect
    if (!token || (!isLoading && !user)) {
      router.replace("/auth/sign-in");
    }
  }, [user, isLoading, router]);

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-background animate-pulse" />
      }
    >
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}
