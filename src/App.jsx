import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import Hedeer from './components/Header'
import { ways, differences } from './data'  
import Button from './components/Button.jsx'
import IntroSection from './components/IntroSection.jsx'
import SecondSection from './components/SecondSection.jsx'
import TabSection from './components/TabSection.jsx'
import FirstSection from './components/FirstSection.jsx'
import TwoSection from './components/TwoSection.jsx'
import WayToLearn from './components/WayToLern.jsx';


export default function App() {
  const [tab, setTab] = useState('feedback')
  const [ contentType , setContentType ] = useState(null)

function handleClick(type) {
    setContentType(type)
 }

   return (
    <div>
     <Hedeer />
       <main>
        <IntroSection />
        <TabSection active={tab} onChenge={(current) => setTab(current)} />

         {tab === 'main' && (
           <>
             <FirstSection />
             <TwoSection />
           </>
         )}

         {tab === 'feedback' && (
           <>
            <SecondSection />
           </>
         )}

        <section>
          <h3>формат навчання</h3>

          <Button onClick={() => handleClick('way')} >Дізнатись більше</Button>
          <Button onClick={() => handleClick('program')} >Доступність</Button>
          <Button onClick={() => handleClick('low')} >Концентарція </Button>
          {contentType ? <p>{differences[contentType]}</p> : <div>press button</div> }

        </section>
      </main>
      
    </div>
 )
}


