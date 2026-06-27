import React from 'react'
import Screen from './components/Screen'
import StickyName from './components/StickyName'



const App = () => {
  
  return (
 
    <div className="w-screen h-screen flex justify-center bg-black text-white p-2">
      {/* Container: Remove fixed gap, use flex-grow or standard spacing */}
      <div className="flex  w-[50%] h-full border border-gray-900 shadow-lg shadow-gray-500/50 rounded-lg overflow-hidden">
        
      
      <div className="flex-1 flex flex-col">
          <StickyName />
          <Screen />
        </div>
        

      </div>
    </div>
  )
}

export default App