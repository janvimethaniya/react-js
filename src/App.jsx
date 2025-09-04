import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import State from './State'
import PropsExample from './PropsExample'
import ClassComponent from './ClassComponent'
import LifecycleClass from './LifecycleClass'
import LifecycleFunction from './LifecycleFunction'

function App() {
let name="janvi"
let age=25
  return (
    <>
      <div>
        <h3>vite project called....</h3>
        {/* <PropsExample myname={name} myage={age}/>
        // <State /> */}
        {/* <ClassComponent /> */}
        {/* <LifecycleClass /> */}
        {/* <LifecycleFunction /> */}
<State />
      </div>
     
    </>
  )
}

export default App
