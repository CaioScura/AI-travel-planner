import type { Metadata } from "next";
import { SharedTripPanel } from "@/app/components/planner/SharedTripPanel";

export const metadata: Metadata = {
  title: "Roteiro compartilhado - Kamino",
};

export default function RoteiroPage() {
  return <SharedTripPanel />;
}