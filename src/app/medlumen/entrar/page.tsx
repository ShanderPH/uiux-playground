import type { Metadata } from "next";
import { MedLumenLogin } from "@/components/medlumen/login/login";

export const metadata: Metadata = {
  title: "Entrar",
};

export default function MedLumenLoginPage() {
  return <MedLumenLogin />;
}
