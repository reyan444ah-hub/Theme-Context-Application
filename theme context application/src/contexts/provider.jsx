import React from "react";
import { useState, useContext } from "react";
import Context from "./context";


      

 function ContextProvider ({children}){

              const [theme, setTheme] = useState(()=>{
                const storage = localStorage.getItem('theme')
                return storage !== null ? storage : 'Dark'
              }
              ) 
        return(
        <Context.Provider  value={{theme, setTheme}}>

            {children}
        </Context.Provider>
        )

}

export default ContextProvider