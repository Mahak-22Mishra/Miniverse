document.getElementById("wform").addEventListener("submit", function(e) {
  e.preventDefault(); // Form submit hone se reload na ho
  let cityname = document.getElementById("cityname").value;
  console.log("City entered:", cityname); // User input check
  getWeatherInfo(cityname);
}); // ← YEH BRACKET CLOSE BOHOT IMPORTANT THA!

function getWeatherInfo(cityname) {
  let key = "f84212026bd0454dadf44648250307";
  let url = `http://api.weatherapi.com/v1/current.json?key=${key}&q=${cityname}&aqi=no`
  fetch (url)
    .then(result=> result.json())
    .then(data=> displayWeather(data))
    .catch(error=> {
        console.log("Error fetching weather data:", error);
    })
}
function displayWeather(data){
   let Winfo = document.getElementById("Winfo");
   Winfo.innerHTML = "";

   let country = document.createElement("p");
   country.textContent = `Country : ${data.location.country}`
    Winfo.appendChild(country);


   let location = document.createElement("p");
   location.textContent = `city : ${data.location.name}`
   Winfo.appendChild(location);

   let region = document.createElement("p");
   region.textContent = `Region : ${data.location.region}`
   Winfo.appendChild(region);

   let latitude = document.createElement("p");
    latitude.textContent = `Latitude : ${data.location.lat}`
    Winfo.appendChild(latitude);

    let longitude = document.createElement("p");    
    longitude.textContent = `Longitude : ${data.location.lon}`
    Winfo.appendChild(longitude);

    let timezone = document.createElement("p");
    timezone.textContent = `Timezone : ${data.location.tz_id}`  
    Winfo.appendChild(timezone);

    let localtime = document.createElement("p");
    localtime.textContent = `Local Time : ${data.location.localtime}`
    Winfo.appendChild(localtime);

    let temp = document.createElement("p");
    temp.textContent = `Temperature : ${data.current.temp_c}`
    Winfo.appendChild(temp);

    let condition = document.createElement("p");
    condition.textContent = ` Weather Condition : ${data.current.condition.text}`
    Winfo.appendChild(condition);  


   let Humidity = document.createElement("p");
   Humidity.textContent = `Humidity : ${data.current.humidity}`
   Winfo.appendChild(Humidity); 

}