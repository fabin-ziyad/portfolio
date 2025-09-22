"use client"

import { useEffect, useState } from "react"

export function MouseSpotlight() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
      setIsVisible(true)
    }

    const handleMouseLeave = () => {
      setIsVisible(false)
    }

    window.addEventListener("mousemove", handleMouseMove)
    document.addEventListener("mouseleave", handleMouseLeave)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.removeEventListener("mouseleave", handleMouseLeave)
    }
  }, [])

  return (
    <>
      {/* Main spotlight effect */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{
          opacity: isVisible ? 1 : 0,
          background: `radial-gradient(40px at ${mousePosition.x}px ${mousePosition.y}px, rgba(255, 255, 255, 0.61), transparent 70%)`,
        }}
      />
      {/* Custom cursor */}
      <div
        className="pointer-events-none fixed z-50 transition-opacity duration-300"
        style={{
          opacity: isVisible ? 1 : 0,
          left: mousePosition.x - 10,
          top: mousePosition.y - 10,
          width: 20,
          height: 20,
          background: 'rgba(255, 255, 255, 0)',
          borderRadius: '50%',
          border: 'none',
        
        }}
      />
    </>
  )
}