import { useQuery } from "@tanstack/react-query";

import { fetchCurrentWeather } from "../useWeatherCurrent/requests";
import { fetchFiveDayForecast } from "../useWeatherFiveDaysNext/request";
import {
  IWeatherData,
  IWeatherPrevisao,
} from "../useWeatherFiveDaysNext/request/types";

// Ajuste para calibrar a temperatura da API (ex.: -3 para aproximar do Google)
const TEMP_OFFSET = -4;

function calibrateTemperature(apiTemp: number) {
  return Math.round(apiTemp + TEMP_OFFSET);
}

export const useWeatherCombined = (lat: number, lon: number) => {
  return useQuery<IWeatherData>({
    queryKey: ["weather-combined", lat, lon],
    queryFn: async (): Promise<IWeatherData> => {
      // Busca dados atuais e previsão de 5 dias
      const [current, forecast] = await Promise.all([
        fetchCurrentWeather({ lat, lon }),
        fetchFiveDayForecast({ lat, lon }),
      ]);

      // Formata clima atual
      const atual = {
        data: new Date(current.dt * 1000).toLocaleString("pt-BR"),
        temperatura: calibrateTemperature(current.main.temp),
        sensacao: calibrateTemperature(current.main.feels_like),
        descricao: current.weather[0].description,
        icone: current.weather[0].icon,
        umidade: current.main.humidity,
        vento: Math.round(current.wind.speed),
      };

      // Agrupa previsão por dia
      const previsaoMap: Record<string, IWeatherPrevisao> = {};
      forecast.list.forEach((item) => {
        const dia = item.dt_txt.split(" ")[0];
        if (!previsaoMap[dia]) {
          previsaoMap[dia] = {
            data: dia,
            temp_min: calibrateTemperature(item.main.temp_min),
            temp_max: calibrateTemperature(item.main.temp_max),
            descricao: item.weather[0].description,
          };
        } else {
          previsaoMap[dia].temp_min = Math.min(
            previsaoMap[dia].temp_min,
            calibrateTemperature(item.main.temp_min),
          );
          previsaoMap[dia].temp_max = Math.max(
            previsaoMap[dia].temp_max,
            calibrateTemperature(item.main.temp_max),
          );
        }
      });

      const previsao = Object.values(previsaoMap).slice(0, 5);

      // Adiciona dados da cidade
      const cidade = {
        nome: forecast.city.name,
        lat: forecast.city.coord.lat,
        lon: forecast.city.coord.lon,
        pais: forecast.city.country,
      };

      return { atual, previsao, cidade };
    },
    staleTime: 2 * 60 * 1000, // 2 minutos
  });
};
