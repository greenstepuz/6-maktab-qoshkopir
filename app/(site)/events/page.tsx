import type { Metadata } from "next";
import { Events } from "@/components/sections/events";

export const metadata: Metadata = {
  title: "Tadbirlar",
};

export default function EventsPage() {
  return <Events />;
}
