import React, { useState, useEffect } from 'react'
import back1 from './assets/back1.png'
import back2 from './assets/back2.png'
import { BlinkBlur } from 'react-loading-indicators'
import Loader from './loader.jsx'

function App() {
  const [loadingProgress, setLoadingProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 1
      })
    }, 50)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* Background Image */}
      <img src={back2} alt="" className='w-full h-full object-cover' />
      
      {/* Black Gradient Overlay */}
      <div className='absolute bottom-0 w-full h-[60vh] bg-gradient-to-t from-black via-black/90 to-transparent'></div>
      
      {/* Main Loading Section */}
      make it cneter
      <div className='absolute bottom-0   w-full px-16 pb-20 flex flex-col items-center'>
       <Loader />
        

         </div>

    
    </div>
  )
}

export default App