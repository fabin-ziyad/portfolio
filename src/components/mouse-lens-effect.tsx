"use client"

import { useEffect, useState, useRef } from "react"

export function MouseLensEffect() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [smoothPosition, setSmoothPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const animationRef = useRef<number>()
  const targetRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      targetRef.current = { x: e.clientX, y: e.clientY }

      // Check if hovering over interactive elements
      const target = e.target as HTMLElement
      const isInteractive = !!(target?.tagName === 'BUTTON' ||
                           target?.tagName === 'A' ||
                           target?.closest('button') ||
                           target?.closest('a') ||
                           target?.classList.contains('cursor-pointer') ||
                           target?.style.cursor === 'pointer')

      setIsHovering(isInteractive)
    }

    const animatePosition = () => {
      setSmoothPosition(prev => {
        const dx = targetRef.current.x - prev.x
        const dy = targetRef.current.y - prev.y

        // Smooth interpolation with easing
        const ease = 0.15
        return {
          x: prev.x + dx * ease,
          y: prev.y + dy * ease
        }
      })
      animationRef.current = requestAnimationFrame(animatePosition)
    }

    window.addEventListener("mousemove", handleMouseMove)
    animationRef.current = requestAnimationFrame(animatePosition)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <>
      {/* Main lens effect */}
      <div
        className="fixed inset-0 pointer-events-none z-50 transition-opacity duration-300"
        style={{
          background: `radial-gradient(${isHovering ? '800px' : '600px'} circle at ${smoothPosition.x}px ${smoothPosition.y}px,
            ${isHovering
              ? 'rgba(0, 212, 255, 0.25), rgba(59, 130, 246, 0.15) 30%, transparent 60%'
              : 'rgba(59, 130, 246, 0.15), transparent 40%'
            })`,
        }}
      />

      {/* Enhanced cursor spotlight */}
      <div
        className="fixed pointer-events-none z-[60] transition-all duration-200 ease-out"
        style={{
          left: smoothPosition.x - 75,
          top: smoothPosition.y - 75,
          width: '150px',
          height: '150px',
          background: `radial-gradient(circle at center,
            ${isHovering
              ? 'rgba(0, 212, 255, 0.4) 0%, rgba(0, 212, 255, 0.2) 30%, transparent 70%'
              : 'rgba(255, 255, 255, 0.1) 0%, transparent 70%'
            })`,
          borderRadius: '50%',
          filter: 'blur(1px)',
          transform: `scale(${isHovering ? 1.2 : 1})`,
        }}
      />

      {/* Cursor dot */}
      <div
        className="fixed pointer-events-none z-[61] transition-all duration-150 ease-out"
        style={{
          left: smoothPosition.x - 6,
          top: smoothPosition.y - 6,
          width: '12px',
          height: '12px',
          background: isHovering
            ? 'rgba(0, 212, 255, 0.8)'
            : 'rgba(255, 255, 255, 0.6)',
          borderRadius: '50%',
          boxShadow: isHovering
            ? '0 0 20px rgba(0, 212, 255, 0.6), 0 0 40px rgba(0, 212, 255, 0.3)'
            : '0 0 10px rgba(255, 255, 255, 0.3)',
          transform: `scale(${isHovering ? 1.5 : 1})`,
        }}
      />
    </>
  )
}
