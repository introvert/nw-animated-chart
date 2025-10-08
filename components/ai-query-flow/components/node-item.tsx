"use client";

import { MessageSquare } from "lucide-react";
import type { Node, TooltipData } from "../types";
import TooltipCard from "./tooltip-card";
import { cn } from "@/lib/utils";

interface Props {
  node: Node;
  isFlashing: boolean;
  isActive: boolean;
  isFading: boolean;
  isSelected: boolean;
  isSearchEngine: boolean;
  tooltip?: TooltipData;
  typedText: string;
  isTyping: boolean;
}

export default function NodeItem({
  node,
  isFlashing,
  isActive,
  isFading,
  isSelected,
  isSearchEngine,
  tooltip,
  typedText,
  isTyping,
}: Props) {
  const isUserQuestion = node.id === "user-question";

  return (
    <div
      className={`absolute opacity-100 translate-y-0 select-none ${
        isUserQuestion ? "z-50" : "z-20"
      }`}
      style={{ left: node.x, top: node.y }}
    >
      {isUserQuestion ? (
        <div className="relative">
          <div
            className="w-92 h-12 rounded-lg bg-zinc-900 border border-zinc-700 flex items-center justify-start px-4 text-white"
            style={{
              width: "23rem",
              minWidth: "23rem",
              maxWidth: "23rem",
            }}
          >
            <span className="text-xs font-mono text-left text-white">
              {typedText}
              {isTyping && (
                <span className="animate-typingCursor text-white font-thin">
                  |
                </span>
              )}
            </span>
          </div>
        </div>
      ) : (
        <div className="relative inline-block">
          <div className="relative">
            <div
              className={cn(
                "size-12 rounded-lg bg-zinc-900 border flex items-center justify-center text-white transition-all duration-300 ease-out",
                (isActive || isFlashing) &&
                  "border-white shadow-[0_0_25px_rgba(255,255,255,0.6)]",
                !isFading && !isActive && !isFlashing && "border-zinc-700"
              )}
            >
              {node.icon}
            </div>
            {isSearchEngine && tooltip && <TooltipCard tooltip={tooltip} />}
          </div>
          <div
            className={cn(
              "mt-2 text-center absolute left-1/2 -translate-x-1/2 w-max transition-opacity duration-300",
              isSelected ? "opacity-100" : "opacity-40"
            )}
          >
            <h3 className="font-medium text-xs leading-tight text-white whitespace-nowrap">
              {node.title}
            </h3>
          </div>
        </div>
      )}
    </div>
  );
}
