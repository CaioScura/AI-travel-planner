import type { Metadata } from "next";
import { PlannerPanel } from "@/app/components/planner/PlannerPanel";

export const metadata: Metadata = {
  title: "Kamino - AI Travel Planner",
};

export default function PlanejarPage() {
  return <PlannerPanel />;
}