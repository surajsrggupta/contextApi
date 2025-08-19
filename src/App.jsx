
import './App.css'
import About from './components/About'
import { DarkMode, ThemeProvider } from './components/DarkMode'
import Home from './components/Home'
import { BioProvider } from './components/Index'

function App() {
  

  return (
    <>
     <BioProvider>

    <Home/>
    <About/>

     </BioProvider>

     <ThemeProvider>
      <DarkMode/>
     </ThemeProvider>
     
      
    </>
  )
}

export default App
