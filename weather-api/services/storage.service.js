import { homedir } from 'os';
import { join } from 'path';
import { promises } from 'fs';

const FILE_NAME = 'weather-api-data.json';
const FILE_PATH = join(homedir(), FILE_NAME);

const isExist = async (filePath) => {
  try {
    await promises.stat(filePath);
    return true;
  } catch (e) {
    return false;
  }
}

const saveKeyValue = async (key, value) => {
  let data = {};

  if (await isExist(FILE_PATH)) {
    const file = await promises.readFile(FILE_PATH);
    data = JSON.parse(file);
  }

  data[ key ] = value;
  await promises.writeFile(FILE_PATH, JSON.stringify(data));
}

const getKeyValue = async (key) => {
  if (await isExist(FILE_PATH)) {
    const file = await promises.readFile(FILE_PATH);
    const data = JSON.parse(file);
    return data[ key ];
  }

  return undefined;
}

export { saveKeyValue, getKeyValue };