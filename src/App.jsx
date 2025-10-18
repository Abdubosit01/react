import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
 let a = prompt('Your name')
let b = prompt('This is the day:')
let c = Math.trunc(Math.random() * 100)
  return (
    <>
   <div className="box">
   <div className='car'> 
    <h1>Hello my name is: <b> {a} </b></h1>
    <h1>This is the day: <b>{b}</b> </h1>
    <h1>A random number from 0 to 100:  <span>{c}</span> </h1>
    </div>
   </div>
    </>
  )
}

export default App
