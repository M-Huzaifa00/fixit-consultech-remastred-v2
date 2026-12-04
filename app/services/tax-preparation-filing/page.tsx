import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { SVC } from "@/components/services/data";

export const metadata: Metadata = {
  title: SVC.tax.title,
  description: SVC.tax.sub,
};

export default function Page() {
  return <ServicePage k="tax" />;
}
