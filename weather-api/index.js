import express from 'express';
import { cityRouter } from './city/city.js';
import { tokenRouter } from './token/token.js';
import { getForecast } from './services/weather.service.js';
import { weatherRouter } from './weather/weather.js';

const port = 8000;
const app = express();

app.use('/city', cityRouter);
app.use('/token', tokenRouter);
app.use('/weather', weatherRouter);

app.use((err, req, res, next) => {
  res.status(err.status ?? 500).send(err.message);
})

app.listen(port, async () => {
  // await getForecast();
  console.log(`Server was starting on ${port}`);
})