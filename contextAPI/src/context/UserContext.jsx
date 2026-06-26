import React from 'react'
import { createContext } from 'react'


// here , we are making the data variable global, that is it's accessed directly by any component
export const data= createContext()



// App is the children which is passing as props 
function UserContext({children}) {

    //console.log(props)

    let username="Riya chaudhary"
  return (
    <div>

    {/*  data is provided to every component using Provider */}
    
    <data.Provider value={username}>
        {children}
    </data.Provider>
     
    </div>
  )
}

export default UserContext
