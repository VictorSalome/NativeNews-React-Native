export interface IFetchFiveDayForecastProps {
  lat: number;
  lon: number;
}

export interface IFetchFiveDayForecastResponse {
  cod: string;
  message: number;
  cnt: number;
  list: List[];
  city: City;
}

export interface List {
  dt: number;
  main: Main;
  weather: Weather[];
  clouds: Clouds;
  wind: Wind;
  visibility: number;
  pop: number;
  sys: Sys;
  dt_txt: string;
  rain?: Rain;
}

export interface Main {
  temp: number;
  feels_like: number;
  temp_min: number;
  temp_max: number;
  pressure: number;
  sea_level: number;
  grnd_level: number;
  humidity: number;
  temp_kf: number;
}

export interface Weather {
  id: number;
  main: string;
  description: string;
  icon: string;
}

export interface Clouds {
  all: number;
}

export interface Wind {
  speed: number;
  deg: number;
  gust: number;
}

export interface Sys {
  pod: string;
}

export interface Rain {
  "3h": number;
}

export interface City {
  id: number;
  name: string;
  coord: Coord;
  country: string;
  population: number;
  timezone: number;
  sunrise: number;
  sunset: number;
}

export interface Coord {
  lat: number;
  lon: number;
}

export interface IWeatherAtual {
  data: string;
  temperatura: number;
  sensacao: number;
  descricao: string;
  icone: string;
  umidade: number;
  vento: number;
  temperaturaMinima: number;
  ventoDirecao: number;
  rajadas: number | null;
  pressao: number;
  nebulosidade: number;
}

export interface IWeatherPrevisao {
  data: string; // dia (YYYY-MM-DD)
  temp_min: number;
  temp_max: number;
  descricao: string;
  icone: string;
}

export interface IWeatherTresHoras {
  data: string; // "2025-09-22 03:00:00"
  temperatura: number;
  descricao: string;
  icone: string;
  umidade: number;
  vento: number;
}

export interface ICidade {
  nome: string;
  lat: number;
  lon: number;
  pais: string;
}

export interface IWeatherData {
  previsao: IWeatherPrevisao[];
  cidade: ICidade;
  atual: IWeatherAtual;
  porHora: IWeatherTresHoras[];
  proximosDias: IWeatherPrevisao[];
}
