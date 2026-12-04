import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { SVC } from "@/components/services/data";

export const metadata: Metadata = {
  title: SVC.sys.title,
  description: SVC.sys.sub,
};

export default function Page() {
  return <ServicePage k="sys" />;
}
