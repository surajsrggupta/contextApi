import React, { useContext } from 'react'
import { BioContext, useBioContext } from './Index'

function About() {
    // const {myName, myAge}= useContext(BioContext) // this is made shorter by custom hooks 
  const {myName, myAge}= useBioContext()

  return (
    <div>
      <h1>Hello about,{myName} and {myAge} old </h1>
    </div>
  )
}

export default About
