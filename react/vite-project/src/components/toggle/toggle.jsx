import './toggle.css'

import { useState } from 'react'

const Toggle = () => {
  const [count, setCount] = useState(0)

  console.log(count)

  const handleIncrease = () => {
    setCount(count + 1)
  }

  const decrease = () => {
    setCount(count - 1)
  }

  return (
    <div className="toggle">
      <button className="toggle__button" onClick={decrease}>
        -
      </button>
      <h4 className="toggle__output">{count}</h4>
      <button className="toggle__button" onClick={handleIncrease}>
        +
      </button>
    </div>
  )
}

export default Toggle
