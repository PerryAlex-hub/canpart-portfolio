import type { Metadata } from "next";
import { Contact } from "@/components/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Brand identity, event campaigns, social systems, publication and print. Send a brief — or a half-formed idea.",
};

export default function ContactPage() {
  return <Contact />;
}
