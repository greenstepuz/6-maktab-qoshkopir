import type { Metadata } from "next";
import { Achievements } from "@/components/sections/achievements";

export const metadata: Metadata = {
  title: "Yutuqlar",
};

export default function AchievementsPage() {
  return <Achievements />;
}
