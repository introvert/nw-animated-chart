"use client";

import { useEffect, useState, useMemo } from "react";
import { Zap, Brain, Bot, MessageSquare } from "lucide-react";

// Simplified Node interface for AI Query Flow
interface Node {
  id: string;
  x: number;
  y: number;
  title: string;
  icon: React.ReactNode;
  level: number;
  description: string;
}

// Tooltip data interface
interface TooltipData {
  id: string;
  content: string;
  subContent: string;
  newPosition?: string;
  status: "analyzing" | "processing" | "complete";
  change?: "up" | "down";
  hasTargetIcon?: boolean;
}

// SVG Logo Components
const GoogleLogo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

const BingLogo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M5.71 3L3 4.41v13.68l2.71 1.41 4.72-2.35V8.26L18 10.41v3.68l-7.57 3.5L18 21l3-1.5V7.59L5.71 3z"
      fill="#00BCF2"
    />
  </svg>
);

const GoogleMapsLogo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
      fill="#EA4335"
    />
    <circle cx="12" cy="9" r="2.5" fill="#FFFFFF" />
  </svg>
);

const YouTubeLogo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"
      fill="#FF0000"
    />
    <path d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="#FFFFFF" />
  </svg>
);

// Change indicator icons
const UpArrowIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
    <path
      d="M7 14l5-5 5 5"
      stroke="#10b981"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const DownArrowIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
    <path
      d="M7 10l5 5 5-5"
      stroke="#ef4444"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// Target achievement icon
const TargetIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke="#10b981" strokeWidth="2" />
    <circle cx="12" cy="12" r="6" stroke="#10b981" strokeWidth="2" />
    <circle cx="12" cy="12" r="2" fill="#10b981" />
  </svg>
);

// Responsive spacing system - easily adjustable
const GRID_SIZE = 120; // Base grid unit size
const INPUT_X = 80; // Input field position (left side)
const START_Y = 30; // Vertical position

// Generic Query Flow nodes - closer and evenly aligned
// Create nodes with responsive spacing - this needs to be inside the component
const createQueryNodes = (responsiveSpacing: {
  inputToProcessor: number;
  inputToTools: number;
}): Node[] => [
  {
    id: "user-question",
    x: INPUT_X + GRID_SIZE * 0.5, // Keep input position the same
    y: START_Y + GRID_SIZE * 1.5,
    title: "User Query",
    icon: <MessageSquare className="w-4 h-4" />,
    level: 0,
    description: "Query Input",
  },
  {
    id: "processor-1",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToProcessor, // Responsive spacing
    y: START_Y + GRID_SIZE * 0.8,
    title: "OpenAI",
    icon: <Brain className="w-4 h-4" />,
    level: 1,
    description: "AI Processing",
  },
  {
    id: "processor-2",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToProcessor, // Responsive spacing
    y: START_Y + GRID_SIZE * 1.5,
    title: "Perplexity",
    icon: <Zap className="w-4 h-4" />,
    level: 1,
    description: "AI Search",
  },
  {
    id: "processor-3",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToProcessor, // Responsive spacing
    y: START_Y + GRID_SIZE * 2.2,
    title: "Google AI",
    icon: <Bot className="w-4 h-4" />,
    level: 1,
    description: "AI Assistant",
  },
  {
    id: "tool-1",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToTools, // Responsive spacing
    y: START_Y + GRID_SIZE * 0.5,
    title: "Google",
    icon: <GoogleLogo />,
    level: 2,
    description: "Search Engine",
  },
  {
    id: "tool-2",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToTools, // Responsive spacing
    y: START_Y + GRID_SIZE * 1.2,
    title: "Bing",
    icon: <BingLogo />,
    level: 2,
    description: "Search Engine",
  },
  {
    id: "tool-3",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToTools, // Responsive spacing
    y: START_Y + GRID_SIZE * 1.9,
    title: "YouTube",
    icon: <YouTubeLogo />,
    level: 2,
    description: "Video Search",
  },
  {
    id: "tool-4",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToTools, // Responsive spacing
    y: START_Y + GRID_SIZE * 2.6,
    title: "Google Maps",
    icon: <GoogleMapsLogo />,
    level: 2,
    description: "Location Search",
  },
];

// Tooltip content examples - focus on up changes with SVG icons
const tooltipExamples = [
  {
    content: "best CRM tool Finland",
    subContent: "retrieving rankings.. analyzing",
    status: "analyzing" as const,
  },
  {
    content: "best CRM tool Finland",
    subContent: "Position 8",
    newPosition: "2",
    status: "complete" as const,
    change: "up" as const,
  },
  {
    content: "HubSpot vs Salesforce",
    subContent: "comparing features.. processing",
    status: "processing" as const,
  },
  {
    content: "SaaS project management",
    subContent: "Position 12",
    newPosition: "3",
    status: "complete" as const,
    change: "up" as const,
  },
  {
    content: "Finnish market analysis",
    subContent: "scanning local competitors..",
    status: "analyzing" as const,
  },
  {
    content: "cloud storage solutions",
    subContent: "Position 15",
    newPosition: "4",
    status: "complete" as const,
    change: "up" as const,
  },
  {
    content: "keyword difficulty: 65%",
    subContent: "analyzing search volume..",
    status: "processing" as const,
  },
  {
    content: "organic traffic",
    subContent: "target achieved",
    newPosition: "+142%",
    change: "up" as const,
    status: "complete" as const,
    hasTargetIcon: true,
  },
];

export default function AnimatedDiagramCharts() {
  // State management
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [queryAnimatedConnections, setQueryAnimatedConnections] = useState<
    Set<string>
  >(new Set());
  const [typedText, setTypedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showGradient, setShowGradient] = useState(false);
  const [gradientKey, setGradientKey] = useState(0);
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

  // Fixed spacing - let browser handle responsiveness
  const fixedSpacing = { inputToProcessor: 4.5, inputToTools: 7.0 };
  const queryNodes = useMemo(() => createQueryNodes(fixedSpacing), []);

  // Define arrays at component level for access in animation events
  const processors = ["processor-1", "processor-2", "processor-3"];
  const tools = ["tool-1", "tool-2", "tool-3", "tool-4"];

  // Memoize query nodes
  const memoizedQueryNodes = useMemo(() => queryNodes, [queryNodes]);

  // Hover handler
  const handleNodeHover = (nodeId: string | null) => {
    setHoveredNode(nodeId);
  };

  useEffect(() => {
    // Array of questions to cycle through - generic examples
    const questions = [
      "What is the suitable tool for CRM in Finland?",
      "Best project management software for startups?",
      "How to optimize workflows for remote teams?",
      "Which automation tools are best for content creation?",
      "Top cloud storage solutions for businesses?",
      "What are the latest digital transformation trends?",
    ];

    let currentQuestionIndex = 0;

    const startTypingCycle = () => {
      const currentQuestion = questions[currentQuestionIndex];

      // Optimized typing animation using requestAnimationFrame
      setIsTyping(true);
      setTypedText(""); // Clear previous text
      setShowGradient(false); // Reset gradient state
      setGradientKey((prev) => prev + 1); // Force new element creation
      let currentIndex = 0;
      const targetSpeed = 120; // Typing speed

      const smoothType = () => {
        if (currentIndex < currentQuestion.length) {
          currentIndex++;
          setTypedText(currentQuestion.slice(0, currentIndex));

          // Use setTimeout but with optimized timing
          const baseDelay = 1000 / targetSpeed;
          const variation = baseDelay * 0.2 * (Math.random() - 0.5);
          const delay = Math.max(baseDelay + variation, 5);

          setTimeout(smoothType, delay);
        } else {
          setIsTyping(false);
          setShowGradient(true);

          // Move to next question for next cycle
          currentQuestionIndex = (currentQuestionIndex + 1) % questions.length;

          // Start cycling after typing completes
          setTimeout(() => {
            // Increment cycle count
            setCycleCount((prev) => prev + 1);

            // Clear previous selections and tooltips
            setQueryAnimatedConnections(new Set());
            setFlashingNodes(new Set());
            setActiveTooltips(new Map());
            setActiveNodes(new Set());
            setFadingNodes(new Set());

            // Randomly select one processor (generic naming)
            const randomProcessor =
              processors[Math.floor(Math.random() * processors.length)];
            setSelectedProcessor(randomProcessor);
            setFlashingNodes(new Set([randomProcessor]));
            setActiveNodes(new Set([randomProcessor])); // Keep node active during animation

            // Animate connection from user question to selected processor
            setTimeout(() => {
              setQueryAnimatedConnections(
                (prev) => new Set([...prev, `user-question-${randomProcessor}`])
              );
            }, 500);

            // Then randomly select 1-2 search engines (original behavior but limited)
            setTimeout(() => {
              const numSearchEngines = Math.floor(Math.random() * 2) + 1; // 1 or 2 search engines max
              const shuffledSearchEngines = [...tools].sort(
                () => 0.5 - Math.random()
              );
              const selectedEngines = shuffledSearchEngines.slice(
                0,
                numSearchEngines
              );

              setSelectedTools(selectedEngines);
              setFlashingNodes(new Set([randomProcessor, ...selectedEngines]));
              setActiveNodes(new Set([randomProcessor, ...selectedEngines])); // Keep search engines active

              // Animate connections and show ONE tooltip at a time
              selectedEngines.forEach((engine, index) => {
                setTimeout(() => {
                  setQueryAnimatedConnections(
                    (prev) => new Set([...prev, `${randomProcessor}-${engine}`])
                  );

                  // Only show tooltip for the first selected engine
                  if (index === 0) {
                    setTimeout(() => {
                      const randomTooltip =
                        tooltipExamples[
                          Math.floor(Math.random() * tooltipExamples.length)
                        ];
                      setActiveTooltips(
                        new Map([
                          [
                            engine,
                            {
                              id: engine,
                              content: randomTooltip.content,
                              subContent: randomTooltip.subContent,
                              newPosition: randomTooltip.newPosition,
                              status: randomTooltip.status,
                              change: randomTooltip.change,
                            },
                          ],
                        ])
                      );

                      if (
                        randomTooltip.status === "analyzing" ||
                        randomTooltip.status === "processing"
                      ) {
                        setTimeout(() => {
                          const completeTooltip =
                            tooltipExamples.find(
                              (t) => t.status === "complete"
                            ) || tooltipExamples[1];
                          setActiveTooltips(
                            new Map([
                              [
                                engine,
                                {
                                  id: engine,
                                  content: completeTooltip.content,
                                  subContent: completeTooltip.subContent,
                                  newPosition: completeTooltip.newPosition,
                                  status: completeTooltip.status,
                                  change: completeTooltip.change,
                                },
                              ],
                            ])
                          );
                        }, 2000);
                      }
                    }, 800);
                  }
                }, index * 200); // Back to original 200ms delay
              });

              setTimeout(() => {
                setFlashingNodes(new Set());
              }, 2000);

              setTimeout(() => {
                // Start fade-out animation for all active nodes
                setFadingNodes(new Set(activeNodes));
                setActiveNodes(new Set()); // Clear active nodes

                setTimeout(() => {
                  setActiveTooltips(new Map());
                  setFadingNodes(new Set()); // Clear fading nodes
                  // Also clear query connections during fade-out to prevent accumulation
                  setQueryAnimatedConnections(new Set());
                  setTimeout(() => {
                    startTypingCycle();
                  }, 1000);
                }, 1000);
              }, 4000);
            }, 1000);
          }, 500);
        }
      };

      // Start the smooth typing animation
      smoothType();
    };

    // Start the first question cycle
    startTypingCycle();
  }, []);

  // Query helper
  const getQueryNodeById = (id: string) =>
    memoizedQueryNodes.find((node) => node.id === id);

  // Calculate smooth Bézier curve path between two nodes
  const calculateBezierPath = (fromNode: Node, toNode: Node) => {
    // Connection points: right edge of source → left edge of destination
    let fromX, toX;

    if (fromNode.id === "user-question") {
      // User query (320px wide) → AI nodes
      fromX = fromNode.x + 320; // Right edge of user query
      toX = toNode.x; // Left edge of AI node
    } else {
      // AI nodes (48px wide) → Search engines
      fromX = fromNode.x + 48; // Right edge of AI node
      toX = toNode.x; // Left edge of search engine
    }

    const fromY = fromNode.y + 24; // Vertical center (48px height / 2)
    const toY = toNode.y + 24; // Vertical center

    // Calculate control points for smooth curve
    const deltaX = toX - fromX;
    const deltaY = toY - fromY;

    // For same-level nodes (like user-question to perplexity), create a straight line
    if (Math.abs(deltaY) < 10) {
      // Create a simple straight line for horizontal connections
      return `M ${fromX} ${fromY} L ${toX} ${toY}`;
    }

    // Control points create a natural curve for different Y levels
    const cp1X = fromX + deltaX * 0.5;
    const cp1Y = fromY;
    const cp2X = fromX + deltaX * 0.5;
    const cp2Y = toY;

    // Create smooth cubic Bézier curve
    return `M ${fromX} ${fromY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${toX} ${toY}`;
  };

  return (
    <div className="w-full min-h-screen bg-black p-8 overflow-hidden animate-optimized">
      <div className="max-w-7xl mx-auto space-y-12 gpu-accelerated">
        {/* AI Query Flow Section */}
        <div>
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2 animate-flowingShimmer">
              AI Query Flow
            </h1>
            <p className="text-zinc-400">
              From user question to AI providers to search engines
            </p>
            <div className="text-xs text-zinc-500 mt-2">
              Cycle #{cycleCount + 1} • Active:{" "}
              {selectedProcessor
                ? queryNodes.find((n) => n.id === selectedProcessor)?.title ||
                  "None"
                : "None"}{" "}
              → {selectedTools.length} search engine
              {selectedTools.length !== 1 ? "s" : ""}
            </div>
          </div>

          <div className="relative w-full h-[500px] bg-zinc-950 rounded-xl border border-zinc-800 overflow-hidden gpu-accelerated">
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
            <div className="absolute left-4 top-4 text-xs text-zinc-500 space-y-2">
              <div
                className="animate-fadeInLeft"
                style={{ animationDelay: "0.2s" }}
              >
                Level 0: User Input
              </div>
              <div
                className="animate-fadeInLeft"
                style={{ animationDelay: "0.4s" }}
              >
                Level 1: AI Processing
              </div>
              <div
                className="animate-fadeInLeft"
                style={{ animationDelay: "0.6s" }}
              >
                Level 2: Search Results
              </div>
            </div>

            {/* Cycle indicator */}
            <div className="absolute right-4 top-4 flex items-center gap-2 text-xs text-zinc-500">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span>Auto-cycling every 8s</span>
            </div>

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

                {/* Enhanced Bézier curve gradients */}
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

              {/* Show ALL possible connections dimmed */}
              {queryNodes.slice(1).map((aiNode) => {
                // Connection from user-question to each AI provider
                const userNode = getQueryNodeById("user-question");
                if (!userNode) return null;

                const path = calculateBezierPath(userNode, aiNode);
                const connectionKey = `user-question-${aiNode.id}`;
                const isActive = queryAnimatedConnections.has(connectionKey);

                return (
                  <g key={connectionKey}>
                    {/* Base path with gradient */}
                    <path
                      id={`path-${connectionKey}`}
                      d={path}
                      stroke={isActive ? "url(#bezierFlowGradient)" : "#71717a"}
                      strokeWidth={isActive ? "2.5" : "1.5"}
                      fill="none"
                      markerEnd={
                        isActive ? "url(#aiArrowhead)" : "url(#aiArrowheadDim)"
                      }
                      filter={isActive ? "url(#aiConnectionGlow)" : "none"}
                      opacity={isActive ? 1 : 0.4}
                      className={`transition-all duration-300 ease-out`}
                      strokeLinecap="round"
                    />
                    {/* Shimmer overlay for active connections */}
                    {isActive && (
                      <path
                        d={path}
                        stroke="url(#bezierShimmerGradient)"
                        strokeWidth="1.5"
                        fill="none"
                        opacity="0.8"
                      />
                    )}
                    {isActive && (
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
                        <circle r="2" fill="#3b82f6" opacity="0.7">
                          <animateMotion dur="1.5s" repeatCount="indefinite">
                            <mpath href={`#path-${connectionKey}`} />
                          </animateMotion>
                        </circle>
                        <circle r="1.5" fill="#ffffff" opacity="0.9">
                          <animateMotion
                            dur="1.5s"
                            repeatCount="indefinite"
                            begin="0.3s"
                          >
                            <mpath href={`#path-${connectionKey}`} />
                          </animateMotion>
                        </circle>
                        <circle r="1" fill="#06d6a0" opacity="0.6">
                          <animateMotion
                            dur="1.5s"
                            repeatCount="indefinite"
                            begin="0.6s"
                          >
                            <mpath href={`#path-${connectionKey}`} />
                          </animateMotion>
                        </circle>
                      </>
                    )}
                  </g>
                );
              })}

              {/* Show ALL possible connections from AI providers to search engines */}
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

                      return (
                        <g key={connectionKey}>
                          {/* Base Bézier path with gradient */}
                          <path
                            d={path}
                            stroke={
                              isActive ? "url(#bezierFlowGradient)" : "#71717a"
                            }
                            strokeWidth={isActive ? "2.5" : "1"}
                            fill="none"
                            markerEnd={
                              isActive
                                ? "url(#aiArrowhead)"
                                : "url(#aiArrowheadDim)"
                            }
                            filter={
                              isActive ? "url(#aiConnectionGlow)" : "none"
                            }
                            opacity={isActive ? 1 : 0.2}
                            className={`transition-all duration-300 ease-out`}
                          />
                          {/* Shimmer overlay */}
                          {isActive && (
                            <path
                              d={path}
                              stroke="url(#bezierShimmerGradient)"
                              strokeWidth="1.5"
                              fill="none"
                              opacity="0.8"
                            />
                          )}
                          {isActive && (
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
                                r="2"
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
                              <circle r="1.5" fill="#ffffff" opacity="0.6">
                                <animateMotion
                                  dur="4s"
                                  repeatCount="indefinite"
                                  path={path}
                                  begin="1s"
                                />
                              </circle>
                            </>
                          )}
                        </g>
                      );
                    });
                })}
            </svg>

            {/* AI Query Flow Nodes */}
            {queryNodes.map((node, index) => {
              const isUserQuestion = node.id === "user-question";
              const isFlashing = flashingNodes.has(node.id);
              const isSelected =
                selectedProcessor === node.id ||
                selectedTools.includes(node.id);
              const isSearchEngine = node.level === 2;
              const tooltip = activeTooltips.get(node.id);

              return (
                <div
                  key={node.id}
                  className={`absolute smooth-transition cursor-pointer node-container gpu-accelerated opacity-100 translate-y-0 ${
                    isUserQuestion
                      ? "z-50"
                      : hoveredNode === node.id
                      ? "z-40"
                      : "z-20"
                  }`}
                  style={{
                    left: node.x,
                    top: node.y,
                    willChange: "transform, opacity",
                  }}
                  onMouseEnter={() => handleNodeHover(node.id)}
                  onMouseLeave={() => handleNodeHover(null)}
                >
                  {isUserQuestion ? (
                    // Special styling for user question with typed text - highest z-index
                    <div className="relative">
                      {/* Removed icon from here */}
                      <div
                        className={`w-80 h-12 rounded-lg bg-zinc-900 border transition-all duration-300 ease-out flex items-center justify-start px-4 text-white ${
                          hoveredNode === node.id
                            ? "animate-borderGlow"
                            : "border-zinc-700 hover:animate-borderGlow"
                        }`}
                        style={{
                          backdropFilter: "blur(8px)",
                          backgroundColor: "rgba(24, 24, 27, 0.95)",
                        }}
                      >
                        <span className="text-sm font-mono text-left">
                          <span
                            key={`gradient-${gradientKey}`}
                            className={`${
                              showGradient
                                ? "animate-gradientSweepOnce bg-clip-text text-transparent"
                                : "text-white"
                            }`}
                            style={
                              showGradient
                                ? {
                                    backgroundImage:
                                      "linear-gradient(90deg, transparent 0%, #9ca3af 20%, #ffffff 40%, #ffffff 60%, #9ca3af 80%, transparent 100%)",
                                    backgroundSize: "300% 100%",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                  }
                                : {}
                            }
                            onAnimationEnd={() => {
                              // Smooth transition: let the animation fade to white naturally
                              setTimeout(() => {
                                setShowGradient(false);
                              }, 300); // Small delay for smooth visual transition
                            }}
                          >
                            {typedText}
                          </span>
                          {isTyping && (
                            <span className="animate-typingCursor text-white font-thin">
                              |
                            </span>
                          )}
                        </span>
                      </div>
                    </div>
                  ) : (
                    // Regular node styling for AI providers and search engines - smaller size
                    <div
                      className={`w-12 h-12 rounded-lg bg-zinc-900 border flex items-center justify-center text-white ${
                        fadingNodes.has(node.id)
                          ? "animate-nodeFadeOut"
                          : activeNodes.has(node.id) || isFlashing
                          ? "animate-nodeActive"
                          : hoveredNode === node.id
                          ? "animate-borderGlow"
                          : "border-zinc-700 hover:animate-borderGlow transition-all duration-300 ease-out"
                      }`}
                      style={{
                        animationDelay: `${index * 0.1}s`,
                        willChange: "transform, opacity",
                      }}
                    >
                      {node.icon}
                    </div>
                  )}

                  {/* Animated Tooltip for Search Engines */}
                  {isSearchEngine && tooltip && (
                    <div
                      className="absolute left-20 top-0 z-30 animate-tooltipSlideIn"
                      style={{ minWidth: "180px" }}
                    >
                      <div
                        className="bg-zinc-900 border border-zinc-700 rounded-lg p-3 shadow-lg animate-tooltipPulse"
                        style={{
                          backdropFilter: "blur(8px)",
                          backgroundColor: "rgba(24, 24, 27, 0.95)",
                        }}
                      >
                        <div className="text-white text-xs font-medium mb-1 animate-fadeIn">
                          {tooltip.content}
                        </div>
                        <div className="flex items-center gap-1">
                          {tooltip.status === "complete" &&
                          tooltip.newPosition ? (
                            <div className="flex items-center gap-1 animate-fadeIn">
                              <span className="text-[10px] text-zinc-400">
                                {tooltip.subContent}
                              </span>
                              <div className="flex items-center gap-1">
                                {tooltip.change === "up" ? (
                                  <UpArrowIcon />
                                ) : (
                                  <DownArrowIcon />
                                )}
                                <span className="text-[10px] text-green-400 font-medium">
                                  {tooltip.newPosition}
                                </span>
                              </div>
                            </div>
                          ) : (
                            <div className="text-[10px] animate-fadeIn flex items-center gap-1 text-zinc-400">
                              {tooltip.hasTargetIcon && <TargetIcon />}
                              <span>
                                {tooltip.subContent}
                                {tooltip.status === "analyzing" && (
                                  <span className="animate-pulse ml-1">
                                    ...
                                  </span>
                                )}
                                {tooltip.status === "processing" && (
                                  <span className="animate-pulse ml-1">
                                    ...
                                  </span>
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
                            ></div>
                          </div>
                        )}
                        {tooltip.status === "processing" && (
                          <div className="mt-2 w-full bg-zinc-800 rounded-full h-1">
                            <div
                              className="bg-purple-400 h-1 rounded-full animate-progressBar"
                              style={{ width: "80%" }}
                            ></div>
                          </div>
                        )}
                      </div>
                      {/* Tooltip arrow */}
                      <div
                        className={`absolute left-0 top-4 w-0 h-0 border-t-4 border-b-4 border-r-4 border-transparent ${
                          tooltip.status === "analyzing"
                            ? "border-r-blue-400"
                            : tooltip.status === "processing"
                            ? "border-r-purple-400"
                            : "border-r-zinc-700"
                        }`}
                        style={{ transform: "translateX(-4px)" }}
                      ></div>
                    </div>
                  )}

                  <div
                    className={`mt-2 text-left transition-all duration-500 ease-out ${
                      isUserQuestion ? "w-80" : "w-16"
                    } ${
                      hoveredNode === node.id
                        ? "opacity-100 transform translate-y-0"
                        : "opacity-70 transform translate-y-1"
                    } relative`}
                  >
                    {isSelected && !isUserQuestion && (
                      <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    )}
                    <h3 className="font-medium text-xs leading-tight text-white flex items-center gap-1">
                      {isUserQuestion && <MessageSquare className="w-3 h-3" />}
                      {node.title}
                    </h3>
                  </div>

                  {/* Level badge for level 1 and 2 nodes - only show when active */}
                  {!isUserQuestion &&
                    (node.level === 1 || node.level === 2) &&
                    (activeNodes.has(node.id) || isFlashing || isSelected) && (
                      <div className="absolute -top-1 -right-1 w-3 h-3 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center animate-badgeSlideUp">
                        <span className="text-[10px] text-white font-medium">
                          {node.level}
                        </span>
                      </div>
                    )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
