const apiKey="37366dc6fae8685b437c7c0bcd691a81";
const apiUrl="https://api.openweathermap.org/data/2.5/weather?=units=metric&q=";

const searchBox=document.querySelector(".search input");
const searchBtn=document.querySelector(".search button");
const weatherIcon=document.querySelector(".weather-icon")
 

async function checkWeather(city) {
    const response=await fetch(apiUrl + city +`&appid=${apiKey}`);
    if(response.status==404){
         document.querySelector(".weather").style.display="block"

        document.querySelector(".error").style.display="block";
       
    }else{
    var data=await response.json();
document.querySelector(".city").innerHTML=data.name;
document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°c";
document.querySelector(".humidity").innerHTML=data.main.humidity +"%";
document.querySelector(".wind").innerHTML=data.wind.speed +"km/h";}
if (data.weather[0].main=="Clouds"){
    weatherIcon.src="Imge/cloudy_744556.png";

}
else if (data.weather[1].main=="Clear"){
    weatherIcon.src = "Imge/sunshine_8228544.png";

}
else if (data.weather[2].main=="Rain"){
    weatherIcon.src="Imge/day-cloud.png";

}
else if (data.weather[3].main=="Drizzle"){
    weatherIcon.src="Imge/sunny_8591108.png";

}
document.querySelector(".weather").style.display="block";
document.querySelector(".error").style.display="none";
    }

searchBtn.addEventListener("click",()=>{
checkWeather(searchBox.value)
})
