import {
  IFetchFiveDayForecastResponse,
  IWeatherData,
  IWeatherPrevisao,
} from "@/hooks/api/weather/useWeatherFiveDaysNext/request/types";

export function formatWeather(
  data: IFetchFiveDayForecastResponse | undefined,
): IWeatherData | null {
  if (!data || !data.list || data.list.length === 0) return null;

  const agora = data.list[0];

  const atual = {
    data: agora.dt_txt,
    temperatura: Math.round(agora.main.temp),
    temperaturaMinima: Math.round(agora.main.temp_min),
    sensacao: Math.round(agora.main.feels_like),
    descricao: agora.weather[0].description,
    icone: agora.weather[0].icon,
    umidade: Math.round(agora.main.humidity),
    vento: Math.round(agora.wind.speed),
    ventoDirecao: Math.round(agora.wind.deg ?? 0),
    rajadas: Math.round(agora.wind.gust ?? 0),
    pressao: Math.round(agora.main.pressure),
    nebulosidade: Math.round(agora.clouds?.all ?? 0),
  };

  const previsaoMap: Record<string, IWeatherPrevisao> = {};

  data.list.forEach((item) => {
    const dia = item.dt_txt.split(" ")[0];

    if (!previsaoMap[dia]) {
      previsaoMap[dia] = {
        icone: item.weather[0].icon,
        data: dia,
        temp_min: Math.round(item.main.temp_min),
        temp_max: Math.round(item.main.temp_max),
        descricao: item.weather[0].description,
      };
    } else {
      previsaoMap[dia].temp_min = Math.min(
        previsaoMap[dia].temp_min,
        Math.round(item.main.temp_min),
      );
      previsaoMap[dia].temp_max = Math.max(
        previsaoMap[dia].temp_max,
        Math.round(item.main.temp_max),
      );

      const hora = item.dt_txt.split(" ")[1].split(":")[0];
      if (hora === "12") {
        previsaoMap[dia].descricao = item.weather[0].description;
      }
    }
  });

  const previsao = Object.values(previsaoMap).slice(0, 5);

  const cidade = {
    nome: data.city.name,
    pais: data.city.country,
    lat: data.city.coord.lat,
    lon: data.city.coord.lon,
  };

  return { atual, previsao, cidade } as IWeatherData;
}
