"use client";

import { useEffect, useState, useMemo } from "react";
import {
  GRID_SIZE,
  createQueryNodes,
  FIXED_SPACING,
  PROCESSORS,
  TOOLS,
  SAMPLE_QUESTIONS,
  TOOLTIP_EXAMPLES,
} from "@/components/ai-query-flow/constants";
import {
  getNodeById,
  calculateBezierPath,
} from "@/components/ai-query-flow/utils";
import type { TooltipData } from "@/components/ai-query-flow/types";
import Header from "@/components/ai-query-flow/components/header";
import LevelIndicators from "@/components/ai-query-flow/components/level-indicators";
import NodeItem from "@/components/ai-query-flow/components/node-item";

// Configurable cycle duration (minimum 12 seconds)
const CYCLE_DURATION_MS = 12000;

// Utility function to create a delay promise
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function AIQueryFlow() {
  // State management
  const [queryAnimatedConnections, setQueryAnimatedConnections] = useState<
    Set<string>
  >(new Set());
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activeNodes, setActiveNodes] = useState<Set<string>>(new Set());
  const [fadingNodes, setFadingNodes] = useState<Set<string>>(new Set());
  const [selectedProcessor, setSelectedProcessor] = useState<string | null>(
    null
  );
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [flashingNodes, setFlashingNodes] = useState<Set<string>>(new Set());
  const [cycleCount, setCycleCount] = useState(0);
  const [activeTooltips, setActiveTooltips] = useState<
    Map<string, TooltipData>
  >(new Map());
  const [scale, setScale] = useState(1);

  // Fixed spacing - centralized in constants
  const fixedSpacing = FIXED_SPACING;
  const queryNodes = useMemo(() => createQueryNodes(fixedSpacing), []);

  // Calculate scale for responsive sizing
  useEffect(() => {
    const updateScale = () => {
      const containerWidth = window.innerWidth - 80; // Account for padding
      const diagramWidth = 1200;
      const newScale = Math.min(1, containerWidth / diagramWidth);
      setScale(newScale);
    };

    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  // Define arrays at component level for access in animation events
  const processors = PROCESSORS;
  const tools = TOOLS;

  useEffect(() => {
    const questions = SAMPLE_QUESTIONS;
    let currentQuestionIndex = 0;
    let isRunning = true;

    const typeText = async (text: string) => {
      setIsTyping(true);
      setTypedText("");

      const targetSpeed = 40; // Reduced from 120 to 60 for slower typing
      for (let i = 0; i <= text.length; i++) {
        if (!isRunning) break;
        setTypedText(text.slice(0, i));

        const baseDelay = 1000 / targetSpeed;
        const variation = baseDelay * 0.2 * (Math.random() - 0.5);
        const delayTime = Math.max(baseDelay + variation, 5);

        await delay(delayTime);
      }

      setIsTyping(false);
    };

    const runAnimationCycle = async () => {
      const cycleStartTime = Date.now();

      // Increment cycle count
      setCycleCount((prev) => prev + 1);

      // Clear previous state (but NOT selections yet to avoid blinking)
      setQueryAnimatedConnections(new Set());
      setFlashingNodes(new Set());
      setActiveTooltips(new Map());
      setActiveNodes(new Set());
      setFadingNodes(new Set());

      await delay(500);

      // Select processor (this will replace previous selections smoothly)
      const randomProcessor =
        processors[Math.floor(Math.random() * processors.length)];
      setSelectedProcessor(randomProcessor);

      await delay(500);

      // Animate connection to processor and activate node at the same time
      setQueryAnimatedConnections(
        new Set([`user-question-${randomProcessor}`])
      );
      setFlashingNodes(new Set([randomProcessor]));
      setActiveNodes(new Set([randomProcessor]));

      await delay(1000);

      // Select search engines
      const numSearchEngines = Math.floor(Math.random() * 2) + 1;
      const shuffledSearchEngines = [...tools].sort(() => 0.5 - Math.random());
      const selectedEngines = shuffledSearchEngines.slice(0, numSearchEngines);

      setSelectedTools(selectedEngines);

      // Animate connections and tooltips for each engine
      for (let i = 0; i < selectedEngines.length; i++) {
        const engine = selectedEngines[i];

        await delay(200);

        // Activate node and animate connection at the same time
        setQueryAnimatedConnections(
          (prev) => new Set([...prev, `${randomProcessor}-${engine}`])
        );

        // Add this engine to flashing/active nodes when its connection starts
        setFlashingNodes((prev) => new Set([...prev, engine]));
        setActiveNodes((prev) => new Set([...prev, engine]));

        await delay(800);

        const randomTooltip =
          TOOLTIP_EXAMPLES[Math.floor(Math.random() * TOOLTIP_EXAMPLES.length)];

        setActiveTooltips((prev) => {
          const updated = new Map(prev);
          updated.set(engine, {
            id: engine,
            content: randomTooltip.content,
            subContent: randomTooltip.subContent,
            newPosition: randomTooltip.newPosition,
            status: randomTooltip.status,
            change: randomTooltip.change,
          });
          return updated;
        });

        // Update tooltip to complete status if needed
        if (
          randomTooltip.status === "analyzing" ||
          randomTooltip.status === "processing"
        ) {
          await delay(2000);

          const completeTooltip =
            TOOLTIP_EXAMPLES.find((t) => t.status === "complete") ||
            TOOLTIP_EXAMPLES[1];

          setActiveTooltips((prev) => {
            const updated = new Map(prev);
            updated.set(engine, {
              id: engine,
              content: completeTooltip.content,
              subContent: completeTooltip.subContent,
              newPosition: completeTooltip.newPosition,
              status: completeTooltip.status,
              change: completeTooltip.change,
            });
            return updated;
          });
        }
      }

      await delay(2000);
      setFlashingNodes(new Set());

      // Calculate remaining time to meet minimum cycle duration
      const elapsedTime = Date.now() - cycleStartTime;
      const remainingTime = Math.max(CYCLE_DURATION_MS - elapsedTime, 4000);

      await delay(remainingTime);

      // Start fade-out animation first (while nodes are still selected)
      setFadingNodes(new Set([randomProcessor, ...selectedEngines]));

      await delay(300);

      // Clear connections to stop path animations
      setQueryAnimatedConnections(new Set());

      await delay(200);

      // Clear selections to dim the titles (during fade-out)
      setSelectedProcessor(null);
      setSelectedTools([]);
      setActiveNodes(new Set());

      await delay(500);

      // Clean up remaining state
      setActiveTooltips(new Map());
      setFadingNodes(new Set());

      await delay(500);
    };

    const startCycle = async () => {
      while (isRunning) {
        const currentQuestion = questions[currentQuestionIndex];

        await typeText(currentQuestion);
        await runAnimationCycle();

        currentQuestionIndex = (currentQuestionIndex + 1) % questions.length;
      }
    };

    startCycle();

    return () => {
      isRunning = false;
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-black p-8 overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* AI Query Flow Section */}
        <div>
          <Header
            cycleCount={cycleCount}
            selectedProcessor={selectedProcessor}
            nodes={queryNodes}
            selectedTools={selectedTools}
          />

          <div
            className="relative w-full bg-zinc-950 rounded-xl border border-zinc-800 overflow-hidden"
            style={{
              height: `${500 * scale}px`,
            }}
          >
            <div
              className="relative h-full origin-top-left"
              style={{
                width: "1200px",
                height: "500px",
                transform: `scale(${scale})`,
                transformOrigin: "top left",
              }}
            >
              {/* Grid background for reference */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none opacity-5"
                style={{ zIndex: 0 }}
              >
                <defs>
                  <pattern
                    id="aiGrid"
                    width={GRID_SIZE}
                    height={GRID_SIZE}
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d={`M ${GRID_SIZE} 0 L 0 0 0 ${GRID_SIZE}`}
                      fill="none"
                      stroke="#27272a"
                      strokeWidth="0.5"
                    />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#aiGrid)" />
              </svg>

              {/* Level indicators */}
              <LevelIndicators />

              {/* SVG for connections */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                style={{ zIndex: 1 }}
              >
                <defs>
                  <linearGradient
                    id="aiConnectionShimmer"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="transparent" />
                    <stop offset="30%" stopColor="transparent" />
                    <stop offset="40%" stopColor="#ffffff" stopOpacity="0.3" />
                    <stop offset="50%" stopColor="#ffffff" stopOpacity="0.9" />
                    <stop offset="60%" stopColor="#ffffff" stopOpacity="0.3" />
                    <stop offset="70%" stopColor="transparent" />
                    <stop offset="100%" stopColor="transparent" />
                    <animateTransform
                      attributeName="gradientTransform"
                      type="translate"
                      values="-300 0;300 0;-300 0"
                      dur="1.5s"
                      repeatCount="indefinite"
                    />
                  </linearGradient>

                  <linearGradient
                    id="aiConnectionFlow"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0" />
                    <stop offset="20%" stopColor="#3b82f6" stopOpacity="0.4" />
                    <stop offset="50%" stopColor="#ffffff" stopOpacity="0.8" />
                    <stop offset="80%" stopColor="#06d6a0" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#06d6a0" stopOpacity="0" />
                    <animateTransform
                      attributeName="gradientTransform"
                      type="translate"
                      values="-400 0;400 0;-400 0"
                      dur="1.8s"
                      repeatCount="indefinite"
                    />
                  </linearGradient>

                  {/* Static base gradient - always visible */}
                  <linearGradient
                    id="bezierBaseGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.5" />
                    <stop offset="50%" stopColor="#ffffff" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#06d6a0" stopOpacity="0.5" />
                  </linearGradient>

                  {/* Enhanced Bézier curve gradients - animated overlay */}
                  <linearGradient
                    id="bezierFlowGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0">
                      <animate
                        attributeName="stop-opacity"
                        values="0;0.8;0"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                    </stop>
                    <stop offset="25%" stopColor="#8b5cf6" stopOpacity="0">
                      <animate
                        attributeName="stop-opacity"
                        values="0;0.6;0"
                        dur="2s"
                        begin="0.3s"
                        repeatCount="indefinite"
                      />
                    </stop>
                    <stop offset="50%" stopColor="#ffffff" stopOpacity="0">
                      <animate
                        attributeName="stop-opacity"
                        values="0;1;0"
                        dur="2s"
                        begin="0.6s"
                        repeatCount="indefinite"
                      />
                    </stop>
                    <stop offset="75%" stopColor="#06d6a0" stopOpacity="0">
                      <animate
                        attributeName="stop-opacity"
                        values="0;0.6;0"
                        dur="2s"
                        begin="0.9s"
                        repeatCount="indefinite"
                      />
                    </stop>
                    <stop offset="100%" stopColor="#06b6d4" stopOpacity="0">
                      <animate
                        attributeName="stop-opacity"
                        values="0;0.8;0"
                        dur="2s"
                        begin="1.2s"
                        repeatCount="indefinite"
                      />
                    </stop>
                  </linearGradient>

                  <linearGradient
                    id="bezierShimmerGradient"
                    x1="0%"
                    y1="0%"
                    x2="100%"
                    y2="0%"
                  >
                    <stop offset="0%" stopColor="transparent" />
                    <stop offset="20%" stopColor="#3b82f6" stopOpacity="0.2" />
                    <stop offset="40%" stopColor="#ffffff" stopOpacity="0.8" />
                    <stop offset="60%" stopColor="#06d6a0" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="transparent" />
                    <animateTransform
                      attributeName="gradientTransform"
                      type="translate"
                      values="-500 0;500 0;-500 0"
                      dur="1.2s"
                      repeatCount="indefinite"
                    />
                  </linearGradient>

                  <marker
                    id="aiArrowhead"
                    markerWidth="6"
                    markerHeight="4"
                    refX="5"
                    refY="2"
                    orient="auto"
                  >
                    <polygon points="0 0, 6 2, 0 4" fill="#ffffff" />
                  </marker>

                  <marker
                    id="aiArrowheadDim"
                    markerWidth="6"
                    markerHeight="4"
                    refX="5"
                    refY="2"
                    orient="auto"
                  >
                    <polygon points="0 0, 6 2, 0 4" fill="#71717a" />
                  </marker>

                  <filter id="aiConnectionGlow">
                    <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                    <feMerge>
                      <feMergeNode in="coloredBlur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Show ALL possible connections dimmed (inactive first, then active on top) */}
                {/* Inactive connections: drawn first (underneath) */}
                {queryNodes.slice(1).map((aiNode) => {
                  const userNode = getNodeById(queryNodes, "user-question");
                  if (!userNode) return null;
                  const path = calculateBezierPath(userNode, aiNode);
                  const connectionKey = `user-question-${aiNode.id}`;
                  const isActive = queryAnimatedConnections.has(connectionKey);
                  if (isActive) return null;
                  return (
                    <g key={`inactive-${connectionKey}`}>
                      <path
                        id={`path-${connectionKey}`}
                        d={path}
                        stroke="#71717a"
                        strokeWidth="1"
                        fill="none"
                        opacity={0.25}
                        strokeLinecap="round"
                        markerEnd="url(#aiArrowheadDim)"
                      />
                    </g>
                  );
                })}

                {/* Active connections: drawn after (on top) */}
                {queryNodes.slice(1).map((aiNode) => {
                  const userNode = getNodeById(queryNodes, "user-question");
                  if (!userNode) return null;
                  const path = calculateBezierPath(userNode, aiNode);
                  const connectionKey = `user-question-${aiNode.id}`;
                  const isActive = queryAnimatedConnections.has(connectionKey);
                  if (!isActive) return null;

                  // Skip the selected processor here - it will be drawn last in the top overlay
                  if (selectedProcessor && aiNode.id === selectedProcessor) {
                    return null;
                  }

                  return (
                    <g key={`active-${connectionKey}`}>
                      {/* Base path with static gradient - always visible */}
                      <path
                        id={`path-${connectionKey}`}
                        d={path}
                        stroke="url(#bezierBaseGradient)"
                        strokeWidth="2.5"
                        fill="none"
                        filter="url(#aiConnectionGlow)"
                        opacity={1}
                        className={`transition-all duration-300 ease-out`}
                        strokeLinecap="round"
                      />
                      {/* Animated gradient overlay for active connections */}
                      <path
                        d={path}
                        stroke="url(#bezierFlowGradient)"
                        strokeWidth="2.5"
                        fill="none"
                        opacity="0.6"
                        strokeLinecap="round"
                      />
                      {/* Shimmer overlay for active connections */}
                      <path
                        d={path}
                        stroke="url(#bezierShimmerGradient)"
                        strokeWidth="1.5"
                        fill="none"
                        opacity="0.5"
                      />
                      <>
                        <path
                          d={path}
                          stroke="url(#aiConnectionFlow)"
                          strokeWidth="2"
                          fill="none"
                          opacity="0.8"
                        />
                        <path
                          d={path}
                          stroke="url(#aiConnectionShimmer)"
                          strokeWidth="1"
                          fill="none"
                          opacity="0.6"
                        />
                        <circle r="3" fill="#3b82f6" opacity="0.7">
                          <animateMotion dur="1.5s" repeatCount="indefinite">
                            <mpath href={`#path-${connectionKey}`} />
                          </animateMotion>
                        </circle>
                        <circle r="2.4" fill="#ffffff" opacity="0.9">
                          <animateMotion
                            dur="1.5s"
                            repeatCount="indefinite"
                            begin="0.3s"
                          >
                            <mpath href={`#path-${connectionKey}`} />
                          </animateMotion>
                        </circle>
                        <circle r="2" fill="#06d6a0" opacity="0.6">
                          <animateMotion
                            dur="1.5s"
                            repeatCount="indefinite"
                            begin="0.6s"
                          >
                            <mpath href={`#path-${connectionKey}`} />
                          </animateMotion>
                        </circle>
                      </>
                      {/* Arrowhead on top layer so it's always visible */}
                      <path
                        d={path}
                        stroke="transparent"
                        strokeWidth="2.5"
                        fill="none"
                        markerEnd="url(#aiArrowhead)"
                        pointerEvents="none"
                      />
                    </g>
                  );
                })}

                {/* Show ALL possible connections from AI providers to search engines */}
                {/* Inactive AI->Search connections first */}
                {queryNodes
                  .filter((node) => node.level === 1)
                  .map((aiNode) => {
                    return queryNodes
                      .filter((node) => node.level === 2)
                      .map((searchNode) => {
                        const path = calculateBezierPath(aiNode, searchNode);
                        const connectionKey = `${aiNode.id}-${searchNode.id}`;
                        const isActive =
                          queryAnimatedConnections.has(connectionKey);
                        if (isActive) return null;
                        return (
                          <g key={`inactive-${connectionKey}`}>
                            <path
                              d={path}
                              stroke="#71717a"
                              strokeWidth="1"
                              fill="none"
                              opacity={0.2}
                              markerEnd="url(#aiArrowheadDim)"
                            />
                          </g>
                        );
                      });
                  })}

                {/* Active AI->Search connections on top */}
                {queryNodes
                  .filter((node) => node.level === 1)
                  .map((aiNode) => {
                    return queryNodes
                      .filter((node) => node.level === 2)
                      .map((searchNode) => {
                        const path = calculateBezierPath(aiNode, searchNode);
                        const connectionKey = `${aiNode.id}-${searchNode.id}`;
                        const isActive =
                          queryAnimatedConnections.has(connectionKey);
                        if (!isActive) return null;
                        return (
                          <g key={`active-${connectionKey}`}>
                            {/* Base Bézier path with static gradient - always visible */}
                            <path
                              d={path}
                              stroke="url(#bezierBaseGradient)"
                              strokeWidth="2.5"
                              fill="none"
                              filter="url(#aiConnectionGlow)"
                              opacity={1}
                              className={`transition-all duration-300 ease-out`}
                            />
                            {/* Animated gradient overlay */}
                            <path
                              d={path}
                              stroke="url(#bezierFlowGradient)"
                              strokeWidth="2.5"
                              fill="none"
                              opacity="0.6"
                            />
                            {/* Shimmer overlay */}
                            <path
                              d={path}
                              stroke="url(#bezierShimmerGradient)"
                              strokeWidth="1.5"
                              fill="none"
                              opacity="0.5"
                            />
                            <>
                              <path
                                d={path}
                                stroke="url(#aiConnectionShimmer)"
                                strokeWidth="1"
                                fill="none"
                                opacity="0.6"
                                className="animate-connectionFlow"
                              />
                              <circle
                                r="3"
                                fill="#ffffff"
                                opacity="0.9"
                                className="animate-pulse"
                              >
                                <animateMotion
                                  dur="4s"
                                  repeatCount="indefinite"
                                  path={path}
                                />
                              </circle>
                              <circle r="2.4" fill="#ffffff" opacity="0.6">
                                <animateMotion
                                  dur="4s"
                                  repeatCount="indefinite"
                                  path={path}
                                  begin="1s"
                                />
                              </circle>
                            </>
                            {/* Arrowhead on top layer so it's always visible */}
                            <path
                              d={path}
                              stroke="transparent"
                              strokeWidth="2.5"
                              fill="none"
                              markerEnd="url(#aiArrowhead)"
                              pointerEvents="none"
                            />
                          </g>
                        );
                      });
                  })}

                {/* Top-most overlay: ensure active user -> selected processor path is ALWAYS visible */}
                {(() => {
                  if (!selectedProcessor) return null;
                  const userNode = getNodeById(queryNodes, "user-question");
                  const procNode = getNodeById(queryNodes, selectedProcessor);
                  if (!userNode || !procNode) return null;
                  const path = calculateBezierPath(userNode, procNode);
                  const connectionKey = `user-question-${selectedProcessor}`;
                  const isActive = queryAnimatedConnections.has(connectionKey);
                  if (!isActive) return null;
                  return (
                    <g key={`top-active-${connectionKey}`}>
                      {/* Base path with static gradient - always visible */}
                      <path
                        id={`path-top-${connectionKey}`}
                        d={path}
                        stroke="url(#bezierBaseGradient)"
                        strokeWidth="2.5"
                        fill="none"
                        filter="url(#aiConnectionGlow)"
                        opacity={1}
                        className={`transition-all duration-300 ease-out`}
                        strokeLinecap="round"
                      />
                      {/* Animated gradient overlay for active connections */}
                      <path
                        d={path}
                        stroke="url(#bezierFlowGradient)"
                        strokeWidth="2.5"
                        fill="none"
                        opacity="0.6"
                        strokeLinecap="round"
                      />
                      {/* Shimmer overlay for active connections */}
                      <path
                        d={path}
                        stroke="url(#bezierShimmerGradient)"
                        strokeWidth="1.5"
                        fill="none"
                        opacity="0.5"
                      />
                      <>
                        <path
                          d={path}
                          stroke="url(#aiConnectionFlow)"
                          strokeWidth="2"
                          fill="none"
                          opacity="0.8"
                        />
                        <path
                          d={path}
                          stroke="url(#aiConnectionShimmer)"
                          strokeWidth="1"
                          fill="none"
                          opacity="0.6"
                        />
                        <circle r="3" fill="#3b82f6" opacity="0.7">
                          <animateMotion dur="1.5s" repeatCount="indefinite">
                            <mpath href={`#path-top-${connectionKey}`} />
                          </animateMotion>
                        </circle>
                        <circle r="2.4" fill="#ffffff" opacity="0.9">
                          <animateMotion
                            dur="1.5s"
                            repeatCount="indefinite"
                            begin="0.3s"
                          >
                            <mpath href={`#path-top-${connectionKey}`} />
                          </animateMotion>
                        </circle>
                        <circle r="2" fill="#06d6a0" opacity="0.6">
                          <animateMotion
                            dur="1.5s"
                            repeatCount="indefinite"
                            begin="0.6s"
                          >
                            <mpath href={`#path-top-${connectionKey}`} />
                          </animateMotion>
                        </circle>
                      </>
                      {/* Arrowhead on top layer so it's always visible */}
                      <path
                        d={path}
                        stroke="transparent"
                        strokeWidth="2.5"
                        fill="none"
                        markerEnd="url(#aiArrowhead)"
                        pointerEvents="none"
                      />
                    </g>
                  );
                })()}
              </svg>

              {/* AI Query Flow Nodes */}
              {queryNodes.map((node) => {
                const isFlashing = flashingNodes.has(node.id);
                const isSelected =
                  selectedProcessor === node.id ||
                  selectedTools.includes(node.id);
                const isSearchEngine = node.level === 2;
                const tooltip = activeTooltips.get(node.id);

                return (
                  <NodeItem
                    key={node.id}
                    node={node}
                    isFlashing={isFlashing}
                    isActive={activeNodes.has(node.id)}
                    isFading={fadingNodes.has(node.id)}
                    isSelected={isSelected}
                    isSearchEngine={isSearchEngine}
                    tooltip={tooltip}
                    typedText={typedText}
                    isTyping={isTyping}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
