import type { Metadata } from "next";
import { Hero } from "@/components/sections/hero";

export const metadata: Metadata = {
  title: { absolute: "6-sonli umumtaʼlim maktabi — Qoşköpir" },
};

export default function HomePage() {
  return <Hero />;
}
