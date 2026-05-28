import {API_KEY, BASE_URL} from "../../utils/constants.js";
import {setWeather} from "../weather/weatherSlice.js";
import {setMessage} from "../message/messageSlice.js";

export const fetchWeather = city => dispatch => {
    fetch(`${BASE_URL}/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
        .then(response => response.json())
        .then(data => {
            dispatch(setWeather({
                city: data.name,
                country: data.sys.country,
                temp: data.main.temp,
                pressure: data.main.pressure,
                sunset: data.sys.sunset * 1000
            }));
            dispatch(setMessage(''));
        })
        .catch(error => {
            console.error('Error fetching weather data:', error);
            dispatch(setMessage('Enter correct city name'));
            dispatch(setWeather({}));
        });
}