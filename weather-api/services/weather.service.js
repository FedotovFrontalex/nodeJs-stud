import axios from 'axios';
import { KEYS } from "./dictionary.service.js"
import { getKeyValue } from "./storage.service.js"

export const getForecast = async () => {
  const [ city, token ] = await Promise.allSettled([ getKeyValue(KEYS.CITY), getKeyValue(KEYS.TOKEN) ]);

  const { data } = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
    params: {
      q: city.value,
      appid: token.value,
      units: 'metric',
    }
  })

  return data;
}