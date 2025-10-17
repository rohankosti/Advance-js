let searchForm = document.getElementById("searchForm");
let cityInput = document.getElementById("cityInput");
let cityName = document.getElementById("cityName");
let country = document.getElementById("country");
let description = document.getElementById("description");
let temp = document.getElementById("temp");
let feels = document.getElementById("feels");
let humidity = document.getElementById("humidity");
let wind = document.getElementById("wind");
let temp_max = document.getElementById("temp_max");
let temp_min = document.getElementById("temp_min");
let pressure = document.getElementById("pressure");
// let key = "46dfe177296c0b28925441215611e07d";

searchForm.addEventListener("submit", (e) => {
  e.preventDefault();

  async function Get_Data() {
    let url = `https://api.openweathermap.org/data/2.5/weather?q=${cityInput.value}&units=metric&appid=46dfe177296c0b28925441215611e07d`;
    // console.log(url);

    let fech = await fetch(url);
    console.log(fech);

    if (fech.status) {
      let json = await fech.json();
      console.log(json);

      cityName.innerHTML = json.name;
      country.innerHTML = json.sys.country;
      description.innerHTML = json.weather[0].main;
      temp.innerHTML = json.main.temp + "°C";
      feels.innerHTML = json.main.feels_like + "°C";
      humidity.innerHTML = json.main.humidity;
      wind.innerHTML = json.wind.speed;
      temp_max.innerHTML = json.main.temp_max;
      temp_min.innerHTML = json.main.temp_min;
      pressure.innerHTML = json.main.pressure;

      let icon = json.weather[0].icon;
      // console.log(icon);

      let iconurl = `https://openweathermap.org/img/wn/${icon}@2x.png`; // another api
      // console.log(iconurl);

      document.getElementById("img_icon").src = iconurl;
    } else {
      alert(" status Not Found 404...!!");
      cityInput.focus();
      cityInput.value = null;
      cityName.innerText = null;
      country.innerText = null;
      temp.innerText = null;
    }
  }

  Get_Data();
});

addEventListener("DOMContentLoaded", (e) => {
  // let loadinput = (cityInput.value = "Ahmedabad");
  // console.log(loadinput);

  async function Get_Data() {
    let url = `https://api.openweathermap.org/data/2.5/weather?q=Ahmedabad&units=metric&appid=46dfe177296c0b28925441215611e07d`;
    // console.log(url);

    let fech = await fetch(url);
    console.log(fech);

    if (fech.ok) {
      let json = await fech.json();
      // console.log(json);

      cityName.innerHTML = json.name;
      country.innerHTML = json.sys.country;
      description.innerHTML = json.weather[0].main;
      temp.innerHTML = json.main.temp + "°C";
      feels.innerHTML = json.main.feels_like + "°C";
      humidity.innerHTML = json.main.humidity;
      wind.innerHTML = json.wind.speed;
      temp_max.innerHTML = json.main.temp_max;
      temp_min.innerHTML = json.main.temp_min;
      pressure.innerHTML = json.main.pressure;

      let icon = json.weather[0].icon;
      // console.log(icon);

      let iconurl = `https://openweathermap.org/img/wn/${icon}@2x.png`; // another api
      // console.log(iconurl);

      document.getElementById("img_icon").src = iconurl;
    }
  }

  Get_Data();
});
