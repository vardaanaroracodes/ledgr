import DemoOne from "@/components/landing";
import { PowerVote } from "@/components/powervote";
import CyberMatrixHero from "@/components/ui/cyber-matrix-hero";
import { CyberneticBentoGrid } from "@/components/ui/cybernetic-bento-grid";
import Image from "next/image";

export default function Home() {
  return (
   <>
    <CyberMatrixHero />
     {/* <DemoOne /> */}
    <PowerVote />
    <CyberneticBentoGrid />
   </>
  );
}
