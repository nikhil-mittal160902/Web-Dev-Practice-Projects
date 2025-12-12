import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import ColorBtn from './Components/ColorBtn'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div class="bar">
        <ColorBtn btnColor="Red" />
        <ColorBtn btnColor="Yellow" />
        <ColorBtn btnColor="#43548a" />
      </div>
    </>
  )
}

export default App
