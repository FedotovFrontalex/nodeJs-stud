import { getKeyValue, TOKEN_DICTIONARY } from './storage.service.js';
import axios from 'axios';

const getWeather = async () => {
  const token = process.env.TOKEN ?? await getKeyValue(TOKEN_DICTIONARY.token);
  const city = process.env.CITY ?? await getKeyValue(TOKEN_DICTIONARY.city);
  const lang = process.env.LANG ?? await getKeyValue(TOKEN_DICTIONARY.lang);

  if (!token) {
    throw new Error('Отсутствует токен, задайте его через команду -t [API_KEY]');
  }

  if (!city) {
    throw new Error('Отсутствует город, задайте его через команду -s [CITY]');
  }

  const requests = city.map((item) => axios.get('https://api.openweathermap.org/data/2.5/weather', {
    params: {
      q: item,
      appid: token,
      lang: lang || 'ru',
      units: 'metric',
    }
  }));

  const data = await Promise.all(requests);
  return data.map((item) => item?.data);
}

export { getWeather }