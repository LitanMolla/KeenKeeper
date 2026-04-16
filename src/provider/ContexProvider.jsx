"use client"
import { useState } from 'react'
import { ContextAPI } from './ContextAPI'

const ContexProvider = ({children}) => {
    const [timelineData, setTimelineData] = useState([])
    const data = {timelineData, setTimelineData}
  return (
    <ContextAPI.Provider value={{data}}>
        {children}
    </ContextAPI.Provider>
  )
}

export default ContexProvider