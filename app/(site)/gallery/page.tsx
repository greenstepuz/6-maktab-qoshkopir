import type { Metadata } from "next";
import { Gallery } from "@/components/sections/gallery";

export const metadata: Metadata = {
  title: "Galereya",
};

export default function GalleryPage() {
  return <Gallery />;
}
