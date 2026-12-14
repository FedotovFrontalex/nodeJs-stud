import type { IWeather } from '../types.js';
import { getKeyValue, TOKEN_DICTIONARY, getLangValue } from './storage.service.js';
import axios, { type AxiosResponse } from 'axios';

const getWeather = async (city: string[]): Promise<PromiseSettledResult<AxiosResponse<IWeather, any, {}, any>>[]> => {
  const token = process.env.TOKEN ?? await getKeyValue(TOKEN_DICTIONARY.token);
  const lang = await getLangValue();

  if (!token) {
    throw new Error('Отсутствует токен, задайте его через команду -t [API_KEY]');
  }

  if (!city?.length) {
    throw new Error('Отсутствует город, задайте его через команду -s [CITY]');
  }

  const requests = city.map((item) => axios.get<IWeather>('https://api.openweathermap.org/data/2.5/weather', {
    params: {
      q: item,
      appid: token,
      lang: lang || 'ru',
      units: 'metric',
    }
  }));

  const data = await Promise.allSettled(requests);
  return data;
}

export { getWeather }