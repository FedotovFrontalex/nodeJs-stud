import express from 'express';
import { saveKeyValue, getKeyValue } from '../services/storage.service.js';
import { KEYS } from '../services/dictionary.service.js';

const tokenRouter = express.Router();

tokenRouter.put('/', async (req, res) => {
  const { t } = req.query;

  if (!t?.trim()) {
    return res.status(402).send('Не передан токен');
  }

  try {
    await saveKeyValue(KEYS.TOKEN, t);
    res.send(`токен сохранен`);
  } catch (e) {
    res.status(500).send(e.message);
  }

})

export { tokenRouter };