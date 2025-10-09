"use client";

import type { Node } from "../types";

interface Props {
  cycleCount: number;
  selectedProcessor: string | null;
  nodes: Node[];
  selectedTools: string[];
}

export default function Header({
  cycleCount,
  selectedProcessor,
  nodes,
  selectedTools,
}: Props) {
  const activeTitle = selectedProcessor
    ? nodes.find((n) => n.id === selectedProcessor)?.title || "None"
    : "None";
  return (
    <div className="text-center mb-8">
      <h1 className="text-4xl font-bold text-white mb-2">AI Query Flow</h1>
      <p className="text-zinc-400">
        From user question to AI providers to search engines
      </p>
      <div className="text-xs text-zinc-500 mt-2">
        Cycle #{cycleCount + 1} • Active: {activeTitle} → {selectedTools.length}{" "}
        search engine{selectedTools.length !== 1 ? "s" : ""}
      </div>
    </div>
  );
}
