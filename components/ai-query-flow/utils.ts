import type { Node } from "./types";

/**
 * Find a node by its ID
 */
export const getNodeById = (nodes: Node[], id: string): Node | undefined => {
  return nodes.find((node) => node.id === id);
};

/**
 * Calculate smooth Bézier curve path between two nodes
 */
export const calculateBezierPath = (fromNode: Node, toNode: Node): string => {
  // Determine connection anchor points based on node roles
  let fromX: number, toX: number;

  if (fromNode.id === "user-question") {
    // User query (320px wide) → AI nodes (connect from right edge of input)
    fromX = fromNode.x + 320;
    toX = toNode.x;
  } else {
    // AI nodes (48px wide) → Search engines (connect right→left)
    fromX = fromNode.x + 48;
    toX = toNode.x;
  }

  const fromY = fromNode.y + 24; // vertical center of 48px tall node
  const toY = toNode.y + 24;

  const deltaX = toX - fromX;
  const deltaY = toY - fromY;

  // For horizontal or near-horizontal lines, add a minimal curve for visibility
  const curveOffset = Math.abs(deltaY) < 10 ? -2 : 0;

  // Smooth cubic Bézier curve with control points
  const cp1X = fromX + deltaX * 0.5;
  const cp1Y = fromY + curveOffset;
  const cp2X = fromX + deltaX * 0.5;
  const cp2Y = toY + curveOffset;

  return `M ${fromX} ${fromY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${toX} ${toY}`;
};

