"use client"
import { ContextAPI } from './ContextAPI'

const ContexProvider = ({children}) => {
    
  return (
    <ContextAPI.Provider value={{}}>
        {children}
    </ContextAPI.Provider>
  )
}

export default ContexProvider