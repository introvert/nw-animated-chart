import type React from "react";

export interface ResponsiveSpacing {
  inputToProcessor: number;
  inputToTools: number;
}

export interface Node {
  id: string;
  x: number;
  y: number;
  title: string;
  icon: React.ReactNode;
  level: number;
  description: string;
}

export interface TooltipData {
  id: string;
  content: string;
  subContent: string;
  newPosition?: string;
  status: "analyzing" | "processing" | "complete";
  change?: "up" | "down";
  hasTargetIcon?: boolean;
}
