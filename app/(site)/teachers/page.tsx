import type { Metadata } from "next";
import { Teachers } from "@/components/sections/teachers";

export const metadata: Metadata = {
  title: "Öqituvçilar",
};

export default function TeachersPage() {
  return <Teachers />;
}
