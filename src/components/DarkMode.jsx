import React, { createContext, use, useState } from 'react'


const ThemeContext = createContext()


const ThemeProvider = ({children})=>{
    const [theme, setTheme] = useState("dark")
    const handleToggle = ()=>{
        
        setTheme((prev)=> prev === "dark"?"light":"dark")
        
    }
    return(
        <>
        <ThemeContext.Provider value={{theme,handleToggle}} > {children}</ThemeContext.Provider>
        </>
    )
}



function DarkMode() {
    const {theme, handleToggle} = use(ThemeContext)
  return (
    <>
      <h3>The site is in {theme} mode </h3>
      <button onClick={handleToggle}>Switch to {theme === "dark"?"light":"dark"} mode</button>
    </>
  )
}

export {ThemeContext,ThemeProvider, DarkMode}
