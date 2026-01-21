import { useState} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PersonalInformation from './PersonalInformation'
import EducationalBackground from './EducationalBackground'

function App() {
  const [count, setCount] = useState(0)

  return(
    <>
     <div>
      <PersonalInformation/>
      <EducationalBackground/>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
        </p>
        </>
  )
}

export default App;