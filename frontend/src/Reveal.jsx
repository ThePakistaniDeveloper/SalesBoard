import { useEffect, useRef, useState } from 'react'

// Fades its content in when it scrolls into view
function Reveal({ children, delay = 0 }) {
  const box = useRef(null)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    // Watch for the element becoming visible, then animate once
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true)
        observer.disconnect()
      }
    }, { threshold: 0.2 })
    observer.observe(box.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={box} style={{ transitionDelay: `${delay}ms` }}
      className={`transition duration-700 motion-reduce:transition-none ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}>
      {children}
    </div>
  )
}

export default Reveal