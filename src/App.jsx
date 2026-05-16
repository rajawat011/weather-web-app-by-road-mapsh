import { useEffect, useState, } from 'react'
import './App.css'

import Header from './components/header'
import Weather from './components/weather'

function App() {

  const [data, setData] = useState(null)
  const [location ,setLocation] = useState({lat: null, lon: null})


  const date = new Date()
  const yesterday = new Date()
  const tommarow = new Date()
  yesterday.setDate(date.getDate()-1)
  tommarow.setDate(date.getDate()+1)
  const yesterdayStr = yesterday.toISOString().split('T')[0]
  const tommarowStr = tommarow.toISOString().split('T')[0]


  function currentLocation () {
    navigator.geolocation.getCurrentPosition(async (position) => {
      const latitude = await position.coords.latitude
      const longitude = await position.coords.longitude
      setLocation({
        lat: latitude,
        lon: longitude
      })
    })
    
  }

  currentLocation()


  useEffect(()=>{

    console.log(location)

    const apiKey = "UJ4CGGCY8HDXTQ734SJFXBV4G"
    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/28.6938,76.9327/${yesterdayStr}/${tommarowStr}?key=${apiKey}&include=current&elements=windspeed,humidity,temp,conditions`

    const fetchData = async () => {

      try {

        
        const response = await fetch(url)
        const result = await response.json();
        console.log(result)
        setData(result)

      }catch (err) {
        console.error("fecthing error", err)
      }
      
    }
    fetchData()

  },[])

  return (

    
      <main>
     
        <Header data={data}/>
        <Weather data={data} />
      </main>
  
  )

}



export default App
