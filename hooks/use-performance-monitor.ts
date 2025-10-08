import { useState, useEffect, useCallback, useRef } from 'react'

export interface PerformanceMetrics {
  fps: number
  avgFps: number
  memoryUsage: number
  smoothness: number
  isOptimal: boolean
}

export interface PerformanceConfig {
  enabled: boolean
  sampleInterval: number
  historySize: number
  targetFps: number
}

const defaultConfig: PerformanceConfig = {
  enabled: process.env.NODE_ENV === 'development',
  sampleInterval: 1000,
  historySize: 10,
  targetFps: 60
}

/**
 * Performance monitoring hook for animation components
 * Tracks FPS, memory usage, and animation smoothness
 */
export const usePerformanceMonitor = (config: Partial<PerformanceConfig> = {}) => {
  const finalConfig = { ...defaultConfig, ...config }
  
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 0,
    avgFps: 0,
    memoryUsage: 0,
    smoothness: 0,
    isOptimal: false
  })

  const frameCountRef = useRef(0)
  const lastTimeRef = useRef(performance.now())
  const fpsHistoryRef = useRef<number[]>([])
  const animationFrameRef = useRef<number>()
  const intervalRef = useRef<NodeJS.Timeout>()

  const updateFPS = useCallback(() => {
    if (!finalConfig.enabled) return

    const now = performance.now()
    const delta = now - lastTimeRef.current

    if (delta >= finalConfig.sampleInterval) {
      const fps = Math.round((frameCountRef.current * 1000) / delta)
      fpsHistoryRef.current.push(fps)

      // Keep only recent history
      if (fpsHistoryRef.current.length > finalConfig.historySize) {
        fpsHistoryRef.current.shift()
      }

      const avgFps = Math.round(
        fpsHistoryRef.current.reduce((a, b) => a + b, 0) / fpsHistoryRef.current.length
      )

      // Calculate smoothness based on FPS consistency
      const variance = fpsHistoryRef.current.reduce((acc, currentFps) => {
        return acc + Math.pow(currentFps - avgFps, 2)
      }, 0) / fpsHistoryRef.current.length

      const smoothness = Math.max(0, 100 - variance)
      const isOptimal = avgFps >= finalConfig.targetFps * 0.9 && smoothness >= 80

      // Get memory usage if available
      let memoryUsage = 0
      if (performance.memory) {
        memoryUsage = Math.round(performance.memory.usedJSHeapSize / 1024 / 1024)
      }

      setMetrics({
        fps,
        avgFps,
        memoryUsage,
        smoothness: Math.round(smoothness),
        isOptimal
      })

      frameCountRef.current = 0
      lastTimeRef.current = now
    }

    frameCountRef.current++
    animationFrameRef.current = requestAnimationFrame(updateFPS)
  }, [finalConfig])

  const start = useCallback(() => {
    if (!finalConfig.enabled) return

    frameCountRef.current = 0
    lastTimeRef.current = performance.now()
    fpsHistoryRef.current = []
    
    updateFPS()
  }, [updateFPS, finalConfig.enabled])

  const stop = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
  }, [])

  const reset = useCallback(() => {
    fpsHistoryRef.current = []
    setMetrics({
      fps: 0,
      avgFps: 0,
      memoryUsage: 0,
      smoothness: 0,
      isOptimal: false
    })
  }, [])

  useEffect(() => {
    if (finalConfig.enabled) {
      start()
    }

    return () => {
      stop()
    }
  }, [start, stop, finalConfig.enabled])

  return {
    metrics,
    start,
    stop,
    reset,
    isMonitoring: finalConfig.enabled
  }
}

/**
 * Hook for optimized state management with batching
 */
export const useOptimizedState = <T>(initialState: T) => {
  const [state, setState] = useState<T>(initialState)
  const pendingUpdatesRef = useRef<Array<(prev: T) => T>>([])
  const timeoutRef = useRef<NodeJS.Timeout>()

  const batchedSetState = useCallback((updater: (prev: T) => T) => {
    pendingUpdatesRef.current.push(updater)

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // Batch updates in the next frame
    timeoutRef.current = setTimeout(() => {
      setState(prevState => {
        let newState = prevState
        pendingUpdatesRef.current.forEach(update => {
          newState = update(newState)
        })
        pendingUpdatesRef.current = []
        return newState
      })
    }, 0)
  }, [])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return [state, batchedSetState] as const
}

/**
 * Hook for throttled callbacks to prevent excessive function calls
 */
export const useThrottledCallback = <T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T => {
  const lastCallRef = useRef<number>(0)
  const timeoutRef = useRef<NodeJS.Timeout>()

  const throttledCallback = useCallback((...args: Parameters<T>) => {
    const now = Date.now()
    const timeSinceLastCall = now - lastCallRef.current

    if (timeSinceLastCall >= delay) {
      lastCallRef.current = now
      return callback(...args)
    } else {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
      
      timeoutRef.current = setTimeout(() => {
        lastCallRef.current = Date.now()
        callback(...args)
      }, delay - timeSinceLastCall)
    }
  }, [callback, delay]) as T

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return throttledCallback
}

/**
 * Hook for debounced callbacks
 */
export const useDebouncedCallback = <T extends (...args: any[]) => any>(
  callback: T,
  delay: number
): T => {
  const timeoutRef = useRef<NodeJS.Timeout>()

  const debouncedCallback = useCallback((...args: Parameters<T>) => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = setTimeout(() => {
      callback(...args)
    }, delay)
  }, [callback, delay]) as T

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  return debouncedCallback
}

/**
 * Hook for intersection observer to optimize animations based on visibility
 */
export const useIntersectionObserver = (
  elementRef: React.RefObject<Element>,
  options: IntersectionObserverInit = {}
) => {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const [intersectionRatio, setIntersectionRatio] = useState(0)

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting)
        setIntersectionRatio(entry.intersectionRatio)
      },
      {
        threshold: [0, 0.25, 0.5, 0.75, 1],
        ...options
      }
    )

    observer.observe(element)

    return () => {
      observer.unobserve(element)
    }
  }, [elementRef, options])

  return { isIntersecting, intersectionRatio }
}

/**
 * Performance optimization utilities
 */
export const performanceUtils = {
  /**
   * Check if the device supports high performance animations
   */
  supportsHighPerformance: () => {
    // Check if we're in a browser environment
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return false
    }

    try {
      // Check for hardware acceleration support
      const canvas = document.createElement('canvas')
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl')

      return !!(
        gl &&
        window.requestAnimationFrame &&
        CSS.supports('will-change', 'transform') &&
        CSS.supports('transform', 'translateZ(0)')
      )
    } catch (error) {
      return false
    }
  },

  /**
   * Get optimal animation settings based on device capabilities
   */
  getOptimalSettings: () => {
    // Check if we're in a browser environment
    if (typeof window === 'undefined') {
      return {
        enableAnimations: true,
        animationDuration: 300,
        staggerDelay: 100,
        enableParticles: false,
        enableBlur: false,
        maxConcurrentAnimations: 10
      }
    }

    try {
      const isHighPerformance = performanceUtils.supportsHighPerformance()
      const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      return {
        enableAnimations: !isReducedMotion,
        animationDuration: isReducedMotion ? 0 : isHighPerformance ? 300 : 500,
        staggerDelay: isReducedMotion ? 0 : isHighPerformance ? 50 : 100,
        enableParticles: isHighPerformance && !isReducedMotion,
        enableBlur: isHighPerformance,
        maxConcurrentAnimations: isHighPerformance ? 20 : 10
      }
    } catch (error) {
      return {
        enableAnimations: true,
        animationDuration: 300,
        staggerDelay: 100,
        enableParticles: false,
        enableBlur: false,
        maxConcurrentAnimations: 10
      }
    }
  },

  /**
   * Force GPU acceleration for an element
   */
  enableGPUAcceleration: (element: HTMLElement) => {
    if (typeof window === 'undefined' || !element) {
      return
    }

    try {
      element.style.willChange = 'transform, opacity'
      element.style.transform = 'translateZ(0)'
      element.style.backfaceVisibility = 'hidden'
    } catch (error) {
      // Silently fail if styles can't be applied
    }
  }
}
