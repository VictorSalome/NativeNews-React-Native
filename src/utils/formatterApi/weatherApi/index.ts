import {
  IFetchFiveDayForecastResponse,
  IWeatherData,
  IWeatherPrevisao,
} from "@/hooks/api/weather/useWeatherFiveDaysNext/request/types";

export function formatWeather(
  data: IFetchFiveDayForecastResponse | undefined,
): IWeatherData | null {
  if (!data || !data.list || data.list.length === 0) return null;

  // Clima atual = primeiro item
  const agora = data.list[0];

  const atual = {
    data: agora.dt_txt,
    temperatura: Math.round(agora.main.temp),
    sensacao: Math.round(agora.main.feels_like),
    descricao: agora.weather[0].description,
    icone: agora.weather[0].icon,
    umidade: Math.round(agora.main.humidity),
    vento: Math.round(agora.wind.speed),
  };

  // Agrupando previsões por dia
  const previsaoMap: Record<string, IWeatherPrevisao> = {};

  data.list.forEach((item) => {
    const dia = item.dt_txt.split(" ")[0];

    if (!previsaoMap[dia]) {
      previsaoMap[dia] = {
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

      // Atualiza a descrição caso seja próximo do meio-dia
      const hora = item.dt_txt.split(" ")[1].split(":")[0];
      if (hora === "12") {
        previsaoMap[dia].descricao = item.weather[0].description;
      }
    }
  });

  // Convertendo para array (só 5 dias)
  const previsao = Object.values(previsaoMap).slice(0, 5);

  // Incluindo cidade
  const cidade = {
    nome: data.city.name,
    lat: data.city.coord.lat,
    lon: data.city.coord.lon,
  };

  return { atual, previsao, cidade };
}
