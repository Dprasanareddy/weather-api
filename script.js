async function getWeather() {

const city = document.getElementById("city").value;

const apiKey = "ayzzWXa9SQ0rezmsRQhKbQNBve7HVM6s";

const url = `https://api.tomorrow.io/v4/weather/forecast?location=${city}&apikey=${apiKey}&units=metric`;

try{

const response = await fetch(url);
const data = await response.json();

const values = data.timelines.minutely[0].values;

document.getElementById("cityName").innerHTML = city;
document.getElementById("temp").innerHTML = values.temperature + " °C";
document.getElementById("humidity").innerHTML = values.humidity + " %";
document.getElementById("wind").innerHTML = values.windSpeed + " km/h";

}
catch(error){
alert("City not found");
}

}

document.getElementById("city").addEventListener("keypress", function(e){
if(e.key === "Enter"){
getWeather();
}
});