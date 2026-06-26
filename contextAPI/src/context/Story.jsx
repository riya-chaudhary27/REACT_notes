import React from 'react'
import { createContext } from 'react'


export let HindiKahani = createContext()


function Story({children}) {

    let story = {
        name:"Magarmach ki khani",
        storyline:" ek magarmach hai uski zindgi me bhot dukh h"
    }
  return (
    <div>
        <HindiKahani.Provider value={story}>
            {children}
        </HindiKahani.Provider>
      
    </div>
  )
}

export default Story
