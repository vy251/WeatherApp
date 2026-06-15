import { useState } from "react";
import cloud from "./images/Clouds.png";
import rain from "./images/Rain.png";
import clear from "./images/Clear.png";
import mist from "./images/mist.png";
import err from "./images/error.png";
export default function MyApp() {
  const [search, setsearch] = useState("");
  const [data, setdata] = useState();
  const [error, setError] = useState();
  const API_KEY = "b60690146c4ba915c00b8c1d71085880";
  const API =
    "https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}";
  function Handler(event) {
    setsearch(event.target.value);
  }
  async function myfun() {
    let get = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${search}&appid=${API_KEY}&units=metric`
    );
    let response = await get.json();
    console.log(response);
    setdata(response);
    if (search == "") {
      setError("Please Enter Name");
    } else if (response.cod == "404") {
      setError("Please Enter Valid Name");
    } else {
      setError("");
    }
    setsearch("");
  }
  return (
    <div className="container">
      <div className="inputs">
        <input
          type="text"
          placeholder="Enter location"
          value={search}
          onChange={Handler}
        />
        <button onClick={myfun}>
          <i className="fa-solid fa-magnifying-glass"></i>
        </button>
      </div>
      <div>
        {error ? (
          <div className="errorPage">
            <p>{error}</p>
            <img src={err}></img>
          </div>
        ) : null}

        {data && data.weather ? (
          <div className="weathers">
            <h2 className="cityName">{data.name}</h2>
            <img
              src={
                data.weather[0].main === "Clouds"
                  ? cloud
                  : data.weather[0].main === "Clear"
                  ? clear
                  : data.weather[0].main === "Mist"
                  ? mist
                  : data.weather[0].main === "Rain"
                  ? rain
                  : data.weather[0].main === "Haze"
                  ? cloud
                  : null
              }
            ></img>

            <h2 className="temprature">{Math.trunc(data.main.temp)}°C</h2>
            <p className="climate">{data.weather[0].description}</p>
          </div>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}
