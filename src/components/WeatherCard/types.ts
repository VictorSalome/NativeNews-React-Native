import type { IFetchCurrentWeatherResponse } from "@/hooks/api/weather/useWeatherCurrent/requests/types";

export interface IWeatherCardProps {
  weatherData: IFetchCurrentWeatherResponse | undefined;
  onPress: () => void;
}
