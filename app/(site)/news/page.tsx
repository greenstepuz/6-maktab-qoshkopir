import type { Metadata } from "next";
import { News } from "@/components/sections/news";

export const metadata: Metadata = {
  title: "Yangiliklar",
};

export default function NewsPage() {
  return <News />;
}
