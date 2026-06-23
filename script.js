let btn = document.querySelector(".btn");
let msg = document.querySelector(".msg");
let box = document.querySelector(".msg-box");
btn.addEventListener("click", async () => {
  document.querySelector(".loader").style.display = "block";
  box.style.display = "none";
  const city = document.querySelector("#input").value;
  const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`;
  let getdata = await fetch(geoUrl);
  let data = await getdata.json();
  if (!data.results) {
    msg.innerText = "Please Enter A Valid City Name!";
    return;
  }
  console.log(data);
  const City = data.results[0].name;
  console.log(data.results[0].name);
  let lat = data.results[0].latitude;
  let long = data.results[0].longitude;
  const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,wind_speed_10m,relative_humidity_2m`;
  let geogetdata = await fetch(weatherUrl);
  let geodata = await geogetdata.json();
  let temp = geodata.current.temperature_2m;
  let wind = geodata.current.wind_speed_10m;
  let hum = geodata.current.relative_humidity_2m;
  document.querySelector(".msg").innerText = ` ${City} `;
  document.querySelector("#temp").innerText = `  ${temp}°C`;
  document.querySelector("#wind").innerText = `💨 Wind Speed:
   ${wind}km/h`;
  document.querySelector("#hum").innerText = `💧 Humidity: 
  ${hum}%`;
  console.log(geodata.current.temperature_2m + "°C");
  console.log(geodata.current.wind_speed_10m + "km/h");
  box.classList.remove("display");
  document.querySelector(".loader").style.display = "none";
  box.style.display = "block";
});
