import React from 'react'

function Loading() {
    return (
        <div className="flex items-center justify-center gap-2 p-5  bg-gray-900 w-screen h-screen">
            <div className="flex items-end justify-center gap-2 p-5 h-max bg-gray-900  ">
                <div className='text-6xl font-bold italic  font-roboto  text-blue-500 selection:bg-blue-500 selection:text-gray-900 '>Loading</div>
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce"></div>
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                <div className="w-3 h-3 bg-blue-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
            </div>
        </div>
    )
}

export default Loading