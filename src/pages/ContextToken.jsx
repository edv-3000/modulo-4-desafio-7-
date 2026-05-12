import {  createContext, useState } from "react";

export const Estado = createContext()

export const EstadoProvider = ({children}) =>{


  const [Token,setToken] = useState(true)

  const Login =()=>{setToken(true)}
  const Logout =()=>{setToken(false)}

return(
    <Estado.Provider value={{Token,Login,Logout}}>
        {children}
    </Estado.Provider>
)
}