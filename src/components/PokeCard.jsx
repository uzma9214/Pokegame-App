import React, { useContext,  useEffect,  useState } from 'react'
import PokeContext from '../context/PokeContext'
import { fetchPokemon } from '../context/PokeService'

const PokeCard = () => {
 
 const  { pokemon, dispatch, visibility } = useContext(PokeContext)
  

 const [answer, setAnswer] = useState("")
  
 const checkAnswer = (e) => {
    e.preventDefault()
  
  if(answer === pokemon.name){
    // Increase Score
   dispatch({
   type : "INCREASE_SCORE"
     })
    getPokemon() 


    }else{
     //   Decrease Life
      dispatch({ type: "DECREASE_LIFE"})
      getPokemon() 
     }

      setAnswer("")
     } 

const getPokemon = async () => {
   dispatch({type: "CHANGE_VISIBILITY"})
   setTimeout(() => {
    dispatch({type: "CHANGE_VISIBILITY"})
    }, 1000)
  const data =  await fetchPokemon()

 
// Getting pokemon 
  setTimeout(()=> {
dispatch({
  type: "GET_POKEMON",
  payload : {name: data.name ,  imageURL:data.sprites.other.dream_world.front_default}
    })
   },1500)

}

useEffect(() => {
 getPokemon() 
 }, [])
   if(!pokemon){
return(
     <h1 className="text-center text-gray-500 text-2xl font-bold">Loading...</h1>
)

   }


    return (
    <div className='border border-gray-200 rounded-md p-4 flex flex-col items-center justify-center'>
 <img src={pokemon.imageURL} className={!visibility ? 'h-52 brightness-0' : 'h-52'} alt=""/>
   
   <form onSubmit={checkAnswer}>
    <input value={answer} onChange={e => setAnswer(e.target.value)} type="text" placeholder='Enter Pokemon Name' className='my-4 p-1 border-b-1 border-gray-300 w-90 focus:outline-none'/>
   </form>
   <button onClick={checkAnswer} className='bg-orange-500  hover:bg-orange-700 rounded-sm w-80 cursor-pointer py-1 font-semibold text-white'>Submit Answer</button>
   </div>
  )
}

export default PokeCard
