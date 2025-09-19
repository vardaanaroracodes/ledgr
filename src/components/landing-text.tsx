"use client"
import * as React from "react"
import { useState } from "react"
import { FuzzyText } from "@/components/ui/fuzzy-text"

export default function LandingText() {
  const [enableHover, setEnableHover] = useState(true)
  const [hoverIntensity, setHoverIntensity] = useState(0.4)
  
  return (
      <FuzzyText
        baseIntensity={0.2}
        hoverIntensity={hoverIntensity}
        enableHover={enableHover}
        color="#00bfff"
        className="font-semibold text-9xl whitespace-pre-wrap"
      >
        Ledgr
      </FuzzyText>
  )
}
