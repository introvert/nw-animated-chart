import { MessageSquare, Brain, Zap, Bot } from "lucide-react";
import { GoogleLogo, BingLogo, YouTubeLogo, GoogleMapsLogo } from "./icons";
import type { Node, TooltipData, ResponsiveSpacing } from "./types";

// Grid system constants
export const GRID_SIZE = 120; // Base grid unit size
export const INPUT_X = 80; // Input field position (left side)
export const START_Y = 30; // Vertical position

// Node IDs
export const PROCESSORS = ["processor-1", "processor-2", "processor-3"];
export const TOOLS = ["tool-1", "tool-2", "tool-3", "tool-4"];

// Fixed spacing configuration
export const FIXED_SPACING: ResponsiveSpacing = {
  inputToProcessor: 4.5,
  inputToTools: 7.0,
};

// Sample questions for typing animation
export const SAMPLE_QUESTIONS = [
  "What is the suitable tool for CRM in Finland?",
  "Best project management software for startups?",
  "How to optimize workflows for remote teams?",
  "Top collaboration tools for distributed teams?",
  "Which analytics platform is best for SaaS?",
];

// Create query nodes with responsive spacing
export const createQueryNodes = (responsiveSpacing: ResponsiveSpacing): Node[] => [
  {
    id: "user-question",
    x: INPUT_X + GRID_SIZE * 0.5,
    y: START_Y + GRID_SIZE * 1.5,
    title: "User Query",
    icon: <MessageSquare className="w-4 h-4" />,
    level: 0,
    description: "Query Input",
  },
  {
    id: "processor-1",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToProcessor,
    y: START_Y + GRID_SIZE * 0.8,
    title: "OpenAI",
    icon: <Brain className="w-4 h-4" />,
    level: 1,
    description: "AI Processing",
  },
  {
    id: "processor-2",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToProcessor,
    y: START_Y + GRID_SIZE * 1.5,
    title: "Perplexity",
    icon: <Zap className="w-4 h-4" />,
    level: 1,
    description: "AI Search",
  },
  {
    id: "processor-3",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToProcessor,
    y: START_Y + GRID_SIZE * 2.2,
    title: "Google AI",
    icon: <Bot className="w-4 h-4" />,
    level: 1,
    description: "AI Assistant",
  },
  {
    id: "tool-1",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToTools,
    y: START_Y + GRID_SIZE * 0.5,
    title: "Google",
    icon: <GoogleLogo />,
    level: 2,
    description: "Search Engine",
  },
  {
    id: "tool-2",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToTools,
    y: START_Y + GRID_SIZE * 1.2,
    title: "Bing",
    icon: <BingLogo />,
    level: 2,
    description: "Search Engine",
  },
  {
    id: "tool-3",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToTools,
    y: START_Y + GRID_SIZE * 1.9,
    title: "YouTube",
    icon: <YouTubeLogo />,
    level: 2,
    description: "Video Search",
  },
  {
    id: "tool-4",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToTools,
    y: START_Y + GRID_SIZE * 2.6,
    title: "Google Maps",
    icon: <GoogleMapsLogo />,
    level: 2,
    description: "Location Search",
  },
];

// Tooltip content examples
export const TOOLTIP_EXAMPLES: TooltipData[] = [
  {
    id: "1",
    content: "best CRM tool Finland",
    subContent: "retrieving rankings.. analyzing",
    status: "analyzing",
  },
  {
    id: "2",
    content: "best CRM tool Finland",
    subContent: "Position 8",
    newPosition: "2",
    status: "complete",
    change: "up",
  },
  {
    id: "3",
    content: "HubSpot vs Salesforce",
    subContent: "comparing features.. processing",
    status: "processing",
  },
  {
    id: "4",
    content: "SaaS project management",
    subContent: "Position 12",
    newPosition: "3",
    status: "complete",
    change: "up",
  },
  {
    id: "5",
    content: "Finnish market analysis",
    subContent: "scanning local competitors..",
    status: "analyzing",
  },
  {
    id: "6",
    content: "cloud storage solutions",
    subContent: "Position 15",
    newPosition: "4",
    status: "complete",
    change: "up",
  },
  {
    id: "7",
    content: "keyword difficulty: 65%",
    subContent: "analyzing search volume..",
    status: "processing",
  },
  {
    id: "8",
    content: "organic traffic",
    subContent: "target achieved",
    newPosition: "+142%",
    change: "up",
    status: "complete",
    hasTargetIcon: true,
  },
];

