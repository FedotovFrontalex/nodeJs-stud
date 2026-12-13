import express from 'express';
import { saveKeyValue, getKeyValue } from '../services/storage.service.js';
import { KEYS } from '../services/dictionary.service.js';

const cityRouter = express.Router();

cityRouter.get('/', async (req, res) => {
  try {
    const city = await getKeyValue(KEYS.CITY);
    res.send(city ? city : 'Города нет');
  } catch (e) {
    res.status(500).send('Какая-то ошибка');
  }
})

cityRouter.put('/', async (req, res) => {
  const { q } = req.query;

  if (!q?.trim()) {
    return res.status(400).send('Не передан город');
  }

  try {
    await saveKeyValue(KEYS.CITY, q);
    res.send(`Город ${q} сохранен`);
  } catch (e) {
    res.status(500).send(e.message);
  }

})

export { cityRouter };