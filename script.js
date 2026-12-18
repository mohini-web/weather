let inp =document.querySelector('#cityInput');
let serch =document.querySelector('#searchBtn');

//inp.addEventListener('input',function(dets){
    
//})
serch.addEventListener('click',function(){
    
    document.querySelector('#cityName').innerHTML= inp.value;


const myapikey='49d88558d811d4b893250d42517569ba';
const city = inp.value;
const apiurl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${myapikey}&units=metric`;

fetch(apiurl)
.then(function(response) {
    return response.json();
})
.then(function(data) {
    console.log(data);
    document.querySelector('#temperature').textContent=`${data.main.temp}°C`;
    document.querySelector('#weatherDescription').textContent=`${data.weather[0].description}`;
    document.querySelector('#humidity').innerHTML=`${data.main.humidity}%`;
    document.querySelector('#windSpeed').innerHTML=`${data.wind.speed}km/hr`;
    document.querySelector('#feelsLike').innerHTML=`${data.main.feels_like}°C`;
})
.catch(function(error) {
    console.log(error);
});


})