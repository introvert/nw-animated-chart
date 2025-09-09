"use client"

import type React from "react"
import { useEffect, useState, useCallback, useMemo } from "react"
import {
  BarChart3,
  PieChart,
  TrendingUp,
  Activity,
  Zap,
  Database,
  Search,
  Target,
  FileText,
  Brain,
  Bot,
  Globe,
  Link,
  FileCode,
  Settings,
  BarChart,
  Microscope,
  Eye,
  Wrench,
  MessageSquare,
  Play,
} from "lucide-react"

interface Node {
  id: string
  x: number
  y: number
  title: string
  icon: React.ReactNode
  level: number
  description: string
}

interface Connection {
  from: string
  to: string
  delay: number
}

interface TooltipData {
  id: string
  content: string
  subContent?: string
  newPosition?: string
  status: "analyzing" | "complete" | "processing"
  change?: "up" | "down"
  hasTargetIcon?: boolean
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
)

const BingLogo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M5.71 3L3 4.41v13.68l2.71 1.41 4.72-2.35V8.26L18 10.41v3.68l-7.57 3.5L18 21l3-1.5V7.59L5.71 3z"
      fill="#00BCF2"
    />
  </svg>
)

const YahooLogo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M12.5 2L8.5 10h3l-2 8 8-12h-3l2-6h-4z" fill="#7B0099" />
    <circle cx="18" cy="18" r="2" fill="#FF0084" />
  </svg>
)

const GoogleMapsLogo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill="#EA4335" />
    <circle cx="12" cy="9" r="2.5" fill="#FFFFFF" />
  </svg>
)

const YouTubeLogo = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
    <path
      d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z"
      fill="#FF0000"
    />
    <path d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="#FFFFFF"/>
  </svg>
)

// Change indicator icons
const UpArrowIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
    <path d="M7 14l5-5 5 5" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const DownArrowIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
    <path d="M7 10l5 5 5-5" stroke="#ef4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

// Target achievement icon
const TargetIcon = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="10" stroke="#10b981" strokeWidth="2"/>
    <circle cx="12" cy="12" r="6" stroke="#10b981" strokeWidth="2"/>
    <circle cx="12" cy="12" r="2" fill="#10b981"/>
  </svg>
)

// Responsive spacing system - easily adjustable
const GRID_SIZE = 120 // Base grid unit size
const INPUT_X = 80 // Input field position (left side)
const START_X = 650 // Start position for other node groups
const START_Y = 30 // Vertical position

// AI Query Flow nodes - closer and evenly aligned
// Create nodes with responsive spacing - this needs to be inside the component
const createAiQueryNodes = (responsiveSpacing: { inputToAI: number; inputToSearch: number }): Node[] => [
  {
    id: "user-question",
    x: INPUT_X + GRID_SIZE * 0.5, // Keep input position the same
    y: START_Y + GRID_SIZE * 1.5,
    title: "User Question",
    icon: <MessageSquare className="w-4 h-4" />,
    level: 0,
    description: "Query Input",
  },
  {
    id: "openai",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToAI, // Responsive spacing
    y: START_Y + GRID_SIZE * 0.8,
    title: "OpenAI",
    icon: <Brain className="w-4 h-4" />,
    level: 1,
    description: "AI Processing",
  },
  {
    id: "perplexity",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToAI, // Responsive spacing
    y: START_Y + GRID_SIZE * 1.5,
    title: "Perplexity",
    icon: <Zap className="w-4 h-4" />,
    level: 1,
    description: "AI Search",
  },
  {
    id: "google-ai",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToAI, // Responsive spacing
    y: START_Y + GRID_SIZE * 2.2,
    title: "Google AI",
    icon: <Bot className="w-4 h-4" />,
    level: 1,
    description: "AI Assistant",
  },
  {
    id: "google-search",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToSearch, // Responsive spacing
    y: START_Y + GRID_SIZE * 0.5,
    title: "Google",
    icon: <GoogleLogo />,
    level: 2,
    description: "Search Engine",
  },
  {
    id: "bing",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToSearch, // Responsive spacing
    y: START_Y + GRID_SIZE * 1.2,
    title: "Bing",
    icon: <BingLogo />,
    level: 2,
    description: "Search Engine",
  },
  {
    id: "youtube",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToSearch, // Responsive spacing
    y: START_Y + GRID_SIZE * 1.9,
    title: "YouTube",
    icon: <YouTubeLogo />,
    level: 2,
    description: "Video Search",
  },
  {
    id: "google-maps",
    x: INPUT_X + GRID_SIZE * responsiveSpacing.inputToSearch, // Responsive spacing
    y: START_Y + GRID_SIZE * 2.6,
    title: "Google Maps",
    icon: <GoogleMapsLogo />,
    level: 2,
    description: "Location Search",
  },
]

const nodes: Node[] = [
  {
    id: "data-source",
    x: START_X,
    y: START_Y + GRID_SIZE * 2,
    title: "Data Source",
    icon: <Database className="w-5 h-5" />,
    level: 0,
    description: "Raw Data Input",
  },
  {
    id: "processing",
    x: START_X + GRID_SIZE * 2.5,
    y: START_Y + GRID_SIZE * 1,
    title: "Processing",
    icon: <Zap className="w-5 h-5" />,
    level: 1,
    description: "Data Transformation",
  },
  {
    id: "analytics",
    x: START_X + GRID_SIZE * 2.5,
    y: START_Y + GRID_SIZE * 3,
    title: "Analytics",
    icon: <Activity className="w-5 h-5" />,
    level: 1,
    description: "Statistical Analysis",
  },
  {
    id: "bar-chart",
    x: START_X + GRID_SIZE * 5,
    y: START_Y + GRID_SIZE * 0.5,
    title: "Bar Chart",
    icon: <BarChart3 className="w-5 h-5" />,
    level: 2,
    description: "Categorical Data",
  },
  {
    id: "pie-chart",
    x: START_X + GRID_SIZE * 5,
    y: START_Y + GRID_SIZE * 2,
    title: "Pie Chart",
    icon: <PieChart className="w-5 h-5" />,
    level: 2,
    description: "Distribution View",
  },
  {
    id: "trend-chart",
    x: START_X + GRID_SIZE * 5,
    y: START_Y + GRID_SIZE * 3.5,
    title: "Trend Analysis",
    icon: <TrendingUp className="w-5 h-5" />,
    level: 2,
    description: "Time Series Data",
  },
]

// Core SEO Process nodes - evenly spaced horizontal layout
const coreProcessNodes: Node[] = [
  {
    id: "research",
    x: START_X + GRID_SIZE * 1.5,
    y: START_Y + GRID_SIZE * 2,
    title: "Research",
    icon: <Microscope className="w-5 h-5" />,
    level: 1,
    description: "Market Analysis",
  },
  {
    id: "tracking",
    x: START_X + GRID_SIZE * 3.5,
    y: START_Y + GRID_SIZE * 2,
    title: "Tracking",
    icon: <Eye className="w-5 h-5" />,
    level: 1,
    description: "Performance Monitoring",
  },
  {
    id: "optimization",
    x: START_X + GRID_SIZE * 5.5,
    y: START_Y + GRID_SIZE * 2,
    title: "Optimization",
    icon: <Wrench className="w-5 h-5" />,
    level: 1,
    description: "Strategy Implementation",
  },
]

// SEO Tools nodes
const seoNodes: Node[] = [
  {
    id: "rank-tracker",
    x: START_X,
    y: START_Y + GRID_SIZE,
    title: "Rank Tracker",
    icon: <TrendingUp className="w-5 h-5" />,
    level: 0,
    description: "Position Monitoring",
  },
  {
    id: "ai-llm-tracker",
    x: START_X + GRID_SIZE * 2,
    y: START_Y,
    title: "AI LLM Tracker",
    icon: <Brain className="w-5 h-5" />,
    level: 1,
    description: "AI Model Analysis",
  },
  {
    id: "site-audit",
    x: START_X,
    y: START_Y + GRID_SIZE * 3,
    title: "Site Audit",
    icon: <Search className="w-5 h-5" />,
    level: 0,
    description: "Technical Analysis",
  },
  {
    id: "seo-reports",
    x: START_X + GRID_SIZE * 2,
    y: START_Y + GRID_SIZE * 2,
    title: "SEO Reports",
    icon: <FileText className="w-5 h-5" />,
    level: 1,
    description: "Performance Reports",
  },
  {
    id: "keyword-research",
    x: START_X + GRID_SIZE * 4,
    y: START_Y + GRID_SIZE,
    title: "Keyword Research",
    icon: <Target className="w-5 h-5" />,
    level: 2,
    description: "Search Insights",
  },
  {
    id: "content-optimizer",
    x: START_X + GRID_SIZE * 4,
    y: START_Y + GRID_SIZE * 3,
    title: "Content Optimizer",
    icon: <Activity className="w-5 h-5" />,
    level: 2,
    description: "Content Analysis",
  },
]

// SEO Agent nodes - consistent grid layout
const seoAgentNodes: Node[] = [
  {
    id: "homepage",
    x: START_X,
    y: START_Y + GRID_SIZE * 2,
    title: "Homepage",
    icon: <Globe className="w-5 h-5" />,
    level: 0,
    description: "Entry Point Analysis",
  },
  {
    id: "meta-analysis",
    x: START_X + GRID_SIZE * 2.5,
    y: START_Y + GRID_SIZE * 1,
    title: "Meta Analysis",
    icon: <FileCode className="w-5 h-5" />,
    level: 1,
    description: "Tags & Structure",
  },
  {
    id: "content-scan",
    x: START_X + GRID_SIZE * 2.5,
    y: START_Y + GRID_SIZE * 3,
    title: "Content Scan",
    icon: <FileText className="w-5 h-5" />,
    level: 1,
    description: "Content Quality",
  },
  {
    id: "link-analysis",
    x: START_X + GRID_SIZE * 5,
    y: START_Y + GRID_SIZE * 0.5,
    title: "Link Analysis",
    icon: <Link className="w-5 h-5" />,
    level: 2,
    description: "Internal Links",
  },
  {
    id: "performance",
    x: START_X + GRID_SIZE * 5,
    y: START_Y + GRID_SIZE * 2,
    title: "Performance",
    icon: <BarChart className="w-5 h-5" />,
    level: 2,
    description: "Speed & Core Vitals",
  },
  {
    id: "recommendations",
    x: START_X + GRID_SIZE * 5,
    y: START_Y + GRID_SIZE * 3.5,
    title: "Recommendations",
    icon: <Settings className="w-5 h-5" />,
    level: 2,
    description: "Action Items",
  },
]

const connections: Connection[] = [
  { from: "data-source", to: "processing", delay: 0.5 },
  { from: "data-source", to: "analytics", delay: 0.8 },
  { from: "processing", to: "bar-chart", delay: 1.2 },
  { from: "processing", to: "pie-chart", delay: 1.5 },
  { from: "analytics", to: "pie-chart", delay: 1.8 },
  { from: "analytics", to: "trend-chart", delay: 2.1 },
]

const coreProcessConnections: Connection[] = [
  { from: "research", to: "tracking", delay: 0.5 },
  { from: "tracking", to: "optimization", delay: 0.8 },
]

const seoConnections: Connection[] = [
  { from: "rank-tracker", to: "ai-llm-tracker", delay: 0.5 },
  { from: "rank-tracker", to: "seo-reports", delay: 0.8 },
  { from: "site-audit", to: "seo-reports", delay: 1.0 },
  { from: "ai-llm-tracker", to: "keyword-research", delay: 1.3 },
  { from: "seo-reports", to: "keyword-research", delay: 1.6 },
]

const seoAgentConnections: Connection[] = [
  { from: "homepage", to: "meta-analysis", delay: 0.5 },
  { from: "homepage", to: "content-scan", delay: 0.8 },
  { from: "meta-analysis", to: "link-analysis", delay: 1.2 },
  { from: "meta-analysis", to: "performance", delay: 1.5 },
  { from: "content-scan", to: "performance", delay: 1.8 },
  { from: "content-scan", to: "recommendations", delay: 2.1 },
]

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
]

export default function AnimatedDiagramCharts() {
  const [animatedConnections, setAnimatedConnections] = useState<Set<string>>(new Set())
  const [hoveredNode, setHoveredNode] = useState<string | null>(null)
  const [animatedNodes, setAnimatedNodes] = useState<Set<string>>(new Set())
  const [coreProcessAnimatedConnections, setCoreProcessAnimatedConnections] = useState<Set<string>>(new Set())
  const [coreProcessAnimatedNodes, setCoreProcessAnimatedNodes] = useState<Set<string>>(new Set())
  const [seoAnimatedConnections, setSeoAnimatedConnections] = useState<Set<string>>(new Set())
  const [seoAnimatedNodes, setSeoAnimatedNodes] = useState<Set<string>>(new Set())
  const [seoAgentAnimatedConnections, setSeoAgentAnimatedConnections] = useState<Set<string>>(new Set())
  const [seoAgentAnimatedNodes, setSeoAgentAnimatedNodes] = useState<Set<string>>(new Set())
  const [aiQueryAnimatedConnections, setAiQueryAnimatedConnections] = useState<Set<string>>(new Set())
  const [aiQueryAnimatedNodes, setAiQueryAnimatedNodes] = useState<Set<string>>(new Set())
  const [typedText, setTypedText] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [showGradient, setShowGradient] = useState(false)
  const [gradientKey, setGradientKey] = useState(0)
  const [activeNodes, setActiveNodes] = useState<Set<string>>(new Set())
  const [fadingNodes, setFadingNodes] = useState<Set<string>>(new Set())
  const [selectedAiProvider, setSelectedAiProvider] = useState<string | null>(null)
  const [selectedSearchEngines, setSelectedSearchEngines] = useState<string[]>([])
  const [flashingNodes, setFlashingNodes] = useState<Set<string>>(new Set())
  const [cycleCount, setCycleCount] = useState(0)
  const [activeTooltips, setActiveTooltips] = useState<Map<string, TooltipData>>(new Map())
  const [screenWidth, setScreenWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200)

  // Responsive spacing hook
  useEffect(() => {
    const handleResize = () => {
      setScreenWidth(window.innerWidth)
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Memoize responsive spacing to avoid recalculation
  const responsiveSpacing = useMemo(() => {
    if (screenWidth < 1024) {
      return { inputToAI: 3.2, inputToSearch: 5.5 }
    } else if (screenWidth < 1440) {
      return { inputToAI: 4.2, inputToSearch: 6.8 }
    } else {
      return { inputToAI: 4.8, inputToSearch: 7.5 }
    }
  }, [screenWidth])

  // Create responsive nodes based on screen size
  const aiQueryNodes = useMemo(() => createAiQueryNodes(responsiveSpacing), [responsiveSpacing])

  // Define arrays at component level for access in animation events
  const aiProviders = ["openai", "perplexity", "google-ai"]
  const searchEngines = ["google-search", "bing", "youtube", "google-maps"]

  // Memoize expensive calculations for better performance
  const memoizedNodes = useMemo(() => nodes, [])
  const memoizedConnections = useMemo(() => connections, [])
  const memoizedCoreProcessNodes = useMemo(() => coreProcessNodes, [])
  const memoizedAiQueryNodes = useMemo(() => aiQueryNodes, [aiQueryNodes])

  // Optimized hover handlers to prevent unnecessary re-renders
  const handleNodeHover = useCallback((nodeId: string | null) => {
    setHoveredNode(nodeId)
  }, [])

  // Throttled animation state updates
  const updateAnimatedNodes = useCallback((nodeId: string, setter: React.Dispatch<React.SetStateAction<Set<string>>>) => {
    setter((prev) => new Set([...prev, nodeId]))
  }, [])

  useEffect(() => {
    // Array of questions to cycle through
    const questions = [
      "What is the suitable tool for CRM in Finland?",
      "Best project management software for startups?",
      "How to optimize SEO for e-commerce websites?",
      "Which AI tools are best for content creation?",
      "Top cloud storage solutions for businesses?",
      "What are the latest digital marketing trends?"
    ]

    let currentQuestionIndex = 0

    // Show all AI nodes immediately
    const allAiNodes = aiQueryNodes.map((node) => node.id)
    setAiQueryAnimatedNodes(new Set(allAiNodes))

    const startTypingCycle = () => {
      const currentQuestion = questions[currentQuestionIndex]

      // SMOOTH APPROACH: Consistent, smooth typing animation
      setIsTyping(true)
      setTypedText("") // Clear previous text
      setShowGradient(false) // Reset gradient state
      setGradientKey(prev => prev + 1) // Force new element creation
      let currentIndex = 0
      let lastTime = 0
      const targetSpeed = 120 // Characters per second for fast, smooth typing

      const smoothType = () => {
        if (currentIndex < currentQuestion.length) {
          // Fast increment with slight natural variation
          currentIndex++
          setTypedText(currentQuestion.slice(0, currentIndex))

          // Add slight variation for natural feel (±20% timing variation)
          const baseDelay = 1000 / targetSpeed
          const variation = baseDelay * 0.2 * (Math.random() - 0.5)
          const delay = Math.max(baseDelay + variation, 5) // Minimum 5ms delay

          setTimeout(smoothType, delay)
        } else {
          setIsTyping(false)
          setShowGradient(true)

          // Move to next question for next cycle
          currentQuestionIndex = (currentQuestionIndex + 1) % questions.length

          // Start cycling after typing completes
          setTimeout(() => {
            // Clear previous selections and tooltips
            setAiQueryAnimatedConnections(new Set())
            setFlashingNodes(new Set())
            setActiveTooltips(new Map())
            setActiveNodes(new Set())
            setFadingNodes(new Set())

            // Randomly select one AI provider
            const randomAi = aiProviders[Math.floor(Math.random() * aiProviders.length)]
            setSelectedAiProvider(randomAi)
            setFlashingNodes(new Set([randomAi]))
            setActiveNodes(new Set([randomAi])) // Keep node active during animation

            // Animate connection from user question to selected AI
            setTimeout(() => {
              setAiQueryAnimatedConnections((prev) => new Set([...prev, `user-question-${randomAi}`]))
            }, 500)

            // Then randomly select 1-3 search engines
            setTimeout(() => {
              const numSearchEngines = Math.floor(Math.random() * 3) + 1
              const shuffledSearchEngines = [...searchEngines].sort(() => 0.5 - Math.random())
              const selectedEngines = shuffledSearchEngines.slice(0, numSearchEngines)

              setSelectedSearchEngines(selectedEngines)
              setFlashingNodes((prev) => new Set([...prev, ...selectedEngines]))
              setActiveNodes((prev) => new Set([...prev, ...selectedEngines])) // Keep search engines active

              // Animate connections and show ONE tooltip at a time
              selectedEngines.forEach((engine, index) => {
                setTimeout(() => {
                  setAiQueryAnimatedConnections((prev) => new Set([...prev, `${randomAi}-${engine}`]))

                  // Only show tooltip for the first selected engine
                  if (index === 0) {
                    setTimeout(() => {
                      const randomTooltip = tooltipExamples[Math.floor(Math.random() * tooltipExamples.length)]
                      setActiveTooltips(
                        new Map([[engine, {
                          id: engine,
                          content: randomTooltip.content,
                          subContent: randomTooltip.subContent,
                          newPosition: randomTooltip.newPosition,
                          status: randomTooltip.status,
                          change: randomTooltip.change,
                        }]])
                      )

                      if (randomTooltip.status === "analyzing" || randomTooltip.status === "processing") {
                        setTimeout(() => {
                          const completeTooltip = tooltipExamples.find((t) => t.status === "complete") || tooltipExamples[1]
                          setActiveTooltips(
                            new Map([[engine, {
                              id: engine,
                              content: completeTooltip.content,
                              subContent: completeTooltip.subContent,
                              newPosition: completeTooltip.newPosition,
                              status: completeTooltip.status,
                              change: completeTooltip.change,
                            }]])
                          )
                        }, 2000)
                      }
                    }, 800)
                  }
                }, index * 200)
              })

              setTimeout(() => {
                setFlashingNodes(new Set())
              }, 2000)

              setTimeout(() => {
                // Start fade-out animation for all active nodes
                setFadingNodes(new Set(activeNodes))
                setActiveNodes(new Set()) // Clear active nodes

                setTimeout(() => {
                  setActiveTooltips(new Map())
                  setFadingNodes(new Set()) // Clear fading nodes
                  setTimeout(() => {
                    startTypingCycle()
                  }, 1000)
                }, 1000) // Wait for fade-out to complete
              }, 4000)
            }, 1000)
          }, 500)
        }
      }

      // Start the smooth typing animation
      smoothType()
    }

    // Start the first question cycle
    startTypingCycle()

    // Continue with other sections...
    // Animate nodes first with faster, smoother timing
    nodes.forEach((node, index) => {
      setTimeout(() => {
        setAnimatedNodes((prev) => new Set([...prev, node.id]))
      }, index * 80) // Reduced from 150ms to 80ms for much faster flow
    })

    // Then animate connections with faster timing
    connections.forEach((connection, index) => {
      setTimeout(
        () => {
          setAnimatedConnections((prev) => new Set([...prev, `${connection.from}-${connection.to}`]))
        },
        (connection.delay + 0.5) * 1000, // Reduced delay for faster flow
      )
    })

    // Animate Core Process nodes after main diagram with faster timing
    coreProcessNodes.forEach((node, index) => {
      setTimeout(
        () => {
          setCoreProcessAnimatedNodes((prev) => new Set([...prev, node.id]))
        },
        1500 + index * 60, // Much faster: reduced delay and interval
      )
    })

    // Animate Core Process connections with faster timing
    coreProcessConnections.forEach((connection, index) => {
      setTimeout(
        () => {
          setCoreProcessAnimatedConnections((prev) => new Set([...prev, `${connection.from}-${connection.to}`]))
        },
        2000 + (connection.delay + 0.3) * 1000, // Faster connections
      )
    })

    // Animate SEO nodes after core process
    const seoToolIds = [
      "rank-tracker",
      "ai-llm-tracker",
      "site-audit",
      "seo-reports",
      "keyword-research",
      "content-optimizer",
    ]
    seoToolIds.forEach((id, index) => {
      setTimeout(
        () => {
          setSeoAnimatedNodes((prev) => new Set([...prev, id]))
        },
        6000 + index * 200,
      )
    })

    // Animate SEO connections
    seoConnections.forEach((connection, index) => {
      setTimeout(
        () => {
          setSeoAnimatedConnections((prev) => new Set([...prev, `${connection.from}-${connection.to}`]))
        },
        7000 + (connection.delay + 1) * 1000,
      )
    })

    // Animate SEO Agent nodes after SEO tools
    seoAgentNodes.forEach((node, index) => {
      setTimeout(
        () => {
          setSeoAgentAnimatedNodes((prev) => new Set([...prev, node.id]))
        },
        9000 + index * 200,
      )
    })

    // Animate SEO Agent connections
    seoAgentConnections.forEach((connection, index) => {
      setTimeout(
        () => {
          setSeoAgentAnimatedConnections((prev) => new Set([...prev, `${connection.from}-${connection.to}`]))
        },
        10000 + (connection.delay + 1) * 1000,
      )
    })
  }, [])

  const getNodeById = (id: string) => nodes.find((node) => node.id === id)
  const getCoreProcessNodeById = (id: string) => coreProcessNodes.find((node) => node.id === id)
  const getSeoNodeById = (id: string) => seoNodes.find((node) => node.id === id)
  const getSeoAgentNodeById = (id: string) => seoAgentNodes.find((node) => node.id === id)
  const getAiQueryNodeById = (id: string) => aiQueryNodes.find((node) => node.id === id)

  // Calculate orthogonal (elbow) path between two nodes
  const calculateOrthogonalPath = (fromNode: Node, toNode: Node) => {
    const fromX = fromNode.x + (fromNode.id === "user-question" ? 160 : 24) // Center of smaller nodes
    const fromY = fromNode.y + 24
    const toX = toNode.x + 24
    const toY = toNode.y + 24

    // Calculate elbow point for clean orthogonal routing
    const midX = fromX + (toX - fromX) * 0.6

    // Create L-shaped path (horizontal then vertical)
    return `M ${fromX} ${fromY} L ${midX} ${fromY} L ${midX} ${toY} L ${toX} ${toY}`
  }

  // Calculate smooth Bézier curve path between two nodes
  const calculateBezierPath = (fromNode: Node, toNode: Node) => {
    const fromX = fromNode.x + (fromNode.id === "user-question" ? 160 : 24)
    const fromY = fromNode.y + 24
    const toX = toNode.x + 24
    const toY = toNode.y + 24

    // Calculate control points for smooth curve
    const deltaX = toX - fromX
    const deltaY = toY - fromY

    // For same-level nodes (like user-question to perplexity), create a straight line
    if (Math.abs(deltaY) < 10) {
      // Create a simple straight line for horizontal connections
      return `M ${fromX} ${fromY} L ${toX} ${toY}`
    }

    // Control points create a natural curve for different Y levels
    const cp1X = fromX + deltaX * 0.5
    const cp1Y = fromY
    const cp2X = fromX + deltaX * 0.5
    const cp2Y = toY

    // Create smooth cubic Bézier curve
    return `M ${fromX} ${fromY} C ${cp1X} ${cp1Y}, ${cp2X} ${cp2Y}, ${toX} ${toY}`
  }

  // Generate dynamic connections based on selected AI and search engines
  const getDynamicAiConnections = () => {
    const connections: Connection[] = []

    if (selectedAiProvider) {
      connections.push({ from: "user-question", to: selectedAiProvider, delay: 0.5 })

      selectedSearchEngines.forEach((engine, index) => {
        connections.push({ from: selectedAiProvider, to: engine, delay: 1.0 + index * 0.3 })
      })
    }

    return connections
  }

  return (
    <div className="w-full min-h-screen bg-black p-8 overflow-hidden animate-optimized">
      <div className="max-w-7xl mx-auto space-y-12 gpu-accelerated">
        {/* AI Query Flow Section */}
        <div>
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2 animate-flowingShimmer">AI Query Flow</h1>
            <p className="text-zinc-400">From user question to AI providers to search engines</p>
            <div className="text-xs text-zinc-500 mt-2">
              Cycle #{cycleCount + 1} • Active:{" "}
              {selectedAiProvider ? selectedAiProvider.replace("-", " ").toUpperCase() : "None"} →{" "}
              {selectedSearchEngines.length} search engines
            </div>
          </div>

          <div className="relative w-full h-[500px] bg-zinc-950 rounded-xl border border-zinc-800 overflow-hidden gpu-accelerated">
            {/* Grid background for reference */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-5" style={{ zIndex: 0 }}>
              <defs>
                <pattern id="aiGrid" width={GRID_SIZE} height={GRID_SIZE} patternUnits="userSpaceOnUse">
                  <path d={`M ${GRID_SIZE} 0 L 0 0 0 ${GRID_SIZE}`} fill="none" stroke="#27272a" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#aiGrid)" />
            </svg>

            {/* Level indicators */}
            <div className="absolute left-4 top-4 text-xs text-zinc-500 space-y-2">
              <div className="animate-fadeInLeft" style={{ animationDelay: "0.2s" }}>
                Level 0: User Input
              </div>
              <div className="animate-fadeInLeft" style={{ animationDelay: "0.4s" }}>
                Level 1: AI Processing
              </div>
              <div className="animate-fadeInLeft" style={{ animationDelay: "0.6s" }}>
                Level 2: Search Results
              </div>
            </div>

            {/* Cycle indicator */}
            <div className="absolute right-4 top-4 flex items-center gap-2 text-xs text-zinc-500">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span>Auto-cycling every 8s</span>
            </div>

            {/* SVG for connections */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
              <defs>
                <linearGradient id="aiConnectionShimmer" x1="0%" y1="0%" x2="100%" y2="0%">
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

                {/* Enhanced Bézier curve gradients */}
                <linearGradient id="bezierFlowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0">
                    <animate attributeName="stop-opacity" values="0;0.8;0" dur="2s" repeatCount="indefinite" />
                  </stop>
                  <stop offset="25%" stopColor="#8b5cf6" stopOpacity="0">
                    <animate attributeName="stop-opacity" values="0;0.6;0" dur="2s" begin="0.3s" repeatCount="indefinite" />
                  </stop>
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0">
                    <animate attributeName="stop-opacity" values="0;1;0" dur="2s" begin="0.6s" repeatCount="indefinite" />
                  </stop>
                  <stop offset="75%" stopColor="#06d6a0" stopOpacity="0">
                    <animate attributeName="stop-opacity" values="0;0.6;0" dur="2s" begin="0.9s" repeatCount="indefinite" />
                  </stop>
                  <stop offset="100%" stopColor="#06b6d4" stopOpacity="0">
                    <animate attributeName="stop-opacity" values="0;0.8;0" dur="2s" begin="1.2s" repeatCount="indefinite" />
                  </stop>
                </linearGradient>

                <linearGradient id="bezierShimmerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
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

                <marker id="aiArrowhead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#ffffff" />
                </marker>

                <marker id="aiArrowheadDim" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#71717a" />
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
              {aiQueryNodes.slice(1).map((aiNode) => {
                // Connection from user-question to each AI provider
                const userNode = getAiQueryNodeById("user-question")
                if (!userNode) return null

                const path = calculateBezierPath(userNode, aiNode)
                const connectionKey = `user-question-${aiNode.id}`
                const isActive = aiQueryAnimatedConnections.has(connectionKey)

                return (
                  <g key={connectionKey}>
                    {/* Base path with gradient */}
                    <path
                      d={path}
                      stroke={isActive ? "url(#bezierFlowGradient)" : "#71717a"}
                      strokeWidth={isActive ? "2.5" : "1.5"}
                      fill="none"
                      markerEnd={isActive ? "url(#aiArrowhead)" : "url(#aiArrowheadDim)"}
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
                          <animateMotion dur="1.5s" repeatCount="indefinite" path={path} />
                        </circle>
                        <circle r="1.5" fill="#ffffff" opacity="0.9">
                          <animateMotion dur="1.5s" repeatCount="indefinite" path={path} begin="0.3s" />
                        </circle>
                        <circle r="1" fill="#06d6a0" opacity="0.6">
                          <animateMotion dur="1.5s" repeatCount="indefinite" path={path} begin="0.6s" />
                        </circle>
                      </>
                    )}
                  </g>
                )
              })}

              {/* Show ALL possible connections from AI providers to search engines */}
              {aiQueryNodes
                .filter((node) => node.level === 1)
                .map((aiNode) => {
                  return aiQueryNodes
                    .filter((node) => node.level === 2)
                    .map((searchNode) => {
                      const path = calculateBezierPath(aiNode, searchNode)
                      const connectionKey = `${aiNode.id}-${searchNode.id}`
                      const isActive = aiQueryAnimatedConnections.has(connectionKey)

                      return (
                        <g key={connectionKey}>
                          {/* Base Bézier path with gradient */}
                          <path
                            d={path}
                            stroke={isActive ? "url(#bezierFlowGradient)" : "#71717a"}
                            strokeWidth={isActive ? "2.5" : "1"}
                            fill="none"
                            markerEnd={isActive ? "url(#aiArrowhead)" : "url(#aiArrowheadDim)"}
                            filter={isActive ? "url(#aiConnectionGlow)" : "none"}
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
                              <circle r="2" fill="#ffffff" opacity="0.9" className="animate-pulse">
                                <animateMotion dur="4s" repeatCount="indefinite" path={path} />
                              </circle>
                              <circle r="1.5" fill="#ffffff" opacity="0.6">
                                <animateMotion dur="4s" repeatCount="indefinite" path={path} begin="1s" />
                              </circle>
                            </>
                          )}
                        </g>
                      )
                    })
                })}
            </svg>

            {/* AI Query Nodes */}
            {aiQueryNodes.map((node, index) => {
              const isUserQuestion = node.id === "user-question"
              const isFlashing = flashingNodes.has(node.id)
              const isSelected = selectedAiProvider === node.id || selectedSearchEngines.includes(node.id)
              const isSearchEngine = node.level === 2
              const tooltip = activeTooltips.get(node.id)

              return (
                <div
                  key={node.id}
                  className={`absolute smooth-transition cursor-pointer node-container gpu-accelerated opacity-100 translate-y-0 ${
                    isUserQuestion ? "z-50" : hoveredNode === node.id ? "z-40" : "z-20"
                  }`}
                  style={{
                    left: node.x,
                    top: node.y,
                    willChange: 'transform, opacity',
                  }}
                  onMouseEnter={() => handleNodeHover(node.id)}
                  onMouseLeave={() => handleNodeHover(null)}
                >
                  {isUserQuestion ? (
                    // Special styling for user question with typed text - highest z-index
                    <div className="relative">{/* Removed icon from here */}
                      <div
                        className={`w-80 h-12 rounded-lg bg-zinc-900 border transition-all duration-300 ease-out flex items-center justify-start px-4 text-white ${
                          hoveredNode === node.id
                            ? "animate-borderGlow"
                            : "border-zinc-700 hover:animate-borderGlow"
                        }`}
                        style={{
                          backdropFilter: 'blur(8px)',
                          backgroundColor: 'rgba(24, 24, 27, 0.95)',
                        }}
                      >
                        <span className="text-sm font-mono text-left">
                          <span
                            key={`gradient-${gradientKey}`}
                            className={`${showGradient ? 'animate-gradientSweepOnce bg-clip-text text-transparent' : 'text-white'}`}
                            style={showGradient ? {
                              backgroundImage: 'linear-gradient(90deg, transparent 0%, #9ca3af 20%, #ffffff 40%, #ffffff 60%, #9ca3af 80%, transparent 100%)',
                              backgroundSize: '300% 100%',
                              WebkitBackgroundClip: 'text',
                              WebkitTextFillColor: 'transparent'
                            } : {}}
                            onAnimationEnd={() => {
                              // Smooth transition: let the animation fade to white naturally
                              setTimeout(() => {
                                setShowGradient(false)
                              }, 300) // Small delay for smooth visual transition
                            }}
                          >
                            {typedText}
                          </span>
                          {isTyping && <span className="animate-typingCursor text-white font-thin">|</span>}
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
                        willChange: 'transform, opacity',
                      }}
                    >
                      {node.icon}
                    </div>
                  )}

                  {/* Animated Tooltip for Search Engines */}
                  {isSearchEngine && tooltip && (
                    <div className="absolute left-20 top-0 z-30 animate-tooltipSlideIn" style={{ minWidth: "180px" }}>
                      <div
                        className="bg-zinc-900 border border-zinc-700 rounded-lg p-3 shadow-lg animate-tooltipPulse"
                        style={{
                          backdropFilter: 'blur(8px)',
                          backgroundColor: 'rgba(24, 24, 27, 0.95)',
                        }}
                      >
                        <div className="text-white text-xs font-medium mb-1 animate-fadeIn">{tooltip.content}</div>
                        <div className="flex items-center gap-1">
                          {tooltip.status === "complete" && tooltip.newPosition ? (
                            <div className="flex items-center gap-1 animate-fadeIn">
                              <span className="text-[10px] text-zinc-400">{tooltip.subContent}</span>
                              <div className="flex items-center gap-1">
                                {tooltip.change === "up" ? <UpArrowIcon /> : <DownArrowIcon />}
                                <span className="text-[10px] text-green-400 font-medium">{tooltip.newPosition}</span>
                              </div>
                            </div>
                          ) : (
                            <div
                              className={`text-[10px] animate-fadeIn flex items-center gap-1 ${
                                tooltip.status === "analyzing"
                                  ? "text-blue-300"
                                  : tooltip.status === "processing"
                                    ? "text-purple-300"
                                    : "text-zinc-400"
                              }`}
                            >
                              {tooltip.hasTargetIcon && <TargetIcon />}
                              <span>
                                {tooltip.subContent}
                                {tooltip.status === "analyzing" && <span className="animate-pulse ml-1">...</span>}
                                {tooltip.status === "processing" && <span className="animate-pulse ml-1">...</span>}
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
                    className={`mt-2 text-left transition-all duration-500 ease-out ${isUserQuestion ? "w-80" : "w-16"} ${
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
                  {!isUserQuestion && (node.level === 1 || node.level === 2) && (activeNodes.has(node.id) || isFlashing || isSelected) && (
                    <div
                      className="absolute -top-1 -right-1 w-3 h-3 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center animate-badgeSlideUp"
                    >
                      <span className="text-[10px] text-white font-medium">
                        {node.level}
                      </span>
                    </div>
                  )}

                  <div
                    className={`absolute top-6 -right-1 w-1 h-1 rounded-full opacity-40 ${
                      isSelected ? "bg-green-400" : "bg-zinc-600"
                    }`}
                  />
                  <div
                    className={`absolute top-6 -left-1 w-1 h-1 rounded-full opacity-40 ${
                      isSelected ? "bg-green-400" : "bg-zinc-600"
                    }`}
                  />
                </div>
              )
            })}
          </div>
        </div>

        {/* Core SEO Process Section */}
        <div>
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-white mb-2 animate-flowingShimmer">Core SEO Process</h2>
            <p className="text-zinc-400">Essential workflow methodology</p>
          </div>

          <div className="relative w-full h-[500px] bg-zinc-950 rounded-xl border border-zinc-800 overflow-hidden">
            {/* Grid background for reference */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-5" style={{ zIndex: 0 }}>
              <defs>
                <pattern id="coreGrid" width={GRID_SIZE} height={GRID_SIZE} patternUnits="userSpaceOnUse">
                  <path d={`M ${GRID_SIZE} 0 L 0 0 0 ${GRID_SIZE}`} fill="none" stroke="#27272a" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#coreGrid)" />
            </svg>

            {/* Process indicators */}
            <div className="absolute left-4 top-4 text-xs text-zinc-500 space-y-2">
              <div className="animate-fadeInLeft" style={{ animationDelay: "3.2s" }}>
                Phase 1: Research
              </div>
              <div className="animate-fadeInLeft" style={{ animationDelay: "3.4s" }}>
                Phase 2: Tracking
              </div>
              <div className="animate-fadeInLeft" style={{ animationDelay: "3.6s" }}>
                Phase 3: Optimization
              </div>
            </div>

            {/* Process flow indicator */}
            <div className="absolute right-4 top-4 flex items-center gap-2 text-xs text-zinc-500">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="animate-fadeInLeft" style={{ animationDelay: "4s" }}>
                Sequential Process
              </span>
            </div>

            {/* SVG for orthogonal connections */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
              <defs>
                <linearGradient id="coreConnectionShimmer" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="30%" stopColor="transparent" />
                  <stop offset="40%" stopColor="#10b981" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.9" />
                  <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.3" />
                  <stop offset="70%" stopColor="transparent" />
                  <stop offset="100%" stopColor="transparent" />
                  <animateTransform
                    attributeName="gradientTransform"
                    type="translate"
                    values="-300 0;300 0;-300 0"
                    dur="2.8s"
                    repeatCount="indefinite"
                  />
                </linearGradient>

                <marker id="coreArrowhead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#ffffff" />
                </marker>

                <marker id="coreArrowheadDim" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#71717a" />
                </marker>

                <filter id="coreConnectionGlow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {coreProcessConnections.map((connection) => {
                const fromNode = getCoreProcessNodeById(connection.from)
                const toNode = getCoreProcessNodeById(connection.to)
                const connectionKey = `${connection.from}-${connection.to}`
                const isActive = coreProcessAnimatedConnections.has(connectionKey)

                if (!fromNode || !toNode) return null

                // For horizontal connections, use straight line
                const fromX = fromNode.x + 32
                const fromY = fromNode.y + 32
                const toX = toNode.x + 32
                const toY = toNode.y + 32
                const path = `M ${fromX} ${fromY} L ${toX} ${toY}`

                return (
                  <g key={connectionKey}>
                    <path
                      d={path}
                      stroke={isActive ? "#ffffff" : "#71717a"}
                      strokeWidth="1"
                      fill="none"
                      markerEnd={isActive ? "url(#coreArrowhead)" : "url(#coreArrowheadDim)"}
                      filter={isActive ? "url(#coreConnectionGlow)" : "none"}
                      opacity={isActive ? 1 : 0.3}
                      className={`transition-all duration-500 ease-out`}
                    />
                    {isActive && (
                      <>
                        <path
                          d={path}
                          stroke="url(#coreConnectionShimmer)"
                          strokeWidth="2"
                          fill="none"
                          opacity="0.8"
                        />
                        <circle r="2" fill="#10b981" opacity="0.7">
                          <animateMotion dur="2.8s" repeatCount="indefinite" path={path} />
                        </circle>
                        <circle r="1.5" fill="#ffffff" opacity="0.9">
                          <animateMotion dur="2.8s" repeatCount="indefinite" path={path} begin="0.5s" />
                        </circle>
                        <circle r="1" fill="#3b82f6" opacity="0.6">
                          <animateMotion dur="2.8s" repeatCount="indefinite" path={path} begin="1s" />
                        </circle>
                      </>
                    )}
                  </g>
                )
              })}
            </svg>

            {/* Core Process Nodes positioned on grid */}
            {coreProcessNodes.map((node, index) => {
              return (
                <div
                  key={node.id}
                  className={`absolute transition-all duration-300 ease-out cursor-pointer node-container opacity-100 translate-y-0 ${
                    hoveredNode === node.id ? "scale-105 z-30" : "z-15"
                  }`}
                  style={{
                    left: node.x,
                    top: node.y,
                    willChange: 'transform, opacity',
                  }}
                  onMouseEnter={() => handleNodeHover(node.id)}
                  onMouseLeave={() => handleNodeHover(null)}
                >
                  <div
                    className={`w-16 h-16 rounded-lg bg-zinc-900 border transition-all duration-300 ease-out flex items-center justify-center text-white ${
                      hoveredNode === node.id
                        ? "animate-borderGlow"
                        : "border-zinc-700 hover:animate-borderGlow"
                    }`}
                    style={{
                      animationDelay: `${2.8 + index * 0.12}s`,
                      willChange: 'transform, opacity',
                    }}
                  >
                    {node.icon}
                  </div>
                  <div
                    className={`mt-2 text-left transition-all duration-500 ease-out w-20 ${
                      hoveredNode === node.id
                        ? "opacity-100 transform translate-y-0"
                        : "opacity-70 transform translate-y-1"
                    } relative`}
                  >
                    {coreProcessAnimatedNodes.has(node.id) && (
                      <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    )}
                    <h3 className="font-medium text-white text-xs leading-tight">{node.title}</h3>
                  </div>
                  {/* Level badge for level 1 and 2 nodes - only show when active */}
                  {(node.level === 1 || node.level === 2) && (activeNodes.has(node.id) || flashingNodes.has(node.id)) && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center animate-badgeSlideUp">
                      <span className="text-[10px] text-white font-medium">{node.level}</span>
                    </div>
                  )}
                  <div className="absolute top-8 -right-1 w-1.5 h-1.5 bg-zinc-600 rounded-full opacity-40" />
                  <div className="absolute top-8 -left-1 w-1.5 h-1.5 bg-zinc-600 rounded-full opacity-40" />
                </div>
              )
            })}
          </div>
        </div>

        {/* Main data flow diagram Section */}
        <div>
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-white mb-2 animate-flowingShimmer">Data Flow Diagram</h2>
            <p className="text-zinc-400">Illustrating data processing and analytics</p>
          </div>

          <div className="relative w-full h-[500px] bg-zinc-950 rounded-xl border border-zinc-800 overflow-hidden">
            {/* Grid background for reference */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-5" style={{ zIndex: 0 }}>
              <defs>
                <pattern id="grid" width={GRID_SIZE} height={GRID_SIZE} patternUnits="userSpaceOnUse">
                  <path d={`M ${GRID_SIZE} 0 L 0 0 0 ${GRID_SIZE}`} fill="none" stroke="#27272a" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>

            {/* Level indicators */}
            <div className="absolute left-4 top-4 text-xs text-zinc-500 space-y-2">
              <div className="animate-fadeInLeft" style={{ animationDelay: "0.2s" }}>
                Level 0: Data Source
              </div>
              <div className="animate-fadeInLeft" style={{ animationDelay: "0.4s" }}>
                Level 1: Processing & Analytics
              </div>
              <div className="animate-fadeInLeft" style={{ animationDelay: "0.6s" }}>
                Level 2: Visualizations
              </div>
            </div>

            {/* Process flow indicator */}
            <div className="absolute right-4 top-4 flex items-center gap-2 text-xs text-zinc-500">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <span className="animate-fadeInLeft" style={{ animationDelay: "1s" }}>
                Automated Data Flow
              </span>
            </div>

            {/* SVG for connections */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
              <defs>
                <linearGradient id="connectionShimmer" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="30%" stopColor="transparent" />
                  <stop offset="40%" stopColor="#3b82f6" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.9" />
                  <stop offset="60%" stopColor="#8b5cf6" stopOpacity="0.3" />
                  <stop offset="70%" stopColor="transparent" />
                  <stop offset="100%" stopColor="transparent" />
                  <animateTransform
                    attributeName="gradientTransform"
                    type="translate"
                    values="-300 0;300 0;-300 0"
                    dur="2.7s"
                    repeatCount="indefinite"
                  />
                </linearGradient>

                <marker id="arrowhead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#ffffff" />
                </marker>

                <marker id="arrowheadDim" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#71717a" />
                </marker>

                <filter id="connectionGlow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {connections.map((connection) => {
                const fromNode = getNodeById(connection.from)
                const toNode = getNodeById(connection.to)
                const connectionKey = `${connection.from}-${connection.to}`
                const isActive = animatedConnections.has(connectionKey)

                if (!fromNode || !toNode) return null

                const path = calculateBezierPath(fromNode, toNode)

                return (
                  <g key={connectionKey}>
                    {/* Base Bézier path with enhanced gradient */}
                    <path
                      d={path}
                      stroke={isActive ? "url(#bezierFlowGradient)" : "#71717a"}
                      strokeWidth={isActive ? "2.5" : "1"}
                      fill="none"
                      markerEnd={isActive ? "url(#arrowhead)" : "url(#arrowheadDim)"}
                      filter={isActive ? "url(#connectionGlow)" : "none"}
                      opacity={isActive ? 1 : 0.3}
                      className={`transition-all duration-300 ease-out`}
                    />
                    {/* Shimmer overlay for smooth effect */}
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
                          stroke="url(#connectionShimmer)"
                          strokeWidth="2"
                          fill="none"
                          opacity="0.8"
                        />
                        <circle r="2" fill="#3b82f6" opacity="0.7">
                          <animateMotion dur="2.7s" repeatCount="indefinite" path={path} />
                        </circle>
                        <circle r="1.5" fill="#ffffff" opacity="0.9">
                          <animateMotion dur="2.7s" repeatCount="indefinite" path={path} begin="0.5s" />
                        </circle>
                        <circle r="1" fill="#8b5cf6" opacity="0.6">
                          <animateMotion dur="2.7s" repeatCount="indefinite" path={path} begin="1s" />
                        </circle>
                      </>
                    )}
                  </g>
                )
              })}
            </svg>

            {/* Nodes positioned on grid */}
            {nodes.map((node, index) => {
              return (
                <div
                  key={node.id}
                  className={`absolute transition-all duration-300 ease-out cursor-pointer node-container opacity-100 translate-y-0 ${
                    hoveredNode === node.id ? "scale-105 z-30" : "z-15"
                  }`}
                  style={{
                    left: node.x,
                    top: node.y,
                    willChange: 'transform, opacity',
                  }}
                  onMouseEnter={() => handleNodeHover(node.id)}
                  onMouseLeave={() => handleNodeHover(null)}
                >
                  <div
                    className={`w-16 h-16 rounded-lg bg-zinc-900 border transition-all duration-300 ease-out flex items-center justify-center text-white ${
                      hoveredNode === node.id
                        ? "animate-borderGlow"
                        : "border-zinc-700 hover:animate-borderGlow"
                    }`}
                    style={{
                      animationDelay: `${index * 0.15}s`,
                      willChange: 'transform, opacity',
                    }}
                  >
                    {node.icon}
                  </div>
                  <div
                    className={`mt-2 text-left transition-all duration-500 ease-out w-20 ${
                      hoveredNode === node.id
                        ? "opacity-100 transform translate-y-0"
                        : "opacity-70 transform translate-y-1"
                    } relative`}
                  >
                    {seoAnimatedNodes.has(node.id) && (
                      <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    )}
                    <h3 className="font-medium text-white text-xs leading-tight">{node.title}</h3>
                  </div>
                  {/* Level badge for level 1 and 2 nodes - only show when active */}
                  {(node.level === 1 || node.level === 2) && seoAnimatedNodes.has(node.id) && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center animate-badgeSlideUp">
                      <span className="text-[10px] text-white font-medium">{node.level}</span>
                    </div>
                  )}
                  <div className="absolute top-8 -right-1 w-1.5 h-1.5 bg-zinc-600 rounded-full opacity-40" />
                  <div className="absolute top-8 -left-1 w-1.5 h-1.5 bg-zinc-600 rounded-full opacity-40" />
                </div>
              )
            })}
          </div>
        </div>

        {/* SEO Agent Website Analysis Section */}
        <div>
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-white mb-2 animate-flowingShimmer">SEO Agent Analysis</h2>
            <p className="text-zinc-400">Automated website crawling and optimization</p>
          </div>

          <div className="relative w-full h-[500px] bg-zinc-950 rounded-xl border border-zinc-800 overflow-hidden">
            {/* Grid background for reference */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-5" style={{ zIndex: 0 }}>
              <defs>
                <pattern id="agentGrid" width={GRID_SIZE} height={GRID_SIZE} patternUnits="userSpaceOnUse">
                  <path d={`M ${GRID_SIZE} 0 L 0 0 0 ${GRID_SIZE}`} fill="none" stroke="#27272a" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#agentGrid)" />
            </svg>

            {/* Level indicators */}
            <div className="absolute left-4 top-4 text-xs text-zinc-500 space-y-2">
              <div className="animate-fadeInLeft" style={{ animationDelay: "9.2s" }}>
                Level 0: Entry
              </div>
              <div className="animate-fadeInLeft" style={{ animationDelay: "9.4s" }}>
                Level 1: Analysis
              </div>
              <div className="animate-fadeInLeft" style={{ animationDelay: "9.6s" }}>
                Level 2: Results
              </div>
            </div>

            {/* Robot indicator */}
            <div className="absolute right-4 top-4 flex items-center gap-2 text-xs text-zinc-500">
              <Bot className="w-4 h-4 animate-pulse" />
              <span className="animate-fadeInLeft" style={{ animationDelay: "10s" }}>
                SEO Agent Active
              </span>
            </div>

            {/* SVG for orthogonal connections */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
              <defs>
                <linearGradient id="agentConnectionShimmer" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="transparent" />
                  <stop offset="30%" stopColor="transparent" />
                  <stop offset="40%" stopColor="#ec4899" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.9" />
                  <stop offset="60%" stopColor="#06b6d4" stopOpacity="0.3" />
                  <stop offset="70%" stopColor="transparent" />
                  <stop offset="100%" stopColor="transparent" />
                  <animateTransform
                    attributeName="gradientTransform"
                    type="translate"
                    values="-300 0;300 0;-300 0"
                    dur="3.2s"
                    repeatCount="indefinite"
                  />
                </linearGradient>

                <marker id="agentArrowhead" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#ffffff" />
                </marker>

                <marker id="agentArrowheadDim" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
                  <polygon points="0 0, 8 3, 0 6" fill="#71717a" />
                </marker>

                <filter id="agentConnectionGlow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {seoAgentConnections.map((connection) => {
                const fromNode = getSeoAgentNodeById(connection.from)
                const toNode = getSeoAgentNodeById(connection.to)
                const connectionKey = `${connection.from}-${connection.to}`
                const isActive = seoAgentAnimatedConnections.has(connectionKey)

                if (!fromNode || !toNode) return null

                const path = calculateOrthogonalPath(fromNode, toNode)

                return (
                  <g key={connectionKey}>
                    <path
                      d={path}
                      stroke={isActive ? "#ffffff" : "#71717a"}
                      strokeWidth="1"
                      fill="none"
                      markerEnd={isActive ? "url(#agentArrowhead)" : "url(#agentArrowheadDim)"}
                      filter={isActive ? "url(#agentConnectionGlow)" : "none"}
                      opacity={isActive ? 1 : 0.3}
                      className={`transition-all duration-500 ease-out`}
                    />
                    {isActive && (
                      <>
                        <path
                          d={path}
                          stroke="url(#agentConnectionShimmer)"
                          strokeWidth="2"
                          fill="none"
                          opacity="0.8"
                        />
                        <circle r="2" fill="#ec4899" opacity="0.7">
                          <animateMotion dur="3.2s" repeatCount="indefinite" path={path} />
                        </circle>
                        <circle r="1.5" fill="#ffffff" opacity="0.9">
                          <animateMotion dur="3.2s" repeatCount="indefinite" path={path} begin="0.5s" />
                        </circle>
                        <circle r="1" fill="#06b6d4" opacity="0.6">
                          <animateMotion dur="3.2s" repeatCount="indefinite" path={path} begin="1s" />
                        </circle>
                      </>
                    )}
                  </g>
                )
              })}
            </svg>

            {/* Nodes positioned on grid */}
            {seoAgentNodes.map((node, index) => {
              return (
                <div
                  key={node.id}
                  className={`absolute transition-all duration-700 ease-out cursor-pointer opacity-100 translate-y-0 ${
                    hoveredNode === node.id ? "scale-110 z-20" : "z-10"
                  }`}
                  style={{
                    left: node.x,
                    top: node.y,
                  }}
                  onMouseEnter={() => setHoveredNode(node.id)}
                  onMouseLeave={() => setHoveredNode(null)}
                >
                  <div
                    className={`w-16 h-16 rounded-lg bg-zinc-900 border border-white flex items-center justify-center text-white transform transition-all duration-500 ease-out hover:border-zinc-300 hover:shadow-lg hover:shadow-white/20 ${hoveredNode === node.id ? "animate-agentNodeGlow" : ""}`}
                    style={{
                      animationDelay: `${9 + index * 0.2}s`,
                    }}
                  >
                    {node.icon}
                  </div>
                  <div
                    className={`mt-2 text-left transition-all duration-500 ease-out w-20 ${
                      hoveredNode === node.id
                        ? "opacity-100 transform translate-y-0"
                        : "opacity-70 transform translate-y-1"
                    } relative`}
                  >
                    {seoAgentAnimatedNodes.has(node.id) && (
                      <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    )}
                    <h3 className="font-medium text-white text-xs leading-tight">{node.title}</h3>
                  </div>
                  {/* Level badge for level 1 and 2 nodes - only show when active */}
                  {(node.level === 1 || node.level === 2) && seoAgentAnimatedNodes.has(node.id) && (
                    <div className="absolute -top-1 -right-1 w-3 h-3 bg-zinc-900 border border-white rounded-full flex items-center justify-center animate-badgeSlideUp">
                      <span className="text-[10px] text-white font-medium">{node.level}</span>
                    </div>
                  )}
                  <div className="absolute top-8 -right-1 w-1.5 h-1.5 bg-white rounded-full opacity-40" />
                  <div className="absolute top-8 -left-1 w-1.5 h-1.5 bg-white rounded-full opacity-40" />
                </div>
              )
            })}
          </div>
        </div>

        {/* SEO Tools Section */}
        <div>
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold text-white mb-2 animate-flowingShimmer">SEO Tools Suite</h2>
            <p className="text-zinc-400">Comprehensive search optimization toolkit</p>
          </div>

          <div className="relative w-full bg-zinc-950 rounded-xl border border-zinc-800 overflow-hidden p-8">
            {/* Grid of 6 SEO Tool Cards */}
            <div className="grid grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* Rank Tracker Card */}
              <div
                className={`group relative bg-zinc-900 border border-zinc-700 rounded-xl p-6 cursor-pointer transform transition-all duration-700 ease-out hover:scale-105 hover:border-white hover:shadow-lg hover:shadow-white/10 ${
                  seoAnimatedNodes.has("rank-tracker") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ animationDelay: "6s" }}
                onMouseEnter={() => setHoveredNode("rank-tracker")}
                onMouseLeave={() => setHoveredNode(null)}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div
                    className={`w-16 h-16 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-white transition-all duration-500 ${
                      hoveredNode === "rank-tracker" ? "animate-seoNodeGlow" : "animate-seoNodeShimmer"
                    }`}
                  >
                    <TrendingUp className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-2">Rank Tracker</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      Monitor keyword positions across search engines with real-time tracking and historical data
                      analysis.
                    </p>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center animate-seoBadgeShimmer">
                    <span className="text-xs text-zinc-400">1</span>
                  </div>
                </div>
              </div>

              {/* AI LLM Tracker Card */}
              <div
                className={`group relative bg-zinc-900 border border-zinc-700 rounded-xl p-6 cursor-pointer transform transition-all duration-700 ease-out hover:scale-105 hover:border-white hover:shadow-lg hover:shadow-white/10 ${
                  seoAnimatedNodes.has("ai-llm-tracker") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ animationDelay: "6.2s" }}
                onMouseEnter={() => setHoveredNode("ai-llm-tracker")}
                onMouseLeave={() => setHoveredNode(null)}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div
                    className={`w-16 h-16 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-white transition-all duration-500 ${
                      hoveredNode === "ai-llm-tracker" ? "animate-seoNodeGlow" : "animate-seoNodeShimmer"
                    }`}
                  >
                    <Brain className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-2">AI LLM Tracker</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      Track your content visibility in AI language models and optimize for AI-powered search results.
                    </p>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center animate-seoBadgeShimmer">
                    <span className="text-xs text-zinc-400">2</span>
                  </div>
                </div>
              </div>

              {/* Site Audit Card */}
              <div
                className={`group relative bg-zinc-900 border border-zinc-700 rounded-xl p-6 cursor-pointer transform transition-all duration-700 ease-out hover:scale-105 hover:border-white hover:shadow-lg hover:shadow-white/10 ${
                  seoAnimatedNodes.has("site-audit") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ animationDelay: "6.4s" }}
                onMouseEnter={() => setHoveredNode("site-audit")}
                onMouseLeave={() => setHoveredNode(null)}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div
                    className={`w-16 h-16 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-white transition-all duration-500 ${
                      hoveredNode === "site-audit" ? "animate-seoNodeGlow" : "animate-seoNodeShimmer"
                    }`}
                  >
                    <Search className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-2">Site Audit</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      Comprehensive technical SEO analysis identifying crawl errors, broken links, and optimization
                      opportunities.
                    </p>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center animate-seoBadgeShimmer">
                    <span className="text-xs text-zinc-400">3</span>
                  </div>
                </div>
              </div>

              {/* SEO Reports Card */}
              <div
                className={`group relative bg-zinc-900 border border-zinc-700 rounded-xl p-6 cursor-pointer transform transition-all duration-700 ease-out hover:scale-105 hover:border-white hover:shadow-lg hover:shadow-white/10 ${
                  seoAnimatedNodes.has("seo-reports") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ animationDelay: "6.6s" }}
                onMouseEnter={() => setHoveredNode("seo-reports")}
                onMouseLeave={() => setHoveredNode(null)}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div
                    className={`w-16 h-16 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-white transition-all duration-500 ${
                      hoveredNode === "seo-reports" ? "animate-seoNodeGlow" : "animate-seoNodeShimmer"
                    }`}
                  >
                    <FileText className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-2">SEO Reports</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      Automated performance reports with actionable insights, trends analysis, and competitive
                      benchmarking.
                    </p>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center animate-seoBadgeShimmer">
                    <span className="text-xs text-zinc-400">4</span>
                  </div>
                </div>
              </div>

              {/* Keyword Research Card */}
              <div
                className={`group relative bg-zinc-900 border border-zinc-700 rounded-xl p-6 cursor-pointer transform transition-all duration-700 ease-out hover:scale-105 hover:border-white hover:shadow-lg hover:shadow-white/10 ${
                  seoAnimatedNodes.has("keyword-research") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ animationDelay: "6.8s" }}
                onMouseEnter={() => setHoveredNode("keyword-research")}
                onMouseLeave={() => setHoveredNode(null)}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div
                    className={`w-16 h-16 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-white transition-all duration-500 ${
                      hoveredNode === "keyword-research" ? "animate-seoNodeGlow" : "animate-seoNodeShimmer"
                    }`}
                  >
                    <Target className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-2">Keyword Research</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      Discover high-value keywords with search volume data, competition analysis, and content gap
                      identification.
                    </p>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center animate-seoBadgeShimmer">
                    <span className="text-xs text-zinc-400">5</span>
                  </div>
                </div>
              </div>

              {/* Content Optimizer Card */}
              <div
                className={`group relative bg-zinc-900 border border-zinc-700 rounded-xl p-6 cursor-pointer transform transition-all duration-700 ease-out hover:scale-105 hover:border-white hover:shadow-lg hover:shadow-white/10 ${
                  seoAnimatedNodes.has("content-optimizer") ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ animationDelay: "7s" }}
                onMouseEnter={() => setHoveredNode("content-optimizer")}
                onMouseLeave={() => setHoveredNode(null)}
              >
                <div className="flex flex-col items-center text-center space-y-4">
                  <div
                    className={`w-16 h-16 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-white transition-all duration-500 ${
                      hoveredNode === "content-optimizer" ? "animate-seoNodeGlow" : "animate-seoNodeShimmer"
                    }`}
                  >
                    <Activity className="w-8 h-8" />
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-2">Content Optimizer</h3>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      AI-powered content optimization with semantic analysis, readability scoring, and SERP feature
                      targeting.
                    </p>
                  </div>
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-zinc-900 border border-zinc-700 rounded-full flex items-center justify-center animate-seoBadgeShimmer">
                    <span className="text-xs text-zinc-400">6</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Combined Legend */}
        <div className="mt-8 space-y-6">
          <div className="grid grid-cols-4 gap-6 max-w-7xl mx-auto">
            {/* AI Query Flow Legend */}
            <div className="space-y-4">
              <h3 className="text-white font-medium text-center animate-fadeInUp" style={{ animationDelay: "2s" }}>
                AI Query Flow
              </h3>
              <div className="space-y-3">
                {[0, 1, 2].map((level) => (
                  <div key={level} className="space-y-2">
                    <h4 className="text-zinc-400 text-sm font-medium">Level {level}</h4>
                    <div className="space-y-2">
                      {aiQueryNodes
                        .filter((node) => node.level === level)
                        .map((node) => (
                          <div
                            key={node.id}
                            className="flex items-center gap-2 px-3 py-2 bg-zinc-900 rounded-lg border border-zinc-700 hover:border-zinc-500 transition-all duration-300"
                          >
                            <div className="w-2 h-2 rounded bg-white opacity-50"></div>
                            <span className="text-sm text-white">{node.title}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Core Process Legend */}
            <div className="space-y-4">
              <h3 className="text-white font-medium text-center animate-fadeInUp" style={{ animationDelay: "4s" }}>
                Core SEO Process
              </h3>
              <div className="space-y-2">
                {coreProcessNodes.map((node, index) => (
                  <div
                    key={node.id}
                    className="flex items-center gap-2 px-3 py-2 bg-zinc-900 rounded-lg border border-zinc-700 hover:border-zinc-500 transition-all duration-300"
                  >
                    <div className="w-2 h-2 rounded bg-white opacity-50"></div>
                    <span className="text-sm text-white">{node.title}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* SEO Agent Legend */}
            <div className="space-y-4">
              <h3 className="text-white font-medium text-center animate-fadeInUp" style={{ animationDelay: "10s" }}>
                SEO Agent Analysis
              </h3>
              <div className="space-y-3">
                {[0, 1, 2].map((level) => (
                  <div key={level} className="space-y-2">
                    <h4 className="text-zinc-400 text-sm font-medium">Level {level}</h4>
                    <div className="space-y-2">
                      {seoAgentNodes
                        .filter((node) => node.level === level)
                        .map((node) => (
                          <div
                            key={node.id}
                            className="flex items-center gap-2 px-3 py-2 bg-zinc-900 rounded-lg border border-zinc-600 hover:border-zinc-400 transition-all duration-300"
                          >
                            <div className="w-2 h-2 rounded bg-white opacity-70"></div>
                            <span className="text-sm text-white">{node.title}</span>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* SEO Tools Legend */}
            <div className="space-y-4">
              <h3 className="text-white font-medium text-center animate-fadeInUp" style={{ animationDelay: "7s" }}>
                SEO Tools Suite
              </h3>
              <div className="grid grid-cols-1 gap-2">
                {seoNodes.map((node, index) => (
                  <div
                    key={node.id}
                    className="flex items-center gap-2 px-3 py-2 bg-zinc-900 rounded-lg border border-zinc-700 hover:border-zinc-500 transition-all duration-300"
                  >
                    <div className="w-2 h-2 rounded bg-white opacity-70"></div>
                    <span className="text-sm text-white">{node.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes progressBar {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }

        .animate-slideInRight {
          animation: slideInRight 0.5s ease-out forwards;
        }

        .animate-progressBar {
          animation: progressBar 2s ease-out forwards;
        }

        @keyframes aiFlash {
          0%, 100% {
            box-shadow: 0 0 20px rgba(255, 193, 7, 0.4);
            border-color: #ffc107;
            background-color: #18181b;
          }
          25% {
            box-shadow: 0 0 30px rgba(255, 193, 7, 0.6);
            border-color: #ffcd39;
            background-color: #27272a;
          }
          50% {
            box-shadow: 0 0 40px rgba(255, 193, 7, 0.8);
            border-color: #ffc107;
            background-color: #3f3f46;
          }
          75% {
            box-shadow: 0 0 30px rgba(255, 193, 7, 0.6);
            border-color: #ffcd39;
            background-color: #27272a;
          }
        }

        @keyframes badgeFlash {
          0%, 100% {
            background-color: #18181b;
            border-color: #ffc107;
          }
          50% {
            background-color: #27272a;
            border-color: #ffcd39;
          }
        }

        .animate-aiFlash {
          animation: aiFlash 0.8s ease-in-out infinite;
        }

        .animate-badgeFlash {
          animation: badgeFlash 0.8s ease-in-out infinite;
        }

        @keyframes seoNodeFlowingShimmer {
          0% {
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.1);
            border-color: #71717a;
          }
          25% {
            box-shadow: 0 0 10px 0 rgba(255, 255, 255, 0.2);
            border-color: #a1a1aa;
          }
          50% {
            box-shadow: 0 0 20px 0 rgba(255, 255, 255, 0.3);
            border-color: #d4d4d8;
          }
          75% {
            box-shadow: 0 0 10px 0 rgba(255, 255, 255, 0.2);
            border-color: #a1a1aa;
          }
          100% {
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.1);
            border-color: #71717a;
          }
        }

        @keyframes seoNodeGlow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(255, 255, 255, 0.4);
            border-color: #ffffff;
          }
          50% {
            box-shadow: 0 0 30px rgba(255, 255, 255, 0.6);
            border-color: #ffffff;
          }
        }

        @keyframes agentNodeFlowingShimmer {
          0% {
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.1);
            border-color: #ffffff;
          }
          25% {
            box-shadow: 0 0 10px 0 rgba(255, 255, 255, 0.2);
            border-color: #f4f4f5;
          }
          50% {
            box-shadow: 0 0 20px 0 rgba(255, 255, 255, 0.3);
            border-color: #e4e4e7;
          }
          75% {
            box-shadow: 0 0 10px 0 rgba(255, 255, 255, 0.2);
            border-color: #f4f4f5;
          }
          100% {
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.1);
            border-color: #ffffff;
          }
        }

        @keyframes agentNodeGlow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(255, 255, 255, 0.4);
            border-color: #ffffff;
          }
          50% {
            box-shadow: 0 0 30px rgba(255, 255, 255, 0.6);
            border-color: #ffffff;
          }
        }

        @keyframes agentBadgeShimmer {
          0%, 100% {
            background-color: #18181b;
            border-color: #ffffff;
          }
          50% {
            background-color: #27272a;
            border-color: #f4f4f5;
          }
        }

        .animate-agentNodeShimmer {
          animation: agentNodeFlowingShimmer 3s ease-in-out infinite;
        }

        .animate-agentNodeGlow {
          animation: agentNodeGlow 1.5s ease-in-out infinite;
        }

        .animate-agentBadgeShimmer {
          animation: agentBadgeShimmer 3s ease-in-out infinite;
        }

        @keyframes seoBadgeShimmer {
          0%, 100% {
            background-color: #18181b;
            border-color: #71717a;
          }
          50% {
            background-color: #27272a;
            border-color: #a1a1aa;
          }
        }

        .animate-seoNodeShimmer {
          animation: seoNodeFlowingShimmer 3s ease-in-out infinite;
        }

        .animate-seoNodeGlow {
          animation: seoNodeGlow 1.5s ease-in-out infinite;
        }

        .animate-seoBadgeShimmer {
          animation: seoBadgeShimmer 3s ease-in-out infinite;
        }

        /* Keep all existing animations */
        @keyframes flowingShimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        @keyframes connectionFlow {
          0% {
            stroke-dasharray: 20 80;
            stroke-dashoffset: 100;
          }
          100% {
            stroke-dasharray: 20 80;
            stroke-dashoffset: 0;
          }
        }

        @keyframes nodeFlowingShimmer {
          0% {
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.1);
            border-color: #71717a;
          }
          25% {
            box-shadow: 0 0 10px 0 rgba(255, 255, 255, 0.2);
            border-color: #a1a1aa;
          }
          50% {
            box-shadow: 0 0 20px 0 rgba(255, 255, 255, 0.3);
            border-color: #d4d4d8;
          }
          75% {
            box-shadow: 0 0 10px 0 rgba(255, 255, 255, 0.2);
            border-color: #a1a1aa;
          }
          100% {
            box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.1);
            border-color: #71717a;
          }
        }

        .animate-flowingShimmer {
          background: linear-gradient(90deg, #ffffff 0%, #ffffff 20%, #f4f4f5 40%, #ffffff 50%, #f4f4f5 60%, #ffffff 80%, #ffffff 100%);
          background-size: 200% 100%;
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: flowingShimmer 2s ease-in-out infinite;
        }

        .animate-connectionFlow {
          animation: connectionFlow 4s linear infinite;
        }

        .animate-nodeShimmer {
          animation: nodeFlowingShimmer 3s ease-in-out infinite;
        }
        
        @keyframes smoothDash {
          0% {
            stroke-dasharray: 1000;
            stroke-dashoffset: 1000;
          }
          100% {
            stroke-dasharray: 1000;
            stroke-dashoffset: 0;
          }
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInLeft {
          from {
            opacity: 0;
            transform: translateX(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        
        @keyframes nodeGlow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
            border-color: #ffffff;
          }
          50% {
            box-shadow: 0 0 30px rgba(255, 255, 255, 0.5);
            border-color: #ffffff;
          }
        }

        @keyframes badgeShimmer {
          0%, 100% {
            background-color: #18181b;
            border-color: #71717a;
          }
          50% {
            background-color: #27272a;
            border-color: #a1a1aa;
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          opacity: 0;
        }

        .animate-fadeInLeft {
          animation: fadeInLeft 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          opacity: 0;
        }

        .animate-nodeGlow {
          animation: nodeGlow 1.5s ease-in-out infinite;
        }

        .animate-badgeShimmer {
          animation: badgeShimmer 3s ease-in-out infinite;
        }

        @keyframes activeIndicator {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.5);
            opacity: 0.7;
          }
        }

        .animate-activeIndicator {
          animation: activeIndicator 1.5s ease-in-out infinite;
        }
      `}</style>
    </div>
  )
}
