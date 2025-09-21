import { openWeatherApi } from "@/services/axios/openWeatherApi";

import {
  IFetchFiveDayForecastProps,
  IFetchFiveDayForecastResponse,
} from "./types";

export const fetchFiveDayForecast = async ({
  lat,
  lon,
}: IFetchFiveDayForecastProps) => {
  const { data } = await openWeatherApi.get<IFetchFiveDayForecastResponse>(
    "/forecast",
    {
      params: {
        lat,
        lon,
      },
    },
  );
  return data;
};
