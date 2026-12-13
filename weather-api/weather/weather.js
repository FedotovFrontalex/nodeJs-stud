import express from 'express';
import { saveKeyValue, getKeyValue } from '../services/storage.service.js';
import { KEYS } from '../services/dictionary.service.js';
import { getForecast } from '../services/weather.service.js';

const weatherRouter = express.Router();

weatherRouter.get('/', async (req, res) => {
  try {
    const weather = await getForecast();
    res.send(JSON.stringify(weather));
  } catch (e) {
    if (e.status === 401) {
      const err = new Error('Неверный токен');
      err.status = 401;
      throw err;
    }

    if (e.status === 400) {
      const err = new Error('Отсутствует город');
      err.status = 404;
      throw err;
      // throw new Error('Неверный город');
    }

    if (e.status === 404) {
      const err = new Error('Неверный город');
      err.status = 404;
      throw err;
      // throw new Error('Неверный город');
    }

    res.status(e.status ?? 500).send(e.message);
  }
})

export { weatherRouter };