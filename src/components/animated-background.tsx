export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-primary/20 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 10}s`,
              animationDuration: `${15 + Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      {/* Animated waves */}
      <div className="absolute bottom-0 left-0 w-full h-64 opacity-10">
        <svg className="absolute bottom-0 w-full h-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,60 C150,100 350,0 600,60 C850,120 1050,20 1200,60 L1200,120 L0,120 Z"
            fill="currentColor"
            className="text-primary animate-wave"
          />
        </svg>
        <svg className="absolute bottom-0 w-full h-full" viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path
            d="M0,80 C300,140 600,40 900,80 C1050,100 1150,60 1200,80 L1200,120 L0,120 Z"
            fill="currentColor"
            className="text-accent animate-wave-reverse opacity-50"
          />
        </svg>
      </div>

      {/* Geometric shapes */}
      <div className="absolute top-20 right-20 w-32 h-32 border border-primary/20 rotate-45 animate-spin-slow" />
      <div className="absolute bottom-40 left-20 w-24 h-24 border border-accent/20 rounded-full animate-pulse" />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary/10 rotate-12 animate-bounce-slow" />
    </div>
  )
}
