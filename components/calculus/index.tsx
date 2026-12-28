"use client";
import type { CalcLabConfig } from "@/lib/course/types";
import { DerivativeExplorerLab, LimitExplorerLab, MotionLab, OptimizationLab } from "./CalcILabs";
import { IntegralExplorerLab, OdeLab, SeriesLab, SolidRevolutionLab, TechniqueExplorerLab } from "./CalcIILabs";

export function CalcLabView({ lab }: { lab: CalcLabConfig }) {
  switch (lab.type) {
    case "limit-explorer": return <LimitExplorerLab lab={lab} />;
    case "derivative-explorer": return <DerivativeExplorerLab lab={lab} />;
    case "motion-lab": return <MotionLab lab={lab} />;
    case "optimization-lab": return <OptimizationLab lab={lab} />;
    case "integral-explorer": return <IntegralExplorerLab lab={lab} />;
    case "technique-explorer": return <TechniqueExplorerLab lab={lab} />;
    case "solid-revolution-lab": return <SolidRevolutionLab lab={lab} />;
    case "ode-lab": return <OdeLab lab={lab} />;
    case "series-lab": return <SeriesLab lab={lab} />;
  }
}
