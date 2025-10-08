"use client";

import type { TooltipData } from "../types";
import { UpArrowIcon, DownArrowIcon, TargetIcon } from "../icons";

interface Props {
  tooltip: TooltipData;
}

export default function TooltipCard({ tooltip }: Props) {
  return (
    <div className="absolute z-30 animate-tooltipSlideIn top-1/2 transform -translate-y-1/2 left-20 min-w-48">
      <div className="relative">
        {/* Left arrow pointing to the node */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-full">
          <div className="w-0 h-0 border-t-[6px] border-t-transparent border-b-[6px] border-b-transparent border-r-[8px] border-r-zinc-700" />
        </div>
        <div
          className="bg-zinc-900 border border-zinc-700 rounded-lg p-3 shadow-lg"
          style={{
            backdropFilter: "blur(8px)",
            backgroundColor: "rgba(24, 24, 27, 0.95)",
          }}
        >
          <div className="text-white text-xs font-medium mb-1 animate-fadeIn">
            {tooltip.content}
          </div>
          <div className="flex items-center gap-1">
            {tooltip.status === "complete" && tooltip.newPosition ? (
              <div className="flex items-center gap-1 animate-fadeIn">
                <span className="text-[11px] text-zinc-400">
                  {tooltip.subContent}
                </span>
                <div className="flex items-center gap-1">
                  {tooltip.change === "up" ? (
                    <UpArrowIcon />
                  ) : (
                    <DownArrowIcon />
                  )}
                  <span className="text-[11px] text-green-400 font-medium">
                    {tooltip.newPosition}
                  </span>
                </div>
              </div>
            ) : (
              <div className="text-[11px] animate-fadeIn flex items-center gap-1 text-zinc-400">
                {tooltip.hasTargetIcon && <TargetIcon />}
                <span>
                  {tooltip.subContent}
                  {tooltip.status === "analyzing" && (
                    <span className="animate-pulse ml-1">...</span>
                  )}
                  {tooltip.status === "processing" && (
                    <span className="animate-pulse ml-1">...</span>
                  )}
                </span>
              </div>
            )}
          </div>
          {tooltip.status === "analyzing" && (
            <div className="mt-2 w-full bg-zinc-800 rounded-full h-1">
              <div
                className="bg-blue-400 h-1 rounded-full animate-progressBar"
                style={{ width: "60%" }}
              />
            </div>
          )}
          {tooltip.status === "processing" && (
            <div className="mt-2 w-full bg-zinc-800 rounded-full h-1">
              <div
                className="bg-purple-400 h-1 rounded-full animate-progressBar"
                style={{ width: "80%" }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
