// components/AdminClientWrapper.tsx
"use client";
import { useAuthInit } from "@/shared/hooks/useAuthInit";

export function AdminClientWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const { loading } = useAuthInit();
  if (loading) return <div>Loading...</div>;
  return <>{children}</>;
}
