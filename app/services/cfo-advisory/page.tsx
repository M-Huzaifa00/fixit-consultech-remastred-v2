import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { SVC } from "@/components/services/data";

export const metadata: Metadata = {
  title: SVC.cfo.title,
  description: SVC.cfo.sub,
};

export default function Page() {
  return <ServicePage k="cfo" />;
}
