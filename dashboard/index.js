import express from 'express';
import { userRouter } from './users/users.js';

const port = 8000;
const app = express();

app.use((req, res, next) => {
  console.log('Время ', Date.now());
  next();
})

app.use('/users', userRouter);

app.get('/hello', (req, res) => {
  throw new Error('sone error');

  //  res.send('Hello world!');
})

app.use((err, req, res, next) => {
  console.log(err.message);
  res.status(500).send(err.message);
})


app.listen(port, () => {
  console.log(`Server was started on ${port} port`);
})
