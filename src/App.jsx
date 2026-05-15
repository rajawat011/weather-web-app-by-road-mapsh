import { useEffect, useState, createContext } from 'react'
import './App.css'

import Header from './components/header'
import Weather from './components/weather'

const DataContext = createContext()

function App() {

  const apiKey = "UJ4CGGCY8HDXTQ734SJFXBV4G"
  console.log(apiKey)
  const [data, setData] = useState(null)

  useEffect(()=>{
    const feactData = async () => {
      const response = await fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/Bahadurgarh,India/2026-5-13/2026-5-15?key=${apiKey}&elements=temp,windspeed,conditions,humidity`)
      const data = await response.json();
      setData(data)
    }
    feactData()

  },[])


  console.log(data)
  return (

    <DataContext.Provider value={data} >
      <main>
     
        <Header data={data}/>
        <Weather />
      </main>
    </DataContext.Provider>
  
  )

}

export {DataContext}

export default App
