import { useState } from 'react'
import './App.css'
import './components/NavMenu'
import NavMenu from './components/NavMenu'
import InformativeBlock from './components/InformativeBlock'
import CompanysBlock from './components/CompanysBlock'
import DescriptionBlock from './components/DescriptionBlock'
import About from './components/About'
import Set from './components/Set'
import Automated from './components/Automated'
import Smarter from './components/Smarter'
import Start from './components/Start'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='app-container'>
     <NavMenu></NavMenu>
     <InformativeBlock></InformativeBlock>
     <CompanysBlock></CompanysBlock>
     <DescriptionBlock></DescriptionBlock>
     <About></About>
     <Set></Set>
     <Automated></Automated>
     <Smarter></Smarter>
     <Start></Start>
     <Footer></Footer>
     </div>
    </>
  )
}

export default App
