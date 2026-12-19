import type { Metadata } from "next";
import { AdminApp } from "@/components/admin/admin-app";

export const metadata: Metadata = {
  title: "Boshqaruv paneli — 6-sonli maktab",
  description:
    "6-sonli maktab sayti uchun demo boshqaruv paneli: yangiliklar, o‘qituvchilar, tadbirlar, galereya va sozlamalar.",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminApp />;
}
