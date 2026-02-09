import React, { useEffect, useState } from 'react'
import './styles.css'

const Splash = () => {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setVisible(false), 2200)
    return () => clearTimeout(t)
  }, [])

  if (!visible) return null

  return (
    <div className="splash-overlay">
      <div className="splash-center">
        <h1 className="splash-text">welcome <span className="splash-ac">abc-auto</span></h1>
      </div>
    </div>
  )
}

export default Splash
