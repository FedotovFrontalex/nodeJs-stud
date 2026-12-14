export interface IWeather {
  name: string;
  main: IWeatherMain;
  weather: IWeatherDesc[];

}

interface IWeatherMain {
  temp: number,
  pressure: number,
  humidity: number,
  temp_min: number,
  temp_max: number,
}

interface IWeatherDesc {
  description: string;
} 