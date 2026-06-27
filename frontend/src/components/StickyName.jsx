import React from 'react'

const StickyName = () => {
  return (
    <div className="sticky top-0 z-10 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-gray-800">
        <div className="max-w-3xl mx-auto flex justify-between items-center p-4">
        <span className="font-medium text-xl text-gray-100 [text-shadow:_2px_2px_5px_black] flex items-center gap-3"><span className="text-xl">🤖</span> Aura-B</span>

        <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]"></span>
           
        </div>
        </div>
    </div>
  )
}

export default StickyName