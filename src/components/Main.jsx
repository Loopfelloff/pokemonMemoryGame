import axios from "axios"
import {useEffect , useState} from 'react'
import Header from "./Header"
import { TailSpin } from "react-loader-spinner"

function changeOrder(pokemon , setPokemon ){

    const tempArr = [...pokemon]

    const randomNumber = Math.floor(Math.random()*30)

    pokemon.forEach((item, index)=>{
	tempArr[(index + randomNumber) % 30] = item	
    })
    setPokemon([...tempArr])
    

}


function Cards({pokemon  , loading  ,setPokemon , score , highScore , setScore ,setHighScore}){

    const [clickedArray , setClickedArray] = useState([])

    return(
    <section>
    
	{loading ? 
		<TailSpin/> : 
		<div className='grid grid-cols-4 gap-4 p-4 '>
		    {pokemon.map((item)=> {

			const splitArray = item.url.split('/')

			const id = Number(splitArray[splitArray.length-2]) 

			return (
			<>
			    <div className='flex flex-col flex-nowrap h-[300px] rounded-2xl  bg-red-200 p-28 items-center justify-around border '
				 onClick={()=>{
					if(clickedArray.indexOf(id) ===-1){
					    setScore(score + 1)
					    setHighScore((score + 1) > highScore ? (score+1) : highScore)
					    setClickedArray([...clickedArray , id])
					} 

					else{
					    setScore(0)
					    setClickedArray([])
					}
					    
					changeOrder(pokemon , setPokemon)
				    }}
				>
			    <img src={`https://raw.githubusercontent.com/pokeapi/sprites/master/sprites/pokemon/${id}.png` } alt="" className='h-[200px] bg-white rounded-2xl'/>
			    <h2 className='flex flex-row justify-center items-center text-white text-2xl font-pokemon w-full'>
				    {item.name}
			    </h2>
			    </div>
			</>
			)

		    })}

		</div>
	    }	
    </section>
    )
    
}

export default function Main(){

    const [pokemon , setPokemon] = useState([]) 
    const [loading , setLoading] = useState(true)
    const [score , setScore] = useState(0)
    const [highScore , setHighScore] = useState(0)
    
    useEffect(()=>{
	
	axios.get('https://pokeapi.co/api/v2/pokemon?offset=30&limit=30')
	.then(res =>{
		setPokemon(res.data.results)
		setLoading(false)
	    })
	.catch(err =>{
		setPokemon(err)
		setLoading(false)
	    })
	
    }, [])

    

    return (
    <>
	<Header score={score} highScore={highScore}/>
	<Cards pokemon={pokemon} loading={loading} setPokemon={setPokemon} score={score} highScore={highScore} setScore={setScore} setHighScore={setHighScore}/>
    </>
    )
}
