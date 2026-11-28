import type { Metadata } from "next";
import { WorkIndex } from "@/components/WorkIndex";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Eight selected case studies — event identity, brand systems, Web3 editorial, publication and print.",
};

export default function WorkPage() {
  return <WorkIndex />;
}
