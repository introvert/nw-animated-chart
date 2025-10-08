import React from 'react'

/**
 * Generic Animation System
 *
 * A high-performance animation system using requestAnimationFrame
 * instead of setTimeout to prevent browser blocking and ensure
 * smooth 60 FPS animations.
 */

export interface AnimationTask {
  id: string
  delay: number
  callback: () => void
  startTime?: number
}

export interface AnimationSequenceConfig {
  baseDelay?: number
  interval?: number
  stagger?: boolean
}

export class AnimationSystem {
  private tasks: Map<string, AnimationTask> = new Map()
  private isRunning = false
  private animationFrameId: number | null = null
  private startTime = 0

  /**
   * Schedule a single animation task
   */
  schedule(delay: number, callback: () => void): string {
    const id = `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    
    this.tasks.set(id, {
      id,
      delay,
      callback,
    })

    if (!this.isRunning) {
      this.start()
    }

    return id
  }

  /**
   * Schedule a sequence of animations for an array of items
   */
  scheduleSequence<T>(
    items: T[],
    callback: (item: T, index: number) => void,
    config: AnimationSequenceConfig = {}
  ): string[] {
    const { baseDelay = 0, interval = 100, stagger = true } = config
    const taskIds: string[] = []

    items.forEach((item, index) => {
      const delay = stagger ? baseDelay + (index * interval) : baseDelay
      const taskId = this.schedule(delay, () => callback(item, index))
      taskIds.push(taskId)
    })

    return taskIds
  }

  /**
   * Schedule animations for nodes with state setter
   */
  scheduleNodeSequence<T extends { id: string }>(
    nodes: T[],
    setter: React.Dispatch<React.SetStateAction<Set<string>>>,
    config: AnimationSequenceConfig = {}
  ): string[] {
    return this.scheduleSequence(
      nodes,
      (node) => {
        setter(prev => new Set([...prev, node.id]))
      },
      config
    )
  }

  /**
   * Schedule animations for connections with state setter
   */
  scheduleConnectionSequence<T extends { from: string; to: string; delay?: number }>(
    connections: T[],
    setter: React.Dispatch<React.SetStateAction<Set<string>>>,
    baseDelay = 0
  ): string[] {
    return connections.map(connection => {
      const delay = baseDelay + (connection.delay || 0) * 1000
      return this.schedule(delay, () => {
        setter(prev => new Set([...prev, `${connection.from}-${connection.to}`]))
      })
    })
  }

  /**
   * Cancel a specific animation task
   */
  cancel(taskId: string): boolean {
    return this.tasks.delete(taskId)
  }

  /**
   * Cancel multiple animation tasks
   */
  cancelMultiple(taskIds: string[]): void {
    taskIds.forEach(id => this.cancel(id))
  }

  /**
   * Clear all scheduled animations
   */
  clear(): void {
    this.tasks.clear()
    this.stop()
  }

  /**
   * Start the animation loop
   */
  private start(): void {
    if (this.isRunning) return

    this.isRunning = true
    this.startTime = performance.now()
    this.tick()
  }

  /**
   * Stop the animation loop
   */
  private stop(): void {
    this.isRunning = false
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId)
      this.animationFrameId = null
    }
  }

  /**
   * Animation loop tick
   */
  private tick = (): void => {
    if (!this.isRunning) return

    const currentTime = performance.now()
    const elapsed = currentTime - this.startTime
    const completedTasks: string[] = []

    // Check which tasks should execute
    this.tasks.forEach((task) => {
      if (elapsed >= task.delay) {
        try {
          task.callback()
        } catch (error) {
          console.error('Animation task error:', error)
        }
        completedTasks.push(task.id)
      }
    })

    // Remove completed tasks
    completedTasks.forEach(id => this.tasks.delete(id))

    // Continue loop if there are remaining tasks
    if (this.tasks.size > 0) {
      this.animationFrameId = requestAnimationFrame(this.tick)
    } else {
      this.stop()
    }
  }

  /**
   * Get the number of pending tasks
   */
  getPendingTaskCount(): number {
    return this.tasks.size
  }

  /**
   * Check if the animation system is currently running
   */
  isActive(): boolean {
    return this.isRunning
  }
}

/**
 * Hook for using the animation system in React components
 */
export const useAnimationSystem = () => {
  const animationSystemRef = React.useRef<AnimationSystem | null>(null)

  if (!animationSystemRef.current) {
    animationSystemRef.current = new AnimationSystem()
  }

  React.useEffect(() => {
    return () => {
      animationSystemRef.current?.clear()
    }
  }, [])

  return animationSystemRef.current
}

/**
 * Performance monitoring utilities
 */
export class PerformanceMonitor {
  private frameCount = 0
  private lastTime = performance.now()
  private fpsHistory: number[] = []
  private isMonitoring = false
  private animationFrameId: number | null = null

  start(callback?: (fps: number, avgFps: number) => void): void {
    if (this.isMonitoring) return

    this.isMonitoring = true
    this.frameCount = 0
    this.lastTime = performance.now()
    this.fpsHistory = []

    const tick = () => {
      if (!this.isMonitoring) return

      const now = performance.now()
      const delta = now - this.lastTime

      if (delta >= 1000) {
        const fps = Math.round((this.frameCount * 1000) / delta)
        this.fpsHistory.push(fps)

        // Keep only last 10 readings
        if (this.fpsHistory.length > 10) {
          this.fpsHistory.shift()
        }

        const avgFps = Math.round(
          this.fpsHistory.reduce((a, b) => a + b, 0) / this.fpsHistory.length
        )

        callback?.(fps, avgFps)

        this.frameCount = 0
        this.lastTime = now
      }

      this.frameCount++
      this.animationFrameId = requestAnimationFrame(tick)
    }

    tick()
  }

  stop(): void {
    this.isMonitoring = false
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId)
      this.animationFrameId = null
    }
  }

  getAverageFPS(): number {
    if (this.fpsHistory.length === 0) return 0
    return Math.round(
      this.fpsHistory.reduce((a, b) => a + b, 0) / this.fpsHistory.length
    )
  }
}
