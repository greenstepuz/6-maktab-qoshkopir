import type { Metadata } from "next";
import { Contact } from "@/components/sections/contact";

export const metadata: Metadata = {
  title: "Aloqa",
};

export default function ContactPage() {
  return <Contact />;
}
