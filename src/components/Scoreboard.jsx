 import { useContext, useEffect } from "react"
import ball from "../assets/ball.png"
import PokeContext from "../context/PokeContext"


 const Scoreboard = () => {

    const { score , life } =useContext(PokeContext)
   
    
       useEffect(() => {
        if(score === 100) {
       window.alert('You are winner!!!')
       window.location.reload()
      }

         else if(life <=  0) {
       window.alert('You are Loser!!!')
       window.location.reload()
      }
     }, [score,life])



  return (
    <div className=" flex items-center justify-between border border-gray-200 p-4 rounde-md mb-2">
  <h2 className='font-semibold text-gray-600'>Score: {score}</h2>
  <div className="flex space-x-2">
 {
life === 3 ? (<>
 <img className="h-6" src={ball} alt="" />
  <img className="h-6" src={ball} alt="" />
  <img className="h-6" src={ball} alt="" />
 </>) : life === 2 ? (<>
  <img className="h-6" src={ball} alt="" />
  <img className="h-6" src={ball} alt="" />
 </>) : (<>
   <img className="h-6" src={ball} alt="" />
   </>)
}
</div>
 
 </div>

  )
}

export default Scoreboard
