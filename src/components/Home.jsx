import React, { use, useContext } from 'react'
import { BioContext } from './Index'

function Home() {
    // const {myName, myAge} = useContext(BioContext) // instead of usecontext use "use " because of flexibility and it can also be used inside the condition
    const {myName, myAge} = use(BioContext)
  return (
    <div>
      <h1> Hello Context API, {myName} . I am {myAge} yrs old</h1>
    </div>
  )
}

export default Home
