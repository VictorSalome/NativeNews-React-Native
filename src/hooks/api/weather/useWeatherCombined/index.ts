import { useQuery } from "@tanstack/react-query";

import { fetchCurrentWeather } from "../useWeatherCurrent/requests";
import { fetchFiveDayForecast } from "../useWeatherFiveDaysNext/request";
import {
  IWeatherData,
  IWeatherPrevisao,
} from "../useWeatherFiveDaysNext/request/types";

const TEMP_OFFSET = 1;

function calibrateTemperature(apiTemp: number) {
  return Math.round(apiTemp + TEMP_OFFSET);
}

export const useWeatherCombined = (lat: number, lon: number) => {
  return useQuery<IWeatherData>({
    queryKey: ["weather-combined", lat, lon],
    queryFn: async (): Promise<IWeatherData> => {
      const [current, forecast] = await Promise.all([
        fetchCurrentWeather({ lat, lon }),
        fetchFiveDayForecast({ lat, lon }),
      ]);

      const atual = {
        data: new Date(current.dt * 1000).toLocaleString("pt-BR"),
        temperatura: calibrateTemperature(current.main.temp),
        sensacao: calibrateTemperature(current.main.feels_like),
        descricao: current.weather[0].description,
        icone: current.weather[0].icon,
        umidade: current.main.humidity,
        vento: Math.round(current.wind.speed),
        ventoDirecao: current.wind.deg,
        rajadas: current.wind.gust ?? null,
        pressao: current.main.pressure,
        nebulosidade: current.clouds.all,

        temperaturaMinima: calibrateTemperature(current.main.temp_min),
        temperaturaMaxima: calibrateTemperature(current.main.temp_max),
        nascerDoSol: new Date(current.sys.sunrise * 1000).toLocaleTimeString(
          "pt-BR",
        ),
        porDoSol: new Date(current.sys.sunset * 1000).toLocaleTimeString(
          "pt-BR",
        ),
      };

      const hojeStr = new Date().toISOString().split("T")[0];
      const porHora = forecast.list
        .filter((item) => item.dt_txt.startsWith(hojeStr)) // só hoje
        .map((item) => ({
          data: item.dt_txt,
          temperatura: calibrateTemperature(item.main.temp),
          descricao: item.weather[0].description,
          icone: item.weather[0].icon,
          umidade: item.main.humidity,
          vento: Math.round(item.wind.speed),
        }));

      const previsaoMap: Record<string, IWeatherPrevisao> = {};
      forecast.list.forEach((item) => {
        const dia = item.dt_txt.split(" ")[0];

        if (dia === hojeStr) return;

        if (!previsaoMap[dia]) {
          previsaoMap[dia] = {
            data: dia,
            temp_min: calibrateTemperature(item.main.temp_min),
            temp_max: calibrateTemperature(item.main.temp_max),
            descricao: item.weather[0].description,
            icone: item.weather[0].icon,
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

          const hora = item.dt_txt.split(" ")[1].split(":")[0];
          if (hora === "12") {
            previsaoMap[dia].descricao = item.weather[0].description;
            previsaoMap[dia].icone = item.weather[0].icon;
          }
        }
      });

      const proximosDias = Object.keys(previsaoMap)
        .sort()
        .slice(0, 4)
        .map((dia) => previsaoMap[dia]);

      const cidade = {
        nome: forecast.city.name,
        lat: forecast.city.coord.lat,
        lon: forecast.city.coord.lon,
        pais: forecast.city.country,
      };

      return {
        atual,
        porHora,
        proximosDias,
        cidade,
        previsao: proximosDias,
      };
    },
    enabled: !!(lat && lon), // Só executa se tiver coordenadas
    staleTime: 1 * 60 * 1000, // 1 minuto (reduzido para facilitar refresh)
    refetchOnWindowFocus: false,
    retry: 3,
  });
};
