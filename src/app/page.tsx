import { Hero } from "@/components/home/Hero";
import { Interlude, Statement } from "@/components/home/Statement";
import { GalleryCorridor } from "@/components/GalleryCorridor";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Craft, Palette } from "@/components/home/Craft";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Statement />
      <GalleryCorridor />
      <SelectedWork />
      <Interlude />
      <Craft />
      <Palette />
    </>
  );
}
