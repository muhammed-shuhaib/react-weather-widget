import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./infoBox";

export default function WeatherApp(){
const [weatherInfo,setWeatherInfo]=useState({
city:"Kerala",    
feelsLike: 33.58,
humidity: 48,
temp: 31.82,
tempMax: 31.82,
tempMin: 31.82,
weather: "broken clouds"
  });

let updateInfo=(newInfo)=>{
 setWeatherInfo(newInfo);   
}

    return(
        <div style={{textAlign:"center"}}>
            <h2>Weather App</h2>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    );
}