import { useEffect, useState, useRef, useMemo } from 'react'
import './App.css'

import Header from './components/header'
import Footer from './components/footer'
import Weather from './components/weather'

function App() {
  const inputRef = useRef(null)

  const [data, setData] = useState(null)
  const [location ,setLocation] = useState("")

//  -----------------different format of dates--------------------

const {today, yesterdayStr, tommarowStr} = useMemo(()=>{

  const date = new Date()
  const yesterday = new Date()
  const tommarow = new Date()
  const todayStr = date.toLocaleDateString('en-Us', {weekday: 'long', month:'long', day: 'numeric'}) 

  yesterday.setDate(date.getDate()-1)
  tommarow.setDate(date.getDate()+1)

  return {
    today : todayStr,
    yesterdayStr: yesterday.toISOString().split('T')[0],
    tommarowStr :tommarow.toISOString().split('T')[0]
  }

},[])




  function userLocation () {

    const value = inputRef.current.value
    setLocation(value)
    console.log('function is working')
  }


  useEffect(()=>{

    const place = location !== "" ? location : "bahadurgarh"

    const apiKey = import.meta.env.VITE_API_KEY;

    const url = `https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${place}/${yesterdayStr}/${tommarowStr}?unitGroup=metric&key=${apiKey}&include=current&elements=windspeed,humidity,temp,conditions`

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

  },[location, yesterdayStr, tommarowStr])

  return (

    
      <main>
     
        <Header data={data} date={today}/>
        <Weather data={data} />
        <Footer userLocation={userLocation} inputRef={inputRef}/> 
      </main>
  
  )

}



export default App


  // function currentLocation () {
  //   navigator.geolocation.getCurrentPosition(async (position) => {
  //     const latitude = await position.coords.latitude
  //     const longitude = await position.coords.longitude
  //     setLocation({
  //       lat: latitude,
  //       lon: longitude
  //     })
  //   })
    
  // }

  // currentLocation()