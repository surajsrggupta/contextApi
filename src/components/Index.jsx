import React, { createContext, useContext } from 'react'

//usecontext is not used now. instead of that use "use " see docs or video for more details


    const BioContext = createContext()
// function Index() {
//     const myname = "Hero"
//   return (

//     <>
//         <BioContext.Provider  > </BioContext.Provider>
//     </>
//   )
// }

const BioProvider = ({children})=>{
    const myName = "Hero"
    const myAge =30
    return (
    
    <>
        <BioContext.Provider value= {{myName , myAge} }> {children}</BioContext.Provider>
    </>
  )

}



//we can create the custom hooks to make our task easier

const useBioContext= ()=>{
    const context = useContext(BioContext)
    //here we can add condition also "if-else"
    return context
}

export  {BioProvider,BioContext,useBioContext}
 