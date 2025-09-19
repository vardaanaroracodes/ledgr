"use client"
import { GLSLHills } from "@/components/ui/glsl-hills";
import LandingText from "./landing-text";

export default function DemoOne() {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden ">
    <GLSLHills/>
    <div className="space-y-6 pointer-events-none z-10 text-center absolute">
      <div className="flex justify-center">
        <LandingText />
      </div>
        <p className="text-sm text-primary/60">
         Your vote is your voice. Make it heard with our secure and transparent blockchain voting system.
      </p>
           </div> 
      </div>
  )
}