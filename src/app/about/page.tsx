import type { Metadata } from "next";
import { About } from "@/components/About";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Studio",
  description: site.summary,
};

export default function AboutPage() {
  return <About />;
}
