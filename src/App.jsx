import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Header from './components/Header'
import Entity from './components/Entity'
import data from './data'

function App() {

    const enteyElement = data.map((entry) => {
            return (
              <Entity  
              key={entry.id}
              img={entry.img}
              title={entry.title}
              country={entry.country}
              googleMapsLink={entry.googleMapsLink}
              dates={entry.dates}
              text= {entry.text}
              />
            )
    })

  return (
    <div>
            <Header/>
        <main className='container'>      
           {enteyElement}
        </main>

    </div>
  )
}

export default App
// whenever we are using map its required a key
// if some unique key is not their then we can use .map(entry,index) then index = key but it againgst
