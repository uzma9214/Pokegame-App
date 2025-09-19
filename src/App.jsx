import React from 'react'
import Navbar from './components/Navbar'
import PokeCard from './components/PokeCard'
import Scoreboard from './components/ScoreBoard'

const App = () => {
  return (
    <>
    <Navbar />
   
<div className="p-16">
  <h1 className='mb-4 text-2xl font-bold text-center'>Guess The Pokemon?</h1>
    <Scoreboard />
<PokeCard/>
 </div>
    </>
  )
}

export default App
