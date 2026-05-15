
import { useContext } from "react"
import DataContext from "../App.jsx"

export default function Weather() {
    // const {data} = useContext(DataContext)
    return (
         <section className='data'>

            <div className='conditions'>
                <h1>{data?.currentConditions?.temp}</h1>
                <p>{data?.currentConditions?.conditions}</p>
                <div>
                    <p>
                    <span>wind</span>
                    {data?.currentConditions?.windspeed}km/h
                    </p>
                    <p>
                    <span>Humidity</span>
                    {data?.currentConditions?.humidity}%
                    </p>
                </div>
        
            </div>

            <div>
                <img></img>
            </div>
        

      </section>
    )
}