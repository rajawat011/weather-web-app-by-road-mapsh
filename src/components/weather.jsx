
export default function Weather( {data}) {

    const condition = data?.currentConditions?.conditions

    function getSrc() {

        switch(condition) {
            case "Partially cloudy" :
                return "\partialy-cloudy.png"
            case "Rain":
               return "\rain.png"
            case "Clear" :
                return "\suuny-cloud.webp"
            case "Snow" :
               return "\snow.png"
            case "Overcast" :
               return "\overcast.png"
            case "Thunder-rain" :
               return "\thunder.png"
            default :
               return "\suuny-cloud.webp"
        }
    }

   

    return (
        <section className='data'>

            <div className='conditions'>
                <h1 className="temp">{data?.currentConditions?.temp }<sup><sup>&deg;</sup>C</sup></h1>
                <p className="weather">{condition}</p>
                <div className="flex-container">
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

            <div className="image">
                <img src={getSrc()} width="400px" />
            </div>
        

      </section>
    )
}