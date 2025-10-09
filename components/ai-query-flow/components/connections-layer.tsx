"use client";

import type { Node } from "../types";
import { getNodeById, calculateBezierPath } from "../utils";

interface Props {
  nodes: Node[];
  animatedConnections: Set<string>;
}

export default function ConnectionsLayer({
  nodes,
  animatedConnections,
}: Props) {
  return (
    <svg className="absolute inset-0 w-full h-full pointer-events-none z-[1]">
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

        <linearGradient id="aiConnectionFlow" x1="0%" y1="0%" x2="100%" y2="0%">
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

      {/* Show ALL possible connections from user to others */}
      {nodes.slice(1).map((toNode) => {
        const userNode = getNodeById(nodes, "user-question");
        if (!userNode) return null;
        const path = calculateBezierPath(userNode, toNode);
        const connectionKey = `user-question-${toNode.id}`;
        const isActive = animatedConnections.has(connectionKey);
        return (
          <g key={connectionKey}>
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
              className="transition-all duration-300 ease-out"
              strokeLinecap="round"
            />
            {isActive && (
              <>
                <path
                  d={path}
                  stroke="url(#bezierShimmerGradient)"
                  strokeWidth="1.5"
                  fill="none"
                  opacity="0.8"
                />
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
      {nodes
        .filter((n) => n.level === 1)
        .map((aiNode) =>
          nodes
            .filter((n) => n.level === 2)
            .map((searchNode) => {
              const path = calculateBezierPath(aiNode, searchNode);
              const connectionKey = `${aiNode.id}-${searchNode.id}`;
              const isActive = animatedConnections.has(connectionKey);
              return (
                <g key={connectionKey}>
                  <path
                    d={path}
                    stroke={isActive ? "url(#bezierFlowGradient)" : "#71717a"}
                    strokeWidth={isActive ? "2.5" : "1"}
                    fill="none"
                    markerEnd={
                      isActive ? "url(#aiArrowhead)" : "url(#aiArrowheadDim)"
                    }
                    filter={isActive ? "url(#aiConnectionGlow)" : "none"}
                    opacity={isActive ? 1 : 0.2}
                    className="transition-all duration-300 ease-out"
                  />
                  {isActive && (
                    <>
                      <path
                        d={path}
                        stroke="url(#bezierShimmerGradient)"
                        strokeWidth="1.5"
                        fill="none"
                        opacity="0.8"
                      />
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
            })
        )}
    </svg>
  );
}
