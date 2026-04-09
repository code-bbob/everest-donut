import App from '@/App'
import  {  useState } from 'react'

function Preloader() {

  const [show, isSHow] = useState(false)

  function handleClick ( ) {
    isSHow(true)
    console.log(show)
    localStorage.setItem("preloader", "true")
  }
  return (
    <div>
      {
        !show ? (
        <div className='wrapper bg-home h-screen  flex flex-col items-center justify-center px-32 gap-10 '>
        <h1 className='text-big text-xl sm:whitespace-nowrap sm:text-5xl mt-10'>Would you like to taste Yak Donuts?</h1>
        <div className=' flex items-center justify-start gap-10'>
          <div onClick={handleClick} className='relative group hover:-rotate-3 cursor-pointer transition-all duration-100 ease-in'>
          <button  className=' border-big border bg-big group-hover:bg-title group-hover:text-home text-white text-lg whitespace-nowrap  sm:text-xl px-12 py-4 rounded-[50px] capitalize cursor-pointer relative z-20 '>yes i would like to</button>
          <div className={`hidden group-hover:block absolute z-10 -left-2 bg-big top-1 border-big border text-big  text-xl px-12 py-4 rounded-[50px] uppercase hover:bg-big`}>yes!</div>
          <img  className={`hidden group-hover:block absolute z-30 -top-2 -left-2 h-[80px] w-[130px]`} height={100} width={100} src="/preloader/stars.png" alt="asdasd" />
          </div>
          
        </div>

        </div>
        ) : <div><App /></div>
      }

    </div>
  )
}

export default Preloader