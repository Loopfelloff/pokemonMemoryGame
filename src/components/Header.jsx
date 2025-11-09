// hi how are you


export default function Header({score ,highScore}){
    
    return(
    <div className='flex flex-row flex-nowrap justify-between p-56'>

    <h1 className='text-[#FFDE00] font-bold  font-pokemon text-3xl'>Pokemon Memory Game</h1>
    
    <div className='flex flex-col flex-nowrap text-[#FFDE00]'>
    <label htmlFor="">HighScore: {highScore}</label>
    <label htmlFor="">Score : {score}</label>

    </div>
    	
    </div>
    )

}
