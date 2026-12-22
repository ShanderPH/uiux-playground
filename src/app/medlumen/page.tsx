import type { Metadata } from "next";
import { MedLumenLanding } from "@/components/medlumen/landing/landing";

export const metadata: Metadata = {
  title: { absolute: "MedLumen — Estudo para residência médica" },
};

export default function MedLumenPage() {
  return <MedLumenLanding />;
}
