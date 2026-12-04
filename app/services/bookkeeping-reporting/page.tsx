import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import { SVC } from "@/components/services/data";

export const metadata: Metadata = {
  title: SVC.book.title,
  description: SVC.book.sub,
};

export default function Page() {
  return <ServicePage k="book" />;
}
