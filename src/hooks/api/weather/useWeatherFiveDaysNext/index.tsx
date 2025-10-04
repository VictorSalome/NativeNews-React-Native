import { formatWeather } from "@/utils/formatterApi/weatherApi";
import { useQuery } from "@tanstack/react-query";

import { fetchFiveDayForecast } from "./request";
import { IWeatherData } from "./request/types";

export const useWeatherFiveDaysNext = (lat: number, lon: number) => {
  return useQuery<IWeatherData | null>({
    queryKey: ["weather-five-days-next", lat, lon],
    queryFn: async () => {
      const raw = await fetchFiveDayForecast({ lat, lon });
      return formatWeather(raw);
    },
    staleTime: 2 * 60 * 1000, // 2 minutos
  });
};
