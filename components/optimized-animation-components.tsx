import React from 'react'

/**
 * Generic interfaces for reusable animation components
 */
export interface GenericNode {
  id: string
  x: number
  y: number
  title: string
  icon: React.ReactNode
  level: number
  description: string
}

export interface GenericConnection {
  from: string
  to: string
  delay: number
}

export interface TooltipData {
  id: string
  content: string
  subContent?: string
  newPosition?: string
  status: "analyzing" | "complete" | "processing"
  change?: "up" | "down"
  hasTargetIcon?: boolean
}

/**
 * Memoized Node Component
 * Prevents unnecessary re-renders when node props haven't changed
 */
export const MemoizedNode = React.memo<{
  node: GenericNode
  isAnimated: boolean
  isHovered: boolean
  isActive: boolean
  isFading: boolean
  isFlashing: boolean
  animationDelay: number
  onHover: (nodeId: string | null) => void
  className?: string
  size?: 'small' | 'medium' | 'large'
  tooltip?: TooltipData
}>(({
  node,
  isAnimated,
  isHovered,
  isActive,
  isFading,
  isFlashing,
  animationDelay,
  onHover,
  className = '',
  size = 'medium',
  tooltip
}) => {
  const sizeClasses = {
    small: 'w-12 h-12',
    medium: 'w-16 h-16',
    large: 'w-20 h-20'
  }

  const getNodeClasses = () => {
    const baseClasses = `${sizeClasses[size]} rounded-lg bg-zinc-900 border flex items-center justify-center text-white transition-all duration-300 ease-out`
    
    if (isFading) return `${baseClasses} animate-nodeFadeOut`
    if (isActive || isFlashing) return `${baseClasses} animate-nodeActive`
    if (isHovered) return `${baseClasses} animate-borderGlow`
    
    return `${baseClasses} border-zinc-700 hover:animate-borderGlow`
  }

  return (
    <div
      className={`absolute cursor-pointer node-container opacity-100 translate-y-0 smooth-transition gpu-accelerated ${
        isHovered ? 'scale-105 z-30' : 'z-15'
      } ${className}`}
      style={{
        left: node.x,
        top: node.y,
        willChange: 'transform, opacity',
        animationDelay: `${animationDelay}s`,
      }}
      onMouseEnter={() => onHover(node.id)}
      onMouseLeave={() => onHover(null)}
    >
      <div className={getNodeClasses()}>
        {node.icon}
      </div>
      
      {tooltip && (
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-2 z-50">
          <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-3 shadow-lg min-w-48">
            <div className="text-white font-medium text-sm mb-1">
              {tooltip.content}
            </div>
            {tooltip.subContent && (
              <div className="text-zinc-400 text-xs">
                {tooltip.subContent}
              </div>
            )}
            {tooltip.status && (
              <div className={`text-xs mt-1 ${
                tooltip.status === 'complete' ? 'text-green-400' :
                tooltip.status === 'processing' ? 'text-yellow-400' :
                'text-blue-400'
              }`}>
                {tooltip.status}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}, (prevProps, nextProps) => {
  // Custom comparison function for optimal re-rendering
  return (
    prevProps.node.id === nextProps.node.id &&
    prevProps.isAnimated === nextProps.isAnimated &&
    prevProps.isHovered === nextProps.isHovered &&
    prevProps.isActive === nextProps.isActive &&
    prevProps.isFading === nextProps.isFading &&
    prevProps.isFlashing === nextProps.isFlashing &&
    prevProps.animationDelay === nextProps.animationDelay &&
    prevProps.size === nextProps.size &&
    prevProps.className === nextProps.className &&
    JSON.stringify(prevProps.tooltip) === JSON.stringify(nextProps.tooltip)
  )
})

MemoizedNode.displayName = 'MemoizedNode'

/**
 * Memoized Connection Component
 * Optimized SVG path rendering for connections between nodes
 */
export const MemoizedConnection = React.memo<{
  connection: GenericConnection
  fromNode: GenericNode
  toNode: GenericNode
  isAnimated: boolean
  isActive: boolean
  strokeWidth?: number
  color?: string
  animationType?: 'pulse' | 'flow' | 'static'
}>(({
  connection,
  fromNode,
  toNode,
  isAnimated,
  isActive,
  strokeWidth = 2,
  color = '#4f46e5',
  animationType = 'flow'
}) => {
  const fromX = fromNode.x + 32 // Assuming 64px node width, center is +32
  const fromY = fromNode.y + 32
  const toX = toNode.x + 32
  const toY = toNode.y + 32

  // Calculate control points for smooth curves
  const midX = (fromX + toX) / 2
  const midY = (fromY + toY) / 2
  const controlOffset = Math.min(Math.abs(toX - fromX), Math.abs(toY - fromY)) * 0.3

  const path = `M ${fromX} ${fromY} Q ${midX + controlOffset} ${midY - controlOffset} ${toX} ${toY}`

  const getAnimationClasses = () => {
    if (!isAnimated) return ''
    
    switch (animationType) {
      case 'pulse':
        return 'animate-pulse'
      case 'flow':
        return 'animate-pathFlow'
      default:
        return ''
    }
  }

  return (
    <g className={getAnimationClasses()}>
      <path
        d={path}
        stroke={isActive ? '#10b981' : color}
        strokeWidth={strokeWidth}
        fill="none"
        strokeDasharray={isActive ? "5,5" : "none"}
        className={`transition-all duration-300 ${isActive ? 'animate-pathGlow' : ''}`}
        style={{
          willChange: 'stroke, stroke-width',
        }}
      />
      
      {isAnimated && animationType === 'flow' && (
        <circle
          r="3"
          fill={color}
          className="animate-pathFlow"
        >
          <animateMotion
            dur="2s"
            repeatCount="indefinite"
            path={path}
            begin="0s"
          />
        </circle>
      )}
    </g>
  )
}, (prevProps, nextProps) => {
  return (
    prevProps.connection.from === nextProps.connection.from &&
    prevProps.connection.to === nextProps.connection.to &&
    prevProps.isAnimated === nextProps.isAnimated &&
    prevProps.isActive === nextProps.isActive &&
    prevProps.strokeWidth === nextProps.strokeWidth &&
    prevProps.color === nextProps.color &&
    prevProps.animationType === nextProps.animationType &&
    prevProps.fromNode.x === nextProps.fromNode.x &&
    prevProps.fromNode.y === nextProps.fromNode.y &&
    prevProps.toNode.x === nextProps.toNode.x &&
    prevProps.toNode.y === nextProps.toNode.y
  )
})

MemoizedConnection.displayName = 'MemoizedConnection'

/**
 * Memoized Typing Animation Component
 * Optimized text typing effect with gradient animation
 */
export const MemoizedTypingText = React.memo<{
  text: string
  isTyping: boolean
  showGradient: boolean
  onAnimationEnd?: () => void
  className?: string
}>(({
  text,
  isTyping,
  showGradient,
  onAnimationEnd,
  className = ''
}) => {
  return (
    <span className={`text-sm font-mono text-left ${className}`}>
      <span
        className={`${
          showGradient 
            ? 'animate-gradientSweepOnce bg-clip-text text-transparent' 
            : 'text-white'
        }`}
        style={showGradient ? {
          backgroundImage: 'linear-gradient(90deg, transparent 0%, #9ca3af 20%, #ffffff 40%, #ffffff 60%, #9ca3af 80%, transparent 100%)',
          backgroundSize: '300% 100%',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent'
        } : {}}
        onAnimationEnd={onAnimationEnd}
      >
        {text}
      </span>
      {isTyping && (
        <span className="animate-typingCursor text-white font-thin">|</span>
      )}
    </span>
  )
}, (prevProps, nextProps) => {
  return (
    prevProps.text === nextProps.text &&
    prevProps.isTyping === nextProps.isTyping &&
    prevProps.showGradient === nextProps.showGradient &&
    prevProps.className === nextProps.className
  )
})

MemoizedTypingText.displayName = 'MemoizedTypingText'

/**
 * Performance-optimized state update utilities
 */
export const useBatchedStateUpdates = () => {
  const batchStateUpdate = React.useCallback((updates: Array<() => void>) => {
    // React 18+ automatically batches these updates
    updates.forEach(update => update())
  }, [])

  return { batchStateUpdate }
}

/**
 * Optimized hover handler with debouncing
 */
export const useOptimizedHover = (delay = 50) => {
  const timeoutRef = React.useRef<NodeJS.Timeout>()
  
  const handleHover = React.useCallback((nodeId: string | null, callback: (id: string | null) => void) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }
    
    timeoutRef.current = setTimeout(() => {
      callback(nodeId)
    }, delay)
  }, [delay])

  React.useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return handleHover
}
