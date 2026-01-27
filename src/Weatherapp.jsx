import { useState } from "react"
import InfoBox from "./InfoBox"
import SearchBox from "./SearchBox"

export default function Weatherapp(){
    const [weatherInfo,setWeatherInfo]=useState({
    city: "Delhi",
    temp: 18.05,
    tempMax: 18.05,
    tempMin: 18.05,
    humidity: 48,
    feelsLike: 17.16,
    weather: "haze",
  });

    let updateInfo=(result)=>{
        setWeatherInfo(result);
    }
    return(
        <div style={{textAlign:"center"}}>
            <h3>Weather app by Roshan Kumar Kanu !</h3>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}